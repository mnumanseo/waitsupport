import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOGS } from "@/lib/blogs";
import { ArrowRightIcon } from "@/components/Icons";

export function generateStaticParams() {
  return BLOGS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const post = BLOGS.find((p) => p.slug === params.slug);
  if (!post) return { title: "Not found — WaitSupport" };
  return {
    title: `${post.title} — WaitSupport`,
    description: post.excerpt,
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
  const CTA = {
    "sen-support-without-diagnosis": { text: "Your first School SENCO letter is free, in exchange for an email address.", href: "/letter-generator?letter=school", label: "Create my free SENCO letter" },
    "how-to-request-ehcp-assessment": { text: "The EHCP request letter is in the Support Pack. Start with the free School SENCO letter first if you have not sent one yet.", href: "/letter-generator?letter=ehcp", label: "Preview the EHCP request letter" },
    "workplace-reasonable-adjustments": { text: "The Workplace Reasonable Adjustments letter is in the Support Pack — preview it in the generator.", href: "/letter-generator?letter=workplace", label: "Preview the Workplace letter" },
    "what-to-do-if-school-says-no": { text: "The Follow-up / Escalation letter is in the Support Pack — preview it in the generator.", href: "/letter-generator?letter=followup", label: "Preview the Follow-up letter" },
    "how-to-keep-an-evidence-diary": { text: "The Evidence Diary is in the Support Pack. You can preview the Evidence Pack Builder now.", href: "/evidence-pack-builder", label: "Preview the Evidence Pack Builder" },
  };
  const cta = CTA[post.slug] || CTA["sen-support-without-diagnosis"];
  return (
    <main className="ws-container">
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
            </p>
            <h1 className="mt-3 text-[32px] font-bold leading-[1.15] tracking-tight text-[#0C2D4D] sm:text-[40px]">
              {post.title}
            </h1>
            <p className="ws-lead mt-4">{post.excerpt}</p>
            <div
              className="content-html mt-6"
              dangerouslySetInnerHTML={{ __html: post.bodyHtml }}
            />
            {/* AdSense slot — add your publisher code here after organic proof.
                AdSense only ever belongs on blog/guide pages like this one,
                never on the letter generator. No live ad code yet. */}
            <p className="ws-notice mt-8">
              This guide is general information, not legal or medical advice. A
              letter strengthens a request — it is allowed, never a
              requirement, and never a guarantee of support.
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
              <h2 className="text-lg font-bold text-white">Start with the free letter</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-[#c9d9e6]">
                Ask the school for SEN support based on need while assessment is still pending.
              </p>
              <Link
                href="/letter-generator?letter=school"
                className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-bold text-[#0C2D4D] transition-colors duration-150 hover:bg-[#D9F2EE]"
              >
                Create free SENCO letter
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
