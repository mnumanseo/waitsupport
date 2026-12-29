export const metadata = {
 openGraph: { title: "Privacy Policy: Your Letter Words Stay in Your Browser", description: "How WaitSupport handles information from its free letters and tools, what stays in your browser, and how cookies and analytics are explained to you.", url: "https://waitsupport.co.uk/privacy-policy", siteName: "WaitSupport", locale: "en_GB", type: "website", images: [{ url: "https://waitsupport.co.uk/og-image.png", width: 1200, height: 630 }] },
 twitter: { card: "summary_large_image", title: "Privacy Policy: Your Letter Words Stay in Your Browser", description: "How WaitSupport handles information from its free letters and tools, what stays in your browser, and how cookies and analytics are explained to you.", images: ["https://waitsupport.co.uk/og-image.png"] },
 title: "Privacy Policy: Your Letter Words Stay in Your Browser",
 description: "How WaitSupport handles information from its free letters and tools, what stays in your browser, and how cookies and analytics are explained to you.",
 alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
 return (
 <main className="ws-container">
 <section className="ws-section">
 <article className="ws-card content-html" style={{ maxWidth: "52rem", marginInline: "auto" }}>
 <p className="ws-eyebrow">Privacy</p>
 <h1 className="ws-h1">Privacy Policy</h1>
 <p>Last updated: 20 December 2026.</p>
 <p>
 WaitSupport is built to collect as little as possible. There is no sign-up and
 there are no accounts. The letters and tools are made in your browser, on your
 own device. The words you type into a letter, your notes or your wording stay
 in your browser and are not stored by WaitSupport.
 </p>

 <h2>What we collect</h2>
 <p>
 We do not collect the details you type into a letter: names, difficulties, school or employer details. Those stay in your browser. We do not collect medical information, and we do not ask for it. Our hosting provider may keep standard technical server logs, such as IP address and browser type, for security.
 </p>

 <h2>Your rights (UK GDPR)</h2>
 <p>
 Under UK GDPR, you have the right to ask for a copy of the personal data we hold about
 you, to ask us to correct it, and to ask us to delete it. Today we hold no personal
 data from the letters and tools, because what you type stays in your browser.
 </p>
 <p>
 To make a request, use the <a href="/contact-us">Contact Us</a> page. You also have the
 right to complain to the Information Commissioner&apos;s Office (ICO) if you think we
 have handled your data badly.
 </p>

 <h2>Children</h2>
 <p>
 This site is used by parents and guardians on behalf of children, and by adults for
 themselves. We do not knowingly collect personal data directly from children. If you are
 a parent using the site for your child, no personal data leaves your browser.
 </p>

 <h2>Cookies</h2>
 <p>
 The Letter Generator sets no cookies. See our <a href="/cookie-policy">Cookie Policy</a>{" "}
 for the full detail.
 </p>

 <h2>Third parties and processors</h2>
 <p>
 The letters and tools run entirely in your browser, with no third-party
 tracking and no analytics. If that ever changes in the future, this policy
 will be updated first to name the provider, and the data controller details
 will be shown here.
 </p>

 <h2>Changes to this policy</h2>
 <p>
 If we change how we handle your data, we will update this page and change the date at the
 top.
 </p>
 </article>
 </section>
 </main>
 );
}
