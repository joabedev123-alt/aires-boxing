"use client";
import { useEffect } from "react";
import { track } from "@/lib/track";

export function Tracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element).closest("a, button");
      if (!el) return;
      const href = el.getAttribute("href") ?? "";
      const name =
        el.getAttribute("data-track") ??
        (href.startsWith("tel:") ? "click_call"
          : href.startsWith("sms:") ? "click_sms"
          : href.startsWith("mailto:") ? "click_email"
          : href.includes("google.com/maps") ? "click_google_maps"
          : href.includes("maps.apple") ? "click_apple_maps"
          : null);
      if (name) track(name);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
