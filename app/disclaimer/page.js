export const metadata = {
 openGraph: { title: "Disclaimer: SENCO and EHCP Guides, Not Legal Advice", description: "WaitSupport SENCO, EHCP, workplace and Access to Work guides give general information, not legal or medical advice. Read what they can and cannot do.", url: "https://waitsupport.co.uk/disclaimer", siteName: "WaitSupport", locale: "en_GB", type: "website", images: [{ url: "https://waitsupport.co.uk/og-image.png", width: 1200, height: 630 }] },
 twitter: { card: "summary_large_image", title: "Disclaimer: SENCO and EHCP Guides, Not Legal Advice", description: "WaitSupport SENCO, EHCP, workplace and Access to Work guides give general information, not legal or medical advice. Read what they can and cannot do.", images: ["https://waitsupport.co.uk/og-image.png"] },
 alternates: { canonical: "/disclaimer" },
 title: "Disclaimer: SENCO and EHCP Guides, Not Legal Advice",
 description: "WaitSupport SENCO, EHCP, workplace and Access to Work guides give general information, not legal or medical advice. Read what they can and cannot do.",
};

export default function DisclaimerPage() {
 return (
 <main className="ws-container">
 <section className="ws-section">
 <article className="ws-card content-html" style={{ maxWidth: "52rem", marginInline: "auto" }}>
 <p className="ws-eyebrow">Disclaimer</p>
 <h1 className="ws-h1">Disclaimer</h1>
 <p>Last updated: 20 December 2026.</p>
 <p>
 WaitSupport is general information. It is not legal advice, and it is not medical advice.
 </p>

 <h2>Where this applies</h2>
 <p>
 School, SEN and EHCP content covers England. SEN law is different in Scotland, Wales
 and Northern Ireland. Workplace content covers England, Scotland and Wales under the
 Equality Act 2010.
 </p>

 <h2>Not legal advice</h2>
 <p>
 Our letters are templates with fixed, plain-English wording. They are written to help
 you make a clear request for support. They are not legal advice, and they do not create a
 lawyer-client relationship.
 </p>
 <p>
 If your situation is complex, or if you are taking a formal
 step such as a Tribunal appeal, get advice first, from SENDIASS or IPSEA for SEN
 matters, or from a qualified adviser for employment matters.
 </p>

 <h2>Not medical advice</h2>
 <p>
 Nothing on this site diagnoses autism or ADHD, or advises on health or treatment. Only a
 qualified clinician, through an assessment, can diagnose autism or ADHD. For health
 concerns, speak to your GP.
 </p>

 <h2>Workplace adjustments and the Equality Act</h2>
 <p>
 Under the Equality Act 2010, an employer&apos;s duty to make reasonable adjustments
 applies where the person meets the Equality Act disability definition and the employer
 knows, or could reasonably be expected to know, about it. It does not apply
 automatically in every case. That is why our Workplace Reasonable Adjustments Letter helps you tell your
 employer, in writing, what is hard and what helps.
 </p>

 <h2>How decisions are made</h2>
 <p>
 A letter strengthens a request by making it clear, specific, and written down.
 A school, an employer, or a local authority makes its own decision, based on the
 needs described and the evidence provided.
 </p>

 <h2>Not the NHS</h2>
 <p>
 WaitSupport is not affiliated with the NHS, and it is not a substitute for NHS services.
 It does not speed up an assessment, and it does not replace your GP, your clinician,
 SENDIASS, or IPSEA.
 </p>

 <h2>Accuracy</h2>
 <p>
 We work to keep the information on this site accurate and up to date, but the law and
 NHS processes change. If something on this site disagrees with advice you have been given
 by a qualified professional, follow the professional&apos;s advice.
 </p>
 </article>
 </section>
 </main>
 );
}
