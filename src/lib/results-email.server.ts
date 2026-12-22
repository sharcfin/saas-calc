import { z } from "zod";
import {
  hashResults,
  resultsEmailText,
  RESULTS_EMAIL_SUBJECT,
  type EmailOutcome,
  type VerificationOutcome,
} from "./results-email";

const ticketSchema = z
  .object({
    email: z.string().email().max(254),
    hash: z.string().regex(/^[a-f0-9]{64}$/),
    codeMac: z.string(),
    expires: z.number().int(),
    id: z.string().uuid(),
  })
  .strict();
const LIFETIME = 10 * 60_000;
const FROM = "Sharc SaaS Metrics Dashboard <sheena@sharc.ai>";
const INVALID = "The code is incorrect or expired. Request a new code and try again.";

function base64(bytes: Uint8Array): string {
  return btoa(String.fromCharCode(...bytes))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}
function unbase64(value: string): Uint8Array<ArrayBuffer> {
  return Uint8Array.from(atob(value.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
}
async function key(secret: string) {
  return crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"],
  );
}
async function mac(value: string, secret: string): Promise<string> {
  return base64(
    new Uint8Array(
      await crypto.subtle.sign("HMAC", await key(secret), new TextEncoder().encode(value)),
    ),
  );
}

export async function createEmailTicket(
  email: string,
  hash: string,
  secret: string,
  now = Date.now(),
) {
  const id = crypto.randomUUID();
  const value = crypto.getRandomValues(new Uint32Array(1))[0] ?? 0;
  const code = (value % 100_000_000).toString().padStart(8, "0");
  const payload = {
    email,
    hash,
    codeMac: await mac(`${id}:${code}`, secret),
    expires: now + LIFETIME,
    id,
  };
  const encoded = base64(new TextEncoder().encode(JSON.stringify(payload)));
  return { ticket: `${encoded}.${await mac(encoded, secret)}`, code, id };
}

export async function verifyEmailTicket(
  ticket: string,
  code: string,
  summary: string,
  secret: string,
  now = Date.now(),
) {
  try {
    const parts = ticket.split(".");
    const encoded = parts[0];
    const signature = parts[1];
    if (parts.length !== 2 || !encoded || !signature) return null;
    if (
      !(await crypto.subtle.verify(
        "HMAC",
        await key(secret),
        unbase64(signature),
        new TextEncoder().encode(encoded),
      ))
    )
      return null;
    const payload = ticketSchema.safeParse(JSON.parse(new TextDecoder().decode(unbase64(encoded))));
    if (!payload.success) return null;
    const p = payload.data;
    if (p.expires <= now || p.expires > now + LIFETIME) return null;
    if (
      !(await crypto.subtle.verify(
        "HMAC",
        await key(secret),
        unbase64(p.codeMac),
        new TextEncoder().encode(`${p.id}:${code}`),
      ))
    )
      return null;
    if (p.hash !== (await hashResults(summary))) return null;
    return { email: p.email, id: p.id };
  } catch {
    return null;
  }
}

async function sendEmail(
  to: string,
  subject: string,
  text: string,
  id: string,
): Promise<EmailOutcome> {
  const apiKey = process.env["RESEND_API_KEY"];
  if (!apiKey)
    return { ok: false, message: "Email sending is not configured. Use Copy or Download instead." };
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": id,
      },
      body: JSON.stringify({ from: FROM, to: [to], subject, text }),
    });
    if (!response.ok) {
      // Keep provider bodies out of diagnostics: they can echo recipients or content.
      console.error("Results email provider refused request", response.status);
      return {
        ok: false,
        message:
          response.status === 429
            ? "Email sending is busy. Try again later."
            : "Resend could not send this email. Use Copy or Download, or try again later.",
      };
    }
    const result: unknown = await response.json();
    if (!z.object({ id: z.string().min(1) }).safeParse(result).success)
      return { ok: false, message: "Email acceptance could not be confirmed. Try again." };
    return { ok: true };
  } catch {
    return { ok: false, message: "Email sending could not be confirmed. Try again later." };
  }
}

export async function requestResultsCode(data: {
  email: string;
  summaryHash: string;
}): Promise<VerificationOutcome> {
  const secret = process.env["RESULTS_EMAIL_SIGNING_SECRET"];
  if (!secret)
    return {
      ok: false,
      message: "Email verification is not configured. Use Copy or Download instead.",
    };
  const { ticket, code, id } = await createEmailTicket(data.email, data.summaryHash, secret);
  const sent = await sendEmail(
    data.email,
    "Verify your email for Sharc results",
    `Your Sharc results verification code is ${code}.\n\nIt expires in 10 minutes. Enter it in the dashboard to send your results. No financial results are included in this email.\n\nIf you did not request this code, ignore this email.`,
    `results-code/${id}`,
  );
  return sent.ok ? { ok: true, ticket } : sent;
}
export async function sendVerifiedResults(data: {
  ticket: string;
  code: string;
  summary: string;
}): Promise<EmailOutcome> {
  const secret = process.env["RESULTS_EMAIL_SIGNING_SECRET"];
  if (!secret) return { ok: false, message: "Email verification is not configured." };
  const verified = await verifyEmailTicket(data.ticket, data.code, data.summary, secret);
  if (!verified) return { ok: false, message: INVALID };
  return sendEmail(
    verified.email,
    RESULTS_EMAIL_SUBJECT,
    resultsEmailText(data.summary),
    `results-report/${verified.id}`,
  );
}
