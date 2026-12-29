import { siteUrl } from "@/lib/site-url";
import { breadcrumb } from "@/lib/schema";
import Link from "next/link";
import { BLOGS } from "@/lib/blogs";
import { ArrowRightIcon, LogoMark, MailIcon } from "@/components/Icons";
import { AuthorChip } from "@/components/AuthorBits";
import { getPageBySlug } from "@/lib/data";
import { authorFromPage, displayAuthor } from "@/lib/author";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
 const page = await getPageBySlug("blog").catch(() => null);
 return { alternates: { canonical: "/blog" }, title: "ADHD and Autism Support Guides While You Wait | WaitSupport", description: "Plain English guides for ADHD and autism support at school and work while you wait for assessment, with free letters and tools you can use straight away.", openGraph: { title: "ADHD and Autism Support Guides While You Wait | WaitSupport", description: "Plain English guides for ADHD and autism support at school and work while you wait for assessment, with free letters and tools you can use straight away.", url: "https://waitsupport.co.uk/blog", siteName: "WaitSupport", locale: "en_GB", type: "website", images: [{ url: "https://waitsupport.co.uk/og-image.png", width: 1200, height: 630 }] }, twitter: { card: "summary_large_image", title: "ADHD and Autism Support Guides While You Wait | WaitSupport", description: "Plain English guides for ADHD and autism support at school and work while you wait for assessment, with free letters and tools you can use straight away.", images: ["https://waitsupport.co.uk/og-image.png"] } };
}
function plain(html, fallback) { const text = String(html || "").replace(/<[^>]*>/g, "").trim(); return text || fallback; }

export default async function BlogListPage() {
 // Approved Design v1: the first guide is the large featured panel at
 // the top of the Guides page; the remaining guides sit in the card
 // grid below it (featured guide is not duplicated in the grid).
 const author = displayAuthor(authorFromPage(await getPageBySlug("author").catch(() => null)));
 const indexPage = await getPageBySlug("blog").catch(() => null);
 const vars = Object.fromEntries((indexPage?.sections || []).flatMap((section) => section.variables || []).map((v) => [v.name, v.value_html]));
 const featured =
 BLOGS.find((post) => post.slug === "sen-support-without-diagnosis") ||
 BLOGS[0];
 const rest = BLOGS.filter((post) => post.slug !== featured.slug);
 // Audience sections: parents first, then adults at work. The featured
 // guide stays in its panel above and is not duplicated in the cards.
 const parentGuides = rest.filter((post) => post.audience !== "adults");
 const adultGuides = rest.filter((post) => post.audience === "adults");

 const guideCard = (post) => (
 <Link
 key={post.slug}
 href={`/blog/${post.slug}`}
 className="ws-card group flex h-full flex-col transition duration-150 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(12,45,77,0.12)]"
 >
 <span className="text-xs font-bold uppercase tracking-wider text-[#0E9488]">
 Guide · {post.readMinutes} min read
 {post.jurisdiction ? ` · ${post.jurisdiction}` : ""}
 </span>
 <span className="ws-h3 mt-2">{post.title}</span>
 <span className="ws-muted mt-2">{post.excerpt}</span>
 <span className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
 <span className="flex min-w-0 flex-col gap-1.5">
 <AuthorChip author={author} />
 <span className="text-sm text-slate-500">Last reviewed {new Date((post.updated||post.date)+"T00:00:00Z").toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"})}</span>
 </span>
 <span className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#0b7a70]">
 Read this guide
 <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
 </span>
 </span>
 </Link>
 );

 return (
 <main className="ws-container">
 <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([{"@context":"https://schema.org","@type":"CollectionPage",name:"Guides",url:`${siteUrl()}/blog`,inLanguage:"en-GB"}, breadcrumb("Guides","/blog"), {"@context":"https://schema.org","@type":"ItemList",itemListElement:[featured,...parentGuides,...adultGuides].map((post,i)=>({"@type":"ListItem",position:i+1,name:post.title,url:`${siteUrl()}/blog/${post.slug}`}))}]) }} />
 <section className="ws-section">
 <p className="ws-eyebrow">{plain(vars.eyebrow, "Guides")}</p>
 <h1 className="ws-h1 mt-3">{plain(vars.hero_heading, "Guides for while you wait")}</h1>
 <p className="ws-lead mt-4 max-w-2xl">
{plain(vars.hero_intro, "Plain-English guides for while you wait for an autism or ADHD assessment. General information, not legal or medical advice.")}
 </p>

 {/* Featured guide, Approved Design v1 designed panel, no
 featured image/photo. */}
 <article className="ws-featured-guide mt-10 grid overflow-hidden rounded-[28px] shadow-[0_16px_40px_rgba(12,45,77,0.16)] lg:grid-cols-2">
 <div className="flex flex-col justify-center bg-[#0C2D4D] p-8 sm:p-12">
 <span className="inline-flex w-fit items-center rounded-full bg-[#D9F2EE] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0b7a70]">
 Start here · For parents · {featured.jurisdiction} · Last
 reviewed 20 December 2026 · {featured.readMinutes} min read
 </span>
 <h2 className="mt-6 font-serif text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl">
 <Link href={`/blog/${featured.slug}`}>{featured.title}</Link>
 </h2>
 <p className="mt-5 max-w-lg text-lg leading-relaxed text-slate-200">
 {featured.excerpt}
 </p>
 <span className="mt-5 flex items-center gap-2 text-sm text-slate-200">
 <span aria-hidden="true" className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-[10px] font-bold tracking-wide text-[#0C2D4D]">{author.initials === "WS" ? <img src="/favicon.svg" alt="" className="h-5 w-5" /> : author.initials}</span>
 <span className="font-medium">{author.name}</span>
 </span>
 <Link
 href={`/blog/${featured.slug}`}
 className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 text-[15px] font-bold text-[#0C2D4D] transition-colors duration-150 hover:bg-[#D9F2EE]"
 >
 Read the guide
 <ArrowRightIcon className="h-4 w-4" />
 </Link>
 </div>

 <div className="flex items-center bg-[linear-gradient(140deg,#17A398_0%,#0E9488_42%,#0B5563_78%,#0C2D4D_130%)] p-8 sm:p-12">
 <div className="mx-auto flex w-full max-w-md flex-col items-start gap-5 rounded-3xl bg-[#F4FAF9] p-7 shadow-[0_16px_36px_rgba(12,45,77,0.22)] sm:p-8">
 <span className="ws-icon-badge">
 <MailIcon className="h-6 w-6" />
 </span>
 <span className="inline-flex items-center rounded-full bg-[#0E9488] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white">
 Needs-led
 </span>
 <p className="font-serif text-[26px] font-bold leading-snug text-[#0C2D4D]">
 Support should be based on need, not a diagnosis.
 </p>
 <p className="mt-3 leading-relaxed text-slate-600">
 What that means in school, and what to ask for first.
 </p>
 </div>
 </div>
 </article>

 {/* Remaining guide cards, same design as the homepage guides,
 no featured images (Approved Design v1), grouped by audience
 with a jurisdiction tag on each card. */}
 <h2 className="ws-h2 mt-12">For parents</h2>
 <p className="ws-muted mt-2 max-w-2xl">
 School and EHCP guides for parents in England, while your child
 waits for assessment.
 </p>
 <div className="ws-grid-3 mt-6">{parentGuides.map(guideCard)}</div>

 <h2 className="ws-h2 mt-12">For adults at work</h2>
 <p className="ws-muted mt-2 max-w-2xl">
 Workplace guides for adults waiting for assessment, covering
 England, Scotland and Wales.
 </p>
 <div className="ws-grid-3 mt-6">{adultGuides.map(guideCard)}</div>

 <div className="ws-card mt-10 p-6 text-center sm:p-8">
 <h2 className="ws-h2">Need to ask for support now?</h2>
 <p className="ws-lead mx-auto mt-3 max-w-xl">
 Free. No sign-up needed. Support
 is based on need, not a diagnosis.
 </p>
 <Link
 href="/letter-generator?letter=school#letter-tool"
 className="ws-btn ws-btn-primary mt-6"
 >
 Get my free School SENCO Letter
 <ArrowRightIcon className="h-5 w-5" />
 </Link>
 </div>
 </section>
 </main>
 );
}
