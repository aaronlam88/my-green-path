export const LOCALES = [
  { id: "en", htmlLang: "en", nativeName: "English" },
  { id: "zh", htmlLang: "zh-Hans", nativeName: "中文" },
  { id: "vi", htmlLang: "vi", nativeName: "Tiếng Việt" },
  { id: "es", htmlLang: "es", nativeName: "Español" },
  { id: "ja", htmlLang: "ja", nativeName: "日本語" },
  { id: "ko", htmlLang: "ko", nativeName: "한국어" },
] as const;

export type LocaleId = (typeof LOCALES)[number]["id"];

export const DEFAULT_LOCALE: LocaleId = "en";
export const LOCALE_STORAGE_KEY = "mgp-locale";

export function isLocale(value: string | null | undefined): value is LocaleId {
  return LOCALES.some((locale) => locale.id === value);
}

export function localeMeta(id: LocaleId) {
  return LOCALES.find((locale) => locale.id === id) ?? LOCALES[0];
}

export function detectLocale(language = ""): LocaleId {
  const normalized = language.toLowerCase();
  if (normalized.startsWith("zh")) return "zh";
  if (normalized.startsWith("vi")) return "vi";
  if (normalized.startsWith("es")) return "es";
  if (normalized.startsWith("ja")) return "ja";
  if (normalized.startsWith("ko")) return "ko";
  return DEFAULT_LOCALE;
}

export function formatMessage(
  template: string,
  vars: Record<string, string | number>,
) {
  return template.replace(/\{(\w+)\}/g, (_, key: string) =>
    vars[key] === undefined ? `{${key}}` : String(vars[key]),
  );
}
