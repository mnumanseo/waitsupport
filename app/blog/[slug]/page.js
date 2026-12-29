import { Fragment } from "react";
import { META } from "@/lib/meta";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOGS } from "@/lib/blogs";
import { siteUrl } from "@/lib/site-url";
import { ArrowRightIcon } from "@/components/Icons";
import BlogCtaBanner from "@/components/BlogCtaBanner";
import { AuthorByline, AuthorBox } from "@/components/AuthorBits";
import { getPageBySlug } from "@/lib/data";
import { authorFromPage, displayAuthor } from "@/lib/author";

// Author name comes from Admin Panel > Author at request time.
export const dynamic = "force-dynamic";

// Blog CTA banner copy (20 Dec 2026 spec, exact wording). Same banner
// at all three placements in a guide; only heading, line, button text
// and destination change per guide. Every letter and tool is
// free. The school-says-no guide banners, sidebar and bottom CTA
// lead to the SENCO Letter (spec); a secondary in-article link
// points readers who already sent a letter to the Follow-up Letter.
const BANNERS = {
 "what-to-ask-at-a-senco-meeting": { heading: "Prepare your words before the meeting", line: "Build a School Meeting Script with your concerns, your questions and the exact sentences you want to say. Free. No sign-up needed.", buttonText: "Build my meeting script", href: "/evidence-pack-builder#school-meeting-script" },
 "sen-support-without-diagnosis": {
 heading: "Turn this into a letter to your child's school",
 line: "Tick what applies to your child, edit the wording, and download a ready-to-send SENCO Letter. Free. No sign-up needed.",
 buttonText: "Build my SENCO Letter",
 href: "/letter-generator?letter=school#letter-tool",
 },
 "what-to-do-if-school-says-no": {
 heading: "Turn this into a letter to your child's school",
 line: "Tick what applies to your child, edit the wording, and download a ready-to-send SENCO Letter. Free. No sign-up needed.",
 buttonText: "Build my SENCO Letter",
 href: "/letter-generator?letter=school#letter-tool",
 },
 "how-to-request-ehcp-assessment": {
 heading: "Write your EHCP assessment request",
 line: "Tick what applies to your child and build your EHCP Section 36 Request Letter online, ready to edit and download. Free. No sign-up needed.",
 buttonText: "Build my EHCP request letter",
 href: "/letter-generator?letter=ehcp#letter-tool",
 },
 "workplace-reasonable-adjustments": {
 heading: "Ask for adjustments at work, in writing",
 line: "Tick the difficulties that apply, choose the adjustments that would help, and download your letter. Free. No sign-up needed.",
 buttonText: "Build my workplace letter",
 href: "/letter-generator?letter=workplace#letter-tool",
 },
 "access-to-work-adhd-autism-without-diagnosis": {
 heading: "Build your Access to Work wording online",
 line: "Tick the barriers that apply at work and turn them into clear wording for your application. Free. No sign-up needed.",
 buttonText: "Build my Access to Work wording",
 href: "/access-to-work-builder",
 },
 "how-to-keep-an-evidence-diary": {
 heading: "Start your evidence diary",
 line: "Record what happened, what it affected and what helped, then use it in your letters and meetings. Free. No sign-up needed.",
 buttonText: "Open the Evidence Pack Builder",
 href: "/evidence-pack-builder",
 },
};

const BANNER_SETS = { "what-to-ask-at-a-senco-meeting": [
 { heading: "Prepare your words before the meeting", line: "Build a School Meeting Script with your concerns, your questions and the exact sentences you want to say. Free. No sign-up needed.", buttonText: "Build my meeting script", href: "/evidence-pack-builder#school-meeting-script" },
 { heading: "Turn your questions into a meeting script", line: "Put your concerns, examples and questions in order before you go in, then take the script with you. Free. No sign-up needed.", buttonText: "Build my meeting script", href: "/evidence-pack-builder#school-meeting-script" },
 { heading: "Go in with your words ready", line: "Build your School Meeting Script now, with your concerns, your questions and what to say if school says wait. Free. No sign-up needed.", buttonText: "Build my meeting script", href: "/evidence-pack-builder#school-meeting-script" },
] };
const CTA_MARKER = "<!--ws-cta-banner-->";

function headingText(html) {
 return html.replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").trim();
}
function addHeadingIds(bodyHtml) {
 const seen = new Map(); const toc = [];
 const html = bodyHtml.replace(/<h2([^>]*)>([\s\S]*?)<\/h2>/gi, (match, attrs, inner) => {
  const text = headingText(inner); if (!text) return match;
  const existing = attrs.match(/\sid=["']([^"']+)["']/i);
  let id = existing?.[1] || text.toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "section";
  const count = seen.get(id) || 0; seen.set(id, count + 1); if (count) id = `${id}-${count + 1}`;
  toc.push({ id, text });
  return existing ? match : `<h2${attrs} id="${id}">${inner}</h2>`;
 });
 return { html, toc };
}
function TocLinks({ toc }) {
 return <ol className="mt-3 space-y-1">{toc.map((item) => <li key={item.id}><a href={`#${item.id}`} className="block rounded-lg px-2 py-1.5 text-[15px] font-semibold leading-snug text-slate-700 transition-colors hover:bg-[#F4FAF9] hover:text-[#0b7a70]">{item.text}</a></li>)}</ol>;
}

// Split a guide body into the segments between banner placements.
// Guides mark the three placements in lib/blogs.js (after the short
// answer, after the example/template section, before Sources). The
// fallback keeps the same three placements for a future guide that
// has no markers yet, so tables, sidebar and schema are untouched.
function splitGuideBody(bodyHtml) {
 if (bodyHtml.includes(CTA_MARKER)) return bodyHtml.split(CTA_MARKER);
 let html = bodyHtml.replace("</div>", `</div>${CTA_MARKER}`);
 const exampleAt = html.search(/<h2>[^<]*[Ee]xample[^<]*<\/h2>/);
 if (exampleAt !== -1) {
 const nextSection = html.indexOf("<h2>", exampleAt + 10);
 if (nextSection !== -1) {
 html =
 html.slice(0, nextSection) + CTA_MARKER + html.slice(nextSection);
 }
 }
 html = html.replace(
 "<h2>Sources</h2>",
 `${CTA_MARKER}<h2>Sources</h2>`
 );
 return html.split(CTA_MARKER);
}

export function generateStaticParams() {
 return BLOGS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
 const post = BLOGS.find((p) => p.slug === params.slug);
 if (!post) return { title: "Not found | WaitSupport" };
 return {
 title: META[`/blog/${params.slug}`]?.title || post.seoTitle || `${post.title} | WaitSupport`,
 description: META[`/blog/${params.slug}`]?.description || post.metaDescription || post.excerpt, alternates: { canonical: `/blog/${params.slug}` }, openGraph: { title: META[`/blog/${params.slug}`]?.title, description: META[`/blog/${params.slug}`]?.description, url: `https://waitsupport.co.uk/blog/${params.slug}`, siteName: "WaitSupport", locale: "en_GB", type: "article", images: [{ url: "https://waitsupport.co.uk/og-image.png", width: 1200, height: 630 }] }, twitter: { card: "summary_large_image", title: META[`/blog/${params.slug}`]?.title, description: META[`/blog/${params.slug}`]?.description, images: ["https://waitsupport.co.uk/og-image.png"] },
 };
}

export default async function BlogPostPage({ params }) {
 const post = BLOGS.find((p) => p.slug === params.slug);
 if (!post) notFound();
 const related = BLOGS.filter((p) => p.slug !== post.slug);
 const author = displayAuthor(authorFromPage(await getPageBySlug("author").catch(() => null)), params.slug);
 // Every letter and tool is free.
 const CTA = {
 "what-to-ask-at-a-senco-meeting": { text: "The School Meeting Script is free. Build your concerns, questions and exact sentences before the meeting.", href: "/evidence-pack-builder#school-meeting-script", label: "Build my meeting script" },
 "sen-support-without-diagnosis": { text: "The School SENCO Letter is free. Tick what applies to your child, edit the wording, and download it.", href: "/letter-generator?letter=school#letter-tool", label: "Build my SENCO Letter" },
 "how-to-request-ehcp-assessment": { text: "The EHCP Section 36 Request Letter is free. Tick what applies to your child and build your EHCP Section 36 Request Letter online, ready to edit and download.", href: "/letter-generator?letter=ehcp#letter-tool", label: "Build my EHCP Section 36 Request Letter" },
 "workplace-reasonable-adjustments": { text: "The Workplace Reasonable Adjustments Letter is free. Tick the difficulties that apply and download your letter.", href: "/letter-generator?letter=workplace#letter-tool", label: "Build my workplace letter" },
 "what-to-do-if-school-says-no": { text: "The School SENCO Letter is free. Tick what applies to your child, edit the wording, and download it.", href: "/letter-generator?letter=school#letter-tool", label: "Build my SENCO Letter" },
 "how-to-keep-an-evidence-diary": { text: "The Evidence Pack Builder is free. Record what happened, what it affected and what helped, then use it in your letters and meetings.", href: "/evidence-pack-builder", label: "Open the Evidence Pack Builder" },
 "access-to-work-adhd-autism-without-diagnosis": { text: "The Access to Work Builder is free. Tick the barriers that apply at work and turn them into clear wording for your application.", href: "/access-to-work-builder", label: "Build my Access to Work wording" },
 };
 const cta = CTA[post.slug] || CTA["sen-support-without-diagnosis"];
 // Sidebar card follows the guide's audience: the workplace guide
 // points to the workplace letter, never the school SENCO Letter.
 const SIDEBAR = {
 "what-to-ask-at-a-senco-meeting": { heading: "Prepare your words", text: "Build a School Meeting Script with your concerns and questions. Free.", href: "/evidence-pack-builder#school-meeting-script", label: "Build my meeting script" },
 "sen-support-without-diagnosis": { heading: "Start with your letter", text: "Ask the school for SEN support based on need while assessment is still pending. Free.", href: "/letter-generator?letter=school#letter-tool", label: "Build my SENCO Letter" },
 "how-to-request-ehcp-assessment": { heading: "Request an assessment", text: "Build your EHCP Section 36 Request Letter online. Free.", href: "/letter-generator?letter=ehcp#letter-tool", label: "Build my EHCP Section 36 Request Letter" },
 "workplace-reasonable-adjustments": { heading: "Ask for adjustments", text: "Build your Workplace Reasonable Adjustments Letter online. Free.", href: "/letter-generator?letter=workplace#letter-tool", label: "Build my workplace letter" },
 "what-to-do-if-school-says-no": { heading: "Start with your letter", text: "Ask the school for SEN support based on need while assessment is still pending. Free.", href: "/letter-generator?letter=school#letter-tool", label: "Build my SENCO Letter" },
 "how-to-keep-an-evidence-diary": { heading: "Start your diary", text: "Build dated notes of what happened, what it affected and what helped. Free.", href: "/evidence-pack-builder", label: "Open the Evidence Pack Builder" },
 "access-to-work-adhd-autism-without-diagnosis": { heading: "Build your wording", text: "Tick the barriers that apply at work and turn them into clear Access to Work wording. Free.", href: "/access-to-work-builder", label: "Open the Access to Work Builder" },
 };
 const sidebar = SIDEBAR[post.slug] || SIDEBAR["sen-support-without-diagnosis"];
 const banner = BANNERS[post.slug] || BANNERS["sen-support-without-diagnosis"];
 const dbPage = await getPageBySlug(post.slug).catch(() => null);
 const dbBody = dbPage?.sections?.flatMap((section) => section.variables || []).find((v) => v.name === "blog_content")?.value_html;
 const { html: guideHtml, toc } = addHeadingIds(post.slug === "what-to-do-if-school-says-no" ? post.bodyHtml : (dbBody || post.bodyHtml));
 const bodySegments = splitGuideBody(guideHtml);
 const base = siteUrl();
 const faqSection = guideHtml.split(/<h2[^>]*>Frequently asked questions<\/h2>/i)[1] || "";
 const guideFaqs = [...faqSection.matchAll(/<h3[^>]*>(.*?)<\/h3>\s*<p>(.*?)<\/p>/gis)].map(m=>({q:m[1].replace(/<[^>]+>/g,"").trim(),a:m[2].replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim()}));
 const schema = [...(guideFaqs.length ? [{"@context":"https://schema.org","@type":"FAQPage",mainEntity:guideFaqs.map(i=>({"@type":"Question",name:i.q,acceptedAnswer:{"@type":"Answer",text:i.a}}))}] : []),
 {
 "@context": "https://schema.org",
 "@type": "Article",
 headline: post.title,
 description: META[`/blog/${params.slug}`]?.description || post.metaDescription || post.excerpt, alternates: { canonical: `/blog/${params.slug}` }, openGraph: { title: META[`/blog/${params.slug}`]?.title, description: META[`/blog/${params.slug}`]?.description, url: `https://waitsupport.co.uk/blog/${params.slug}`, siteName: "WaitSupport", locale: "en_GB", type: "article", images: [{ url: "https://waitsupport.co.uk/og-image.png", width: 1200, height: 630 }] }, twitter: { card: "summary_large_image", title: META[`/blog/${params.slug}`]?.title, description: META[`/blog/${params.slug}`]?.description, images: ["https://waitsupport.co.uk/og-image.png"] },
 author: author.isPublic ? { "@type": "Person", name: author.name } : { "@type": "Organization", name: "WaitSupport editorial team" },
 publisher: { "@type": "Organization", name: "WaitSupport", logo: `${base}/favicon.svg` }, inLanguage: "en-GB",
 datePublished: post.date,
 dateModified: post.updated || post.date,
 mainEntityOfPage: `${base}/blog/${post.slug}`,
 },
 {
 "@context": "https://schema.org",
 "@type": "BreadcrumbList",
 itemListElement: [
 { "@type": "ListItem", position: 1, name: "Home", item: base },
 { "@type": "ListItem", position: 2, name: "Guides", item: `${base}/blog` },
 { "@type": "ListItem", position: 3, name: post.title, item: `${base}/blog/${post.slug}` },
 ],
 },
 ];
 return (
 <main className="ws-container">
 <script
 type="application/ld+json"
 dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
 />
 <section className="ws-section">
 {/* One aligned article column: back link, article, CTA and
 related guides all share the same width and left edge. */}
 <div className="mx-auto grid w-full max-w-[1114px] gap-10 lg:grid-cols-[minmax(0,760px)_300px] lg:gap-[54px]">
 <div className="min-w-0">
 <Link
 href="/blog"
 className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#0b7a70] hover:underline hover:underline-offset-4"
 >
 <span aria-hidden="true">←</span> All guides
 </Link>

 {/* No featured image, clean article design (Approved Design v1). */}
 <article className="ws-card mt-5 p-6 sm:p-10">
 <p className="text-xs font-bold uppercase tracking-wider text-[#0E9488]">
 Guide · Last reviewed {new Date((post.updated||post.date)+"T00:00:00Z").toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"})} · {post.readMinutes} min read
 {post.jurisdiction ? ` · ${post.jurisdiction}` : ""}
 </p>
 <h1 className="mt-3 text-[32px] font-bold leading-[1.15] tracking-tight text-[#0C2D4D] sm:text-[40px]">
 {post.title}
 </h1>
 <AuthorByline author={author} reviewed={new Date((post.updated||post.date)+"T00:00:00Z").toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"})} />
 <p className="ws-lead mt-4">{post.excerpt}</p>
 {/* Guide body with the CTA banner at its three marked
 placements: after the short answer, after the
 example/template section, and before Sources. */}
 <div className="mt-6">
 {bodySegments.map((segment, index) => (
 <Fragment key={index}>
 <div
 className="content-html"
 dangerouslySetInnerHTML={{ __html: segment }}
 />
 {index === 0 && toc.length > 0 && (
 <details className="ws-card my-6 rounded-[20px] p-5 lg:hidden">
 <summary className="cursor-pointer text-lg font-bold text-[#0C2D4D]">On this page</summary>
 <TocLinks toc={toc} />
 </details>
 )}
 {index < bodySegments.length - 1 && (
 <BlogCtaBanner {...(BANNER_SETS[post.slug]?.[index] || banner)} />
 )}
 </Fragment>
 ))}
 </div>
 {/* AdSense slot, add your publisher code here after organic proof.
 AdSense only ever belongs on blog/guide pages like this one,
 never on the Letter Generator. No live ad code yet. */}
 <AuthorBox author={author} slug={post.slug} reviewed={new Date((post.updated||post.date)+"T00:00:00Z").toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"})} />
 </article>

 <div className="ws-card mt-6 p-6 text-center sm:p-8">
 <h2 className="ws-h2">Ask for support while you wait</h2>
 <p className="ws-lead mx-auto mt-3 max-w-xl">
{cta.text}
 </p>
 <Link
 href={cta.href}
 className="ws-btn ws-btn-primary mt-6"
 >
 {cta.label}
 <ArrowRightIcon className="h-5 w-5" />
 </Link>
 </div>

 </div>

 {/* Demo Approved Design v1 right sidebar widget: 3 sticky
 cards, stacks below the article on mobile. */}
 <aside aria-label="Guide sidebar" className="h-full"><div className="space-y-4 lg:sticky lg:top-[102px] lg:max-h-[calc(100vh-122px)] lg:overflow-y-auto lg:pr-1">
 {toc.length > 0 && <nav aria-label="On this page" className="ws-card hidden rounded-[20px] p-6 lg:block"><h2 className="text-lg font-bold text-[#0C2D4D]">On this page</h2><TocLinks toc={toc} /></nav>}
 <div className="rounded-[20px] bg-[#0C2D4D] p-6 shadow-sm">
 <h2 className="text-lg font-bold text-white">{sidebar.heading}</h2>
 <p className="mt-2 text-[15px] leading-relaxed text-[#c9d9e6]">
 {sidebar.text}
 </p>
 <Link
 href={sidebar.href}
 className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-bold text-[#0C2D4D] transition-colors duration-150 hover:bg-[#D9F2EE]"
 >
 {sidebar.label}
 <ArrowRightIcon className="h-4 w-4" />
 </Link>
 </div>
 <div className="ws-card rounded-[20px] p-6">
 <h2 className="text-lg font-bold text-[#0C2D4D]">More guides</h2>
 <ul className="mt-3 space-y-1">
 {related.map((item) => (
 <li key={item.slug}>
 <Link
 href={`/blog/${item.slug}`}
 className="group flex items-start justify-between gap-3 rounded-lg px-2 py-2 text-[15px] font-semibold text-slate-800 transition-colors duration-150 hover:bg-[#F4FAF9] hover:text-[#0b7a70]"
 >
 <span>{item.title}</span>
 <ArrowRightIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#0E9488] transition-transform group-hover:translate-x-0.5" />
 </Link>
 </li>
 ))}
 </ul>
 </div>
 <div className="ws-card rounded-[20px] p-6">
 <h2 className="text-lg font-bold text-[#0C2D4D]">Free help</h2>
 {post.slug === "workplace-reasonable-adjustments" ||
 post.slug === "access-to-work-adhd-autism-without-diagnosis" ? (
 <p className="mt-2 text-[15px] leading-relaxed text-slate-600">
 <a
 href="https://www.acas.org.uk/"
 target="_blank"
 rel="noopener noreferrer"
 className="font-semibold text-[#0b7a70] underline decoration-[#0E9488]/40 underline-offset-2 hover:decoration-[#0E9488]"
 >
 Acas
 </a>{" "}
 gives free advice about work and employment rights.{" "}
 <a
 href="https://www.scope.org.uk/"
 target="_blank"
 rel="noopener noreferrer"
 className="font-semibold text-[#0b7a70] underline decoration-[#0E9488]/40 underline-offset-2 hover:decoration-[#0E9488]"
 >
 Scope
 </a>{" "}
 gives free disability information and support.
 </p>
 ) : (
 <p className="mt-2 text-[15px] leading-relaxed text-slate-600">
 <a
 href="https://councilfordisabledchildren.org.uk/node/667"
 target="_blank"
 rel="noopener noreferrer"
 className="font-semibold text-[#0b7a70] underline decoration-[#0E9488]/40 underline-offset-2 hover:decoration-[#0E9488]"
 >
 SENDIASS
 </a>{" "}
 gives local SEN information, advice and support.{" "}
 <a
 href="https://www.ipsea.org.uk/pages/category/what-we-do"
 target="_blank"
 rel="noopener noreferrer"
 className="font-semibold text-[#0b7a70] underline decoration-[#0E9488]/40 underline-offset-2 hover:decoration-[#0E9488]"
 >
 IPSEA
 </a>{" "}
 gives free legal advice about SEN.
 </p>
 )}
 </div>
 </div></aside>
 </div>
 </section>
 </main>
 );
}
