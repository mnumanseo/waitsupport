import { Fragment } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOGS } from "@/lib/blogs";
import { siteUrl } from "@/lib/site-url";
import { ArrowRightIcon } from "@/components/Icons";
import BlogCtaBanner from "@/components/BlogCtaBanner";

// Blog CTA banner copy (20 Dec 2026 spec, exact wording). Same banner
// at all three placements in a guide; only heading, line, button text
// and destination change per guide. No price in the banner: every
// letter and tool is free during the launch period, behind the email
// gate. The school-says-no guide banners, sidebar and bottom CTA
// lead to the SENCO letter (spec); a secondary in-article link
// points readers who already sent a letter to the Follow-up letter.
const BANNERS = {
  "sen-support-without-diagnosis": {
    heading: "Turn this into a letter to your child's school",
    line: "Tick what applies to your child, edit the wording, and download a ready-to-send SENCO letter. Free during our launch period — enter your email and tick consent to download.",
    buttonText: "Build my SENCO letter",
    href: "/letter-generator?letter=school",
  },
  "what-to-do-if-school-says-no": {
    heading: "Turn this into a letter to your child's school",
    line: "Tick what applies to your child, edit the wording, and download a ready-to-send SENCO letter. Free during our launch period — enter your email and tick consent to download.",
    buttonText: "Build my SENCO letter",
    href: "/letter-generator?letter=school",
  },
  "how-to-request-ehcp-assessment": {
    heading: "Write your EHCP assessment request",
    line: "Tick what applies to your child and build your section 36 request letter online, ready to edit and download. Free during our launch period — enter your email and tick consent to download.",
    buttonText: "Build my EHCP request letter",
    href: "/letter-generator?letter=ehcp",
  },
  "workplace-reasonable-adjustments": {
    heading: "Ask for adjustments at work, in writing",
    line: "Tick the difficulties that apply, choose the adjustments that would help, and download your letter. Free during our launch period — enter your email and tick consent to download.",
    buttonText: "Build my workplace letter",
    href: "/letter-generator?letter=workplace",
  },
  "access-to-work-adhd-autism-without-diagnosis": {
    heading: "Build your Access to Work wording online",
    line: "Tick the barriers that apply at work and turn them into clear wording for your application. Free during our launch period — enter your email and tick consent to download. The words you type into your wording stay in your browser and are not stored by WaitSupport.",
    buttonText: "Build my Access to Work wording",
    href: "/access-to-work-builder",
  },
  "how-to-keep-an-evidence-diary": {
    heading: "Start your evidence diary",
    line: "Record what happened, what it affected and what helped — then use it in your letters and meetings. Free during our launch period — enter your email and tick consent to download.",
    buttonText: "Open the Evidence Pack Builder",
    href: "/evidence-pack-builder",
  },
};

const CTA_MARKER = "<!--ws-cta-banner-->";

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
  if (!post) return { title: "Not found — WaitSupport" };
  return {
    title: post.seoTitle || `${post.title} — WaitSupport`,
    description: post.metaDescription || post.excerpt,
  };
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function BlogPostPage({ params }) {
  const post = BLOGS.find((p) => p.slug === params.slug);
  if (!post) notFound();
  const related = BLOGS.filter((p) => p.slug !== post.slug);
  // Free launch: every letter and tool is free for a limited period,
  // behind the email gate. No price and no locked wording.
  const CTA = {
    "sen-support-without-diagnosis": { text: "The School SENCO letter is free during the launch period, in exchange for an email address. Tick what applies to your child, edit the wording, and download it.", href: "/letter-generator?letter=school", label: "Build my SENCO letter" },
    "how-to-request-ehcp-assessment": { text: "The EHCP request letter is free during the launch period, in exchange for an email address. Tick what applies to your child and build your section 36 request letter online, ready to edit and download.", href: "/letter-generator?letter=ehcp", label: "Build my EHCP request letter" },
    "workplace-reasonable-adjustments": { text: "The Workplace Reasonable Adjustments letter is free during the launch period, in exchange for an email address. Tick the difficulties that apply and download your letter.", href: "/letter-generator?letter=workplace", label: "Build my workplace letter" },
    "what-to-do-if-school-says-no": { text: "The School SENCO letter is free during the launch period, in exchange for an email address. Tick what applies to your child, edit the wording, and download it.", href: "/letter-generator?letter=school", label: "Build my SENCO letter" },
    "how-to-keep-an-evidence-diary": { text: "The Evidence Pack Builder is free during the launch period. Record what happened, what it affected and what helped, then use it in your letters and meetings.", href: "/evidence-pack-builder", label: "Open the Evidence Pack Builder" },
    "access-to-work-adhd-autism-without-diagnosis": { text: "The Access to Work wording builder is free during the launch period, in exchange for an email address. Tick the barriers that apply at work and turn them into clear wording for your application.", href: "/access-to-work-builder", label: "Build my Access to Work wording" },
  };
  const cta = CTA[post.slug] || CTA["sen-support-without-diagnosis"];
  // Sidebar card follows the guide's audience: the workplace guide
  // points to the workplace letter, never the school SENCO letter.
  const SIDEBAR = {
    "sen-support-without-diagnosis": { heading: "Start with your letter", text: "Ask the school for SEN support based on need while assessment is still pending. Free during the launch period.", href: "/letter-generator?letter=school", label: "Build my SENCO letter" },
    "how-to-request-ehcp-assessment": { heading: "Request an assessment", text: "Build your section 36 EHCP request letter online. Free during the launch period.", href: "/letter-generator?letter=ehcp", label: "Build my EHCP letter" },
    "workplace-reasonable-adjustments": { heading: "Ask for adjustments", text: "Build your Workplace Reasonable Adjustments letter online. Free during the launch period.", href: "/letter-generator?letter=workplace", label: "Build my workplace letter" },
    "what-to-do-if-school-says-no": { heading: "Start with your letter", text: "Ask the school for SEN support based on need while assessment is still pending. Free during the launch period.", href: "/letter-generator?letter=school", label: "Build my SENCO letter" },
    "how-to-keep-an-evidence-diary": { heading: "Start your diary", text: "Build dated notes of what happened, what it affected and what helped. Free during the launch period.", href: "/evidence-pack-builder", label: "Open the Evidence Pack Builder" },
    "access-to-work-adhd-autism-without-diagnosis": { heading: "Build your wording", text: "Tick the barriers that apply at work and turn them into clear Access to Work wording. Free during the launch period.", href: "/access-to-work-builder", label: "Build my Access to Work wording" },
  };
  const sidebar = SIDEBAR[post.slug] || SIDEBAR["sen-support-without-diagnosis"];
  const banner = BANNERS[post.slug] || BANNERS["sen-support-without-diagnosis"];
  const bodySegments = splitGuideBody(post.bodyHtml);
  const base = siteUrl();
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: post.title,
      description: post.metaDescription || post.excerpt,
      author: { "@type": "Organization", name: "WaitSupport editorial team" },
      publisher: { "@type": "Organization", name: "WaitSupport" },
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

          {/* No featured image — clean article design (Approved Design v1). */}
          <article className="ws-card mt-5 p-6 sm:p-10">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0E9488]">
              Guide · {formatDate(post.date)} · {post.readMinutes} min read
              {post.jurisdiction ? ` · ${post.jurisdiction}` : ""}
            </p>
            <h1 className="mt-3 text-[32px] font-bold leading-[1.15] tracking-tight text-[#0C2D4D] sm:text-[40px]">
              {post.title}
            </h1>
            <p className="mt-4 flex items-center gap-2.5 text-sm text-slate-500">
              <span
                aria-hidden="true"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0C2D4D] text-xs font-bold tracking-wide text-white ring-2 ring-[#0E9488]/30"
              >
                WS
              </span>
              <span>
                By the{" "}
                <Link
                  href="/about-us#how-we-write-and-review-our-guides"
                  className="font-semibold text-[#0b7a70] underline decoration-[#0E9488]/40 underline-offset-2 hover:decoration-[#0E9488]"
                >
                  WaitSupport editorial team
                </Link>{" "}
                · Last reviewed 20 December 2026
              </span>
            </p>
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
                  {index < bodySegments.length - 1 && (
                    <BlogCtaBanner {...banner} />
                  )}
                </Fragment>
              ))}
            </div>
            {/* AdSense slot — add your publisher code here after organic proof.
                AdSense only ever belongs on blog/guide pages like this one,
                never on the letter generator. No live ad code yet. */}
            <p className="ws-notice mt-8">
              This guide is general information, not legal or medical advice. A
              letter strengthens a request by making it clear, specific, and
              written down.
            </p>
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
          <aside aria-label="Guide sidebar" className="space-y-4 self-start lg:sticky lg:top-[102px]">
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
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
