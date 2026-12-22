"use client";

import { LOCALES, type LocaleId } from "@/i18n/config";
import { useLocale } from "@/i18n/LocaleProvider";

export default function LanguageSwitcher() {
  const { locale, setLocale, ui } = useLocale();

  return (
    <label className="lang-switch">
      <span className="sr-only">{ui.language}</span>
      <select
        aria-label={ui.languageAria}
        value={locale}
        onChange={(event) => setLocale(event.target.value as LocaleId)}
      >
        {LOCALES.map((item) => (
          <option key={item.id} value={item.id}>
            {item.nativeName}
          </option>
        ))}
      </select>
    </label>
  );
}
