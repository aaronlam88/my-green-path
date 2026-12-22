import type { RouteId } from "@/data/types";

export type StateCopy = {
  t: string;
  tag: string;
  clock: string;
  what: string;
  docs: string[];
  advance: string;
  watch: string;
};

export type RouteCopy = {
  name: string;
  short: string;
  who: string;
  sponsor: string;
  queue: string;
  conditional: string;
  driver: string;
  summary: string;
  lane: [string, string, string, string, string];
  branches: string[];
  states: StateCopy[];
};

export type ContentCopy = {
  routes: Record<RouteId, RouteCopy>;
  clocks: [string, string, string][];
  concepts: [string, string][];
  questions: { q: string; opts: string[] }[];
};
