import ContactForm from "@/components/ContactForm";
import { siteUrl } from "../../lib/site-url";

export const metadata = {
 openGraph: { title: "Contact WaitSupport: Letters, Tools and Guide Feedback", description: "What this contact page is for, what WaitSupport cannot do, and where to get urgent SEN help from SENDIASS or IPSEA while the form is not connected yet.", url: "https://waitsupport.co.uk/contact-us", siteName: "WaitSupport", locale: "en_GB", type: "website", images: [{ url: "https://waitsupport.co.uk/og-image.png", width: 1200, height: 630 }] },
 twitter: { card: "summary_large_image", title: "Contact WaitSupport: Letters, Tools and Guide Feedback", description: "What this contact page is for, what WaitSupport cannot do, and where to get urgent SEN help from SENDIASS or IPSEA while the form is not connected yet.", images: ["https://waitsupport.co.uk/og-image.png"] },
 alternates: { canonical: "/contact-us" },
 title: "Contact WaitSupport: Letters, Tools and Guide Feedback",
 description: "What this contact page is for, what WaitSupport cannot do, and where to get urgent SEN help from SENDIASS or IPSEA while the form is not connected yet.",
};

// The form is a client component that never submits anywhere:
// nothing is sent, stored, or put in the URL. No contact email
// address is connected.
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
 This page cannot receive messages yet. The form below is not
 connected, so anything you type here is not sent or stored.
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
 first. We cannot act urgently.
 </p>
 <p className="ws-notice ws-notice-amber">
 This form is not connected: nothing you type here is sent or stored.
 </p>
 <h2>What this page is for</h2>
 <ul>
 <li>Problems with a letter you generated, or a mistake in the wording.</li>
 <li>Questions about the Support Pack, or about what is included in it.</li>
 <li>Corrections, or feedback on a guide.</li>
 <li>Suggestions for a letter or tool to add.</li>
 </ul>
 <h2>What we cannot do</h2>
 <p>
 We cannot give legal or medical advice, and we cannot chase the NHS, a school, an
 employer, or a local authority on your behalf. For SEN advice, contact your local{" "}
 <a href="https://councilfordisabledchildren.org.uk/node/667" target="_blank" rel="noopener noreferrer">
 SENDIASS
 </a>{" "}
 service. For free legal advice about SEN, contact{" "}
 <a href="https://www.ipsea.org.uk/pages/category/what-we-do" target="_blank" rel="noopener noreferrer">
 IPSEA
 </a>. For health concerns, speak to your GP.
 </p>
 </article>

 <ContactForm />
 </section>
 </main>
 );
}
