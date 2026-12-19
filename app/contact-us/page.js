import ContactForm from "@/components/ContactForm";
import { siteUrl } from "../../lib/site-url";

export const metadata = {
  title: "Contact Us — WaitSupport",
  description:
    "Contact WaitSupport with a question about a letter, the Support Pack, or the site. Every letter and tool is free for a limited launch period. We cannot give legal or medical advice.",
};

// The form is a client component that never submits anywhere:
// nothing is sent, stored, or put in the URL — there is no email
// address connected yet.
export default function ContactUsPage() {
  const base = siteUrl();
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: base },
      { "@type": "ListItem", position: 2, name: "Contact Us", item: `${base}/contact-us` },
    ],
  };
  return (
    <main className="ws-container">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <section className="ws-section">
      <article className="ws-card content-html" style={{ maxWidth: "52rem", marginInline: "auto" }}>
        <p className="ws-eyebrow">Contact</p>
        <h1 className="ws-h1">Contact Us</h1>
        <p>
          Use the form below to prepare a message about the letters, the pack, and the site.
          Every letter and tool is free for a limited launch period, behind a short email
          and consent step.
        </p>
        <p className="ws-notice ws-notice-amber">
          If your child has been excluded or is at risk, contact{" "}
          <a href="https://councilfordisabledchildren.org.uk/node/667" target="_blank" rel="noopener noreferrer">
            SENDIASS
          </a>{" "}
          or{" "}
          <a href="https://www.ipsea.org.uk/pages/category/what-we-do" target="_blank" rel="noopener noreferrer">
            IPSEA
          </a>{" "}
          first — we cannot act urgently.
        </p>
        <p className="ws-notice ws-notice-amber">
          Our contact email address is not connected yet. Until then, you can prepare your
          message in the form below — nothing is sent anywhere and nothing is stored.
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
          employer, or a Local Authority on your behalf. For SEN advice, contact your local{" "}
          <a href="https://councilfordisabledchildren.org.uk/node/667" target="_blank" rel="noopener noreferrer">
            SENDIASS
          </a>{" "}
          service. For free legal advice about SEN, contact{" "}
          <a href="https://www.ipsea.org.uk/pages/category/what-we-do" target="_blank" rel="noopener noreferrer">
            IPSEA
          </a>
          . For health concerns, speak to your GP.
        </p>
      </article>

      <ContactForm />
      </section>
    </main>
  );
}
