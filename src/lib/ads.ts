export const ADSENSE_CLIENT =
  process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? "ca-pub-4789662330589912";
export const ADSENSE_SLOT_TOP =
  process.env.NEXT_PUBLIC_ADSENSE_SLOT_TOP ?? "4706040804";

/** Script + site verification — needs publisher id only. */
export function hasAdSenseClient() {
  return Boolean(ADSENSE_CLIENT);
}

/** Live ad units — needs publisher id + ad unit slot. */
export function adsEnabled() {
  return Boolean(ADSENSE_CLIENT && ADSENSE_SLOT_TOP);
}
