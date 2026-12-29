import Link from "next/link";
import PackGrid from "../../components/PackGrid";
import { PACK_ITEMS } from "../../lib/brand";
import { webApp } from "../../lib/schema";
import { siteUrl } from "../../lib/site-url";
import { TIMELINE_PROMPTS, DOCUMENTS_CHECKLIST } from "../../lib/letters";

export const metadata = {
 openGraph: { title: "Free Support Pack: SENCO, EHCP and Workplace Letters", description: "Nine free pieces in one pack: EHCP, workplace and follow-up letters, evidence diary, meeting script, checklists and Access to Work wording. No sign-up.", url: "https://waitsupport.co.uk/pack", siteName: "WaitSupport", locale: "en_GB", type: "website", images: [{ url: "https://waitsupport.co.uk/og-image.png", width: 1200, height: 630 }] },
 twitter: { card: "summary_large_image", title: "Free Support Pack: SENCO, EHCP and Workplace Letters", description: "Nine free pieces in one pack: EHCP, workplace and follow-up letters, evidence diary, meeting script, checklists and Access to Work wording. No sign-up.", images: ["https://waitsupport.co.uk/og-image.png"] },
 alternates: { canonical: "/pack" },
 title: "Free Support Pack: SENCO, EHCP and Workplace Letters",
 description: "Nine free pieces in one pack: EHCP, workplace and follow-up letters, evidence diary, meeting script, checklists and Access to Work wording. No sign-up.",
};

// Who each item is for. Teaser copy only, no full letter text.
const WHO_FOR = {
 school: "Parents, for a child at school",
 workplace: "Adults, for work",
 ehcp: "Parents, for a child who needs more than school SEN support",
 "access-to-work": "Adults, for work",
 followup: "Parents or adults, after a first letter has been sent",
 "evidence-diary": "Evidence Diary\nNotes about: school\n\nEntry 1\nWhen: 12 November 2026, 11:30am\nWhere: Maths class\nWhat happened: Noise caused a headache\nWhat it affected: Work left incomplete\nWhat helped: Ear defenders helped in 10 minutes\n\nEntry 2, adult example\nWhen: 13 November 2026, 9:00am\nWhere: Open plan office\nWhat happened: Noise and interruptions\nWhat it affected: Report unfinished for 2 hours\nWhat helped: Headphones and written instructions\n\nYour diary is supporting evidence, never proof of diagnosis.",
 "meeting-script": "Parents, for a school meeting",
 "assessment-prep": "Assessment Prep Checklist\n\n☑ School reports\n☑ Baby book (red book)\n☑ Old reports\n☑ 5 to 6 examples\n☑ Comfort items: ear defenders\n☑ ID\n☑ Referral letter\n\nMy three biggest concerns:\n1. Noise in class, example 12 November 2026.\n2. Transitions without warning, example 18 November 2026.\n3. Homework taking two hours, example 20 November 2026.\n\nQuestions to ask:\n- What support helps while we wait?\n- What happens after assessment?\n- Who do we contact if things get harder?\n\nAppointment details: 9 January 2027, 10:00am, Riverside Assessment Centre. Bus at 9:15am, blue folder packed.",
 "developmental-timeline": "Developmental Timeline\n\nPregnancy and birth: Jamie was born at term in March 2017. Feeding was slow and sleep was broken through the first year.\n\nFirst words: First words came around age 2. Short sentences came at age 3.\n\nNursery: At age 3 Jamie played alongside other children and covered ears at loud sounds. Nursery noted noise sensitivity.\n\nSchool: A visual timetable and quiet space helped. Now age 9, noise and homework are hardest.\n\nRoutines: From age 4, changes of routine caused distress. Warnings helped.\n\nFriendships: At age 6 Jamie had one close friend. Group play and break time were hard.",
 "documents-checklist": "Documents Checklist\n\n☑ School reports  Where kept: Blue folder, section 2\n☑ Nursery reports  Where kept: Blue folder, section 1\n☑ GP referral letter  Where kept: Blue folder, section 3\n☑ Evidence diary  Where kept: Printed pages in blue folder\n☑ Meeting notes  Where kept: Email from SENCO, printed copy in blue folder\n\nBring copies, keep originals safe.",
};

// The actual format of each piece, as it works on this site.
const FORMAT = {
 school: "Letter Generator: copy or download as PDF or Word",
 workplace: "Letter Generator: copy or download as PDF or Word",
 ehcp: "Letter Generator: copy or download as PDF or Word",
 "access-to-work": "Access to Work Builder: guided prompts in your browser",
 followup: "Letter Generator: copy or download as PDF or Word",
 "evidence-diary": "Printable diary template in the Evidence Pack Builder",
 "meeting-script": "Script and checklist in the Evidence Pack Builder",
 "assessment-prep": "Checklist in the Evidence Pack Builder",
 "developmental-timeline": "Write-in prompts in the Evidence Pack Builder",
 "documents-checklist": "Checklist in the Evidence Pack Builder",
};

// The nine Support Pack pieces, each listed separately. The Assessment
// Prep Checklist, Developmental Timeline and Documents Checklist are
// three separate pieces, so the combined catalogue entry is expanded
// here. The School SENCO Letter is shown first and is not counted.
// Everything is free. Each piece links straight to its tool.
const TITLE_OVERRIDES = {
 workplace: "Workplace Reasonable Adjustments Letter",
 ehcp: "EHCP Section 36 Request Letter",
 "access-to-work": "Access to Work Builder",
 followup: "Follow-up Letter",
};
const DISPLAY_ITEMS = PACK_ITEMS.flatMap((rawItem) => {
 const item = TITLE_OVERRIDES[rawItem.id]
 ? { ...rawItem, title: TITLE_OVERRIDES[rawItem.id] }
 : rawItem;
 if (item.id === "ehcp") {
 return [
 {
 ...item,
 teasers: [
 "Ask the local authority for an EHC needs assessment.",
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
 teasers: ["A checklist of what to take to an assessment.","Your three biggest concerns with dated examples.","Questions you want answered on the day."],
 },
 {
 id: "developmental-timeline",
 title: "Developmental Timeline",
 free: true,
 teasers: ["Timeline prompts from pregnancy and birth through nursery and school.","Early milestones and changes over time.","Current difficulties and what helps."],
 },
 {
 id: "documents-checklist",
 title: "Documents Checklist",
 free: true,
 teasers: ["A documents checklist: reports, referral letter, diary and meeting notes.","Tick each document you have.","Note where each document is kept."],
 },
 ];
});

// Direct link to the tool for each piece.
const TOOL_LINKS = {
 school: "/letter-generator?letter=school#letter-tool",
 workplace: "/letter-generator?letter=workplace#letter-tool",
 ehcp: "/letter-generator?letter=ehcp#letter-tool",
 "access-to-work": "/access-to-work-builder",
 followup: "/letter-generator?letter=followup#letter-tool",
 "evidence-diary": "/evidence-pack-builder#evidence-diary",
 "meeting-script": "/evidence-pack-builder#school-meeting-script",
 "assessment-prep": "/evidence-pack-builder#assessment-prep",
 "developmental-timeline": "/evidence-pack-builder#developmental-timeline",
 "documents-checklist": "/evidence-pack-builder#documents-checklist",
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

const GUIDES = { workplace:{href:"/blog/workplace-reasonable-adjustments",title:"Reasonable Adjustments at Work"}, ehcp:{href:"/blog/how-to-request-ehcp-assessment",title:"How to Request an EHC Needs Assessment"}, "access-to-work":{href:"/blog/access-to-work-adhd-autism-without-diagnosis",title:"Access to Work Without a Diagnosis"}, followup:{href:"/blog/what-to-do-if-school-says-no",title:"What to Do If School Says No"}, "evidence-diary":{href:"/blog/how-to-keep-an-evidence-diary",title:"How to Keep an Evidence Diary"}, "meeting-script":{href:"/blog/what-to-ask-at-a-senco-meeting",title:"What to Ask at a SENCO Meeting"}, "assessment-prep":{href:"/blog/how-to-request-ehcp-assessment",title:"How to Request an EHC Needs Assessment"}, "developmental-timeline":{href:"/blog/sen-support-without-diagnosis",title:"SEN Support Without a Diagnosis"}, "documents-checklist":{href:"/blog/what-to-do-if-school-says-no",title:"What to Do If School Says No"} };
const WHEN = { workplace:"When work is hard now and you need adjustments agreed in writing.", ehcp:"When school SEN support is not enough and you want the local authority to assess.", "access-to-work":"When you are applying to Access to Work and need clear barrier and support wording.", followup:"When your first letter has had no reply, or the reply does not say what will happen.", "evidence-diary":"When you need dated examples for school, work or assessment.", "meeting-script":"Before a SENCO or school meeting, so you ask for actions and dates.", "assessment-prep":"In the week before an assessment appointment.", "developmental-timeline":"When an assessor asks how things developed from early childhood to now.", "documents-checklist":"Before meetings or assessment, so nothing important is missing." };
const HOW = { workplace:["Tick the difficulties that apply at work.","Tick the adjustments that would help.","Edit, then copy, download or print the letter."], ehcp:["Add your child and school details.","Tick the needs and support already tried.","Edit, then copy, download or print the request."], "access-to-work":["Answer the barrier prompts in plain words.","Check the support wording reads like your job.","Copy the answers into your application."], followup:["Add the date of your first letter.","Choose school or work wording.","Ask for actions, an owner and a review date."], "evidence-diary":["Write short dated notes after difficult moments.","Fill all five columns each time.","Take the pages to meetings or assessment."], "meeting-script":["Write your three biggest concerns first.","Use the questions during the meeting.","Send the follow-up email the same day."], "assessment-prep":["Gather each item on the checklist.","Write your three concerns with examples.","Take the folder and your questions."], "developmental-timeline":["Write a few dated notes for each stage.","Add what helped at each stage.","Take it to the assessment."], "documents-checklist":["Tick each document you already have.","Write where each one is kept.","Chase missing items before the meeting."] };
const SAMPLES = {
 workplace: "Date: 12 November 2026\nFrom: Alex Taylor, Customer Service Adviser\nTo: Mrs Rahman\nSubject: Request for reasonable adjustments at work\n\nDear Mrs Rahman,\n\nI am writing to ask for reasonable adjustments at work while I wait for an ADHD or autism assessment.\n\nDifficulties I face:\n- Noise and interruptions make it hard to concentrate.\n- Verbal instructions are hard to remember.\n- Changes of routine cause anxiety.\n\nAdjustments that would help:\n- Written instructions in plain words.\n- A quieter workspace or noise-cancelling headphones.\n- Advance notice of changes where possible.\n\nUnder the Equality Act 2010, employers have a duty to make reasonable adjustments.\n\nPlease let me know what can be put in place and when we will review it.\n\nThank you for your time.\nKind regards,\nAlex Taylor",
 ehcp: "Date: 12 November 2026\nFrom: Alex Taylor\nChild: Jamie Taylor, born 4 March 2017, Riverside Primary School\nSubject: Request for an EHC needs assessment\n\nDear local authority,\n\nI am requesting an EHC needs assessment for my child.\n\nUnder section 36 of the Children and Families Act 2014, I am requesting an EHC needs assessment. The legal test is whether (1) my child has or may have special educational needs, and (2) it may be necessary for special educational provision to be made for my child in accordance with an EHC plan.\n\nMy child needs:\n- Support to start and finish work.\n- Help with transitions and unstructured time.\n- A calm space when overwhelmed.\n\nThe school has already tried SEN support, as listed in the attached notes.\n\nPlease confirm your decision within 6 weeks.\n\nThank you.\nKind regards,\nAlex Taylor",
 "access-to-work": "Access to Work wording\n\nBarriers at work:\n- Noise and interruptions.\n- Unclear verbal instructions.\n- Changes of routine.\n\nEffect:\n- Tasks take longer and mistakes increase.\n- Meetings are hard to follow.\n\nSupport that would help:\n- Written instructions in plain words.\n- Quieter workspace.\n- Regular check-ins to confirm priorities.\n\nJob example: Customer Service Adviser, 37 hours a week. Tasks: phone calls, live chat, case notes. Barriers affect call notes and deadlines.\n\nReady to copy into your application.",
 followup: "Date: 12 November 2026\nFrom: Alex Taylor\nSubject: Follow-up to my letter of 28 October 2026\n\nDear Mrs Rahman,\n\nI am following up on my letter of 28 October 2026 about Jamie Taylor at Riverside Primary School. I asked for support based on need while assessment is pending.\n\nUnder the SEND Code of Practice and the Children and Families Act 2014, SEN support should be provided based on need, not a diagnosis.\n\nPlease reply in writing with:\n- What support will be tried.\n- Who is responsible.\n- The review date.\n\nThank you.\nKind regards,\nAlex Taylor\n\nAdult work version: Dear Mrs Rahman, I am following up on my reasonable adjustments request of 28 October 2026. Please confirm in writing what will be tried, who owns each action, and our review date. Kind regards, Alex Taylor",
 "evidence-diary": "Evidence Diary\n\nWhen: 12 November 2026, 11:30am\nWhere: Maths class\nWhat happened: Noise caused a headache\nWhat it affected: Work left incomplete\nWhat helped: Ear defenders helped in 10 minutes\n\nColumns: When, Where, What happened, What it affected, What helped.\n\nAdult example: When: Monday 9am, Where: open plan office, What happened: noise and interruptions, What it affected: report unfinished for 2 hours, What helped: headphones and written instructions. Teaching example only. Add your own dated entries in the same five columns.",
 "meeting-script": "School Meeting Script\n\nOpening: Thank you for meeting me. I would like us to agree support, actions and a review date today.\n\nMy three biggest concerns:\n1. Noise in class: on 12 November 2026 Jamie left maths work unfinished after a headache.\n2. Transitions: on 18 November 2026 Jamie became distressed when assembly time changed without warning.\n3. Homework: on 20 November 2026 a 20 minute task took two hours with repeated breaks.\n\nQuestions to ask:\n- What are you seeing in class, break and lunch?\n- What support will be tried, by whom, from when?\n- When will we review it?\n\nIf school says wait for diagnosis: While we wait for assessment, can we agree support now based on need?\n\nFollow-up email\nSubject: Actions agreed for Jamie Taylor, review 12 December 2026\nThank you for meeting me today. We agreed ear defenders in maths, a visual timetable, and a review on 12 December 2026. Mrs Rahman will update me each Friday.\nWhile we wait for assessment, can we agree what support will be tried now based on the needs we can already see, and when we will review whether it is helping?",
 "assessment-prep": "Assessment Prep Checklist\n\n☐ GP referral letter\n☐ School or work reports\n☐ Evidence diary pages\n☐ Developmental timeline\n☐ List of current support\n☐ Three biggest concerns with dated examples\n☐ Questions you want answered\n☐ Appointment details and travel plan\n☐ List of medicines and health notes\n☐ Notebook for notes on the day\n\nMy three biggest concerns:\n1. Noise in class, example 12 November 2026.\n2. Transitions without warning, example 18 November 2026.\n3. Homework taking two hours, example 20 November 2026.\n\nQuestions to ask:\n- What support helps while we wait?\n- What happens after assessment?\n- Who do we contact if things get harder?\n\nAppointment details: 9 January 2027, 10:00am, Riverside Assessment Centre. Bus at 9:15am, blue folder packed.",
 "developmental-timeline": "Developmental Timeline\n\nPregnancy and birth:\nExample: Jamie was born at term in March 2017. Feeding was slow and sleep was broken through the first year.\n\nFirst words:\nExample: First words came around age 2. Short sentences came at age 3, later than nursery expected.\n\nEarly milestones:\nExample: At age 3 Jamie played alongside other children rather than with them and covered ears at loud sounds.\n\nRoutines:\nExample: From age 4, changes of routine caused distress. Warnings and a visual timetable helped.\n\nFriendships:\nExample: At age 6 Jamie had one close friend. Group play and break time were hard.\n\nNursery and school:\nExample: Nursery noted noise sensitivity. At primary school a visual timetable and quiet space helped.\n\nNow:\nExample: Now age 9, noise, transitions and homework are hardest. Ear defenders and written steps help.",
 "documents-checklist": "Documents Checklist\n\nSchool documents:\n☑ Nursery reports  Where kept: Blue folder, section 1\n☑ School reports  Where kept: Blue folder, section 2\n☑ Support plan  Where kept: Email from SENCO, printed copy in blue folder\n\nMedical and referral:\n☑ GP referral letter  Where kept: Blue folder, section 3\n☐ Assessment letters  Where kept: Blue folder at home\n\nEvidence:\n☐ Evidence diary  Where kept: Blue folder at home\n\nMeetings:\n☐ Meeting notes  Where kept: Blue folder at home\n☐ Relevant emails  Where kept: Blue folder at home\n\nBring copies, keep originals safe."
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
 <h1 className="ws-h1">The Support Pack, free</h1>
 <p className="ws-lead">
 The School SENCO Letter is free for everyone. The Support Pack adds the letters
 and tools for school, work and assessment: support while you wait, not
 assessment-only. Free. No sign-up needed.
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
 <h2 className="ws-h2">Inside the Evidence Pack Builder</h2>
 <p>
 The Evidence Pack Builder is part of the Support Pack and is free.
 It helps you gather your own notes and documents in
 one place, ready for a school meeting or an assessment. You can open it
 now: {" "}
 <Link href="/evidence-pack-builder">open the Evidence Pack Builder →</Link>
 </p>
 <div className="ws-grid-3" style={{ marginTop: "1.5rem" }}>
 <article className="ws-card">
 <h3 className="ws-h3">Evidence Diary</h3>
 <p>
 A blank diary template you fill in yourself. Five columns: When, Where,
 What happened, What it affected, What helped. One labelled teaching
 example shows the format: nothing is pre-filled.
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
