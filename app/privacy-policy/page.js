export const metadata = {
  title: "Privacy Policy — WaitSupport",
  description:
    "How WaitSupport handles your information: letters are made in your browser and are free for a limited launch period. The words you type into your letter stay in your browser and are not stored by WaitSupport.",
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
          WaitSupport is built to collect as little as possible. The letters are made in your
          browser, on your own device. The words you type into your letter stay in your browser and are not stored by WaitSupport.
        </p>

        <h2>What we collect</h2>
        <p>
          Right now, nothing. Every letter and tool is free for a limited launch period,
          behind a short email and consent step. Email delivery is not connected yet, so the
          email address you type is not sent to us or stored by us — it only unlocks the
          tool in your browser. No payment is taken during the launch period either, and we
          do not collect payment details.
        </p>
        <p>
          We do not collect the details you type into a letter — names, difficulties, school or
          employer details. Those stay in your browser. We do not collect medical information, and
          we do not ask for it.
        </p>

        <h2>How we use your email address</h2>
        <p>
          Email delivery is not connected yet, so we do not receive or store your email
          address and no emails are sent. The address you type, and the consent you give,
          only unlock the letter or tool in your browser. If this ever changes, this policy
          will be updated first, before any address is collected.
        </p>

        <h2>How long we keep it</h2>
        <p>
          We hold no email addresses from the letter and tool unlock step, so there is
          nothing of yours for us to keep or delete from that step.
        </p>

        <h2>Your rights (UK GDPR)</h2>
        <p>
          Under UK GDPR, you have the right to ask for a copy of the personal data we hold about
          you, to ask us to correct it, and to ask us to delete it. Today we hold no personal
          data from the letter and tool unlock step: your email address is not sent to us or
          stored by us.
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
          The letter generator sets no cookies. See our <a href="/cookie-policy">Cookie Policy</a>{" "}
          for the full detail.
        </p>

        <h2>Third parties and processors</h2>
        <p>
          The generator runs entirely in your browser, with no third-party tracking. Email
          delivery is not connected yet and no payment is taken during the free launch period,
          so no email or payment processor handles your information today. Before that
          changes, this policy will be updated to name the provider, and the data controller
          details and a contact email address will be shown here.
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
