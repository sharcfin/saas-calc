import { z } from "zod";

export const MAX_RESULTS_LENGTH = 40_000;
export const RESULTS_EMAIL_SUBJECT = "Your Sharc SaaS Metrics Dashboard results";
export const emailAddressSchema = z.string().trim().email().max(254);
export const verificationRequestSchema = z
  .object({
    email: emailAddressSchema,
    summaryHash: z.string().regex(/^[a-f0-9]{64}$/),
    consent: z.literal(true),
  })
  .strict();
export const resultsSendSchema = z
  .object({
    ticket: z.string().min(1).max(2048),
    code: z.string().regex(/^\d{8}$/),
    summary: z.string().min(1).max(MAX_RESULTS_LENGTH),
    consent: z.literal(true),
  })
  .strict();
export type EmailOutcome = { ok: true } | { ok: false; message: string };
export type VerificationOutcome = { ok: true; ticket: string } | { ok: false; message: string };

export async function hashResults(summary: string): Promise<string> {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(summary));
  return Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, "0")).join("");
}

export function resultsEmailText(summary: string): string {
  return `${summary}\n\nYou requested these results from Sharc SaaS Metrics Dashboard.\nFinancial information may be sensitive. Share only with authorized recipients.\n`;
}
