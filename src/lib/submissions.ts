type SubmissionKind = "contact" | "newsletter" | "application";

export async function deliverSubmission(
  kind: SubmissionKind,
  payload: Record<string, unknown>,
) {
  const webhook = process.env.SABLE_SUBMISSION_WEBHOOK_URL;

  if (webhook) {
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind, submittedAt: new Date().toISOString(), payload }),
      signal: AbortSignal.timeout(8_000),
    });
    if (!response.ok) {
      throw new Error(`Submission webhook returned ${response.status}`);
    }
    return;
  }

  // The site remains functional without a third-party service configured.
  // A deployment can connect its CRM or email provider through the webhook above.
  console.info(
    `[sable:${kind}] New submission received with fields: ${Object.keys(payload).join(", ")}`,
  );
}
