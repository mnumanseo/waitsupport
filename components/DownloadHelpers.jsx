"use client";

// Browser-only Copy, PDF and Word helpers for the free tools.
// Nothing typed into a tool is sent to a server by these helpers.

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

export function printText(text, title) {
 const w = window.open("", "_blank");
 if (!w) return false;
 const esc = text.replace(/&/g,"&amp;").replace(/</g,"&lt;");
 w.document.write("<!doctype html><html><head><title>"+title+"</title><style>@page{size:A4;margin:20mm}body{font-family:Georgia,serif;font-size:12pt;line-height:1.6;color:#111;white-space:pre-wrap}</style></head><body>"+esc+"</body></html>");
 w.document.close(); w.focus(); w.print(); return true;
}
