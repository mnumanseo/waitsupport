import Link from "next/link";
import PackGrid from "../../components/PackGrid";
import { PACK_ITEMS } from "../../lib/brand";
import { webApp } from "../../lib/schema";
import { siteUrl } from "../../lib/site-url";
import { TIMELINE_PROMPTS, DOCUMENTS_CHECKLIST } from "../../lib/letters";

export const metadata = {
 openGraph: { title: "Free Support Pack: EHCP, Workplace and Evidence Tools", description: "Nine free pieces in one pack: EHCP, workplace and follow-up letters, evidence diary, meeting script, checklists and Access to Work wording. No sign-up.", url: "https://waitsupport.co.uk/pack", siteName: "WaitSupport", locale: "en_GB", type: "website", images: [{ url: "https://waitsupport.co.uk/og-image.png", width: 1200, height: 630 }] },
 twitter: { card: "summary_large_image", title: "Free Support Pack: EHCP, Workplace and Evidence Tools", description: "Nine free pieces in one pack: EHCP, workplace and follow-up letters, evidence diary, meeting script, checklists and Access to Work wording. No sign-up.", images: ["https://waitsupport.co.uk/og-image.png"] },
 alternates: { canonical: "/pack" },
 title: "Free Support Pack: EHCP, Workplace and Evidence Tools",
 description: "Nine free pieces in one pack: EHCP, workplace and follow-up letters, evidence diary, meeting script, checklists and Access to Work wording. No sign-up.",
};

// Who each item is for. Teaser copy only, no full letter text.
const WHO_FOR = {
 school: "Parents, for a child at school",
 workplace: "Adults, for work",
 ehcp: "Parents, for a child who needs more than school SEN support",
 "access-to-work": "Adults, for work",
 followup: "Parents or adults, after a first letter has been sent",
 "evidence-diary": "Parents and adults, for school, work or assessment",
 "meeting-script": "Parents, for a school meeting",
 "assessment-prep": "Parents, for the assessment",
 "developmental-timeline": "Parents, for the assessment",
 "documents-checklist": "Documents Checklist\n\n☑ School reports  Where kept: Blue folder, section 2\n☑ Nursery reports  Where kept: Blue folder, section 1\n☑ GP referral letter  Where kept: Blue folder, section 3\n☑ Evidence diary  Where kept: Printed pages in blue folder\n☑ Meeting notes  Where kept: Email from SENCO, printed copy in blue folder\n\nOnly tick a document once you have it, and note where it is kept so you can find it again.\nBring copies, keep originals safe."
};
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
 dangerouslySetInnerHTML={{ __html: JSON.stringify([breadcrumbSchema, webApp("WaitSupport Support Pack","/pack","Free support letters and evidence tools while you wait for an autism or ADHD assessment.")]) }}
 />
 <section className="ws-section">
 <p className="ws-eyebrow">The Support Pack</p>
 <h1 className="ws-h1">The Support Pack: nine free pieces, with examples</h1>
 <p className="ws-lead">
 The School SENCO Letter is free for everyone and is not counted in the nine pieces. The Support Pack adds nine letters and tools for school, work and assessment, and every piece opens with a filled example so you can see what good looks like before you start your own. Free. No sign-up needed.
 </p>

 </section>

 <section className="ws-section" style={{ paddingTop: 0 }} aria-label="What is inside">
 <p className="ws-eyebrow">What is inside</p>
 <h2 className="ws-h2 mt-3">What is inside the pack: nine pieces</h2>
 <p>
 The School SENCO Letter is free for everyone and is not counted in
 the nine pieces. The Support Pack contains the nine pieces numbered 1 to 9
 below, each listed separately, and every piece is free. School
 and EHCP pieces cover England; workplace pieces
 cover England, Scotland and Wales.
 </p>
 <PackGrid items={DISPLAY_ITEMS.filter((item) => item.id !== "school").map((item, i) => ({ id: item.id, title: item.title, number: i + 1, who: WHO_FOR[item.id], format: FORMAT[item.id], teasers: item.teasers, href: TOOL_LINKS[item.id], when: WHEN[item.id], how: HOW[item.id], guide: GUIDES[item.id], sample: SAMPLES[item.id] || item.teasers.join(" ") }))} />
 </section>

 <section className="ws-section" style={{ paddingTop: 0 }} aria-label="Evidence Pack Builder">
 <p className="ws-eyebrow">Inside the pack</p>
 <h2 className="ws-h2">Where each piece lives</h2>
 <p>
 Three pieces are letters in the Letter Generator: the Workplace Reasonable Adjustments Letter, the EHCP Section 36 Request Letter and the Follow-up Letter. Five pieces are in the Evidence Pack Builder: the Evidence Diary, School Meeting Script, Assessment Prep Checklist, Developmental Timeline and Documents Checklist. The Access to Work Builder is its own tool. Every piece is free, and every preview shows a filled example first. You can open it now: {" "}
 <Link href="/evidence-pack-builder">open the Evidence Pack Builder →</Link>
 </p>
 <div className="ws-grid-3" style={{ marginTop: "1.5rem" }}>
 <article className="ws-card">
 <h3 className="ws-h3">Evidence Diary</h3>
 <p>
 Five columns: When, Where, What happened, What it affected, What helped. The preview shows filled example entries across different days so you can see the format. Your own diary starts blank, and nothing from the example is added to it.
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
 <p>A tick list of documents to gather, with space to note where each one is kept. The preview shows a filled example. In your own checklist, only tick a document once you have it.</p>
 <ul className="ws-tick-list">
 {DOCUMENTS_CHECKLIST.map((d) => (
 <li key={d.label} className="ws-tick">
 <Tick />
 <span>{d.label}</span>
 </li>
 ))}
 </ul>
 </article>
 <article className="ws-card"><h3 className="ws-h3">School Meeting Script</h3><p>Opening words, questions, ready replies and a follow-up email.</p></article>
 <article className="ws-card"><h3 className="ws-h3">Assessment Prep Checklist</h3><p>Inside: a tick list of what to take, space for your three biggest concerns, questions to ask, and your appointment details. The sample shows it filled in, with items ticked.</p></article>
 <article className="ws-card"><h3 className="ws-h3">Access to Work Builder</h3><p>Barrier and support wording ready to copy into your application.</p></article>
 </div>
 </section>

 <section className="ws-section" style={{ paddingTop: 0 }} aria-label="What happens after you get the free letter">
 <p className="ws-eyebrow">After the free letter</p>
 <h2 className="ws-h2">What happens after you get the free letter</h2>
 <p>
 Download or copy your letter before you close the tab. The words you type into your letter stay in your browser and are not stored by WaitSupport.
 </p>
 <div className="ws-grid-3" style={{ marginTop: "1.5rem" }}>
 <article className="ws-card">
 <h3 style={{ color: "#0C2D4D", fontWeight: 800, fontSize: "1.15rem", marginBottom: "0.5rem" }}><img src="/icons/send.svg" alt="" width="22" height="22" style={{verticalAlign:"-4px",marginRight:"8px"}} />Send it, and keep a copy</h3>
 <p>
 Send the letter to the SENCO by email or printed, keep a copy for
 yourself, and write down the date you sent it.
 </p>
 </article>
 <article className="ws-card">
 <h3 style={{ color: "#0C2D4D", fontWeight: 800, fontSize: "1.15rem", marginBottom: "0.5rem" }}><img src="/icons/meeting.svg" alt="" width="22" height="22" style={{verticalAlign:"-4px",marginRight:"8px"}} />Get ready for the meeting</h3>
 <p>
 The school will often ask for a meeting. Write down the 2 or 3 changes
 that would help most, and start short, dated notes of what happens and
 what helps. The Evidence Diary and School Meeting Script in the Support
 Pack are made for this.
 </p>
 </article>
 <article className="ws-card">
 <h3 style={{ color: "#0C2D4D", fontWeight: 800, fontSize: "1.15rem", marginBottom: "0.5rem" }}><img src="/icons/followup.svg" alt="" width="22" height="22" style={{verticalAlign:"-4px",marginRight:"8px"}} />If you have not heard back</h3>
 <p>
 Send a short follow-up, ask for the reasons for the decision in writing,
 and ask for the next step. The Follow-up Letter in the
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
 <strong>Free.</strong> No sign-up needed. Every letter and
 tool opens straight away, and downloads work straight away.
 </span>
 </li>
 <li className="ws-tick"><Tick /><span><strong>Examples are for format.</strong> Every preview example is labelled and shows what a finished piece can look like. Replace every detail with your own real information before you copy, download or send anything.</span></li>
 <li className="ws-tick">
 <Tick />
 <span>
 <strong>Made in your browser.</strong> The words you type
 stay in your browser and are not stored by WaitSupport.
 </span>
 </li>
 <li className="ws-tick">
 <Tick />
 <span>
 <strong>Letters strengthen a request.</strong> They make your request
 clear, specific, and written down: what is hard, what helps, and a review date.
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
 </ul>
 <p style={{ marginTop: "1.25rem" }}>
 <Link href="/letter-generator?letter=school#letter-tool" className="ws-btn ws-btn-navy">
 Start with the free School SENCO Letter
 </Link>{" "}
 <Link href="/evidence-pack-builder" className="ws-btn ws-btn-ghost">
 Open the Evidence Pack Builder
 </Link>
 </p>
 </div>
 <p style={{ marginTop: "1.5rem" }}>WaitSupport: Support First</p>
 </section>
 </main>
 );
}

// Pack icons are image files in public/icons.
