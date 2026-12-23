import Link from "next/link";
import type { ReactNode } from "react";
import SiteFooter from "@/components/SiteFooter";

export default function TrustPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <>
      <header className="trust-top">
        <div className="wrap trust-top-inner">
          <Link href="/" className="brand">
            MyGreenPath<small>Green Card Planner</small>
          </Link>
          <Link href="/">Back to the planner</Link>
        </div>
      </header>
      <main className="wrap trust-page">
        <p className="eyebrow">MyGreenPath</p>
        <h1>{title}</h1>
        <p className="trust-updated">Last updated {updated}</p>
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
