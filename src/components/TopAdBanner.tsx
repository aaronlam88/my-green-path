"use client";

import { Capacitor } from "@capacitor/core";
import { useEffect, useRef, useState } from "react";
import { useLocale } from "@/i18n/LocaleProvider";
import {
  ADSENSE_CLIENT,
  ADSENSE_SLOT_TOP,
  adsEnabled,
  hasAdSenseClient,
} from "@/lib/ads";

declare global {
  interface Window {
    adsbygoogle?: Record<string, unknown>[];
  }
}

export default function TopAdBanner() {
  const pushed = useRef(false);
  const asideRef = useRef<HTMLElement>(null);
  const [nativeApp, setNativeApp] = useState(false);
  const [fill, setFill] = useState<"pending" | "filled" | "unfilled">("pending");
  const showUnit = adsEnabled() && !nativeApp;
  const { ui } = useLocale();

  useEffect(() => {
    const native = Capacitor.isNativePlatform();
    setNativeApp(native);
    if (native) document.documentElement.dataset.nativeApp = "1";
  }, []);

  useEffect(() => {
    if (!showUnit || pushed.current) return;
    try {
      window.adsbygoogle = window.adsbygoogle || [];
      window.adsbygoogle.push({});
      pushed.current = true;
    } catch {
      /* Ad blockers / missing script */
    }
  }, [showUnit]);

  useEffect(() => {
    const aside = asideRef.current;
    if (!showUnit || !aside) return;

    const readFill = () => {
      const status = aside
        .querySelector("ins.adsbygoogle")
        ?.getAttribute("data-ad-status");
      if (status === "unfilled") setFill("unfilled");
      if (status === "filled" || status === "unfill-optimized") setFill("filled");
    };

    const observer = new MutationObserver(readFill);
    observer.observe(aside, {
      attributes: true,
      subtree: true,
      attributeFilter: ["data-ad-status"],
    });
    readFill();
    return () => observer.disconnect();
  }, [showUnit]);

  if (nativeApp || fill === "unfilled") return null;

  return (
    <aside
      ref={asideRef}
      className="top-ad"
      data-ad-fill={fill}
      aria-label={ui.adAria}
    >
      <div className="top-ad-inner">
        {showUnit ? (
          <ins
            className="adsbygoogle"
            style={{ display: "block" }}
            data-ad-client={ADSENSE_CLIENT}
            data-ad-slot={ADSENSE_SLOT_TOP}
            data-ad-format="horizontal"
            data-full-width-responsive="true"
          />
        ) : (
          <div className="top-ad-placeholder">
            <span className="top-ad-label">{ui.adLabel}</span>
            <span className="top-ad-copy">
              {hasAdSenseClient() ? ui.adConnected : ui.adDisconnected}
            </span>
          </div>
        )}
      </div>
    </aside>
  );
}
