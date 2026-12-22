import Script from "next/script";
import { ADSENSE_CLIENT, hasAdSenseClient } from "@/lib/ads";

export default function AdSenseScript() {
  if (!hasAdSenseClient()) return null;
  return (
    <Script
      id="adsense"
      async
      strategy="afterInteractive"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
      crossOrigin="anonymous"
    />
  );
}
