import Script from "next/script";
import { ADSENSE_CLIENT, hasAdSenseClient } from "@/lib/ads";

/** Loads in <head> so AdSense site verification can find the snippet. */
export default function AdSenseScript() {
  if (!hasAdSenseClient()) return null;
  return (
    <Script
      id="adsense-init"
      strategy="beforeInteractive"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
      crossOrigin="anonymous"
    />
  );
}
