export const dynamic = "force-dynamic";

// The site is noindex for now (see robots in app/layout.js), so no
// sitemap line is advertised here yet. Crawling stays allowed so
// search engines can read the noindex tag. Add the sitemap line
// back when the site goes indexable:
// sitemap: `${siteUrl()}/sitemap.xml` (import siteUrl from
// "@/lib/site-url").
export default function robots() {
 return {
 rules: [{ userAgent: "*", allow: "/", disallow: "/admin/" }],
 };
}
