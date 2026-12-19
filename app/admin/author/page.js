"use client";

import { useEffect, useState } from "react";

const FIELDS = [
  { name: "author_name", label: "Author name", hint: "Shown as the heading on /author. Placeholder until you write the real name." },
  { name: "author_role", label: "Role line (optional)", hint: "Leave empty to show nothing. Only shown on /author if you write it." },
  { name: "author_initials", label: "Initials (optional)", hint: "Shown in the circle. Leave empty and it is made from the name automatically." },
  { name: "author_bio_1", label: "Bio paragraph 1", textarea: true },
  { name: "author_bio_2", label: "Bio paragraph 2", textarea: true },
  { name: "author_bio_3", label: "Bio paragraph 3", textarea: true },
];

export default function AdminAuthorPage() {
  const [values, setValues] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [configured, setConfigured] = useState(true);

  useEffect(() => {
    fetch("/api/admin/author")
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to load author profile");
        setValues(data.author || {});
        setConfigured(data.configured !== false);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  async function save(e) {
    e.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");
    try {
      const res = await fetch("/api/admin/author", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save");
      setValues(data.author || values);
      setNotice("Saved. The author page stays unpublished (noindex, not in the sitemap, guide byline unchanged) until you tell us to make it public.");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <p className="text-sm text-slate-500">Loading author profile…</p>;

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold text-slate-900">Author</h1>
      <p className="mt-2 text-sm text-slate-600">
        Edit the author profile shown at <span className="font-mono">/author</span>. The page is
        not public yet: it is noindex, it is not in the sitemap, nothing links to it, and the
        guide byline still says “WaitSupport editorial team”. Saving here does not publish it.
      </p>
      {!configured && (
        <p className="mt-3 rounded-md border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-800">
          Supabase is not connected yet, so changes cannot be saved. The placeholder values below
          are what /author shows until Supabase is connected and you save here.
        </p>
      )}
      {error && (
        <p className="mt-3 rounded-md border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
      )}
      {notice && (
        <p className="mt-3 rounded-md border border-emerald-300 bg-emerald-50 px-3 py-2 text-sm text-emerald-800">{notice}</p>
      )}
      <form onSubmit={save} className="mt-5 space-y-4">
        {FIELDS.map((f) => (
          <label key={f.name} className="block">
            <span className="text-sm font-medium text-slate-700">{f.label}</span>
            {f.textarea ? (
              <textarea
                rows={4}
                value={values[f.name] || ""}
                onChange={(e) => setValues({ ...values, [f.name]: e.target.value })}
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
            ) : (
              <input
                type="text"
                value={values[f.name] || ""}
                onChange={(e) => setValues({ ...values, [f.name]: e.target.value })}
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
            )}
            {f.hint && <span className="mt-1 block text-xs text-slate-500">{f.hint}</span>}
          </label>
        ))}
        <label className="flex items-start gap-2.5 rounded-md border border-slate-200 px-3 py-2.5">
          <input
            type="checkbox"
            checked={values.author_public === "yes"}
            onChange={(e) => setValues({ ...values, author_public: e.target.checked ? "yes" : "" })}
            className="mt-0.5"
          />
          <span className="text-sm text-slate-700">
            Make the author page public
            <span className="block text-xs text-slate-500">
              Only tick this when the real name is written and you want guides to link to
              /author and the page added to the sitemap. Unticked, guides show the editorial
              team name with no author link.
            </span>
          </span>
        </label>
        <button
          type="submit"
          disabled={saving}
          className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
        >
          {saving ? "Saving…" : "Save author profile"}
        </button>
      </form>
    </div>
  );
}
