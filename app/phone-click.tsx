"use client";

import { useEffect } from "react";

type Gtag = (command: "event", eventName: "phone_click", params: { link_url: string; page_path: string }) => void;

export default function PhoneClickTracker() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest("a");
      const href = link?.getAttribute("href");
      if (!href || !href.toLowerCase().startsWith("tel:")) return;
      const gtag = (window as Window & { gtag?: Gtag }).gtag;
      if (!gtag) return;
      gtag("event", "phone_click", {
        link_url: href,
        page_path: window.location.pathname,
      });
    }
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
