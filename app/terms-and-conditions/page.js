import Link from "next/link";

export const metadata = {
  title: "Terms and Conditions — WaitSupport",
  description:
    "Terms for using WaitSupport: letters and tools free for a limited launch period, the Support Pack, template use, and what our letters can and cannot do.",
};

export default function TermsPage() {
  return (
    <main className="ws-container">
      <section className="ws-section">
      <article className="ws-card content-html" style={{ maxWidth: "52rem", marginInline: "auto" }}>
        <p className="ws-eyebrow">Terms</p>
        <h1 className="ws-h1">Terms and Conditions</h1>
        <p>Last updated: 20 December 2026.</p>
        <p>
          By using WaitSupport, you agree to these terms. Please read them. They are written in
          plain English on purpose.
        </p>

        <h2>Free for a limited launch period</h2>
        <p>
          Every letter and tool on WaitSupport is free for a limited launch period, behind a
          short email and consent step. There is no card and no charge during the launch
          period. Email delivery is not connected yet, so your address is not sent to us or
          stored by us, and no emails are sent — it only unlocks the tool in your browser.
          Download or copy your letter before you close the tab. See our{" "}
          <Link href="/privacy-policy">Privacy Policy</Link> for how your information is handled.
        </p>

        <h2>The Support Pack</h2>
        <p>
          The Support Pack is free for a limited launch period and will become paid later;
          the normal price is shown on the Support Pack page. It includes nine pieces: the
          Workplace Reasonable Adjustments Letter, the EHCP Section 36 Request Letter, the
          Access to Work Helper, the Follow-up / Escalation Letter, the Evidence Diary, the
          School Meeting Script, the Assessment Prep Checklist, the Developmental Timeline
          and the Documents Checklist. The School SENCO letter is free for everyone and is
          not counted in the nine pieces.
        </p>
        <p>
          Free access is for the launch period only, and the launch period is limited and
          will end. Letters and tools you download or copy while it lasts are yours to keep.
          If the pack becomes paid later, the price and terms will be shown on the Support
          Pack page before you decide whether to buy. The pack is for your own personal use.
        </p>

        <h2>Payments and refunds</h2>
        <p>
          No payment is taken during the free launch period, so there is nothing to refund.
          If the Support Pack becomes paid later, the price and the terms that apply to a
          purchase will be shown before you decide whether to buy.
        </p>

        <h2>What our letters are — and are not</h2>
        <p>
          Our letters are templates. They are made in your browser, using fixed, plain-English
          wording, with your details filled in. They help you make a clear, calm request for
          support.
        </p>
        <p>
          A letter strengthens a request by making it clear, specific, and written down.
          A school, an employer, or a Local Authority makes its own decision, based on the
          needs described and the evidence provided.
        </p>
        <p>
          Nothing on this site is legal advice or medical advice. If your situation is complex,
          get advice from a qualified professional before you rely on a template. See our{" "}
          <Link href="/disclaimer">Disclaimer</Link>.
        </p>

        <h2>Using the templates</h2>
        <p>
          You are responsible for checking the details in your letter before you send it — names,
          dates, and the difficulties you describe. Edit your own details freely. The fixed legal
          wording is not editable, so the letter stays accurate.
        </p>
        <p>
          Do not use a letter to mislead anyone. Do not present a template letter as a letter
          written by a lawyer, a clinician, or the NHS.
        </p>

        <h2>Your use of the site</h2>
        <p>
          You may use the site for your own personal use, or on behalf of your child as their
          parent or guardian. You may not resell the letters or the pack, and you may not copy the
          site&apos;s content to sell it as your own.
        </p>

        <h2>Availability</h2>
        <p>
          We aim to keep the site available, but we do not promise it will never be down. The
          letters are made in your browser, so a letter you have already downloaded is yours to
          keep whatever happens to the site.
        </p>

        <h2>Changes to these terms</h2>
        <p>
          We may update these terms, for example when the launch period ends and the Support Pack becomes paid. If we do, we will update
          this page and change the date at the top.
        </p>
      </article>
      </section>
    </main>
  );
}
