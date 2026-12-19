import { NextResponse } from "next/server";
import {
  bootstrapAllowed,
  makeSessionToken,
  verifyAdminPassword,
} from "@/lib/auth";
import { setBootstrapCookies, setLoginCookies } from "@/lib/session";
import { getSupabase, isSupabaseConfigured } from "@/lib/supabase";

export const dynamic = "force-dynamic";

// Public (no auth) — lets the login page show a plain unavailable
// notice. "Configured" means all three Supabase env vars are present;
// login alone would work with two, but the panel needs the service key.
export async function GET() {
  return NextResponse.json({ configured: isSupabaseConfigured() });
}

export async function POST(req) {
  const body = await req.json().catch(() => ({}));
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const password = typeof body.password === "string" ? body.password : "";
  if (!email || !password) {
    return NextResponse.json(
      { error: "Email and password are both required." },
      { status: 400 }
    );
  }

  if (!isSupabaseConfigured()) {
    // Generic on purpose: setup details do not belong on a public page.
    return NextResponse.json(
      { error: "Sign-in is not available right now. Please try again later." },
      { status: 503 }
    );
  }

  // 1) Normal login: Supabase Auth email + password.
  const supabase = getSupabase();
  if (supabase) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (!error && data?.session) {
      const res = NextResponse.json({ ok: true });
      return setLoginCookies(res, data.session);
    }
  }

  // 2) Bootstrap fallback ONLY: ADMIN_PASSWORD set AND no admin_users row
  // exists at all. Any email + ADMIN_PASSWORD logs in as a temporary
  // bootstrap admin so the first real user can be created in Users.
  if (await verifyAdminPassword(password)) {
    if (await bootstrapAllowed()) {
      const token = await makeSessionToken(password);
      const res = NextResponse.json({ ok: true, bootstrap: true });
      return setBootstrapCookies(res, email, token);
    }
  }

  return NextResponse.json(
    { error: "Wrong email or password" },
    { status: 401 }
  );
}
