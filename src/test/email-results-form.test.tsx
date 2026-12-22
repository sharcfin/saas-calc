import { webcrypto } from "node:crypto";
import { fireEvent, render, screen, waitFor, cleanup } from "@testing-library/react";
import { beforeEach, afterEach, expect, it, vi } from "vitest";
import { EmailResults } from "@/components/calc/EmailResults";
import { TestRouterContext } from "./router-context";
const request = vi.hoisted(() => vi.fn());
const send = vi.hoisted(() => vi.fn());
vi.mock("@/lib/results-email.functions", () => ({
  requestEmailVerification: request,
  sendResultsEmail: send,
}));
vi.mock("@tanstack/react-start", () => ({ useServerFn: (fn: unknown) => fn }));
beforeEach(() => {
  vi.stubGlobal("crypto", webcrypto);
  request.mockReset();
  send.mockReset();
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});
it("requires consent and verification, then sends the reviewed summary only to the verified ticket", async () => {
  request.mockResolvedValue({ ok: true, ticket: "synthetic-ticket" });
  send.mockResolvedValue({ ok: true });
  const view = render(
    <TestRouterContext>
      <EmailResults summary="original summary" />
    </TestRouterContext>,
  );
  fireEvent.click(screen.getByRole("button", { name: /^Email results$/ }));
  fireEvent.change(screen.getByLabelText("Your email address"), {
    target: { value: "person@example.com" },
  });
  expect(screen.getByRole("button", { name: "Send verification code" })).toBeDisabled();
  fireEvent.click(screen.getByRole("checkbox"));
  fireEvent.click(screen.getByRole("button", { name: "Send verification code" }));
  await screen.findByLabelText("Verification code");
  expect(request.mock.calls[0]?.[0].data).not.toHaveProperty("summary");
  view.rerender(
    <TestRouterContext>
      <EmailResults summary="later summary" />
    </TestRouterContext>,
  );
  fireEvent.change(screen.getByLabelText("Verification code"), { target: { value: "12345678" } });
  fireEvent.click(screen.getByRole("button", { name: /^Send results$/ }));
  await waitFor(() =>
    expect(send).toHaveBeenCalledWith({
      data: {
        ticket: "synthetic-ticket",
        code: "12345678",
        summary: "original summary",
        consent: true,
      },
    }),
  );
  expect(await screen.findByText(/Results email accepted by Resend/)).toBeVisible();
});
it("clears the recipient and consent when the form closes", () => {
  render(
    <TestRouterContext>
      <EmailResults summary="summary" />
    </TestRouterContext>,
  );
  fireEvent.click(screen.getByRole("button", { name: /^Email results$/ }));
  fireEvent.change(screen.getByLabelText("Your email address"), {
    target: { value: "person@example.com" },
  });
  fireEvent.click(screen.getByRole("checkbox"));
  fireEvent.click(screen.getByRole("button", { name: /^Close$/ }));
  fireEvent.click(screen.getByRole("button", { name: /^Email results$/ }));
  expect(screen.getByLabelText("Your email address")).toHaveValue("");
  expect(screen.getByRole("checkbox")).not.toBeChecked();
});
