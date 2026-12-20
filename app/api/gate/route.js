// Gate email to Google Sheet via an Apps Script webhook.
// Inactive until GOOGLE_SHEET_WEBHOOK_URL is set in the server
// environment (Vercel). The webhook URL and the optional shared
// secret are server-only env vars, never hardcoded, never sent
// to the browser. Downloads never wait on this route: every
// failure path still returns ok so nothing blocks the user.
// The email address is never written to logs.

import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SOURCE_RE = /^[a-z0-9][a-z0-9-]{0,63}$/;

// Basic in-memory rate limit per IP. Serverless instances do
// not share memory, so this only slows bursts on one instance.
// The Apps Script side also dedupes rows.
const WINDOW_MS = 60 * 1000;
const MAX_PER_WINDOW = 10;
const hits = new Map();

function rateLimited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > MAX_PER_WINDOW;
}

function cleanPageUrl(value) {
  const raw = String(value || "").trim().slice(0, 500);
  if (!raw) return "";
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:" && url.protocol !== "http:") return "";
    return url.origin + url.pathname;
  } catch (e) {
    return raw.startsWith("/") ? raw.split("?")[0] : "";
  }
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return NextResponse.json({ ok: false, error: "bad_json" }, { status: 400 });
  }

  const email = String(body?.email || "").trim().toLowerCase().slice(0, 254);
  const consent = body?.consent === true;
  const source = String(body?.source || "").trim().toLowerCase();
  const pageUrl = cleanPageUrl(body?.pageUrl);

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: "invalid_email" }, { status: 400 });
  }
  if (!consent) {
    return NextResponse.json({ ok: false, error: "consent_required" }, { status: 400 });
  }
  if (!SOURCE_RE.test(source)) {
    return NextResponse.json({ ok: false, error: "invalid_source" }, { status: 400 });
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: true, stored: false, reason: "rate_limited" });
  }

  // Real email storage stays OFF until Nomi decides the
  // wording truth change in the same deploy. Default off.
  if ((process.env.EMAIL_SHEET_STORAGE_ENABLED || "").trim().toLowerCase() !== "true") {
    return NextResponse.json({ ok: true, stored: false, reason: "storage_disabled" });
  }

  const webhookUrl = (process.env.GOOGLE_SHEET_WEBHOOK_URL || "").trim();
  if (!webhookUrl) {
    // Sheet not attached yet. Nothing is stored anywhere.
    return NextResponse.json({ ok: true, stored: false, reason: "not_configured" });
  }

  const payload = {
    email,
    consent: "yes",
    source,
    pageUrl,
    submittedAt: new Date().toISOString(),
  };
  const secret = (process.env.GOOGLE_SHEET_WEBHOOK_SECRET || "").trim();
  if (secret) payload.secret = secret;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4000);
  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
      redirect: "follow",
    });
    const text = await res.text().catch(() => "");
    let status = "";
    try {
      status = JSON.parse(text)?.status || "";
    } catch (e) {
      status = "";
    }
    if (!res.ok || (status !== "added" && status !== "duplicate")) {
      console.error("gate sheet webhook failed", res.status, status || "no_status");
      return NextResponse.json({ ok: true, stored: false, reason: "webhook_failed" });
    }
    return NextResponse.json({ ok: true, stored: true, status });
  } catch (err) {
    console.error("gate sheet webhook error", err?.name || "error");
    return NextResponse.json({ ok: true, stored: false, reason: "webhook_error" });
  } finally {
    clearTimeout(timer);
  }
}
