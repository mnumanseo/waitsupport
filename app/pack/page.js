import Link from "next/link";
import { PACK_ITEMS } from "../../lib/brand";
import { siteUrl } from "../../lib/site-url";
import { TIMELINE_PROMPTS, DOCUMENTS_CHECKLIST } from "../../lib/letters";

export const metadata = {
  title: "Support Pack — WaitSupport",
  description:
    "The Support Pack is free for a limited launch period. Nine pieces: Workplace letter, EHCP Section 36 request, Access to Work helper, follow-up letter, Evidence Diary, School Meeting Script, Assessment Prep Checklist, Developmental Timeline and Documents Checklist. The School SENCO letter is free for everyone and is not counted in the nine.",
};

// Who each item is for. Teaser copy only — no full letter text.
const WHO_FOR = {
  school: "Parents — for a child at school",
  workplace: "Adults — for work",
  ehcp: "Parents — for a child who needs more than school SEN support",
  "access-to-work": "Adults — for work",
  followup: "Parents or adults — after a first letter has been sent",
  "evidence-diary": "Parents and adults — for school, work or assessment",
  "meeting-script": "Parents — for a school meeting",
  "assessment-prep": "Parents — for the assessment",
  "developmental-timeline": "Parents — for the assessment",
  "documents-checklist": "Parents — for meetings and the assessment",
};

// The actual format of each piece, as it works on this site.
const FORMAT = {
  school: "Letter generator — copy, or download as PDF or Word",
  workplace: "Letter generator — copy, or download as PDF or Word",
  ehcp: "Letter generator — copy, or download as PDF or Word",
  "access-to-work": "Access to Work Builder — guided prompts in your browser",
  followup: "Letter generator — copy, or download as PDF or Word",
  "evidence-diary": "Printable diary template in the Evidence Pack Builder",
  "meeting-script": "Script and checklist in the Evidence Pack Builder",
  "assessment-prep": "Checklist in the Evidence Pack Builder",
  "developmental-timeline": "Write-in prompts in the Evidence Pack Builder",
  "documents-checklist": "Checklist in the Evidence Pack Builder",
};

// The nine Support Pack pieces, each listed separately. The Assessment
// Prep Checklist, Developmental Timeline and Documents Checklist are
// three separate pieces, so the combined catalogue entry is expanded
// here. The School SENCO letter is shown first and is not counted.
// Everything is free for a limited launch period; the pack will become
// paid later. Each piece links straight to its tool.
const DISPLAY_ITEMS = PACK_ITEMS.flatMap((item) => {
  if (item.id === "ehcp") {
    return [
      {
        ...item,
        teasers: [
          "Ask the Local Authority for an EHC needs assessment.",
          "Sets out both parts of the section 36 test: (1) your child has or may have SEN, and (2) it may be necessary for special educational provision to be made in accordance with an EHC plan.",
          "Lists what the school has already tried.",
        ],
      },
    ];
  }
  if (item.id !== "assessment-prep") return [item];
  return [
    {
      id: "assessment-prep",
      title: "Assessment Prep Checklist",
      free: true,
      paid: false,
      teasers: ["A checklist of what to take to an assessment."],
    },
    {
      id: "developmental-timeline",
      title: "Developmental Timeline",
      free: true,
      paid: false,
      teasers: ["Timeline prompts from pregnancy and birth through nursery and school."],
    },
    {
      id: "documents-checklist",
      title: "Documents Checklist",
      free: true,
      paid: false,
      teasers: ["A documents checklist: reports, referral letter, diary and meeting notes."],
    },
  ];
});

// Direct link to the tool for each piece.
const TOOL_LINKS = {
  school: "/letter-generator?letter=school",
  workplace: "/letter-generator?letter=workplace",
  ehcp: "/letter-generator?letter=ehcp",
  "access-to-work": "/access-to-work-builder",
  followup: "/letter-generator?letter=followup",
  "evidence-diary": "/evidence-pack-builder",
  "meeting-script": "/evidence-pack-builder",
  "assessment-prep": "/evidence-pack-builder",
  "developmental-timeline": "/evidence-pack-builder",
  "documents-checklist": "/evidence-pack-builder",
};

function Tick() {
  return (
    <span className="ws-tick-icon" aria-hidden="true">
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path
          d="M2.5 7.5L5.5 10.5L11.5 3.5"
          stroke="currentColor"
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export default function PackPage() {
  const base = siteUrl();
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: base },
      { "@type": "ListItem", position: 2, name: "Support Pack", item: `${base}/pack` },
    ],
  };
  const pieceCount = DISPLAY_ITEMS.filter((item) => item.id !== "school").length;
  let pieceIndex = 0;
  return (
    <main className="ws-container">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <section className="ws-section">
        <p className="ws-eyebrow">The Support Pack</p>
        <h1 className="ws-h1">The Support Pack, free for a limited launch period</h1>
        <p className="ws-lead">
          The School SENCO letter is free for everyone. The Support Pack adds the letters
          and tools for school, work and assessment — support while you wait, not
          assessment-only. Everything is free for a limited launch period, behind a
          short email and consent step.
        </p>

        <div className="ws-card" style={{ marginTop: "1.5rem" }}>
          <p className="ws-h2" style={{ marginTop: 0 }}>
            Free for a limited launch period
          </p>
          <p>
            No card and no payment during the launch period. The Support Pack will
            become paid later.
          </p>
          <p>The normal price will be £19.</p>
          <p className="ws-notice ws-notice-amber" style={{ marginTop: "1rem" }}>
            Email delivery is not connected yet, so the email address you enter is
            not sent to us or stored by us — it only unlocks the tool in your
            browser. Download or copy your letter before you close the tab.
          </p>
          <p style={{ marginTop: "1rem" }}>
            <Link href="/letter-generator?letter=school" className="ws-btn ws-btn-primary">
              Start with my free School SENCO letter
            </Link>
          </p>
        </div>
      </section>

      <section className="ws-section" style={{ paddingTop: 0 }} aria-label="What is inside">
        <p className="ws-eyebrow">What is inside</p>
        <h2 className="ws-h2 mt-3">What is inside the pack — nine pieces</h2>
        <p>
          The School SENCO letter below is free for everyone and is not counted in
          the nine pieces. The Support Pack contains the nine pieces numbered 1 to 9
          below, each listed separately, and every piece is free for a limited
          launch period. School and EHCP pieces cover England; workplace pieces
          cover England, Scotland and Wales.
        </p>
        <div className="ws-grid-2" style={{ marginTop: "1.5rem" }}>
          {DISPLAY_ITEMS.map((item) => {
            const pieceNumber = item.id !== "school" ? ++pieceIndex : null;
            return (
            <article key={item.id} className="ws-card">
              <div className="flex items-start justify-between gap-3">
                <h3 className="ws-h3 min-w-0">{item.title}</h3>
                {item.id === "school" ? (
                  <span className="ws-badge ws-badge-free">Free — launch period</span>
                ) : (
                  <span className="ws-badge ws-badge-pack">
                    Piece {pieceNumber} of {pieceCount} · Free
                  </span>
                )}
              </div>
              <p>
                <strong>{WHO_FOR[item.id]}</strong>
              </p>
              <p>{FORMAT[item.id]}</p>
              <ul className="ws-tick-list">
                {item.teasers.map((t) => (
                  <li key={t} className="ws-tick">
                    <Tick />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
              <p style={{ marginTop: "1rem" }}>
                <Link href={TOOL_LINKS[item.id]} className="ws-btn ws-btn-primary">
                  {item.id === "school" ? "Get this letter free" : "Use this piece free"}
                </Link>
              </p>
            </article>
            );
          })}
        </div>
      </section>

      <section className="ws-section" style={{ paddingTop: 0 }} aria-label="Evidence Pack Builder">
        <p className="ws-eyebrow">Inside the pack</p>
        <h2 className="ws-h2">Inside the Evidence Pack Builder</h2>
        <p>
          The Evidence Pack Builder is part of the Support Pack and is free for a
          limited launch period. It helps you gather your own notes and documents in
          one place, ready for a school meeting or an assessment. You can open it
          now —{" "}
          <Link href="/evidence-pack-builder">open the Evidence Pack Builder →</Link>
        </p>
        <div className="ws-grid-3" style={{ marginTop: "1.5rem" }}>
          <article className="ws-card">
            <h3 className="ws-h3">Evidence Diary</h3>
            <p>
              A blank diary template you fill in yourself. Five columns: When, Where,
              What happened, What it affected, What helped. One labelled teaching
              example shows the format — nothing is pre-filled.
            </p>
          </article>
          <article className="ws-card">
            <h3 className="ws-h3">Developmental Timeline</h3>
            <p>Write-in prompts for each stage, in your own words:</p>
            <ul className="ws-tick-list">
              {TIMELINE_PROMPTS.map((p) => (
                <li key={p.stage} className="ws-tick">
                  <Tick />
                  <span>{p.stage}</span>
                </li>
              ))}
            </ul>
          </article>
          <article className="ws-card">
            <h3 className="ws-h3">Documents Checklist</h3>
            <p>A tick list of documents to gather:</p>
            <ul className="ws-tick-list">
              {DOCUMENTS_CHECKLIST.map((d) => (
                <li key={d.label} className="ws-tick">
                  <Tick />
                  <span>{d.label}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="ws-section" style={{ paddingTop: 0 }} aria-label="What happens after you get the free letter">
        <p className="ws-eyebrow">After the free letter</p>
        <h2 className="ws-h2">What happens after you get the free letter</h2>
        <p>
          Email delivery is not connected yet, so no emails are sent and the address
          you enter is not sent to us or stored by us — it only unlocks the letter in
          your browser. Download or copy your letter before you close the tab.
        </p>
        <div className="ws-grid-3" style={{ marginTop: "1.5rem" }}>
          <article className="ws-card">
            <h3>Send it, and keep a copy</h3>
            <p>
              Send the letter to the SENCO by email or printed, keep a copy for
              yourself, and write down the date you sent it.
            </p>
          </article>
          <article className="ws-card">
            <h3>Get ready for the meeting</h3>
            <p>
              The school will often ask for a meeting. Write down the 2 or 3 changes
              that would help most, and start short, dated notes of what happens and
              what helps. The Evidence Diary and School Meeting Script in the Support
              Pack are made for this.
            </p>
          </article>
          <article className="ws-card">
            <h3>If you have not heard back</h3>
            <p>
              Send a short follow-up, ask for the reasons for the decision in writing,
              and ask for the next step. The Follow-up / Escalation Letter in the
              Support Pack helps you do that calmly and clearly.
            </p>
          </article>
        </div>
      </section>

      <section className="ws-section" style={{ paddingTop: 0 }} aria-label="Before you start">
        <div className="ws-card">
          <p className="ws-eyebrow">Honest, before you start</p>
          <h2 className="ws-h2" style={{ marginTop: 0 }}>
            Before you start
          </h2>
          <ul className="ws-tick-list ws-tick-list-2">
            <li className="ws-tick">
              <Tick />
              <span>
                <strong>Free for a limited launch period.</strong> No card and no
                payment during the launch period. The Support Pack will become paid
                later.
              </span>
            </li>
            <li className="ws-tick">
              <Tick />
              <span>
                <strong>The email step stays in your browser.</strong> Email
                delivery is not connected yet, so your address is not sent to us or
                stored by us — it only unlocks the tool.
              </span>
            </li>
            <li className="ws-tick">
              <Tick />
              <span>
                <strong>Letters strengthen a request.</strong> They make your request
                clear, specific, and written down — what is hard, what helps, and a review date.
              </span>
            </li>
            <li className="ws-tick">
              <Tick />
              <span>
                <strong>Not legal advice.</strong> This is general information, not
                legal or medical advice. At work, an employer&apos;s duty to make
                reasonable adjustments under the Equality Act 2010 applies where a
                person meets the Act&apos;s disability definition and the employer
                knows, or could reasonably be expected to know, about it.
              </span>
            </li>
            <li className="ws-tick">
              <Tick />
              <span>
                <strong>Free access is for the launch period.</strong> The launch
                period is limited and will end. Letters and tools you download or
                copy while it lasts are yours to keep.
              </span>
            </li>
          </ul>
          <p style={{ marginTop: "1.25rem" }}>
            <Link href="/letter-generator?letter=school" className="ws-btn ws-btn-navy">
              Start with the free School SENCO letter
            </Link>{" "}
            <Link href="/evidence-pack-builder" className="ws-btn ws-btn-ghost">
              Open the Evidence Pack Builder
            </Link>
          </p>
        </div>
        <p style={{ marginTop: "1.5rem" }}>WaitSupport — Support First</p>
      </section>
    </main>
  );
}
