export const metadata = {
  title: "Privacy Policy — WaitSupport",
  description:
    "How WaitSupport handles your information: letters are made in your browser. Email delivery and checkout are not connected yet, so nothing you type is sent to or stored by us.",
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
          browser, on your own device. The details you type into a letter are not sent to a server
          and are not stored by us.
        </p>

        <h2>What we collect</h2>
        <p>
          Right now, nothing. Email delivery and checkout are not connected yet, so the email
          address you type for the free letter is not sent to us or stored by us — it only
          unlocks the letter in your browser. No payments are taken today either.
        </p>
        <p>When those services go live, we will collect only two things:</p>
        <ul>
          <li>
            <strong>Your email address</strong> — only if you ask for the free School SENCO letter,
            to send you the letter and a few short follow-up emails.
          </li>
          <li>
            <strong>Your payment details, at checkout</strong> — only if you buy the Support Pack.
            Payments will be taken by the checkout provider, not by us. We will not see or store
            your card details.
          </li>
        </ul>
        <p>
          We do not collect the details you type into a letter — names, difficulties, school or
          employer details. Those stay in your browser. We do not collect medical information, and
          we do not ask for it.
        </p>

        <h2>How we use your email address</h2>
        <p>
          Email delivery is not connected yet, so today we do not receive or store your email
          address and no emails are sent. When it goes live, if you give us your email address
          for the free letter, we will use it to send the letter and a few short follow-up emails
          with practical next steps. Every email will have an unsubscribe link. If you
          unsubscribe, we will stop emailing you.
        </p>
        <p>
          We never sell your email address, and we never share it with anyone else for marketing.
        </p>

        <h2>How long we keep it</h2>
        <p>
          Today we hold no email addresses. When email delivery goes live, we will keep your
          email address only while you are subscribed to the follow-up emails. If you
          unsubscribe, or ask us to delete it, we will delete it.
        </p>

        <h2>Your rights (UK GDPR)</h2>
        <p>
          Under UK GDPR, you have the right to ask for a copy of the personal data we hold about
          you, to ask us to correct it, and to ask us to delete it. Our lawful basis for emailing
          you is your consent — you give it when you ask for the free letter, and you can withdraw
          it at any time by unsubscribing or by contacting us.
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
          a parent using the site for your child, no personal data leaves your browser today; when
          email delivery goes live, the only personal data involved will be your own email
          address.
        </p>

        <h2>Cookies</h2>
        <p>
          The letter generator sets no cookies. See our <a href="/cookie-policy">Cookie Policy</a>{" "}
          for the full detail.
        </p>

        <h2>Third parties and processors</h2>
        <p>
          The generator runs entirely in your browser, with no third-party tracking. Email
          delivery and checkout are not connected yet, so no email or payment processor handles
          your information today. Before either goes live, this policy will be updated to name
          the provider, and the data controller details and a contact email address will be
          shown here.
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
