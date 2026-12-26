export const TAB_IDS = ["mypath", "explore", "deadlines", "finder"] as const;
export type TabId = (typeof TAB_IDS)[number];

export const HASH_TABS: Record<string, TabId> = {
  mypath: "mypath",
  explorer: "mypath",
  explore: "explore",
  map: "explore",
  compare: "explore",
  deadlines: "deadlines",
  clocks: "deadlines",
  sources: "deadlines",
  finder: "finder",
  concepts: "finder",
};

export const TAB_META: Record<
  TabId,
  { label: string; sub: string }
> = {
  mypath: { label: "My Path", sub: "What's ahead" },
  explore: { label: "Explore", sub: "All 9 routes" },
  deadlines: { label: "Deadlines", sub: "Your route first" },
  finder: { label: "Find my route", sub: "Answer 7 questions" },
};

export function isNarrow() {
  return typeof window !== "undefined" && window.matchMedia("(max-width:900px)").matches;
}

export function scrollToId(id: string, smooth = false) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: smooth ? "smooth" : "instant", block: "start" });
}
