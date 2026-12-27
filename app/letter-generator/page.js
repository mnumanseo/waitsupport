import Link from "next/link";
import { webApp, breadcrumb } from "../../lib/schema";
import { Suspense } from "react";
import LetterGenerator from "../../components/LetterGenerator";
import { CheckIcon, ScaleIcon } from "../../components/Icons";

export const metadata = {
 openGraph: { title: "Free SENCO, EHCP and Workplace Letters | WaitSupport", description: "Build a free SENCO, EHCP, workplace adjustments or follow-up letter for ADHD and autism. Tick what applies, edit the wording and download. No sign-up.", url: "https://waitsupport.co.uk/letter-generator", siteName: "WaitSupport", locale: "en_GB", type: "website", images: [{ url: "https://waitsupport.co.uk/og-image.svg", width: 1200, height: 630 }] },
 twitter: { card: "summary_large_image", title: "Free SENCO, EHCP and Workplace Letters | WaitSupport", description: "Build a free SENCO, EHCP, workplace adjustments or follow-up letter for ADHD and autism. Tick what applies, edit the wording and download. No sign-up.", images: ["https://waitsupport.co.uk/og-image.svg"] },
 alternates: { canonical: "/letter-generator" },
 title: "Free SENCO, EHCP and Workplace Letters | WaitSupport",
 description: "Build a free SENCO, EHCP, workplace adjustments or follow-up letter for ADHD and autism. Tick what applies, edit the wording and download. No sign-up.",
};

const VALID_LETTERS = ["school", "workplace", "ehcp", "followup"];

const TICKS = [
 "No diagnosis needed to ask",
 "Your letter words stay in your browser",
 "Fixed legal wording stays locked",
];

// Server-rendered guide below the tool, so the letter descriptions,
// sample wording and routing are in the page HTML for readers and
// search engines, not only inside the interactive generator. Sample
// paragraphs are the opening lines of each letter, exactly as they
// appear in the preview above.
const LETTER_GUIDE = [
 {
 id: "school",
 title: "School SENCO Letter",
 badge: "FREE",
 badgeClass: "ws-badge ws-badge-free",
 audience: "For parents",
 description:
 "For parents whose child is waiting for an autism or ADHD assessment and needs help at school now. It asks the school SENCO to put SEN support in place based on your child's needs, and to agree that support and a review date with you.",
 sample:
 "I am writing to ask for SEN support for my child. My child is waiting for an autism or ADHD assessment and needs support now while we wait.",
 jurisdiction:
 "This guide covers England. SEN law is different in Scotland, Wales and Northern Ireland.",
 cta: "Start the School SENCO Letter, free",
 },
 {
 id: "ehcp",
 title: "EHCP Section 36 Request Letter",
 badge: "FREE",
 badgeClass: "ws-badge ws-badge-free",
 audience: "For parents",
 description:
 "For parents asking their local authority for an EHC needs assessment when school support on its own is not enough. It sets out your child's difficulties, the support that would help and what the school has already tried, and asks for the decision in writing.",
 sample:
 "I am writing to request an EHC needs assessment for my child. My child is waiting for an autism or ADHD assessment and needs more support than the school can give on its own. Under section 36 of the Children and Families Act 2014, I am requesting an EHC needs assessment. The legal test is whether (1) my child has or may have special educational needs, and (2) it may be necessary for special educational provision to be made for my child in accordance with an EHC plan.",
 jurisdiction:
 "This guide covers England. SEN law is different in Scotland, Wales and Northern Ireland.",
 cta: "Start the EHCP Section 36 Request Letter, free",
 },
 {
 id: "workplace",
 title: "Workplace Reasonable Adjustments Letter",
 badge: "FREE",
 badgeClass: "ws-badge ws-badge-free",
 audience: "For adults",
 description:
 "For adults waiting for an autism or ADHD assessment who need small changes at work to do their job well. It asks your employer for the reasonable adjustments you tick, and for a discussion and a review date.",
 sample:
 "I am writing to ask for reasonable adjustments at work. I am waiting for an autism or ADHD assessment and some small changes would help me do my job well while I wait.",
 jurisdiction: "Equality Act 2010 (England, Scotland and Wales).",
 cta: "Start the Workplace Reasonable Adjustments Letter, free",
 },
 {
 id: "followup",
 title: "Follow-up Letter",
 badge: "FREE",
 badgeClass: "ws-badge ws-badge-free",
 audience: "For parents · For adults",
 description:
 "For parents or adults who have already sent a letter and have not had a full reply, or whose request was turned down. It follows up your first letter, asks for the reasons for the decision in writing, and asks what the next step is.",
 sample:
 "I am writing to follow up on my earlier letter. I have not yet had a full reply and I would like to know what happens next.",
 jurisdiction:
 "School follow-ups: this guide covers England. SEN law is different in Scotland, Wales and Northern Ireland. Workplace follow-ups: Equality Act 2010 (England, Scotland and Wales).",
 cta: "Start the Follow-up Letter, free",
 },
];

const ROUTING = [
 {
 situation: "Your child needs support at school now, while you wait for assessment",
 letter: "School SENCO Letter",
 href: "/letter-generator?letter=school#letter-tool",
 },
 {
 situation: "School support is not enough and you want an EHC needs assessment",
 letter: "EHCP Section 36 Request Letter",
 href: "/letter-generator?letter=ehcp#letter-tool",
 },
 {
 situation: "You need reasonable adjustments in your job",
 letter: "Workplace Reasonable Adjustments Letter",
 href: "/letter-generator?letter=workplace#letter-tool",
 },
 {
 situation: "You already wrote and have no full reply, or the answer was no",
 letter: "Follow-up Letter",
 href: "/letter-generator?letter=followup#letter-tool",
 },
];

export default function LetterGeneratorPage({ searchParams }) {
 const requested = searchParams?.letter;
 const initialLetter = VALID_LETTERS.includes(requested)
 ? requested
 : "school";

 return (
 <main>
 <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([webApp("Letter Generator","/letter-generator","Create a free support letter while you wait for an autism or ADHD assessment."), breadcrumb("Letter Generator","/letter-generator")]) }} />
 <section className="ws-container pb-8 pt-10 sm:pt-14">
 <div className="max-w-4xl">
 <p className="ws-eyebrow">Letter Generator</p>
 <h1 className="ws-h1 mt-3">Create your letter here</h1>
 <p className="ws-lead mt-4">
 Choose a letter, tick what applies, edit your own details, then
 copy or download it.{" "}{"Every letter is free. No sign-up needed. Use Copy, PDF or Word beside the preview to download it."}{" "}The letters are the School SENCO Letter, Workplace Reasonable
 Adjustments Letter, EHCP Section 36 Request Letter and
 Follow-up Letter.
 </p>
 <ul className="ws-tick-row mt-6">
 {TICKS.map((tick) => (
 <li key={tick} className="ws-tick">
 <span className="ws-tick-icon" aria-hidden="true">
 <CheckIcon />
 </span>
 <span>{tick}</span>
 </li>
 ))}
 </ul>
 <p className="ws-muted mt-4">
 The words you type into your letter stay in your browser and are not stored by WaitSupport. Download or copy your letter before closing this tab.
 </p>
 <div className="ws-notice-amber mt-6 flex items-start gap-3">
 <ScaleIcon className="mt-0.5 h-6 w-6 flex-none text-amber-700" />
 <p>
 A letter strengthens a request by making it clear, specific, and
 written down. WaitSupport gives general information, not legal
 or medical advice.
 </p>
 </div>
 </div>
 </section>

 <section id="letter-tool" className="ws-container scroll-mt-24 pb-14 sm:pb-16">
 {/* Suspense: LetterGenerator reads useSearchParams so the
 header CTA / card links can switch letters in-page. */}
 <Suspense fallback={null}>
 <LetterGenerator initialLetter={initialLetter} />
 </Suspense>
 </section>

 <section className="ws-container pb-14 sm:pb-16" aria-label="About the four letters">
 <div className="max-w-4xl">
 <p className="ws-eyebrow">The four letters</p>
 <h2 className="ws-h2 mt-3">Which letter do I need?</h2>
 <p className="ws-lead mt-4">
 Pick the situation that sounds like yours. Each letter takes
 about 5 minutes: tick what applies, add your details, edit the
 preview in your own words, then copy or download it.
 </p>
 <ul className="ws-tick-list mt-6">
 {ROUTING.map((route) => (
 <li key={route.href} className="ws-tick">
 <span className="ws-tick-icon" aria-hidden="true">
 <CheckIcon />
 </span>
 <span>
 {route.situation} →{" "}
 <Link
 href={route.href}
 className="font-semibold text-[#0C2D4D] underline focus:outline-none focus:ring-2 focus:ring-[#0E9488]"
 >
 {route.letter}
 </Link>
 </span>
 </li>
 ))}
 </ul>
 </div>

 <div className="ws-grid-2 mt-10">
 {LETTER_GUIDE.map((letter) => (
 <article key={letter.id} className="ws-card">
 <div className="flex items-start justify-between gap-3">
 <p className="ws-eyebrow">{letter.audience}</p>
 <span className={letter.badgeClass}>{letter.badge}</span>
 </div>
 <h3 className="ws-h3 mt-2">{letter.title}</h3>
 <p className="ws-muted mt-2">{letter.description}</p>
 <p className="mt-4 text-xs font-bold uppercase tracking-wide text-slate-500">
 Sample paragraph: the opening of this letter
 </p>
 <blockquote className="mt-2 border-l-4 border-[#0E9488] pl-4 text-[15px] leading-relaxed text-slate-800">
 {letter.sample}
 </blockquote>
 <p className="ws-muted mt-4">{letter.jurisdiction}</p>
 <p className="mt-4">
 <Link
 href={`/letter-generator?letter=${letter.id}#letter-tool`}
 className="font-semibold text-[#0C2D4D] underline focus:outline-none focus:ring-2 focus:ring-[#0E9488]"
 >
 {letter.cta} →
 </Link>
 </p>
 </article>
 ))}
 </div>

 <p className="ws-muted mt-8 max-w-4xl">
 Free. No sign-up needed. The
 School SENCO Letter, Workplace Reasonable Adjustments Letter,
 EHCP Section 36 Request Letter and Follow-up Letter are all
 free in the Letter Generator above. The words you type into your letter stay in your browser and are not stored by WaitSupport. Download or copy your letter before closing this tab.
 </p>
 </section>
 </main>
 );
}
