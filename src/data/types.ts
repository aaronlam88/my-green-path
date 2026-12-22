export type RouteId =
  | "student"
  | "marriage"
  | "family"
  | "selfpetition"
  | "investor"
  | "asylum"
  | "dv"
  | "humanitarian"
  | "statutory";

export type RouteState = {
  t: string;
  tag: string;
  clock: string;
  what: string;
  docs: string[];
  advance: string;
  watch: string;
};

export type Route = {
  id: RouteId;
  name: string;
  short: string;
  color: string;
  who: string;
  sponsor: string;
  queue: string;
  conditional: string;
  driver: string;
  summary: string;
  lane: string[];
  branches: [RouteId, string][];
  states: RouteState[];
};

export type ClockItem = [string, string, string];
export type ConceptItem = [string, string];
export type FinderScores = Partial<Record<RouteId, number>>;
export type FinderOption = [string, FinderScores];
export type FinderQuestion = { q: string; opts: FinderOption[] };
