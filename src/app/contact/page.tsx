import type { Metadata } from "next";
import TrustPage from "@/components/TrustPage";

export const metadata: Metadata = {
  title: "Contact · MyGreenPath",
  description: "How to send feedback or a privacy question to MyGreenPath.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <TrustPage title="Contact" updated="December 22, 2026">
      <p>
        Send feedback, a correction, or a privacy question to{" "}
        <a href="mailto:feedback@mygreenpath.app">feedback@mygreenpath.app</a>.
      </p>
      <p>
        Please do not email passport numbers, A-numbers, SEVIS IDs, receipt
        numbers, or other case details. MyGreenPath cannot review an individual
        immigration case.
      </p>
      <p>
        <a className="trust-mail" href="mailto:feedback@mygreenpath.app">
          Email feedback
        </a>
      </p>
    </TrustPage>
  );
}
