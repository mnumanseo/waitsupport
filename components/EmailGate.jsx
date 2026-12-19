"use client";

import { useState } from "react";

// Shared free-launch email gate for every letter and tool.
// The gate only unlocks Copy / PDF / Word in the browser:
// email delivery is not connected yet. The words typed into a
// letter or tool stay in the browser and are not stored by WaitSupport.

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || "").trim());
}

export function gateMessageFor(email, consent) {
  if (!isValidEmail(email)) {
    return "Please enter a valid email address to unlock Copy, PDF and Word.";
  }
  if (!consent) {
    return "Please tick the consent box to unlock Copy, PDF and Word.";
  }
  return "";
}

export function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// Returns true when the text reached the clipboard.
export async function copyTextToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (e) {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (err) {
      ok = false;
    }
    ta.remove();
    return ok;
  }
}

export async function downloadPdfText(text, filename) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF();
  doc.setFontSize(11);
  const lines = doc.splitTextToSize(text, 170);
  let y = 20;
  lines.forEach((line) => {
    if (y > 280) {
      doc.addPage();
      y = 20;
    }
    doc.text(line, 15, y);
    y += 6;
  });
  doc.save(filename);
}

// Returns "docx" normally, or "doc" if the Word builder failed
// and the plain fallback file was downloaded instead.
export async function downloadWordText(text, filenameBase) {
  try {
    const { Document, Packer, Paragraph, TextRun } = await import("docx");
    const paras = text
      .split("\n")
      .map(
        (line) =>
          new Paragraph({ children: [new TextRun(line.trim() === "" ? " " : line)] })
      );
    const doc = new Document({ sections: [{ children: paras }] });
    const blob = await Packer.toBlob(doc);
    downloadBlob(blob, filenameBase + ".docx");
    return "docx";
  } catch (e) {
    const blob = new Blob(["\ufeff" + text], { type: "application/msword" });
    downloadBlob(blob, filenameBase + ".doc");
    return "doc";
  }
}

function MailIcon({ className = "h-5 w-5" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

export default function EmailGate({
  idPrefix = "ws-gate",
  heading = "Free launch access",
  what = "Copy, PDF and Word",
  email,
  consent,
  onEmailChange,
  onConsentChange,
  attempted = false,
  inputRef = null,
}) {
  const [emailBlurred, setEmailBlurred] = useState(false);
  const unlocked = isValidEmail(email) && consent;
  const message =
    !unlocked && (attempted || emailBlurred)
      ? gateMessageFor(email, consent)
      : "";

  return (
    <div className="rounded-2xl border border-teal-200 bg-teal-50 p-4">
      <p className="flex items-center gap-2 font-bold text-[#0C2D4D]">
        <MailIcon className="h-5 w-5 text-[#0E9488]" />
        {heading}
      </p>
      <p className="mt-1 text-sm text-slate-700">
        Free for a limited launch period. Enter your email and tick consent to
        unlock {what}. The gate unlocks in your browser.
      </p>
      <div className="mt-3">
        <label className="ws-label" htmlFor={idPrefix + "-email"}>
          Email address
        </label>
        <input
          id={idPrefix + "-email"}
          ref={inputRef}
          type="email"
          value={email}
          onChange={(e) => onEmailChange(e.target.value)}
          onBlur={() => setEmailBlurred(true)}
          aria-invalid={message && !isValidEmail(email) ? true : undefined}
          aria-describedby={message ? idPrefix + "-message" : undefined}
          className="ws-input"
          placeholder="Your email address"
          autoComplete="email"
        />
      </div>
      <label className="mt-3 flex cursor-pointer items-start gap-3 text-sm text-slate-800">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => onConsentChange(e.target.checked)}
          className="ws-checkbox mt-0.5 shrink-0"
        />
        <span>
          I agree to receive emails about WaitSupport and my free launch
          access. I can unsubscribe anytime.
        </span>
      </label>
      {message && (
        <p
          id={idPrefix + "-message"}
          role="alert"
          className="mt-3 rounded-xl bg-amber-50 px-3 py-2 text-sm font-medium text-amber-800"
        >
          {message}
        </p>
      )}
      {unlocked && (
        <p
          role="status"
          className="mt-3 rounded-xl bg-white px-3 py-2 text-sm font-medium text-[#0b7a70]"
        >
          Unlocked — {what} {what.includes(" and ") ? "are" : "is"} ready to
          use.
        </p>
      )}
      <p className="mt-3 text-xs text-slate-600">
        Email delivery is not connected yet. The words you type into your letter stay in your browser and are not stored by WaitSupport. Copy or download it before closing this tab.
      </p>
    </div>
  );
}
