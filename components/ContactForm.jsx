"use client";

import { useState } from "react";

// Contact form is not connected to any email service yet. Submitting
// must never put name/email/message in the URL or send anything
// anywhere — it only shows an honest notice in the browser.
export default function ContactForm() {
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const name = form.elements.namedItem("contact-name")?.value.trim();
    const email = form.elements.namedItem("contact-email")?.value.trim();
    const message = form.elements.namedItem("contact-message")?.value.trim();
    if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || "")) {
      setNotice("");
      setError("Please add your name, a valid email address and your message.");
      return;
    }
    setError("");
    setNotice(
      "Thank you — your message is ready, but this form is not connected yet, so nothing has been sent. Our contact email address will be shown here at launch; please send your message then. Nothing you typed has left your browser or been stored."
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="ws-card"
      style={{ marginTop: "1.5rem", maxWidth: "52rem", marginInline: "auto" }}
    >
      <div className="mb-4">
        <label htmlFor="contact-name" className="ws-label">Your name</label>
        <input id="contact-name" type="text" autoComplete="name" className="ws-input" />
      </div>
      <div className="mb-4">
        <label htmlFor="contact-email" className="ws-label">Your email</label>
        <input id="contact-email" type="email" autoComplete="email" className="ws-input" />
      </div>
      <div className="mb-4">
        <label htmlFor="contact-message" className="ws-label">Your message</label>
        <textarea id="contact-message" rows={6} className="ws-input" />
      </div>
      {error && (
        <p role="alert" className="ws-notice ws-notice-amber" style={{ marginBottom: "1rem" }}>{error}</p>
      )}
      {notice && (
        <p role="status" className="ws-notice" style={{ marginBottom: "1rem" }}>{notice}</p>
      )}
      <button type="submit" className="ws-btn ws-btn-primary">Send message</button>
      <p className="ws-notice" style={{ marginTop: "1rem" }}>
        This form does not send anything yet. No message leaves your browser until
        our contact email address is connected and shown here at launch.
      </p>
    </form>
  );
}
