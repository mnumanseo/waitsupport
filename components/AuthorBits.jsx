import Link from "next/link";
import { LogoMark } from "./Icons";

// Featured author pieces for guides (Approved Design v1 style,
// initials circle, no image, no role line). `author` is the
// displayAuthor() result: placeholder name never reaches here.

function Initials({ initials, size = "md" }) {
 const cls =
 size === "lg"
 ? "h-14 w-14 text-base"
 : size === "sm"
 ? "h-7 w-7 text-[10px]"
 : "h-11 w-11 text-sm";
 const markCls = size === "lg" ? "h-9 w-9" : size === "sm" ? "h-5 w-5" : "h-7 w-7";
 return (
 <span
 aria-hidden="true"
 className={`inline-flex ${cls} shrink-0 items-center justify-center rounded-full bg-[#0C2D4D] font-bold tracking-wide text-white ring-2 ring-[#0E9488]/30`}
 >
 {initials === "WS" ? (
 <img src="/favicon.svg" alt="" className={markCls} />
 ) : (
 initials
 )}
 </span>
 );
}

// Defensive: a bracketed placeholder must never render in public,
// whatever object a caller passes in.
function safeName(author) {
 const n = String(author?.name || "").trim();
 return !n || n.startsWith("[") || /author name/i.test(n)
 ? "WaitSupport editorial team"
 : n;
}
function safeInitials(author) {
 return safeName(author) === "WaitSupport editorial team" ? "WS" : author.initials;
}

function AuthorName({ author, className = "" }) {
 if (author.href && author.isPublic) {
 return (
 <Link
 href={author.href}
 className={`font-semibold text-[#0b7a70] underline decoration-[#0E9488]/40 underline-offset-2 hover:decoration-[#0E9488] ${className}`}
 >
 {safeName(author)}
 </Link>
 );
 }
 return <span className={`font-semibold text-[#0C2D4D] ${className}`}>{safeName(author)}</span>;
}

// Top of every guide: byline box under the title.
export function AuthorByline({ author, reviewed = "20 December 2026" }) {
 return (
 <div className="mt-5 flex flex-wrap items-center gap-3 rounded-2xl border border-[#E9E1D3] bg-[#FBF8F1] px-4 py-3">
 <Initials initials={safeInitials(author)} />
 <p className="min-w-0 text-sm leading-relaxed text-slate-600">
 By <AuthorName author={author} />
 <span className="block text-slate-500 sm:inline">
 {" "}
 · Last reviewed {reviewed}
 </span>
 </p>
 </div>
 );
}

// End of every guide: author box with a two-line bio. Workplace
// and Access to Work guides name GOV.UK, Acas and Scope as their
// sources, not the SEND Code of Practice.
export function AuthorBox({ author, slug = "", reviewed = "20 December 2026" }) {
 const workGuide =
 slug === "workplace-reasonable-adjustments" ||
 slug === "access-to-work-adhd-autism-without-diagnosis";
 const bio = workGuide
 ? "WaitSupport guides are written in plain English and checked against GOV.UK, Acas and Scope. Each guide shows its last reviewed date."
 : author.bio;
 return (
 <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-[#E9E1D3] bg-[#FBF8F1] p-5 sm:flex-row sm:items-start sm:p-6">
 <Initials initials={safeInitials(author)} size="lg" />
 <div className="min-w-0">
 <p className="text-xs font-bold uppercase tracking-wider text-[#0E9488]">
 About the author
 </p>
 <p className="mt-1 text-lg">
 <AuthorName author={author} />
 </p>
 <p
 className="mt-1 text-[15px] leading-relaxed text-slate-600"
 style={{
 display: "-webkit-box",
 WebkitLineClamp: 2,
 WebkitBoxOrient: "vertical",
 overflow: "hidden",
 }}
 >
 {bio}
 </p>
 <p className="mt-2 text-sm text-slate-500">Last reviewed {reviewed}</p>
 </div>
 </div>
 );
}

// Blog index cards: small initials + name.
export function AuthorChip({ author }) {
 return (
 <span className="flex min-w-0 items-center gap-2 text-sm text-slate-600">
 <Initials initials={safeInitials(author)} size="sm" />
 <span className="truncate font-medium">{safeName(author)}</span>
 </span>
 );
}
