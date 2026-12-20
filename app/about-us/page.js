import Link from "next/link";
import { siteUrl } from "../../lib/site-url";

export const metadata = {
  title: "About Us — WaitSupport",
  description:
    "WaitSupport helps parents and adults waiting for an NHS autism or ADHD assessment get support based on need, not diagnosis. Every letter and tool is free for a limited launch period. Support First.",
};

export default function AboutUsPage() {
  const base = siteUrl();
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "WaitSupport",
      slogan: "Support First",
      url: base,
      description:
        "Support letters while you wait for an autism or ADHD assessment. School and EHCP content covers England; workplace content covers England, Scotland and Wales.",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: base },
        { "@type": "ListItem", position: 2, name: "About WaitSupport", item: `${base}/about-us` },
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
      <article className="ws-card content-html" style={{ maxWidth: "52rem", marginInline: "auto" }}>
        <p className="ws-eyebrow">About WaitSupport</p>
        <h1 className="ws-h1">About WaitSupport</h1>
        <p>
          WaitSupport helps people waiting for an autism or ADHD assessment get support now, instead
          of waiting for a diagnosis first. We make plain-English support letters and simple tools
          that help you ask a school, an employer, or a Local Authority for the help you need.
        </p>
        <p>
          Our tagline is <strong>Support First</strong>. It means what it says: support should come
          first, and a diagnosis should not decide whether support can start.
        </p>

        <h2>Support based on need, not diagnosis</h2>
        <p>
          In England, SEN support in school should be based on need, not a diagnosis, and small
          changes at work can help now too — our{" "}
          <Link href="/blog/sen-support-without-diagnosis">SEN Support for ADHD and Autism Without a Diagnosis</Link> explains the school
          side in full. SEN law is different in Scotland, Wales and Northern Ireland; workplace
          content covers England, Scotland and Wales under the Equality Act 2010.
        </p>
        <p>
          The{" "}
          <a
            href="https://www.gov.uk/government/collections/independent-review-into-mental-health-conditions-adhd-and-autism"
            target="_blank"
            rel="noopener noreferrer"
          >
            Fonagy Review
          </a>
          , published on 9 October 2026, made the same point: children, young
          people and adults should get support based on their needs while they wait, rather than
          waiting for an assessment to finish before anything changes.
        </p>

        <h2>Who runs WaitSupport</h2>
        <p>
          WaitSupport is a small, independent website — not part of the NHS, and not affiliated
          with it. It makes plain-English, template-based support letters and simple tools for
          people on a long wait for an autism or ADHD assessment. The letters follow fixed
          templates with fixed legal wording; nothing is written by AI, and there is no chatbot.
        </p>
        <p>
          Content is reviewed against the current law and guidance, and each guide shows its last
          reviewed date. When the law or guidance changes, the affected pages and letters are
          updated. WaitSupport gives general information, not legal or medical advice.
        </p>

        <h2 id="how-we-write-and-review-our-guides">How we write and review our guides</h2>
        <p>
          Our guides are written by the WaitSupport editorial team in plain English. We check
          the law and guidance against official and trusted sources, including GOV.UK, the SEND
          Code of Practice, Acas and Scope, and each guide shows its last reviewed date — the
          current guides were last reviewed on 20 December 2026.
        </p>
        <p>
          When the law or guidance changes, we update the affected guides and letters and change
          the review date. Our guides are general information, not legal or medical advice.
        </p>

        <h2>Who WaitSupport is for</h2>
        <p>WaitSupport is for:</p>
        <ul>
          <li>
            Parents of children and young people on a long NHS waiting list for an autism or ADHD
            assessment.
          </li>
          <li>
            Adults on a long NHS waiting list for an autism or ADHD assessment, including people
            who need support at work.
          </li>
          <li>
            People who cannot afford a private assessment, or who are blocked on Right to Choose.
          </li>
        </ul>
        <p>
          If you are waiting and you need help now — at school, at work, or with an EHC needs
          assessment — this site is for you.
        </p>

        <h2>Who WaitSupport is not for</h2>
        <p>
          WaitSupport is not for people on a short private wait — for example, a private
          assessment booked in the next two weeks. The letters and tools here are built for a long
          wait, where support is needed now and the assessment is still a long way off.
        </p>

        <h2>What WaitSupport is not</h2>
        <p>WaitSupport is not an assessment or diagnosis service. We do not diagnose autism or ADHD, and we do not provide medical advice.</p>
        <p>
          We are not a replacement for your GP, your clinician, or the free advice services that
          exist for this. For SEN advice, contact your local{" "}
          <a href="https://councilfordisabledchildren.org.uk/node/667" target="_blank" rel="noopener noreferrer">
            SENDIASS
          </a>{" "}
          service. For free legal advice about SEN, contact{" "}
          <a href="https://www.ipsea.org.uk/pages/category/what-we-do" target="_blank" rel="noopener noreferrer">
            IPSEA
          </a>
          . For health concerns, speak to your GP.
        </p>
        <p>
          Our letters are templates. They are made in your browser, using fixed, plain-English
          wording. They help you make a clear, calm request, and they strengthen it by making
          it specific and written down.
        </p>

        <h2>How it works</h2>
        <p>
          Every letter and tool is free for a limited launch period, behind a short email
          and consent step, and the Support Pack will become paid later. Use the{" "}
          <Link href="/letter-generator?letter=school">Support Letter Generator</Link> to make
          your School SENCO letter. The <Link href="/pack">Support Pack</Link> adds nine
          pieces: the Workplace letter, the EHCP Section 36 request, the Access to Work
          Helper, a Follow-up / Escalation letter, the Evidence Diary, the School Meeting
          Script, the Assessment Prep Checklist, the Developmental Timeline and the Documents
          Checklist. The <Link href="/evidence-pack-builder">Evidence Pack Builder</Link>{" "}
          helps you gather your notes, timeline and documents in one place, and the{" "}
          <Link href="/access-to-work-builder">Access to Work Builder</Link> helps you prepare
          an Access to Work application.
        </p>
        <p>
          Read more in our <Link href="/blog">Guides</Link>, or see the{" "}
          <Link href="/faqs">FAQs</Link>.
        </p>
      </article>
      </section>
    </main>
  );
}
