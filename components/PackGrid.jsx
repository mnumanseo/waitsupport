"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
export default function PackGrid({ items }) {
 const [open, setOpen] = useState(null);
 const piece = open === null ? null : items[open]; const modalRef = useRef(null); useEffect(()=>{ if(modalRef.current) modalRef.current.scrollTop=0; if(open!==null){document.body.style.overflow="hidden"; const h=(e)=>{if(e.key==="Escape")setOpen(null)}; window.addEventListener("keydown",h); return ()=>{document.body.style.overflow=""; window.removeEventListener("keydown",h)};} },[open]);
 return (<>
 <div className="grid grid-cols-3 gap-3 sm:gap-5 lg:grid-cols-3">
 {items.map((item, i) => (
 <article key={item.id} className="flex h-full flex-col rounded-2xl border border-[#EDE6DA] bg-white p-3 sm:p-5">
 <button type="button" onClick={() => setOpen(i)} className="text-left" aria-label={`Open preview: ${item.title}`}>
 <span className="block rounded-xl bg-gradient-to-br from-[#0C2D4D] to-[#0E9488] p-3 text-white sm:p-5">
 <img src="/favicon.svg" alt="" className="h-8 w-8 sm:h-11 sm:w-11" />
 <span className="mt-2 block text-[13px] font-bold leading-snug sm:text-lg">{item.title}</span>
 <span className="mt-1 block text-[11px] font-bold uppercase tracking-wider text-teal-200">Piece {item.number} of 9 · Free</span>
 </span>
 </button>
 <p className="mt-3 hidden text-sm font-semibold text-[#0C2D4D] sm:block">{item.who}</p>
 <p className="hidden text-sm text-slate-600 sm:block">{item.format}</p>
 <span className="mt-auto pt-3"><Link href={item.href} className="ws-btn ws-btn-primary hidden whitespace-nowrap px-3 text-sm sm:inline-flex">Use this piece free</Link></span>
 </article>))}
 </div>
 {piece && (
 <div ref={modalRef} className="fixed inset-0 z-[80] overflow-y-auto bg-black/50 p-3 sm:p-6" role="dialog" aria-modal="true" aria-label={piece.title}>
 <div className="mx-auto max-w-2xl rounded-2xl bg-white p-5 sm:p-8">
 <div className="flex items-start justify-between gap-3">
 <p className="text-xs font-bold uppercase tracking-wider text-[#0E9488]">Piece {piece.number} of 9</p>
 <span className="flex gap-2"><button type="button" onClick={() => setOpen(null)} className="ws-btn ws-btn-navy px-3 py-1">Pack grid</button><button type="button" onClick={() => setOpen(null)} className="ws-btn ws-btn-navy px-3 py-1" aria-label="Close preview">×</button></span>
 </div>
 <img src="/favicon.svg" alt="" className="mt-3 h-11 w-11" />
 <h3 className="ws-h3 mt-2">{piece.title}</h3>
 <p><strong>Who it is for:</strong> {piece.who}</p><p><strong>When to use it:</strong> {piece.when}</p>
 <p>{piece.format}</p>
 <h4 className="mt-4 font-bold text-[#0C2D4D]">What is inside</h4>
 <ul className="ws-tick-list">{piece.teasers.map((t) => <li key={t} className="ws-tick"><span>{t}</span></li>)}</ul>
 <h4 className="mt-4 font-bold text-[#0C2D4D]">How to use it</h4><ol className="list-decimal pl-5">{piece.how.map(h=><li key={h}>{h}</li>)}</ol>
 {piece.guide && <p className="mt-4">Related guide: <Link href={piece.guide.href} className="font-semibold text-[#0b7a70] underline">{piece.guide.title}</Link></p>}
 <div className="mt-5 rounded-xl border border-[#EDE6DA] bg-[#FAF7F2] p-4">
 <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Sample page, teaching example</p>
 {piece.id === "evidence-diary" ? (<div className="mt-2 overflow-x-auto"><table className="w-full border-collapse text-left text-sm"><thead><tr>{["When","Where","What happened","What it affected","What helped"].map(h=><th key={h} className="border border-slate-300 bg-[#E6F4F1] px-2 py-1">{h}</th>)}</tr></thead><tbody><tr>{["12 November 2026, 11:30am","Maths class","Noise caused a headache","Work left incomplete","Ear defenders helped in 10 minutes"].map((c,i)=><td key={i} className="border border-slate-300 px-2 py-1">{c}</td>)}</tr><tr>{["13 November 2026, 9:00am","Open plan office","Noise and interruptions","Report unfinished for 2 hours","Headphones and written instructions helped"].map((c,i)=><td key={i} className="border border-slate-300 px-2 py-1">{c}</td>)}</tr></tbody></table><p className="mt-2 text-sm">Teaching example only.</p></div>) : (<div className="mt-2 whitespace-pre-line font-serif leading-relaxed">{piece.sample}</div>)}
 </div>
 <div className="mt-5 flex flex-wrap gap-2 bg-white py-3">
 <Link href={piece.href} className="ws-btn ws-btn-primary">Use this piece free</Link>
 <button type="button" disabled={open === 0} onClick={() => setOpen(open - 1)} className="ws-btn ws-btn-navy disabled:opacity-40">Previous</button>
 <button type="button" disabled={open === items.length - 1} onClick={() => setOpen(open + 1)} className="ws-btn ws-btn-navy disabled:opacity-40">Next</button>
 </div>
 </div></div>)}
 </>);
}
