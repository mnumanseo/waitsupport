export const metadata = {
  title: "Cookie Policy — WaitSupport",
  description:
    "WaitSupport sets no cookies for the letter generator, the Evidence Pack Builder or the Access to Work Builder, and they use no browser storage either.",
};

export default function CookiePolicyPage() {
  return (
    <main className="ws-container">
      <section className="ws-section">
      <article className="ws-card content-html" style={{ maxWidth: "52rem", marginInline: "auto" }}>
        <p className="ws-eyebrow">Cookies</p>
        <h1 className="ws-h1">Cookie Policy</h1>
        <p>Last updated: 20 December 2026.</p>
        <p>
          A cookie is a small file stored on your device when you visit a website. This policy
          explains which cookies WaitSupport uses — and, for most visitors, the answer is none.
        </p>

        <h2>The letter generator and builders: no cookies, no browser storage</h2>
        <p>
          The Support Letter Generator, the Evidence Pack Builder and the Access to Work Builder run entirely in your browser.
          They set no cookies, they use no local storage and no session storage, and they send
          nothing to a server. The words you type into your letter, notes or wording stay in your browser and are not stored by WaitSupport. Download or copy them before closing the tab.
        </p>

        <h2>Admin sign-in</h2>
        <p>
          A sign-in cookie is used only inside the site&apos;s admin area. It is never set for
          visitors.
        </p>

        <h2>Analytics: none yet</h2>
        <p>
          We do not currently use any analytics or tracking on this site. If analytics is added in
          future, this policy will be updated first to name it, and consent will be asked for
          where the law requires it.
        </p>

        <h2>Advertising: none</h2>
        <p>
          There is no advertising on the letter generator or the homepage, and no advertising
          cookies are set anywhere on this site.
        </p>

        <h2>Managing cookies in your browser</h2>
        <p>
          You can delete cookies, and block them, in your browser&apos;s settings. Every browser
          does this slightly differently — look under Settings, then Privacy. Blocking cookies will
          not stop the letter generator or the builders from working, because they do not use them.
        </p>

        <h2>Changes to this policy</h2>
        <p>
          If we start using a cookie that affects visitors, we will update this page and change the
          date at the top.
        </p>
      </article>
      </section>
    </main>
  );
}
