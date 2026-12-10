import { NextResponse } from "next/server";
import { deliverSubmission } from "@/lib/submissions";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let data: unknown;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const email =
    typeof data === "object" && data !== null && "email" in data
      ? String((data as { email?: unknown }).email ?? "").trim().slice(0, 254)
      : "";

  if (!emailPattern.test(email)) {
    return NextResponse.json({ error: "Please provide a valid email address." }, { status: 422 });
  }

  try {
    await deliverSubmission("newsletter", { email, source: "website-footer" });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Subscription could not be completed. Please try again." },
      { status: 502 },
    );
  }
}
