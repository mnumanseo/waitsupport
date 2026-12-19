import Link from "next/link";
import FaqAccordion from "../../components/FaqAccordion";
import { siteUrl } from "../../lib/site-url";

export const metadata = {
  title: "FAQs — WaitSupport",
  description:
    "Frequently asked questions about WaitSupport: do you need a diagnosis, how do the letters help, who decides on support, what is in the Support Pack, is everything free for a limited launch period, and is your data stored?",
};

const FAQS = [
  {
    q: "Do I need a diagnosis to get support?",
    a: "No. Support should be based on need, not a diagnosis — our SEN guide explains how this works for schools in England, and at work you can ask for a conversation about reasonable adjustments without a diagnosis.",
  },
  {
    q: "How does a letter help?",
    a: "Our letters help you make your request clearly, in writing, with a record of what you asked for — what is hard, what helps, and a review date. A clear, specific, written request strengthens your case with a school, an employer, or a Local Authority.",
  },
  {
    q: "Who decides whether support is given?",
    a: "A school, an employer, or a Local Authority makes its own decision. A letter makes your request clear, specific, and written down, so the person deciding can see exactly what is hard, what helps, and when to review it.",
  },
  {
    q: "Is everything really free?",
    a: "Yes — free for a limited launch period. Every letter and tool is behind a short email and consent step, with no card and no charge. Email delivery is not connected yet, so your address is not sent to us or stored by us; it only unlocks the tool in your browser. Download or copy your letter before you close the tab. The Support Pack will become paid later.",
  },
  {
    q: "What is in the Support Pack?",
    a: "The Support Pack is free for a limited launch period and will become paid later; the normal price is shown on the Support Pack page. It includes nine pieces: the Workplace Reasonable Adjustments Letter, the EHCP Section 36 Request Letter, the Access to Work Helper, the Follow-up / Escalation Letter, the Evidence Diary, the School Meeting Script, the Assessment Prep Checklist, the Developmental Timeline and the Documents Checklist. The School SENCO letter is free for everyone and is not counted in the nine pieces.",
  },
  {
    q: "Is my data stored?",
    a: "No. The letters are made in your browser, on your own device. The details you type into a letter — names, difficulties, school or employer details — are not sent to a server and are not stored by us. Email delivery is not connected yet, so the email address you type to unlock a letter or tool is not sent to us or stored by us either. See our Privacy Policy for the full detail.",
  },
  {
    q: "Can I edit the letter?",
    a: "Yes. You can edit your own details — names, dates, and the difficulties you describe — before you download the letter. Check everything before you send it. The fixed legal wording is not editable, so the letter stays accurate.",
  },
  {
    q: "What if the school says no?",
    a: "A no is not the end of the road. This answer covers England. First, ask for the reasons in writing, and follow up in writing yourself. Inside the school, the path is SENCO, then Headteacher, then the Governors. Outside the school, your Local Authority SEND team can help, and SENDIASS gives free advice and support. IPSEA gives free legal advice about SEN. You can also ask for an EHC needs assessment yourself. Our guide on what to do if the school says no explains each step.",
  },
  {
    q: "Does a GP write these letters?",
    a: "Usually not. A GP writes medical letters — for example, evidence for an assessment — but a GP does not usually write a letter asking a school for SEN support or an employer for adjustments. That request is yours to make, and you can make it yourself in plain English. You do not need a GP letter to ask for support.",
  },
  {
    q: "What is the Evidence Diary for?",
    a: "The Evidence Diary is a blank diary you fill in yourself, one short entry at a time. It has five columns: When, Where, What happened, What it affected, and What helped. Over a few weeks, a pattern appears — what is hard, and what helps. That pattern supports what you say about your child's needs at a school meeting or an assessment. A diary is supporting evidence. It is not proof of a diagnosis, and it should never be described as that.",
  },
  {
    q: "I am on a short private wait. Is WaitSupport for me?",
    a: "Probably not. WaitSupport is built for a long NHS wait, where support is needed now and the assessment is still a long way off. If your private assessment is booked in the next two weeks, the letters here are unlikely to be useful to you.",
  },
  {
    q: "Do I need to create an account?",
    a: "No. There are no accounts on WaitSupport. You use the tools in your browser, download or copy your letter, and that is it. The only thing we ask for is an email address and your consent to unlock each letter or tool — email delivery is not connected yet, so your address is not sent to us or stored by us and no emails are sent.",
  },
  {
    q: "Do I have to tell my employer I'm waiting for an assessment?",
    a: "You do not have to share a diagnosis, or the fact that you are waiting for an assessment, to start a conversation about what would help at work. You can describe the barrier and the change you are asking for — for example, written instructions, a quieter space, or regular breaks — without using a label. One limit to know: under the Equality Act 2010 (England, Scotland and Wales), an employer's duty to make reasonable adjustments applies where a person meets the Act's disability definition and the employer knows, or could reasonably be expected to know, about it. So telling your manager, HR or occupational health what is hard, in writing, matters — even if you never mention the assessment. A small number of safety-critical roles have their own disclosure rules; if that could apply to you, get advice first.",
  },
  {
    q: "What if my employer asks for medical evidence?",
    a: "An employer may ask for more information before agreeing adjustments. You can choose what to share: a short note about what is hard and what helps is often the most useful starting point, and if you have one, a GP fit note or a referral or waiting-list letter can support it. You do not have to hand over your full medical records. An occupational health referral is another common route, and it looks at how your health affects your work rather than at a label. Keep the focus on the effect on your day-to-day work and the change you are asking for. For Access to Work, GOV.UK says you do not need to be diagnosed with a condition to apply. If you are unsure what to share, get advice before you send anything.",
  },
];

export default function FaqsPage() {
  const base = siteUrl();
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: base },
      { "@type": "ListItem", position: 2, name: "FAQs", item: `${base}/faqs` },
    ],
  };
  return (
    <main className="ws-container">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <section className="ws-section">
        <p className="ws-eyebrow">Questions &amp; answers</p>
        <h1 className="ws-h1">FAQs</h1>
        <p className="ws-lead">
          Answers to the questions we hear most. Still stuck?{" "}
          <Link href="/contact-us">Contact us</Link>.
        </p>

        <div style={{ marginTop: "2rem", maxWidth: "52rem" }}>
          <FaqAccordion items={FAQS} />
        </div>

        <div className="ws-card" style={{ marginTop: "2rem", textAlign: "center" }}>
          <h2 className="ws-h2" style={{ marginTop: 0 }}>
            Ready to ask for support?
          </h2>
          <p>
            Every letter and tool is free for a limited launch period — no
            diagnosis needed, because support is based on need.
          </p>
          <p style={{ marginTop: "1rem" }}>
            <Link href="/letter-generator?letter=school" className="ws-btn ws-btn-primary">
              Get my free School SENCO letter
            </Link>
          </p>
        </div>

        <p className="ws-notice" style={{ marginTop: "1.5rem" }}>
          This page is general information, not legal or medical advice.
        </p>
      </section>
    </main>
  );
}
