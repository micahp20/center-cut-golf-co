type Gtag = (...args: unknown[]) => void;

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: Gtag;
};

function queue(): Gtag {
  return function gtag() {
    const win = window as AnalyticsWindow;
    win.dataLayer = win.dataLayer || [];
    win.dataLayer.push(arguments);
  };
}

/** Queue a GA4 event. Safe to call before gtag.js arrives; commands sit on window.dataLayer. */
export function trackEvent(eventName: string, params?: Record<string, string>) {
  if (typeof window === "undefined") return;
  const win = window as AnalyticsWindow;
  win.dataLayer = win.dataLayer || [];
  const send = typeof win.gtag === "function" ? win.gtag : queue();
  win.gtag = send;
  if (params) send("event", eventName, params);
  else send("event", eventName);
}
