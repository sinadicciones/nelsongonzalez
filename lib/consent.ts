"use client";
/**
 * Consentimiento de medición. Se guarda solo en el navegador y es revocable.
 * Sin consentimiento no se envía ningún evento (ni propio ni a GA4).
 */
export type Consent = { analytics: boolean; ts: string };
const KEY = "ne:consent";
export const CONSENT_EVENT = "ne:consent";
export const OPEN_PREFS_EVENT = "ne:open-consent";

export function getConsent(): Consent | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Consent) : null;
  } catch {
    return null;
  }
}

export function setConsent(analytics: boolean) {
  const c: Consent = { analytics, ts: new Date().toISOString() };
  localStorage.setItem(KEY, JSON.stringify(c));
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: c }));
}

/** Global Privacy Control: si el navegador lo pide, no medimos ni preguntamos. */
export const gpc = () => typeof navigator !== "undefined" && (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;

export const analyticsAllowed = () => !gpc() && getConsent()?.analytics === true && localStorage.getItem("ne:internal") !== "1";
