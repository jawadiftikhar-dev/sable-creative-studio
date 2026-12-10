import { NextResponse } from "next/server";
import { getJob } from "@/data/jobs";
import { deliverSubmission } from "@/lib/submissions";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function text(value: unknown, max = 2_000) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function isHttpUrl(value: string) {
  if (!value) return true;
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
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

  const job = getJob(text(data.jobSlug, 120));
  const name = text(data.name, 120);
  const email = text(data.email, 254);
  const portfolio = text(data.portfolio, 500);
  const linkedin = text(data.linkedin, 500);
  const note = text(data.note, 6_000);
  const errors: Record<string, string> = {};

  if (!job) errors.job = "That role is no longer available.";
  if (name.length < 2) errors.name = "Please provide your name.";
  if (!emailPattern.test(email)) errors.email = "Please provide a valid email address.";
  if (!isHttpUrl(portfolio)) errors.portfolio = "Please provide a valid portfolio URL.";
  if (!isHttpUrl(linkedin)) errors.linkedin = "Please provide a valid LinkedIn URL.";
  if (note.length < 30) errors.note = "Please tell us a little more.";
  if (data.consent !== true) errors.consent = "Consent is required.";

  if (Object.keys(errors).length || !job) {
    return NextResponse.json({ error: "Please check the form.", errors }, { status: 422 });
  }

  try {
    await deliverSubmission("application", {
      jobSlug: job.slug,
      jobTitle: job.title,
      name,
      email,
      portfolio,
      linkedin,
      note,
    });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "We could not send your application. Please email careers@sable.studio." },
      { status: 502 },
    );
  }
}
