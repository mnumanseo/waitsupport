"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import EmailGate, {
  isValidEmail,
  gateMessageFor,
  copyTextToClipboard,
  downloadPdfText,
  downloadWordText,
} from "../../components/EmailGate";

// Example difficulties from the Access to Work guide draft
// (example difficulties section). Each tick turns into barrier /
// effect / support wording the user edits in their own words.
// Only tick what is true for you — these are examples, not a
// checklist you must match, and they do not claim a diagnosis.
const BARRIER_GROUPS = [
  {
    id: "adhd",
    label: "ADHD examples",
    items: [
      {
        id: "spoken-actions",
        label: "Losing track of spoken actions in meetings",
        barrier:
          "In meetings, I lose track of actions that are only spoken. I remember the discussion but not who agreed to do what.",
        effect:
          "I start the wrong task or miss follow-ups, then work late to catch up. This happens most weeks.",
        support:
          "Written agendas before meetings and a note-taking tool or support to capture actions accurately.",
      },
      {
        id: "starting-and-time",
        label: "Struggling to start tasks or keep track of time",
        barrier:
          "I find it hard to start tasks and to judge how long they will take, even when I know they matter.",
        effect:
          "Work builds up, then I rush at the end, make more mistakes, or work late to finish.",
        support:
          "Planning software or coaching to break work into steps, with reminders and clear deadlines.",
      },
      {
        id: "prioritising",
        label: "Prioritising when several requests arrive at once",
        barrier:
          "When several requests arrive at once, I find it hard to work out what to do first and keep track of the rest.",
        effect:
          "Important tasks wait while I switch between requests, and some are missed altogether.",
        support:
          "A task-planning tool or support to prioritise requests and keep one clear list.",
      },
      {
        id: "long-writing",
        label: "Losing the thread in long emails and reports",
        barrier:
          "Background noise in the open-plan office pulls my attention away when I am writing reports, and long emails and reports lose their thread.",
        effect:
          "A report that should take an hour takes most of the afternoon, and I make more mistakes when I rush to finish.",
        support:
          "A quieter place to write, or equipment or software that reduces background noise, and planning software to break writing into steps.",
      },
      {
        id: "missed-deadlines",
        label: "Deadlines missed despite reminders, then working late to catch up",
        barrier:
          "I miss deadlines despite reminders, because I lose track of time and of what is due next.",
        effect:
          "I work late to catch up, skip breaks, and spend time outside work recovering.",
        support:
          "Reminder and planning tools, or coaching to plan deadlines and check progress.",
      },
    ],
  },
  {
    id: "autism",
    label: "Autism examples",
    items: [
      {
        id: "sensory-overload",
        label: "Background noise, lighting or a busy office causing overload and exhaustion",
        barrier:
          "Background noise, lighting and a busy office build up until I feel overloaded.",
        effect:
          "I find it hard to think or carry on with my work, and I am exhausted by the end of the day.",
        support:
          "A quieter workspace, or equipment or software that reduces background noise, or other sensory support that reduces overload.",
      },
      {
        id: "unclear-instructions",
        label: "Unclear or indirect instructions leaving you unsure what is actually being asked",
        barrier:
          "Unclear or indirect instructions leave me unsure what is actually being asked.",
        effect:
          "I start the wrong task, or wait and lose time instead of asking, so work is delayed.",
        support:
          "Written instructions in plain words, and support to check understanding before I start.",
      },
      {
        id: "sudden-changes",
        label: "Sudden changes to plans or routines disrupting the whole day",
        barrier:
          "Sudden changes to plans or routines are hard for me to absorb without warning.",
        effect:
          "A change can disrupt the whole day, and I find it hard to settle back into my work.",
        support:
          "Advance warning of changes where possible, and planning support to rebuild my day when plans change.",
      },
      {
        id: "social-demands",
        label: "Social demands in meetings and open-plan work draining the energy you need for the work itself",
        barrier:
          "Social demands in meetings and open-plan work drain the energy I need for the work itself.",
        effect:
          "After meetings I have little energy left for my tasks, and I need time alone to recover.",
        support:
          "Support to reduce unnecessary social load, such as written updates, quieter workspace, or a support worker or coach.",
      },
    ],
  },
];

const ALL_ITEMS = BARRIER_GROUPS.flatMap((g) => g.items);

function LockIcon() {
  return (
    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" style={{ verticalAlign: "-2px", marginRight: "0.4rem" }}>
      <rect x="4" y="10" width="16" height="10" rx="2" stroke="currentColor" strokeWidth="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="15" r="1.6" fill="currentColor" />
    </svg>
  );
}

export default function AccessToWorkBuilderPage() {
  const [condition, setCondition] = useState("both");
  const [ticked, setTicked] = useState([]);
  const [jobRole, setJobRole] = useState("");
  const [ownBarrier, setOwnBarrier] = useState("");
  // Manual edits to the preview. null = follow the generated
  // wording; once edited, ticks no longer overwrite the text
  // until the user chooses to rebuild it.
  const [editedText, setEditedText] = useState(null);
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [gateAttempted, setGateAttempted] = useState(false);
  const [status, setStatus] = useState("");
  const gateRef = useRef(null);
  const emailRef = useRef(null);

  const exportUnlocked = isValidEmail(email) && consent;
  const visibleGroups = BARRIER_GROUPS.filter(
    (g) => condition === "both" || g.id === condition
  );

  const generatedText = useMemo(() => {
    const lines = ["Access to Work — how my condition affects my work", ""];
    if (jobRole.trim()) {
      lines.push("My job: " + jobRole.trim(), "");
    }
    const chosen = ALL_ITEMS.filter((item) => ticked.includes(item.id));
    if (chosen.length === 0 && !ownBarrier.trim()) {
      lines.push(
        "[Tick the difficulties that apply to you and your wording will appear here, ready to edit in your own words.]"
      );
    }
    chosen.forEach((item) => {
      lines.push(
        "Barrier: " + item.barrier,
        "Effect: " + item.effect,
        "Support that would help: " + item.support,
        ""
      );
    });
    if (ownBarrier.trim()) {
      lines.push("In my own words:", ownBarrier.trim(), "");
    }
    return lines.join("\n").trim();
  }, [ticked, jobRole, ownBarrier]);

  const previewText = editedText === null ? generatedText : editedText;

  function toggle(id) {
    setTicked((prev) =>
      prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id]
    );
    if (editedText !== null) {
      setStatus(
        "Ticks changed. Your edited wording is kept — use “Rebuild wording from ticks” if you want the new ticks included."
      );
    }
  }

  function guardExport() {
    if (exportUnlocked) {
      setGateAttempted(false);
      return true;
    }
    setGateAttempted(true);
    setStatus(gateMessageFor(email, consent));
    if (gateRef.current) {
      gateRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    if (emailRef.current) emailRef.current.focus({ preventScroll: true });
    return false;
  }

  async function handleCopy() {
    if (!guardExport()) return;
    const ok = await copyTextToClipboard(previewText);
    setStatus(
      ok
        ? "Access to Work wording copied to your clipboard."
        : "Copy did not work in this browser — please select the wording and copy it by hand."
    );
  }

  async function handlePdf() {
    if (!guardExport()) return;
    try {
      await downloadPdfText(previewText, "access-to-work-wording.pdf");
      setStatus("PDF downloaded.");
    } catch (e) {
      setStatus("The PDF download did not work in this browser. Please use Copy, then paste into a document.");
    }
  }

  async function handleWord() {
    if (!guardExport()) return;
    const kind = await downloadWordText(previewText, "access-to-work-wording");
    setStatus(
      kind === "docx"
        ? "Word document downloaded."
        : "Word download fell back to a .doc file — it will open in Word."
    );
  }

  const segmented = (selected) =>
    "cursor-pointer rounded-full px-4 py-2 text-sm transition focus-within:ring-2 focus-within:ring-[#0E9488] focus-within:ring-offset-1 " +
    (selected
      ? "bg-[#0C2D4D] font-semibold text-white shadow"
      : "text-slate-700 hover:text-[#0C2D4D]");

  const tickLabel = (selected) =>
    "flex cursor-pointer items-center gap-3 rounded-xl border-2 px-3 py-2.5 text-sm transition focus-within:ring-2 focus-within:ring-[#0E9488] focus-within:ring-offset-1 " +
    (selected
      ? "border-[#0E9488] bg-teal-50 font-medium text-[#0C2D4D]"
      : "border-slate-200 bg-white text-slate-800 hover:border-teal-300");

  const locked = !exportUnlocked;

  return (
    <main className="ws-container">
      <section className="ws-section">
        <p className="ws-eyebrow">Access to Work Builder · Free for a limited launch period</p>
        <h1 className="ws-h1">Build my Access to Work wording online</h1>
        <p className="ws-lead">
          Tick the difficulties that apply to you. Your wording is built in
          your browser. The words you type into your wording stay in your browser and are not stored by WaitSupport. Copy or download your wording before closing
          this tab.
        </p>
        <p style={{ marginTop: "0.75rem" }}>
          If you are waiting for an ADHD or autism assessment — or think
          you may have ADHD, autism, or both — you do not need a diagnosis
          to apply for Access to Work. GOV.UK says: “You do not need to be
          diagnosed with a condition to apply.” What matters is how your
          condition affects your work and what support would help. This
          builder turns the difficulties you tick into barrier, effect and
          support wording you can edit and copy into your application.
        </p>
        <p style={{ marginTop: "0.75rem" }}>
          England, Scotland and Wales — Northern Ireland has a different
          scheme. This builder is not an application and does not submit
          anything for you. Read the full guide:{" "}
          <Link href="/blog/access-to-work-adhd-autism-without-diagnosis">
            Access to Work for ADHD and Autism Without a Diagnosis
          </Link>
          .
        </p>
        <p className="ws-notice" style={{ marginTop: "1rem" }}>
          <strong>Free for a limited launch period:</strong> Copy, PDF and
          Word unlock after you enter your email and tick consent beside the
          preview. Describe a harder day, not your best day — if you cope by
          working late, skipping breaks or spending the weekend recovering,
          write that down. The effort counts, not just the result.
        </p>

        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_30rem]">
          <div className="space-y-6">
            <div className="ws-card p-5 sm:p-6">
              <p className="ws-eyebrow">Step 1</p>
              <h2 className="ws-h2">Which examples fit you?</h2>
              <p className="mt-2 text-sm text-slate-600">
                You do not have to choose one label to describe your needs.
                Difficulties from both lists can apply, and they can pull in
                opposite directions — needing routine and predictability, and
                also struggling to start or finish tasks inside that routine.
              </p>
              <div
                className="mt-3 inline-flex flex-wrap rounded-full bg-slate-100 p-1"
                role="radiogroup"
                aria-label="Which examples to show"
              >
                {[
                  { id: "adhd", label: "ADHD" },
                  { id: "autism", label: "Autism" },
                  { id: "both", label: "Both" },
                ].map((o) => (
                  <label key={o.id} className={segmented(condition === o.id)}>
                    <input
                      type="radio"
                      name="atw-condition"
                      value={o.id}
                      checked={condition === o.id}
                      onChange={() => setCondition(o.id)}
                      className="sr-only"
                    />
                    {o.label}
                  </label>
                ))}
              </div>
              <div className="mt-4">
                <label className="ws-label" htmlFor="atw-job">
                  Your job (optional)
                </label>
                <input
                  id="atw-job"
                  type="text"
                  className="ws-input"
                  value={jobRole}
                  onChange={(e) => setJobRole(e.target.value)}
                  placeholder="e.g. Sales Assistant, office based"
                />
              </div>
            </div>

            <div className="ws-card p-5 sm:p-6">
              <p className="ws-eyebrow">Step 2</p>
              <h2 className="ws-h2">Tick the difficulties that apply to you</h2>
              <p className="mt-2 text-sm text-slate-600">
                These are examples of barriers people describe, not a
                checklist you must match. Only tick what is true for you, and
                edit the wording into your own words.
              </p>
              {visibleGroups.map((group) => (
                <fieldset key={group.id} className="mt-5">
                  <legend className="font-semibold text-[#0C2D4D]">
                    {group.label}
                  </legend>
                  <div className="mt-2 grid gap-2">
                    {group.items.map((item) => (
                      <label
                        key={item.id}
                        className={tickLabel(ticked.includes(item.id))}
                      >
                        <input
                          type="checkbox"
                          checked={ticked.includes(item.id)}
                          onChange={() => toggle(item.id)}
                          className="ws-checkbox shrink-0"
                        />
                        <span>{item.label}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              ))}
              <p className="mt-3 text-sm text-slate-600" aria-live="polite">
                {ticked.length}{" "}
                {ticked.length === 1 ? "difficulty" : "difficulties"} ticked.
              </p>
              <div className="mt-4">
                <label className="ws-label" htmlFor="atw-own">
                  Add your own barrier, in your own words (optional)
                </label>
                <textarea
                  id="atw-own"
                  className="ws-input"
                  rows={4}
                  value={ownBarrier}
                  onChange={(e) => setOwnBarrier(e.target.value)}
                  placeholder="Barrier, effect on your work, and support that would help — if you do not know what support you need, say so. Exploring that is part of the process."
                />
              </div>
            </div>
          </div>

          <aside
            aria-label="Your Access to Work wording"
            className="scroll-mt-24 lg:sticky lg:top-24"
          >
            <div className="ws-card p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="ws-eyebrow">Live preview</p>
                  <h2 className="text-lg font-bold text-[#0C2D4D]">
                    Your application wording
                  </h2>
                </div>
                <span className="ws-badge ws-badge-free">FREE</span>
              </div>
              <p className="mt-3 text-sm text-slate-600">
                Edit the wording in your own words before you copy or
                download it. Your edits are kept when you tick more
                difficulties.
              </p>
              <label className="ws-label mt-3" htmlFor="atw-preview">
                Barrier, effect and support wording — editable
              </label>
              <textarea
                id="atw-preview"
                className="ws-input"
                rows={16}
                value={previewText}
                onChange={(e) => setEditedText(e.target.value)}
              />
              {editedText !== null && (
                <p className="mt-3">
                  <button
                    type="button"
                    className="ws-btn ws-btn-ghost"
                    onClick={() => {
                      setEditedText(null);
                      setStatus("Wording rebuilt from your ticks.");
                    }}
                  >
                    Rebuild wording from ticks
                  </button>
                </p>
              )}

              <div ref={gateRef} className="mt-5" style={{ scrollMarginTop: "6rem" }}>
                <EmailGate
                  idPrefix="ws-atw"
                  heading="Free launch access — get your wording"
                  what="Copy, PDF and Word for your Access to Work wording"
                  email={email}
                  consent={consent}
                  onEmailChange={setEmail}
                  onConsentChange={setConsent}
                  attempted={gateAttempted}
                  inputRef={emailRef}
                />
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2.5">
                {[
                  { label: "Copy", onClick: handleCopy, primary: true },
                  { label: "PDF", onClick: handlePdf },
                  { label: "Word", onClick: handleWord },
                ].map((btn) => (
                  <button
                    key={btn.label}
                    type="button"
                    onClick={btn.onClick}
                    aria-disabled={locked}
                    title={
                      locked
                        ? "Enter your email and tick consent to unlock"
                        : undefined
                    }
                    className={
                      "ws-btn inline-flex items-center justify-center gap-1.5 px-3 " +
                      (locked
                        ? "cursor-not-allowed border border-slate-300 bg-slate-100 text-slate-500 shadow-none hover:bg-slate-100"
                        : btn.primary
                          ? "ws-btn-primary"
                          : "ws-btn-navy")
                    }
                  >
                    {locked && <LockIcon />}
                    {btn.label}
                  </button>
                ))}
              </div>
              {locked && (
                <p className="mt-2 text-center text-xs font-medium text-slate-500">
                  Locked until you enter your email and tick consent above.
                </p>
              )}
              <div aria-live="polite" role="status">
                {status && <p className="ws-notice mt-3 text-sm">{status}</p>}
              </div>
              <p className="mt-4 text-xs leading-relaxed text-slate-500">
                This is general information, not legal or benefits advice.
                Rules can change — check GOV.UK for the current position
                before you apply, and apply before you incur costs. Support
                you put in place before applying is not covered.
              </p>
            </div>
          </aside>
        </div>

        <div className="ws-card" style={{ marginTop: "2rem", textAlign: "center" }}>
          <h2 className="ws-h2" style={{ marginTop: 0 }}>
            Need adjustments from your employer too?
          </h2>
          <p>
            Access to Work is separate from your employer&rsquo;s duty to
            make reasonable adjustments. That duty applies where a person
            meets the Equality Act disability definition and the employer
            knows, or could reasonably be expected to know, about it — it
            does not apply automatically in every case. While you wait, ask
            your employer about adjustments you need now — you do not have
            to wait for an Access to Work decision before starting that
            conversation.
          </p>
          <p
            style={{
              marginTop: "1rem",
              display: "flex",
              flexWrap: "wrap",
              gap: "0.75rem",
              justifyContent: "center",
            }}
          >
            <Link
              href="/letter-generator?letter=workplace"
              className="ws-btn ws-btn-primary"
            >
              Build my workplace letter — free for a limited launch period
            </Link>
            <Link href="/evidence-pack-builder" className="ws-btn ws-btn-ghost">
              Open the Evidence Pack Builder
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
