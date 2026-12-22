import { webcrypto } from "node:crypto";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  hashResults,
  verificationRequestSchema,
  resultsSendSchema,
  MAX_RESULTS_LENGTH,
} from "@/lib/results-email";
import {
  createEmailTicket,
  verifyEmailTicket,
  sendVerifiedResults,
  requestResultsCode,
} from "@/lib/results-email.server";
const secret = "synthetic-test-signing-value-only";
const summary = "# Example results\nARR: $100\nOutlook: <script>example</script>";
const email = "recipient@example.com";
beforeEach(() => {
  vi.stubGlobal("crypto", webcrypto);
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe("optional results email rules", () => {
  it("requires explicit consent and one valid recipient", async () => {
    const input = { email, summaryHash: await hashResults(summary), consent: true };
    expect(verificationRequestSchema.safeParse(input).success).toBe(true);
    expect(verificationRequestSchema.safeParse({ ...input, consent: false }).success).toBe(false);
    expect(
      verificationRequestSchema.safeParse({ ...input, email: `${email},other@example.com` })
        .success,
    ).toBe(false);
  });
  it("bounds results and requires consent again for sending", () => {
    const input = { ticket: "ticket", code: "12345678", summary, consent: true };
    expect(resultsSendSchema.safeParse(input).success).toBe(true);
    expect(resultsSendSchema.safeParse({ ...input, consent: false }).success).toBe(false);
    expect(
      resultsSendSchema.safeParse({ ...input, summary: "x".repeat(MAX_RESULTS_LENGTH + 1) })
        .success,
    ).toBe(false);
  });
  it("accepts only the code for the same recipient and unchanged summary", async () => {
    const issued = await createEmailTicket(email, await hashResults(summary), secret);
    expect(await verifyEmailTicket(issued.ticket, issued.code, summary, secret)).toEqual({
      email,
      id: issued.id,
    });
    expect(
      await verifyEmailTicket(
        issued.ticket,
        issued.code === "00000000" ? "11111111" : "00000000",
        summary,
        secret,
      ),
    ).toBeNull();
    expect(
      await verifyEmailTicket(issued.ticket, issued.code, summary + "changed", secret),
    ).toBeNull();
    expect(
      await verifyEmailTicket(issued.ticket + "tampered", issued.code, summary, secret),
    ).toBeNull();
  });
  it("expires verification after ten minutes", async () => {
    const now = Date.now();
    const issued = await createEmailTicket(email, await hashResults(summary), secret, now);
    expect(
      await verifyEmailTicket(issued.ticket, issued.code, summary, secret, now + 600_000),
    ).toBeNull();
  });
  it("never calls Resend for an invalid verification ticket", async () => {
    vi.stubEnv("RESULTS_EMAIL_SIGNING_SECRET", secret);
    const fetcher = vi.fn();
    vi.stubGlobal("fetch", fetcher);
    expect((await sendVerifiedResults({ ticket: "invalid", code: "12345678", summary })).ok).toBe(
      false,
    );
    expect(fetcher).not.toHaveBeenCalled();
  });
  it("sends a fixed verification email with no financial results", async () => {
    vi.stubEnv("RESULTS_EMAIL_SIGNING_SECRET", secret);
    vi.stubEnv("RESEND_API_KEY", "synthetic-test-api-value");
    const fetcher = vi
      .fn()
      .mockResolvedValue(new Response(JSON.stringify({ id: "test-id" }), { status: 200 }));
    vi.stubGlobal("fetch", fetcher);
    expect((await requestResultsCode({ email, summaryHash: await hashResults(summary) })).ok).toBe(
      true,
    );
    const body = JSON.parse(fetcher.mock.calls[0]?.[1].body as string);
    expect(body.to).toEqual([email]);
    expect(body.text).not.toContain(summary);
    expect(body.text).not.toContain("ARR");
  });
  it("uses the signed recipient, plain text results, and stable idempotency on retries", async () => {
    vi.stubEnv("RESULTS_EMAIL_SIGNING_SECRET", secret);
    vi.stubEnv("RESEND_API_KEY", "synthetic-test-api-value");
    const fetcher = vi
      .fn()
      .mockResolvedValue(new Response(JSON.stringify({ id: "test-id" }), { status: 200 }));
    vi.stubGlobal("fetch", fetcher);
    const issued = await createEmailTicket(email, await hashResults(summary), secret);
    const data = { ticket: issued.ticket, code: issued.code, summary };
    expect((await sendVerifiedResults(data)).ok).toBe(true);
    fetcher.mockResolvedValue(new Response(JSON.stringify({ id: "test-id" }), { status: 200 }));
    expect((await sendVerifiedResults(data)).ok).toBe(true);
    const body = JSON.parse(fetcher.mock.calls[0]?.[1].body as string);
    expect(body.to).toEqual([email]);
    expect(body.from).toContain("sheena@sharc.ai");
    expect(body.text).toContain(summary);
    expect(body.html).toBeUndefined();
    expect(fetcher.mock.calls[0]?.[1].headers["Idempotency-Key"]).toBe(
      fetcher.mock.calls[1]?.[1].headers["Idempotency-Key"],
    );
  });
  it("returns only fixed diagnostics for provider failures", async () => {
    vi.stubEnv("RESULTS_EMAIL_SIGNING_SECRET", secret);
    vi.stubEnv("RESEND_API_KEY", "synthetic-test-api-value");
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(new Response("private recipient and figures", { status: 403 })),
    );
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    const result = await requestResultsCode({ email, summaryHash: await hashResults(summary) });
    expect(result.ok).toBe(false);
    expect(JSON.stringify(result)).not.toContain("private recipient");
    expect(spy).toHaveBeenCalledWith("Results email provider refused request", 403);
    spy.mockRestore();
  });
});
