import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  emailAddressSchema,
  hashResults,
  MAX_RESULTS_LENGTH,
  type VerificationOutcome,
  type EmailOutcome,
} from "@/lib/results-email";
import { requestEmailVerification, sendResultsEmail } from "@/lib/results-email.functions";

const button =
  "inline-flex items-center justify-center rounded-md border border-border px-3 py-1.5 text-sm hover:bg-surface disabled:opacity-50";
export function EmailResults({ summary }: { summary: string }) {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [code, setCode] = useState("");
  const [ticket, setTicket] = useState("");
  const [frozenSummary, setFrozenSummary] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const request = useServerFn(requestEmailVerification);
  const send = useServerFn(sendResultsEmail);
  const requestMutation = useMutation<
    VerificationOutcome,
    Error,
    { email: string; summaryHash: string; consent: true }
  >({ mutationFn: (data) => request({ data }) });
  const sendMutation = useMutation<
    EmailOutcome,
    Error,
    { ticket: string; code: string; summary: string; consent: true }
  >({ mutationFn: (data) => send({ data }) });
  const pending = requestMutation.isPending || sendMutation.isPending;
  const validEmail = emailAddressSchema.safeParse(email).success;
  const validSummary = summary.length > 0 && summary.length <= MAX_RESULTS_LENGTH;
  const reset = () => {
    setEmail("");
    setConsent(false);
    setCode("");
    setTicket("");
    setFrozenSummary("");
    setMessage("");
    setSent(false);
  };
  const requestCode = async () => {
    if (!validEmail || !consent || !validSummary) return;
    setMessage("");
    try {
      const snapshot = summary;
      const result = await requestMutation.mutateAsync({
        email: email.trim(),
        summaryHash: await hashResults(snapshot),
        consent: true,
      });
      if (result.ok) {
        setTicket(result.ticket);
        setFrozenSummary(snapshot);
        setCode("");
        setMessage("Verification email accepted by Resend. Check your inbox for the 8-digit code.");
      } else setMessage(result.message);
    } catch {
      setMessage("Unable to request a code. Try again later or use Copy or Download.");
    }
  };
  const sendResults = async () => {
    if (!consent || !/^\d{8}$/.test(code) || !ticket) return;
    setMessage("");
    try {
      const result = await sendMutation.mutateAsync({
        ticket,
        code,
        summary: frozenSummary,
        consent: true,
      });
      if (result.ok) {
        setSent(true);
        setTicket("");
        setFrozenSummary("");
        setCode("");
        setMessage(
          "Results email accepted by Resend. Check your inbox; delivery may take a moment.",
        );
      } else setMessage(result.message);
    } catch {
      setMessage("Sending could not be confirmed. Try again or use Copy or Download.");
    }
  };
  return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        if (pending) return;
        setOpen(value);
        reset();
      }}
    >
      <DialogTrigger asChild>
        <button type="button" className={button}>
          Email results
        </button>
      </DialogTrigger>
      <DialogContent className="max-h-[90dvh] w-[calc(100vw_-_2rem)] min-w-0 grid-cols-[minmax(0,1fr)] overflow-y-auto rounded-lg border-border shadow-none">
        <DialogHeader>
          <DialogTitle>Email results</DialogTitle>
          <DialogDescription>
            Send the current Board summary, including management outlook. No CSV file is attached.
            Verify your email before sending.
          </DialogDescription>
        </DialogHeader>
        {sent ? (
          <p role="status" className="text-sm">
            {message}
          </p>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void (ticket ? sendResults() : requestCode());
            }}
            className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-4"
          >
            <label className="grid gap-1 text-sm">
              Your email address
              <input
                type="email"
                autoComplete="email"
                required
                maxLength={254}
                value={email}
                disabled={pending || !!ticket}
                onChange={(e) => setEmail(e.target.value)}
                className="min-w-0 rounded-md border border-border bg-background px-3 py-2"
              />
            </label>
            <label className="flex items-start gap-2 text-sm">
              <input
                type="checkbox"
                checked={consent}
                disabled={pending}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-1 shrink-0"
              />
              <span>
                I authorize sending this summary, including company name and financial results,
                through the dashboard and Resend to my verified email address.
              </span>
            </label>
            <p className="text-xs text-muted-foreground">
              Optional. Calculations stay in your browser. When you send, the summary and email
              address leave your browser for delivery and can be viewed in the sender’s Resend
              account.{" "}
              <Link
                to="/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary underline"
              >
                Data, Privacy &amp; Use
              </Link>
            </p>
            <details className="text-sm">
              <summary className="cursor-pointer text-primary">Review email contents</summary>
              <pre className="mt-2 min-w-0 max-w-full max-h-48 overflow-y-auto whitespace-pre-wrap break-words rounded-md border border-border p-3 text-xs">
                {ticket ? frozenSummary : summary}
              </pre>
            </details>
            {!validSummary && (
              <p className="text-sm">
                This summary is too long to email. Use Copy or Download instead.
              </p>
            )}
            {ticket && (
              <>
                <label className="grid gap-1 text-sm">
                  Verification code
                  <input
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    pattern="[0-9]{8}"
                    maxLength={8}
                    required
                    value={code}
                    disabled={pending}
                    onChange={(e) => setCode(e.target.value)}
                    className="rounded-md border border-border bg-background px-3 py-2"
                  />
                </label>
                <p className="text-xs text-muted-foreground">
                  Code expires in 10 minutes. This sends the summary you reviewed when requesting
                  the code.
                </p>
                <button
                  type="button"
                  className={`${button} justify-self-start`}
                  disabled={pending}
                  onClick={() => {
                    setTicket("");
                    setCode("");
                    setFrozenSummary("");
                    setMessage("");
                  }}
                >
                  Change email or request a new code
                </button>
              </>
            )}
            {message && (
              <p role="status" className="text-sm">
                {message}
              </p>
            )}
            <button
              type="submit"
              className={button}
              disabled={
                pending ||
                !consent ||
                !validEmail ||
                !validSummary ||
                (!!ticket && !/^\d{8}$/.test(code))
              }
            >
              {pending ? "Please wait…" : ticket ? "Send results" : "Send verification code"}
            </button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
