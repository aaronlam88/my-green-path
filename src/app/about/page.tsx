import type { Metadata } from "next";
import TrustPage from "@/components/TrustPage";

export const metadata: Metadata = {
  title: "About · MyGreenPath",
  description:
    "What MyGreenPath is, who it is for, and the official sources behind the planner.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <TrustPage title="About" updated="December 22, 2026">
      <p>
        MyGreenPath is a planning map for people working toward a U.S. green
        card. It shows major routes, the steps on each route, and deadlines that
        can close a path.
      </p>
      <h2>Who it is for</h2>
      <p>
        The first audience is international students, especially people moving
        from F-1 study to OPT, STEM OPT, and later employment sponsorship. The
        same map also covers marriage, family, self-petition, investment,
        asylum, the diversity visa, and humanitarian routes.
      </p>
      <h2>Where the content comes from</h2>
      <p>
        Route steps and clocks are written from public pages published by USCIS,
        the U.S. Department of State, the Department of Labor, and DHS Study in
        the States. The planner links those sources. Fees and form editions
        change, so the official page is the one to confirm before filing.
      </p>
      <h2>Not legal advice</h2>
      <p>
        MyGreenPath is general information, not legal advice. It does not decide
        eligibility, predict approval, or create an attorney–client
        relationship. Immigration rules have exceptions. Confirm deadlines and
        forms on the official source, and talk to a qualified attorney when the
        facts are complicated.
      </p>
      <h2>Who maintains it</h2>
      <p>
        MyGreenPath is maintained by aaronlam88. Questions and corrections can
        go to{" "}
        <a href="mailto:feedback@mygreenpath.app">feedback@mygreenpath.app</a>.
      </p>
    </TrustPage>
  );
}
