"use client";

import Link from "next/link";
import { useLocale } from "@/i18n/LocaleProvider";

export default function SiteFooter() {
  const { ui } = useLocale();
  return (
    <footer className="site-footer">
      <nav className="wrap site-footer-nav" aria-label={ui.footerNav}>
        <Link href="/privacy/">{ui.footerPrivacy}</Link>
        <Link href="/about/">{ui.footerAbout}</Link>
        <Link href="/contact/">{ui.footerContact}</Link>
        <a href="mailto:feedback@mygreenpath.app">{ui.footerFeedback}</a>
      </nav>
    </footer>
  );
}
