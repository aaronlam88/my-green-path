"use client";

import { useEffect, useRef } from "react";
import { ADSENSE_CLIENT, ADSENSE_SLOT_TOP, adsEnabled } from "@/lib/ads";

declare global {
  interface Window {
    adsbygoogle?: Record<string, unknown>[];
  }
}

export default function TopAdBanner() {
  const pushed = useRef(false);
  const enabled = adsEnabled();

  useEffect(() => {
    if (!enabled || pushed.current) return;
    try {
      window.adsbygoogle = window.adsbygoogle || [];
      window.adsbygoogle.push({});
      pushed.current = true;
    } catch {
      /* Ad blockers / missing script */
    }
  }, [enabled]);

  return (
    <aside className="top-ad" aria-label="Advertisement">
      <div className="top-ad-inner">
        {enabled ? (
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
              Top banner — set{" "}
              <code>NEXT_PUBLIC_ADSENSE_CLIENT</code> and{" "}
              <code>NEXT_PUBLIC_ADSENSE_SLOT_TOP</code> to go live
            </span>
          </div>
        )}
      </div>
    </aside>
  );
}
