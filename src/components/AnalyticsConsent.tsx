import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { needsAnswer, readChoice, saveChoices, onConsentChange } from "@/lib/consent";
import { initializeGoogleAnalytics } from "@/lib/google-analytics";
import { Button } from "@/components/ui/button";

export function AnalyticsConsent() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [gpc, setGpc] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const policy = pathname === "/privacy";
  useEffect(() => {
    const refresh = () => {
      setGpc((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true);
      setAnalytics(readChoice("analytics") === "granted");
      void needsAnswer(["analytics"]).then(setOpen);
      void initializeGoogleAnalytics();
    };
    refresh();
    const unsubscribe = onConsentChange(refresh);
    const showSettings = () => { setSettings(true); setOpen(true); setAnalytics(readChoice("analytics") === "granted"); };
    window.addEventListener("open-cookie-settings", showSettings);
    return () => { unsubscribe(); window.removeEventListener("open-cookie-settings", showSettings); };
  }, []);
  useEffect(() => {
    const node = dialog.current;
    const content = document.getElementById("app-content");
    if (!node || !open) return;
    if (node.open) node.close();
    if (policy) node.show?.(); else node.showModal?.();
    const oldOverflow = document.body.style.overflow;
    if (!policy) document.body.style.overflow = "hidden";
    if (content && !policy) content.inert = true;
    const resize = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(() => {
      if (policy) document.body.style.paddingBottom = `${node.getBoundingClientRect().height + 24}px`;
    });
    resize?.observe(node);
    return () => {
      node.close?.();
      resize?.disconnect();
      document.body.style.overflow = oldOverflow;
      if (content) content.inert = false;
      document.body.style.paddingBottom = "";
    };
  }, [open, policy]);
  const save = (granted: boolean) => {
    saveChoices({ analytics: granted ? "granted" : "denied" });
    setOpen(false); setSettings(false);
  };
  return open ? (
    <dialog ref={dialog} aria-labelledby="analytics-consent-title" aria-modal={policy ? undefined : true}
      onCancel={(event) => event.preventDefault()}
      className={`no-print z-50 max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg overflow-auto rounded-lg border border-border bg-background p-6 text-foreground backdrop:bg-black/50 ${policy ? "fixed inset-x-0 bottom-4 top-auto m-auto" : "m-auto"}`}>
      <h2 id="analytics-consent-title" className="text-lg font-semibold">{settings ? "Cookie settings" : "Your analytics choices"}</h2>
      <p className="mt-3 text-sm">We count visits without identifying you. If you accept, we also measure clicks and other actions and use analytics cookies to understand page visits and dashboard use. This helps us improve the site.</p>
      <Link to="/privacy" className="mt-2 inline-block text-sm text-primary underline">Data, Privacy &amp; Use</Link>
      {settings ? <div className="my-4 space-y-3 text-sm">
        <p><strong>Necessary</strong>: always on to deliver the site and keep your calculator entries.</p>
        <label className="flex items-center gap-2"><input type="checkbox" checked={analytics && !gpc} disabled={gpc} onChange={e => setAnalytics(e.target.checked)} />Analytics, provided by Lovable and Google</label>
        {gpc ? <p>Your browser's privacy signal applies. Optional analytics is off.</p> : null}
        <Button type="button" onClick={() => save(analytics && !gpc)}>Save choices</Button>
      </div> : null}
      <div className="mt-4 flex gap-3">
        <Button type="button" className="flex-1" variant="outline" onClick={() => save(false)}>Reject all</Button>
        <Button type="button" className="flex-1" variant="outline" disabled={gpc} onClick={() => save(true)}>Accept all</Button>
      </div>
      {!settings ? <button type="button" className="mt-4 text-sm text-primary underline" onClick={() => setSettings(true)}>Cookie settings</button> : null}
    </dialog>
  ) : null;
}

export function CookieSettingsButton() {
  return <button type="button" className="underline decoration-border underline-offset-4 hover:text-foreground" onClick={() => window.dispatchEvent(new Event("open-cookie-settings"))}>Cookie settings</button>;
}
