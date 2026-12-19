import Link from "next/link";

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
  return (
    <span
      aria-hidden="true"
      className={`inline-flex ${cls} shrink-0 items-center justify-center rounded-full bg-[#0C2D4D] font-bold tracking-wide text-white ring-2 ring-[#0E9488]/30`}
    >
      {initials}
    </span>
  );
}

function AuthorName({ author, className = "" }) {
  if (author.href) {
    return (
      <Link
        href={author.href}
        className={`font-semibold text-[#0b7a70] underline decoration-[#0E9488]/40 underline-offset-2 hover:decoration-[#0E9488] ${className}`}
      >
        {author.name}
      </Link>
    );
  }
  return <span className={`font-semibold text-[#0C2D4D] ${className}`}>{author.name}</span>;
}

// Top of every guide: byline box under the title.
export function AuthorByline({ author }) {
  return (
    <div className="mt-5 flex flex-wrap items-center gap-3 rounded-2xl border border-[#E9E1D3] bg-[#FBF8F1] px-4 py-3">
      <Initials initials={author.initials} />
      <p className="min-w-0 text-sm leading-relaxed text-slate-600">
        By <AuthorName author={author} />
        <span className="block text-slate-500 sm:inline">
          {" "}
          · Last reviewed 20 December 2026
        </span>
      </p>
    </div>
  );
}

// End of every guide: author box with a two-line bio.
export function AuthorBox({ author }) {
  return (
    <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-[#E9E1D3] bg-[#FBF8F1] p-5 sm:flex-row sm:items-start sm:p-6">
      <Initials initials={author.initials} size="lg" />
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
          {author.bio}
        </p>
        <p className="mt-2 text-sm text-slate-500">Last reviewed 20 December 2026</p>
      </div>
    </div>
  );
}

// Blog index cards: small initials + name.
export function AuthorChip({ author }) {
  return (
    <span className="flex min-w-0 items-center gap-2 text-sm text-slate-600">
      <Initials initials={author.initials} size="sm" />
      <span className="truncate font-medium">{author.name}</span>
    </span>
  );
}
