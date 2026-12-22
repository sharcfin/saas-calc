import { createServerFn } from "@tanstack/react-start";
import { verificationRequestSchema, resultsSendSchema } from "./results-email";

export const requestEmailVerification = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => {
    const parsed = verificationRequestSchema.safeParse(input);
    if (!parsed.success) throw new Error("Invalid results email verification request");
    return parsed.data;
  })
  .handler(async ({ data }) => {
    const { requestResultsCode } = await import("./results-email.server");
    return requestResultsCode(data);
  });
export const sendResultsEmail = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => {
    const parsed = resultsSendSchema.safeParse(input);
    if (!parsed.success) throw new Error("Invalid results email send request");
    return parsed.data;
  })
  .handler(async ({ data }) => {
    const { sendVerifiedResults } = await import("./results-email.server");
    return sendVerifiedResults(data);
  });
