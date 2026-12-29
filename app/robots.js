import { headers } from "next/headers";
export const dynamic = "force-dynamic";
export default function robots() {
 const host = headers().get("host") || "";
 if (host.includes("waitsupport-omega.vercel.app")) return { rules: [{ userAgent: "*", allow: "/" }] };
 return { rules: [{ userAgent: "*", allow: "/", disallow: "/admin/" }], sitemap: "https://waitsupport.co.uk/sitemap.xml" };
}

// staging robots allow crawl, noindex header blocks indexing

// staging restore
