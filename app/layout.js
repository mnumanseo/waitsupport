import "./globals.css";
import { headers } from "next/headers";
import { Lora, Open_Sans } from "next/font/google";
import { fullCodeForShort } from "@/lib/languages";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { siteUrl } from "@/lib/site-url";

// Open Sans: self-hosted at build time by next/font, so no Google
// Fonts request happens at runtime.
const lora = Lora({
 subsets: ["latin"],
 weight: ["400", "500", "600", "700"],
 display: "swap",
 variable: "--font-lora",
});

const openSans = Open_Sans({
 subsets: ["latin"],
 weight: ["400", "500", "600", "700"],
 display: "swap",
});

// force-dynamic: this layout reads the x-lang request header (set by
// middleware for language-prefixed URLs), so it must render per
// request. That is what keeps the admin panel's language-header
// behaviour working, see middleware.js.
export const dynamic = "force-dynamic";

export const metadata = {
 title: "WaitSupport: Support First",
 description:
 "Support letters while you wait for an autism or ADHD assessment. Support based on need, not diagnosis. Every letter and tool is free.",
 // Canonical/OG base: real NEXT_PUBLIC_SITE_URL when set, otherwise
 // the live Vercel address, never a placeholder (see lib/site-url.js).
 metadataBase: new URL(siteUrl()),
 // No alternates.canonical here on purpose: Next.js inherits layout
 // metadata into every child page, so a canonical set here would
 // point every page at one URL. Each page sets its own relative
 // canonical instead, e.g. alternates: { canonical: "/privacy-policy" },
 // which Next.js resolves against metadataBase above. CMS pages
 // already do this through pageMetadata() in lib/languages.js.
 icons: { icon: "/favicon.svg", apple: "/apple-icon.svg" },
};

// <html lang> follows the page language: middleware marks prefixed
// requests with x-lang (short code, e.g. "es"); no prefix = English.
// WaitSupport is a UK site, so unprefixed English is en-GB.
export default function RootLayout({ children }) {
 const short = headers().get("x-lang") || "en";
 const lang = short === "en" ? "en-GB" : fullCodeForShort(short);
 const isStaging = (headers().get("host") || "").includes("waitsupport-omega.vercel.app");
 return (
 <html lang={lang}>
 <head>
 {isStaging && <meta name="robots" content="noindex, nofollow" />}
 {!isStaging && <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-W25JZJR6"></script>}
 {!isStaging && <script dangerouslySetInnerHTML={{ __html: "window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date());" }} />}
 </head>
 <body className={`${openSans.className} ${lora.variable} min-h-screen bg-[#FAF7F2] text-slate-800 antialiased`}>
 {!isStaging && <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-W25JZJR6" height="0" width="0" style={{ display: "none", visibility: "hidden" }}></iframe></noscript>}
 <SiteHeader />
 {children}
 <SiteFooter />
 </body>
 </html>
 );
}
