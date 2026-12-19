import Link from "next/link";

export const metadata = {
  title: "Page not found — WaitSupport",
  description: "This page could not be found on WaitSupport.",
};

export default function NotFound() {
  return (
    <main className="ws-container">
      <section className="ws-section">
        <div
          className="ws-card"
          style={{ maxWidth: "44rem", marginInline: "auto", textAlign: "center" }}
        >
          <p className="ws-eyebrow">WaitSupport — Support First</p>
          <h1 className="ws-h1">Page not found</h1>
          <p className="ws-lead" style={{ marginInline: "auto" }}>
            Sorry, this page does not exist or may have moved. Your free School
            SENCO letter and the guides are still here.
          </p>
          <p style={{ marginTop: "1.5rem", display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/" className="ws-btn ws-btn-primary">Go to the homepage</Link>
            <Link href="/letter-generator?letter=school" className="ws-btn ws-btn-ghost">
              Free SENCO letter
            </Link>
            <Link href="/blog" className="ws-btn ws-btn-ghost">Read the guides</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
