// Privacy-friendly, cookieless event tracking.
// - No 3rd-party SDK, no PII, no cross-site identifiers.
// - Increments a local counter and (best-effort) beacons to our own server route.
// - Safe on SSR: all browser APIs are guarded.

export type AnalyticsEvent =
  | "theme_toggle"
  | "project_modal_open"
  | "project_modal_close"
  | "contact_submit_success"
  | "contact_submit_error"
  | "resume_download"
  | "project_filter_change"
  | "project_search";

export function track(event: AnalyticsEvent, meta: Record<string, string | number | boolean> = {}) {
  if (typeof window === "undefined") return;
  try {
    const key = `evt:${event}`;
    const n = Number(localStorage.getItem(key) ?? "0") + 1;
    localStorage.setItem(key, String(n));

    const payload = {
      event,
      count: n,
      at: Date.now(),
      path: window.location.pathname,
      ...meta,
    };

    if (navigator.sendBeacon) {
      const blob = new Blob([JSON.stringify(payload)], { type: "application/json" });
      navigator.sendBeacon("/api/public/analytics", blob);
    }
  } catch {
    /* no-op */
  }
}

export function getEventCount(event: AnalyticsEvent): number {
  if (typeof window === "undefined") return 0;
  return Number(localStorage.getItem(`evt:${event}`) ?? "0");
}