export const ADSENSE_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? "";
export const ADSENSE_SLOT_TOP = process.env.NEXT_PUBLIC_ADSENSE_SLOT_TOP ?? "";

export function adsEnabled() {
  return Boolean(ADSENSE_CLIENT && ADSENSE_SLOT_TOP);
}
