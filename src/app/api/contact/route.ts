import { NextResponse } from "next/server";
import { deliverSubmission } from "@/lib/submissions";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function text(value: unknown, max = 2_000) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  let data: unknown;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (!isRecord(data)) {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  // Honeypot: real people never fill this hidden field.
  if (text(data.website)) {
    return NextResponse.json({ ok: true });
  }

  const name = text(data.name, 120);
  const email = text(data.email, 254);
  const details = text(data.details, 6_000);
  const errors: Record<string, string> = {};

  if (name.length < 2) errors.name = "Please provide your name.";
  if (!emailPattern.test(email)) errors.email = "Please provide a valid email address.";
  if (details.length < 40) errors.details = "Please add a little more context.";
  if (data.consent !== true) errors.consent = "Consent is required.";

  if (Object.keys(errors).length) {
    return NextResponse.json({ error: "Please check the form.", errors }, { status: 422 });
  }

  try {
    await deliverSubmission("contact", {
      name,
      email,
      company: text(data.company, 160),
      role: text(data.role, 160),
      interest: text(data.interest, 160),
      budget: text(data.budget, 80),
      timeline: text(data.timeline, 80),
      sector: text(data.sector, 120),
      referral: text(data.referral, 160),
      details,
    });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "We could not deliver your message. Please email hello@sable.studio." },
      { status: 502 },
    );
  }
}
