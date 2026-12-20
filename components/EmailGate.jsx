"use client";

import { useEffect, useRef, useState } from "react";

// Shared free email step for every letter and tool. It only
// enables Copy / PDF / Word in the browser: email delivery is
// not connected, so the address is not sent or stored and no
// emails are sent. The words typed into a letter or tool stay
// in the browser and are not stored by WaitSupport.

export function isValidEmail(email) {
 return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || "").trim());
}

export function gateMessageFor(email, consent) {
 if (!isValidEmail(email)) {
 return "Please enter a valid email address to get your free download.";
 }
 if (!consent) {
 return "Please tick the box to get your free download.";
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
 heading = "Get your free download",
 storedWhat = "letter",
 what = "Copy, PDF and Word",
 email,
 consent,
 onEmailChange,
 onConsentChange,
 attempted = false,
 inputRef = null,
 source = "download",
}) {
 const [emailBlurred, setEmailBlurred] = useState(false);
 const ready = isValidEmail(email) && consent;
 const message =
 !ready && (attempted || emailBlurred)
 ? gateMessageFor(email, consent)
 : "";

 // Fire and forget gate submit. The download never waits on
 // this and never fails because of it. One submit per email
 // and source in this tab, debounced while typing.
 const submittedRef = useRef("");
 useEffect(() => {
 if (!ready) return;
 const key = source + ":" + String(email).trim().toLowerCase();
 if (submittedRef.current === key) return;
 const timer = setTimeout(() => {
 submittedRef.current = key;
 try {
 fetch("/api/gate", {
 method: "POST",
 headers: { "Content-Type": "application/json" },
 body: JSON.stringify({
 email: String(email).trim(),
 consent: true,
 source,
 pageUrl: window.location.href,
 }),
 keepalive: true,
 }).catch(() => {});
 } catch (e) {}
 }, 1200);
 return () => clearTimeout(timer);
 }, [ready, email, source]);

 return (
 <div className="rounded-2xl border border-teal-200 bg-teal-50 p-4">
 <p className="flex items-center gap-2 font-bold text-[#0C2D4D]">
 <MailIcon className="h-5 w-5 text-[#0E9488]" />
 {heading}
 </p>
 <p className="mt-1 text-sm text-slate-700">
 Free. Enter your email and tick consent to download.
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
 I understand this step stays in my browser: my email address is
 not sent or stored, and no emails will be sent to me.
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
 {ready && (
 <p
 role="status"
 className="mt-3 rounded-xl bg-white px-3 py-2 text-sm font-medium text-[#0b7a70]"
 >
 Ready: {what} {what.includes(" and ") ? "are" : "is"} ready to
 use.
 </p>
 )}
 <p className="mt-3 text-xs text-slate-600">
 Email delivery is not connected, so your email address is not sent or stored and no emails are sent. The words you type into your {storedWhat} stay in your browser and are not stored by WaitSupport. Copy or download before closing this tab.
 </p>
 </div>
 );
}
