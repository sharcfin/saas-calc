import { beforeEach, afterEach, describe, expect, it, vi } from "vitest";
import { googleEvent, initializeGoogleAnalytics } from "@/lib/google-analytics";
import { saveChoices, readChoice, needsAnswer } from "@/lib/consent";

const gtag = vi.fn();
beforeEach(() => {
  localStorage.clear();
  gtag.mockClear();
  Object.defineProperty(navigator, "globalPrivacyControl", { value: false, configurable: true });
  Object.assign(window, { gtag, consentAskEverywhere: true });
});
afterEach(() => vi.unstubAllEnvs());
describe("consented Google analytics", () => {
  it("loads no Google tag without explicit acceptance", async () => {
    vi.stubEnv("VITE_LOVABLE_CONNECTOR_GOOGLE_ANALYTICS_API_KEY", "G-TEST123");
    await initializeGoogleAnalytics();
    expect(document.querySelector('script[data-google-analytics]')).toBeNull();
    expect(gtag).not.toHaveBeenCalledWith("config", expect.anything(), expect.anything());
    expect(await needsAnswer(["analytics"])).toBe(true);
  });
  it("sends only catalogue enums and booleans after consent", () => {
    saveChoices({ analytics: "granted" });
    gtag.mockClear();
    googleEvent("project.calculator_interaction", { action: "csv_imported", own_data: true, company: "Secret", revenue: "12345" });
    expect(gtag).toHaveBeenCalledExactlyOnceWith("event", "calculator_interaction", { action: "csv_imported", own_data: true });
    googleEvent("project.calculator_interaction", { action: "secret_company" });
    expect(gtag).toHaveBeenLastCalledWith("event", "calculator_interaction", {});
  });
  it("stops Google events after rejection and under GPC", () => {
    saveChoices({ analytics: "denied" });
    gtag.mockClear();
    googleEvent("project.calculator_interaction", { action: "input_changed", own_data: true });
    expect(gtag).not.toHaveBeenCalled();
    saveChoices({ analytics: "granted" });
    Object.defineProperty(navigator, "globalPrivacyControl", { value: true, configurable: true });
    gtag.mockClear();
    googleEvent("project.calculator_interaction", { action: "input_changed", own_data: true });
    expect(gtag).not.toHaveBeenCalled();
    expect(readChoice("analytics")).toBe("denied");
  });
  it("asks again after a six month refusal but never silently grants", async () => {
    localStorage.setItem("cookie_consent_analytics", JSON.stringify({ choice: "denied", at: Date.now() - 184 * 86400000 }));
    expect(await needsAnswer(["analytics"])).toBe(true);
    expect(readChoice("analytics")).toBe("denied");
  });
});
