import { useSyncExternalStore } from "react";
import { QUESTIONS, type RouteId } from "@/data";

export const PROGRESS_STORAGE_KEY = "mygreenpath-progress-v1";

const ROUTE_IDS: RouteId[] = [
  "student",
  "marriage",
  "family",
  "selfpetition",
  "investor",
  "asylum",
  "dv",
  "humanitarian",
  "statutory",
];

export type DeadlineFilter = "mine" | "all";

export type SavedProgress = {
  currentRoute: RouteId;
  currentState: number;
  done: Record<string, Record<number, boolean>>;
  checked: Record<string, boolean>;
  lastState: Record<string, number>;
  answers: number[];
  deadlineFilter: DeadlineFilter;
};

type ProgressView = {
  progress: SavedProgress;
  hasSaved: boolean;
};

function isRouteId(value: unknown): value is RouteId {
  return typeof value === "string" && ROUTE_IDS.includes(value as RouteId);
}

function asNumberMap(value: unknown): Record<string, number> {
  if (!value || typeof value !== "object") return {};
  const out: Record<string, number> = {};
  for (const [key, item] of Object.entries(value as Record<string, unknown>)) {
    if (typeof item === "number" && Number.isFinite(item)) out[key] = item;
  }
  return out;
}

function asDoneMap(value: unknown): Record<string, Record<number, boolean>> {
  if (!value || typeof value !== "object") return {};
  const out: Record<string, Record<number, boolean>> = {};
  for (const [route, steps] of Object.entries(value as Record<string, unknown>)) {
    if (!steps || typeof steps !== "object") continue;
    const routeDone: Record<number, boolean> = {};
    for (const [step, flag] of Object.entries(steps as Record<string, unknown>)) {
      const index = Number(step);
      if (Number.isInteger(index) && flag) routeDone[index] = true;
    }
    out[route] = routeDone;
  }
  return out;
}

function asCheckedMap(value: unknown): Record<string, boolean> {
  if (!value || typeof value !== "object") return {};
  const out: Record<string, boolean> = {};
  for (const [key, flag] of Object.entries(value as Record<string, unknown>)) {
    if (flag) out[key] = true;
  }
  return out;
}

function asAnswers(value: unknown): number[] {
  const answers = QUESTIONS.map(() => -1);
  if (!Array.isArray(value)) return answers;
  value.forEach((item, index) => {
    if (index >= QUESTIONS.length) return;
    if (
      typeof item === "number" &&
      Number.isInteger(item) &&
      item >= -1 &&
      item < QUESTIONS[index].opts.length
    ) {
      answers[index] = item;
    }
  });
  return answers;
}

export function emptyProgress(): SavedProgress {
  return {
    currentRoute: "student",
    currentState: 0,
    done: {},
    checked: {},
    lastState: {},
    answers: QUESTIONS.map(() => -1),
    deadlineFilter: "mine",
  };
}

function loadProgress(): SavedProgress | null {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
  } catch {
    return null;
  }
  if (!raw) return null;
  try {
    const data = JSON.parse(raw) as Partial<SavedProgress>;
    if (!data || typeof data !== "object") return null;
    const currentRoute = isRouteId(data.currentRoute)
      ? data.currentRoute
      : "student";
    return {
      currentRoute,
      currentState:
        typeof data.currentState === "number" && Number.isFinite(data.currentState)
          ? Math.max(0, Math.floor(data.currentState))
          : 0,
      done: asDoneMap(data.done),
      checked: asCheckedMap(data.checked),
      lastState: asNumberMap(data.lastState),
      answers: asAnswers(data.answers),
      deadlineFilter: data.deadlineFilter === "all" ? "all" : "mine",
    };
  } catch {
    return null;
  }
}

function persist(progress: SavedProgress) {
  try {
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    /* storage unavailable: the session still works */
  }
}

const SERVER_VIEW: ProgressView = {
  progress: emptyProgress(),
  hasSaved: false,
};

let clientView: ProgressView | null = null;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function readClientView(): ProgressView {
  if (!clientView) {
    const saved = loadProgress();
    clientView = saved
      ? { progress: saved, hasSaved: true }
      : { progress: emptyProgress(), hasSaved: false };
  }
  return clientView;
}

function subscribeProgress(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getClientProgress(): ProgressView {
  return readClientView();
}

function getServerProgress(): ProgressView {
  return SERVER_VIEW;
}

export function writeProgress(progress: SavedProgress) {
  clientView = { progress, hasSaved: true };
  persist(progress);
  emit();
}

export function updateProgress(
  updater: (prev: SavedProgress) => SavedProgress,
) {
  writeProgress(updater(readClientView().progress));
}

export function resetPlannerProgress() {
  try {
    localStorage.removeItem(PROGRESS_STORAGE_KEY);
  } catch {
    /* ignore */
  }
  clientView = { progress: emptyProgress(), hasSaved: false };
  emit();
}

export function usePlannerProgress() {
  return useSyncExternalStore(
    subscribeProgress,
    getClientProgress,
    getServerProgress,
  );
}
