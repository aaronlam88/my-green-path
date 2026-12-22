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

function lockBannerHeight(aside: HTMLElement) {
  const adHeight = getComputedStyle(document.documentElement)
    .getPropertyValue("--ad-h")
    .trim();
  const safeTop = getComputedStyle(document.documentElement)
    .getPropertyValue("--safe-t")
    .trim();
  const bannerHeight = `calc(${safeTop || "0px"} + ${adHeight || "90px"})`;
  aside.style.setProperty("height", bannerHeight, "important");
  aside.style.setProperty("max-height", bannerHeight, "important");
  aside.style.setProperty("overflow", "hidden", "important");

  const inner = aside.querySelector<HTMLElement>(".top-ad-inner");
  if (inner) {
    inner.style.setProperty("height", adHeight || "90px", "important");
    inner.style.setProperty("max-height", adHeight || "90px", "important");
    inner.style.setProperty("overflow", "hidden", "important");
  }

  const unit = aside.querySelector<HTMLElement>("ins.adsbygoogle");
  if (unit) {
    unit.style.setProperty("display", "block", "important");
    unit.style.setProperty("height", "100%", "important");
    unit.style.setProperty("max-height", "100%", "important");
    unit.style.setProperty("overflow", "hidden", "important");
  }
}

export default function TopAdBanner() {
  const pushed = useRef(false);
  const asideRef = useRef<HTMLElement>(null);
  const [nativeApp, setNativeApp] = useState(false);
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

    const observer = new MutationObserver(() => lock());
    const lock = () => {
      observer.disconnect();
      lockBannerHeight(aside);
      observer.observe(aside, {
        attributes: true,
        subtree: true,
        attributeFilter: ["style", "data-ad-status"],
      });
    };
    lock();
    window.addEventListener("resize", lock);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", lock);
    };
  }, [showUnit]);

  if (nativeApp) return null;

  return (
    <aside ref={asideRef} className="top-ad" aria-label={ui.adAria}>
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
