export const LOCALES = [
  { id: "en", htmlLang: "en", nativeName: "English" },
  { id: "zh", htmlLang: "zh-Hans", nativeName: "中文" },
  { id: "vi", htmlLang: "vi", nativeName: "Tiếng Việt" },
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
