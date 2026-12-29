import { headers } from "next/headers";
export const dynamic = "force-dynamic";
export default function robots() {
 const host = headers().get("host") || "";
 if (host.includes("waitsupport-omega.vercel.app")) return { rules: [{ userAgent: "*", disallow: "/" }] };
 return { rules: [{ userAgent: "*", allow: "/", disallow: "/admin/" }], sitemap: "https://waitsupport.co.uk/sitemap.xml" };
}
