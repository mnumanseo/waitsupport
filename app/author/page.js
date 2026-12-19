import Link from "next/link";
import { BLOGS } from "../../lib/blogs";
import { getPageBySlug } from "../../lib/data";
import { authorFromPage, displayAuthor } from "../../lib/author";

// Author profile placeholder. NOT public yet: noindex, not in the
// sitemap, and nothing on the site links here. Name, optional role,
// initials and bio are editable in Admin Panel > Author; until a
// name is written there, placeholder text is shown. The guide
// byline keeps pointing to About until the name is final.
export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const author = displayAuthor(authorFromPage(await getPageBySlug("author").catch(() => null)));
  return {
    title: author.realName ? `${author.name} — WaitSupport` : "[Author name] — WaitSupport",
    description: "",
    // noindex until the panel public switch is on with a real name.
    ...(author.isPublic
      ? {}
      : { robots: { index: false, follow: false, googleBot: { index: false, follow: false } } }),
  };
}

export default async function AuthorPage() {
  const page = await getPageBySlug("author").catch(() => null);
  const author = authorFromPage(page);
  const bios = [author.author_bio_1, author.author_bio_2, author.author_bio_3].filter(Boolean);

  return (
    <main className="ws-container">
      <section className="ws-section">
        <article className="ws-card content-html" style={{ maxWidth: "52rem", marginInline: "auto" }}>
          <span
            aria-hidden="true"
            className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#0C2D4D] text-lg font-bold tracking-wide text-white ring-2 ring-[#0E9488]/30"
          >
            {author.author_initials}
          </span>
          <h1 className="ws-h1" style={{ marginTop: "1rem" }}>{author.author_name}</h1>
          {author.author_role ? <p className="ws-lead">{author.author_role}</p> : null}
          {bios.map((bio, i) => (
            <p key={i}>{bio}</p>
          ))}

          <h2 id="how-we-write-and-review-our-guides">How we write and review our guides</h2>
          <p>
            Our guides are written in plain English. We check the law and guidance against
            official and trusted sources, including GOV.UK, the SEND Code of Practice, Acas
            and Scope, and each guide shows its last reviewed date — the current guides were
            last reviewed on 20 December 2026.
          </p>
          <p>
            When the law or guidance changes, we update the affected guides and letters and
            change the review date. Our guides are general information, not legal or medical
            advice.
          </p>

          <h2>Guides</h2>
          <ul>
            {BLOGS.map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </li>
            ))}
          </ul>
        </article>
      </section>
    </main>
  );
}
