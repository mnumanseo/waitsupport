import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/session";
import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase";
import { getFallbackPageBySlug } from "@/lib/fallback";
import { AUTHOR_DEFAULTS, authorFromPage, initialsFromName } from "@/lib/author";

export const dynamic = "force-dynamic";

const FIELDS = [
  "author_name",
  "author_role",
  "author_initials",
  "author_bio_1",
  "author_bio_2",
  "author_bio_3",
  "author_public",
];

async function requireAdmin() {
  const { user } = await getSessionUser({ persistRefresh: true });
  return Boolean(user);
}

function escapeHtml(text) {
  return String(text || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function GET() {
  if (!(await requireAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!isSupabaseConfigured()) {
    return NextResponse.json({
      author: authorFromPage(getFallbackPageBySlug("author", "en")),
      configured: false,
    });
  }
  const admin = getSupabaseAdmin();
  const { data: page, error } = await admin
    .from("pages")
    .select("*")
    .eq("slug", "author")
    .limit(1)
    .maybeSingle();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  if (!page) return NextResponse.json({ author: authorFromPage(null), configured: true });
  const { data: sections } = await admin.from("sections").select("*").eq("page_id", page.id);
  const ids = (sections || []).map((s) => s.id);
  let variables = [];
  if (ids.length) {
    const res = await admin.from("variables").select("*").in("section_id", ids);
    variables = res.data || [];
  }
  const withVars = {
    ...page,
    sections: (sections || []).map((s) => ({
      ...s,
      variables: variables.filter((v) => v.section_id === s.id),
    })),
  };
  return NextResponse.json({ author: authorFromPage(withVars), configured: true });
}

// Saves the author profile into pages/sections/variables (slug
// "author", status stays "draft" — saving never publishes it,
// never adds it to the sitemap, never changes the guide byline).
export async function POST(req) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Supabase not configured — connect Supabase to save changes (see DEPLOY.md)." },
      { status: 503 }
    );
  }
  const body = await req.json().catch(() => ({}));
  const values = {};
  for (const f of FIELDS) values[f] = String(body[f] || "").trim().slice(0, 2000);
  if (!values.author_name) values.author_name = AUTHOR_DEFAULTS.author_name;
  if (!values.author_initials) values.author_initials = initialsFromName(values.author_name);

  const admin = getSupabaseAdmin();
  let { data: page, error } = await admin
    .from("pages")
    .select("*")
    .eq("slug", "author")
    .limit(1)
    .maybeSingle();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  if (!page) {
    const ins = await admin
      .from("pages")
      .insert({
        slug: "author",
        type: "author",
        title: values.author_name,
        language_code: "en-US",
        meta_title: `${values.author_name} — WaitSupport`,
        meta_description: "",
        status: "draft",
      })
      .select()
      .single();
    if (ins.error) return NextResponse.json({ error: ins.error.message }, { status: 500 });
    page = ins.data;
    if (!page.translation_group_id) {
      await admin.from("pages").update({ translation_group_id: page.id }).eq("id", page.id);
    }
  } else {
    const upd = await admin
      .from("pages")
      .update({ title: values.author_name, meta_title: `${values.author_name} — WaitSupport`, status: "draft" })
      .eq("id", page.id);
    if (upd.error) return NextResponse.json({ error: upd.error.message }, { status: 500 });
  }

  let { data: section } = await admin
    .from("sections")
    .select("*")
    .eq("page_id", page.id)
    .order("sort_order")
    .limit(1)
    .maybeSingle();
  if (!section) {
    const ins = await admin
      .from("sections")
      .insert({ page_id: page.id, title: "Author Profile", sort_order: 0 })
      .select()
      .single();
    if (ins.error) return NextResponse.json({ error: ins.error.message }, { status: 500 });
    section = ins.data;
  }

  const { data: existing } = await admin.from("variables").select("*").eq("section_id", section.id);
  for (let i = 0; i < FIELDS.length; i++) {
    const name = FIELDS[i];
    const found = (existing || []).find((v) => v.name === name);
    const payload = { value_html: escapeHtml(values[name]), sort_order: i };
    const res = found
      ? await admin.from("variables").update(payload).eq("id", found.id)
      : await admin.from("variables").insert({ section_id: section.id, name, ...payload });
    if (res.error) return NextResponse.json({ error: res.error.message }, { status: 500 });
  }

  return NextResponse.json({ author: values, configured: true, saved: true });
}
