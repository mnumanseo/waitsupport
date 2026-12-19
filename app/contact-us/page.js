import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Contact Us — WaitSupport",
  description:
    "Contact WaitSupport with a question about a letter, the Support Pack, or the site. We cannot give legal or medical advice.",
};

// The form is a client component that never submits anywhere:
// nothing is sent, stored, or put in the URL — there is no email
// address connected yet.
export default function ContactUsPage() {
  return (
    <main className="ws-container">
      <section className="ws-section">
      <article className="ws-card content-html" style={{ maxWidth: "52rem", marginInline: "auto" }}>
        <p className="ws-eyebrow">Contact</p>
        <h1 className="ws-h1">Contact Us</h1>
        <p>
          Use the form below to prepare a message about the letters, the pack, and the site.
        </p>
        <p className="ws-notice ws-notice-amber">
          Our contact email address will be shown here at launch. Until then, you can
          prepare your message in the form below — nothing is sent anywhere yet.
        </p>
        <h2>What to contact us about</h2>
        <ul>
          <li>A problem with a letter you generated, or a mistake in the wording.</li>
          <li>A question about the Support Pack, or about what is included in it.</li>
          <li>A correction, or feedback on a guide.</li>
          <li>A suggestion for a letter or tool we should add.</li>
        </ul>
        <h2>What we cannot do</h2>
        <p>
          We cannot give legal or medical advice, and we cannot chase the NHS, a school, an
          employer, or a Local Authority on your behalf. For SEN advice, contact your local
          SENDIASS service. For free legal advice about SEN, contact IPSEA. For health concerns,
          speak to your GP.
        </p>
      </article>

      <ContactForm />
      </section>
    </main>
  );
}
