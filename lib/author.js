// Author profile content. Editable in Admin Panel > Author.
// Stored in the existing pages/sections/variables structure as a
// draft page with slug "author" (never published automatically,
// never in the sitemap). Until a name is written in the panel,
// placeholder values below are shown on /author only.
export const AUTHOR_DEFAULTS = {
  author_name: "[Author name]",
  author_role: "",
  author_initials: "",
  author_bio_1: "[Bio paragraph 1 — to be written in the Admin Panel.]",
  author_bio_2: "[Bio paragraph 2 — to be written in the Admin Panel.]",
  author_bio_3: "[Bio paragraph 3 — to be written in the Admin Panel.]",
  author_public: "",
};

export function stripTags(html) {
  return String(html || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

export function initialsFromName(name) {
  const clean = String(name || "").replace(/[\[\]]/g, "").trim();
  if (!clean || /author name/i.test(clean)) return "WS";
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

// Merge a CMS page (sections/variables) over the placeholder defaults.
export function authorFromPage(page) {
  const out = { ...AUTHOR_DEFAULTS };
  for (const section of page?.sections || []) {
    for (const v of section.variables || []) {
      if (v.name in out) {
        const text = stripTags(v.value_html);
        if (text) out[v.name] = text;
      }
    }
  }
  if (!out.author_initials) out.author_initials = initialsFromName(out.author_name);
  return out;
}

// Public display rules: the placeholder name is NEVER shown in
// public. Until a real name is written in the panel AND the
// public switch is on, every public surface (guide byline, end
// author box, blog cards) shows "WaitSupport editorial team"
// with WS initials and no author link. The placeholder itself
// only ever appears on the /author page.
export function displayAuthor(author) {
  const name = String(author?.author_name || "").trim();
  const realName = Boolean(name) && !name.startsWith("[") && !/author name/i.test(name);
  const isPublic = realName && String(author?.author_public || "").toLowerCase() === "yes";
  return {
    realName,
    isPublic,
    name: isPublic ? name : "WaitSupport editorial team",
    initials: isPublic ? author.author_initials || initialsFromName(name) : "WS",
    bio: "Guides written in plain English and checked against GOV.UK, the SEND Code of Practice, Acas and Scope before publishing.",
    href: isPublic ? "/author" : null,
  };
}
