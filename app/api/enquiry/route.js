import { NextResponse } from "next/server";

// Note: In-memory rate limiting is best-effort per serverless instance and resets on cold starts.
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const UPSTREAM_TIMEOUT_MS = 10000;

const ipRequests = new Map();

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

function splitFullName(fullName) {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return { first_name: "", last_name: "" };
  return {
    first_name: parts[0],
    last_name: parts.slice(1).join(" "),
  };
}

export async function POST(request) {
  try {
    if (process.env.N8N_ENQUIRY_ENABLED !== "true") {
      return NextResponse.json(
        {
          ok: false,
          code: "DISABLED",
          error: "Enquiry intake is currently disabled. Please book a call or email info@letsbuildbrand.com.",
        },
        { status: 503 }
      );
    }

    const ip = getClientIp(request);
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { ok: false, code: "RATE_LIMITED", error: "Too many requests. Please try again in a few minutes." },
        { status: 429 }
      );
    }

    const body = await request.json();

    // Honeypot spam check
    if (body.website && String(body.website).trim() !== "") {
      return NextResponse.json(
        { ok: false, code: "INVALID_SUBMISSION", error: "Invalid submission." },
        { status: 400 }
      );
    }

    const eventId = String(body.event_id || "").trim();
    const fullName = String(body.fullName || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const phone = String(body.phone || "").trim();
    const companyName = String(body.company || "").trim();
    const service = String(body.service || "").trim();
    const requirements = String(body.requirements || "").trim();

    if (!eventId) {
      return NextResponse.json(
        { ok: false, code: "VALIDATION_ERROR", error: "Missing enquiry event_id." },
        { status: 400 }
      );
    }

    if (!fullName || fullName.length < 2) {
      return NextResponse.json(
        { ok: false, code: "VALIDATION_ERROR", field: "fullName", error: "Please enter your full name." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      return NextResponse.json(
        { ok: false, code: "VALIDATION_ERROR", field: "email", error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    let normalizedPhone = null;
    if (phone) {
      const cleaned = phone.replace(/[\s\-().]/g, "");
      const e164 = cleaned.startsWith("+") ? cleaned : `+${cleaned}`;
      if (!/^\+[1-9]\d{6,14}$/.test(e164)) {
        return NextResponse.json(
          {
            ok: false,
            code: "VALIDATION_ERROR",
            field: "phone",
            error: "Please enter a valid international phone number (e.g. +919876543210).",
          },
          { status: 400 }
        );
      }
      normalizedPhone = e164;
    }

    if (!service) {
      return NextResponse.json(
        { ok: false, code: "VALIDATION_ERROR", field: "service", error: "Please select a service." },
        { status: 400 }
      );
    }

    const webhookUrl = process.env.N8N_ENQUIRY_WEBHOOK_URL;
    const authHeader = process.env.N8N_ENQUIRY_AUTH_HEADER || "x-api-key";
    const authSecret = process.env.N8N_ENQUIRY_AUTH_SECRET;

    if (!webhookUrl || !authSecret) {
      return NextResponse.json(
        {
          ok: false,
          code: "NOT_CONFIGURED",
          error: "Enquiry intake service is not configured yet. Please email info@letsbuildbrand.com or book a call.",
        },
        { status: 503 }
      );
    }

    const { first_name, last_name } = splitFullName(fullName);

    const payload = {
      event_id: eventId,
      first_name,
      last_name,
      full_name: fullName,
      email,
      phone: normalizedPhone,
      company_name: companyName || null,
      service,
      requirements: requirements || null,
      source: "website",
      utm: body.utm || {},
      campaign_id: body.attribution?.campaign_id || null,
      adset_id: body.attribution?.adset_id || null,
      ad_id: body.attribution?.ad_id || null,
      fbclid: body.attribution?.fbclid || null,
      page_url: body.pageUrl || null,
      submitted_at: new Date().toISOString(),
    };

    const headers = {
      "Content-Type": "application/json",
    };
    if (authSecret) {
      headers[authHeader] = authSecret;
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);

    let upstream;
    try {
      upstream = await fetch(webhookUrl, {
        method: "POST",
        headers,
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
    } catch (err) {
      clearTimeout(timeoutId);
      if (err && err.name === "AbortError") {
        return NextResponse.json(
          { ok: false, code: "TIMEOUT", error: "Request timed out. Please try again." },
          { status: 504 }
        );
      }
      return NextResponse.json(
        { ok: false, code: "UPSTREAM_ERROR", error: "Unable to reach intake service. Please try again." },
        { status: 502 }
      );
    }
    clearTimeout(timeoutId);

    const upstreamData = await upstream.json().catch(() => null);

    if (upstream.ok && upstreamData && upstreamData.ok === true && upstreamData.code === "RECEIVED") {
      return NextResponse.json({
        ok: true,
        code: "RECEIVED",
        event_id: eventId,
        message: "Your enquiry has been received. Our team will review it and get back to you shortly.",
      });
    }

    if (upstreamData && upstreamData.code === "PENDING_REVIEW") {
      return NextResponse.json(
        {
          ok: false,
          code: "PENDING_REVIEW",
          error: "Your enquiry is pending review. Please wait before retrying.",
        },
        { status: 202 }
      );
    }

    return NextResponse.json(
      {
        ok: false,
        code: (upstreamData && upstreamData.code) || "UPSTREAM_REJECTED",
        error: "Unable to confirm enquiry receipt. Please try again or email info@letsbuildbrand.com.",
      },
      { status: upstream.status >= 400 ? upstream.status : 502 }
    );
  } catch (err) {
    return NextResponse.json(
      { ok: false, code: "INTERNAL_ERROR", error: "Unexpected error processing your enquiry. Please try again." },
      { status: 500 }
    );
  }
}
