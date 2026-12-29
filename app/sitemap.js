import { getPublishedPages, getLanguages, getPageBySlug } from "@/lib/data";
import { authorFromPage, displayAuthor } from "@/lib/author";
import { pageUrl } from "@/lib/languages";
import { siteUrl } from "@/lib/site-url";
import { BLOGS } from "@/lib/blogs";

export const dynamic = "force-dynamic";

// Actual date the static public pages were last updated. Keep this
// honest: update it only when those pages really change, so the
// sitemap lastmod is a real date, not the request time.
const SITE_UPDATED = new Date("2026-12-27T00:00:00.000Z");

// Static public routes that exist as real Next.js pages (not only as
// CMS/fallback content pages), so they are always in the sitemap.
const STATIC_ROUTES = [
 "",
 "letter-generator",
 "pack",
 "evidence-pack-builder",
 "access-to-work-builder",
 "blog",
 "faqs",
 "about-us",
 "contact-us",
 "privacy-policy",
 "terms-and-conditions",
 "disclaimer",
 "cookie-policy",
 // Guide routes come from lib/blogs.js, the same source the blog
 // pages render from, so sitemap slugs can never drift from the
 // live guide URLs.
 ...BLOGS.map((post) => `blog/${post.slug}`),
];

// CMS entries are a bonus; the sitemap must never hang or fail because
// Supabase is slow/unreachable. Give the CMS lookup a short budget and
// fall back to the static routes alone.
function withTimeout(promise, ms) {
 return Promise.race([
 promise,
 new Promise((resolve) => setTimeout(() => resolve(null), ms)),
 ]).catch(() => null);
}

async function cmsEntries(base) {
 const pages = await withTimeout(getPublishedPages(), 4000);
 if (!pages || !pages.length) return [];
 const languages = (await withTimeout(getLanguages(), 4000)) || [];
 const entries = [];
 for (const p of pages) {
 // No hreflang alternates: WaitSupport is a single-language
 // (en-GB) site, so hreflang entries would only add noise and
 // risk pointing at language versions that do not exist.
 entries.push({
 url: pageUrl(p, base, languages),
 lastModified: SITE_UPDATED, // content updated 20 Dec 2026; CMS publish_date is older
 });
 }
 return entries;
}

export default async function sitemap() {
 // Correct live domain even when NEXT_PUBLIC_SITE_URL is missing or a
 // placeholder such as https://example.com (see lib/site-url.js).
 const base = siteUrl();
 const entries = []; // static routes only: CMS fallback duplicates them with a language prefix
 // Append the static routes, deduplicated against the CMS entries.
 const seen = new Set(entries.map((e) => String(e.url).replace(/\/+$/, "")));
 const root = String(base).replace(/\/+$/, "");
 for (const route of STATIC_ROUTES) {
 const url = route ? `${root}/${route}` : root;
 if (seen.has(url.replace(/\/+$/, ""))) continue;
 seen.add(url.replace(/\/+$/, ""));
 const blog = BLOGS.find((post) => route === `blog/${post.slug}`); entries.push({ url, lastModified: blog ? new Date(`${blog.updated || blog.date}T00:00:00.000Z`) : SITE_UPDATED });
 }
 // Author page joins the sitemap only after a real name is
 // written in the panel AND its public switch is on.
 try {
 const author = displayAuthor(authorFromPage(await getPageBySlug("author")));
 if (author.isPublic && !seen.has(`${root}/author`)) {
 entries.push({ url: `${root}/author`, lastModified: SITE_UPDATED });
 }
 } catch {}
 return entries;
}
