import type { Metadata, Viewport } from "next";
import { Public_Sans, Source_Serif_4 } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import AdSenseScript from "@/components/AdSenseScript";
import { LocaleProvider } from "@/i18n/LocaleProvider";
import { LOCALE_STORAGE_KEY } from "@/i18n/config";
import { ADSENSE_CLIENT, hasAdSenseClient } from "@/lib/ads";
import "./globals.css";

const publicSans = Public_Sans({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-public-sans",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin", "vietnamese"],
  weight: ["600", "700"],
  variable: "--font-source-serif",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mygreenpath.app"),
  title: "MyGreenPath: Green Card Planner",
  description:
    "MyGreenPath — see every route to a green card, and every deadline on the way.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "MyGreenPath: Green Card Planner",
    description:
      "See every route to a green card, and every deadline on the way.",
    url: "https://mygreenpath.app/",
    siteName: "MyGreenPath",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "MyGreenPath" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "MyGreenPath: Green Card Planner",
    description:
      "See every route to a green card, and every deadline on the way.",
    images: ["/og.png"],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "MyGreenPath",
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  ...(hasAdSenseClient()
    ? {
        other: {
          "google-adsense-account": ADSENSE_CLIENT,
        },
      }
    : {}),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0c5b3e" },
    { media: "(prefers-color-scheme: dark)", color: "#0d1511" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${publicSans.variable} ${sourceSerif.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var l=localStorage.getItem(${JSON.stringify(LOCALE_STORAGE_KEY)});if(!l){var n=(navigator.language||"").toLowerCase();l=n.indexOf("zh")===0?"zh":n.indexOf("vi")===0?"vi":n.indexOf("es")===0?"es":n.indexOf("ja")===0?"ja":n.indexOf("ko")===0?"ko":"en"}document.documentElement.lang=l==="zh"?"zh-Hans":l}catch(e){}`,
          }}
        />
        {hasAdSenseClient() ? (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
            crossOrigin="anonymous"
          />
        ) : null}
      </head>
      <body>
        <LocaleProvider>
          <AdSenseScript />
          {children}
        </LocaleProvider>
        <SpeedInsights />
      </body>
    </html>
  );
}
