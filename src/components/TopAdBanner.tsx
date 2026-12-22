"use client";

import { useEffect, useRef } from "react";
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
  const showUnit = adsEnabled();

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

  return (
    <aside className="top-ad" aria-label="Advertisement">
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
            <span className="top-ad-label">Ad</span>
            <span className="top-ad-copy">
              {hasAdSenseClient()
                ? "AdSense connected — create a Display ad unit and set NEXT_PUBLIC_ADSENSE_SLOT_TOP to show ads here"
                : "Top banner — set NEXT_PUBLIC_ADSENSE_CLIENT to connect AdSense"}
            </span>
          </div>
        )}
      </div>
    </aside>
  );
}
