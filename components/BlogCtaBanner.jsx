import Link from "next/link";
import { ArrowRightIcon } from "@/components/Icons";

// WaitSupport blog CTA banner (20 Dec 2026 spec): one reusable banner
// for every guide. Only heading, line, button text and destination
// change per guide; the copy lives in app/blog/[slug]/page.js.
// Navy banner, white heading, light supporting line, white button
// with dark text and a teal hover, full article width. Styles are in
// app/globals.css (.ws-blog-cta). No price, no pop-up, no sticky bar.
export default function BlogCtaBanner({ heading, line, buttonText, href }) {
  return (
    <aside className="ws-blog-cta">
      <div className="ws-blog-cta__text">
        <h2 className="ws-blog-cta__heading">{heading}</h2>
        <p className="ws-blog-cta__line">{line}</p>
      </div>
      <Link href={href} className="ws-blog-cta__button">
        {buttonText}
        <ArrowRightIcon className="h-5 w-5 flex-none" aria-hidden="true" />
      </Link>
    </aside>
  );
}
