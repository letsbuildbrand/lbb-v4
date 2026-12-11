import { NextResponse } from "next/server";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const DEDUPE_WINDOW_MS = 2 * 60 * 1000;

const ipRequests = new Map();
const recentSubmissions = new Map();

function getClientIp(request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return request.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(ip) {
  const now = Date.now();
  const entries = (ipRequests.get(ip) || []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (entries.length >= RATE_LIMIT_MAX) {
    ipRequests.set(ip, entries);
    return true;
  }
  entries.push(now);
  ipRequests.set(ip, entries);
  return false;
}

function isDuplicate(key) {
  const now = Date.now();
  for (const [k, ts] of recentSubmissions.entries()) {
    if (now - ts >= DEDUPE_WINDOW_MS) {
      recentSubmissions.delete(k);
    }
  }
  const prev = recentSubmissions.get(key);
  if (prev && now - prev < DEDUPE_WINDOW_MS) {
    return true;
  }
  recentSubmissions.set(key, now);
  return false;
}

export async function POST(request) {
  try {
    const ip = getClientIp(request);
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { ok: false, error: "Too many requests. Please try again in a few minutes." },
        { status: 429 }
      );
    }

    const body = await request.json();

    // Honeypot spam check
    if (body.website && String(body.website).trim() !== "") {
      return NextResponse.json(
        { ok: false, error: "Invalid submission." },
        { status: 400 }
      );
    }

    const fullName = String(body.fullName || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const phone = String(body.phone || "").trim();
    const company = String(body.company || "").trim();
    const service = String(body.service || "").trim();
    const requirements = String(body.requirements || "").trim();

    if (!fullName || fullName.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Please enter your full name." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!service) {
      return NextResponse.json(
        { ok: false, error: "Please select a service." },
        { status: 400 }
      );
    }

    if (!requirements || requirements.length < 10) {
      return NextResponse.json(
        { ok: false, error: "Please provide a brief description of your requirements (at least 10 characters)." },
        { status: 400 }
      );
    }

    const dedupeKey = `${email}:${requirements.slice(0, 80).toLowerCase()}`;
    if (isDuplicate(dedupeKey)) {
      return NextResponse.json(
        { ok: false, error: "This enquiry was already submitted. Please wait a moment before trying again." },
        { status: 409 }
      );
    }

    const webhookUrl = process.env.N8N_ENQUIRY_WEBHOOK_URL;
    const authHeader = process.env.N8N_ENQUIRY_AUTH_HEADER || "x-api-key";
    const authSecret = process.env.N8N_ENQUIRY_AUTH_SECRET;

    if (!webhookUrl) {
      return NextResponse.json(
        { ok: false, error: "Enquiry intake service is not configured yet. Please email info@letsbuildbrand.com or book a call." },
        { status: 503 }
      );
    }

    const payload = {
      fullName,
      email,
      phone: phone || null,
      company: company || null,
      service,
      requirements,
      source: body.source || "website",
      utm: body.utm || {},
      pageUrl: body.pageUrl || null,
      submittedAt: new Date().toISOString(),
    };

    const headers = {
      "Content-Type": "application/json",
    };
    if (authSecret) {
      headers[authHeader] = authSecret;
    }

    const upstream = await fetch(webhookUrl, {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
    });

    if (!upstream.ok) {
      return NextResponse.json(
        { ok: false, error: "Unable to submit your enquiry right now. Please try again or email info@letsbuildbrand.com." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Your enquiry has been received. Our team will review it and get back to you shortly.",
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: "Unexpected error processing your enquiry. Please try again." },
      { status: 500 }
    );
  }
}
