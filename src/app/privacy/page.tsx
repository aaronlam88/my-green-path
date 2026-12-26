import type { Metadata } from "next";
import TrustPage from "@/components/TrustPage";

export const metadata: Metadata = {
  title: "Privacy · MyGreenPath",
  description:
    "What MyGreenPath collects, which third parties are involved, and how to ask a privacy question.",
  alternates: { canonical: "/privacy/" },
};

export default function PrivacyPage() {
  return (
    <TrustPage title="Privacy" updated="December 25, 2026">
      <p>
        MyGreenPath is an educational planner. This page explains what the website
        stores and which outside services are involved.
      </p>
      <h2>What stays on your device</h2>
      <p>
        The selected language is saved in your browser under the key{" "}
        <code>mgp-locale</code>. Your selected route, checklist ticks, completed
        steps, Finder answers, and deadline filter are saved in this browser
        under the key <code>mygreenpath-progress-v1</code>. That progress stays
        on this device and is not sent to MyGreenPath. Use Reset saved progress
        on the planner to clear it.
      </p>
      <h2>What MyGreenPath does not collect</h2>
      <p>
        The planner does not ask for or store passport numbers, A-numbers, SEVIS
        IDs, receipt numbers, or other immigration case identifiers. There is no
        account and no email waitlist on the site today.
      </p>
      <h2>Cookies and third parties</h2>
      <ul>
        <li>
          <strong>Google AdSense</strong> may set cookies, including DoubleClick
          cookies, to serve and measure ads. Google’s policies describe that
          processing.
        </li>
        <li>
          <strong>Vercel</strong> hosts the site and may keep standard request
          logs such as IP address, browser type, and the page requested.
        </li>
      </ul>
      <p>
        MyGreenPath does not currently ship a separate analytics product. If that
        changes, this page will name the service before it is turned on.
      </p>
      <h2>Privacy questions</h2>
      <p>
        Email <a href="mailto:feedback@mygreenpath.app">feedback@mygreenpath.app</a>.
      </p>
    </TrustPage>
  );
}
