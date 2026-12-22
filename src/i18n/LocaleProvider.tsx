"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  CLOCKS,
  CONCEPTS,
  QUESTIONS,
  ROUTES,
  type Route,
  type RouteId,
} from "@/data";
import {
  DEFAULT_LOCALE,
  LOCALE_STORAGE_KEY,
  detectLocale,
  formatMessage,
  isLocale,
  localeMeta,
  type LocaleId,
} from "./config";
import type { ContentCopy } from "./content";
import type { UiMessages } from "./ui";
import { enUi } from "./ui/en";
import { esUi } from "./ui/es";
import { jaUi } from "./ui/ja";
import { koUi } from "./ui/ko";
import { viUi } from "./ui/vi";
import { zhUi } from "./ui/zh";
import { esContent } from "./content/es";
import { jaContent } from "./content/ja";
import { koContent } from "./content/ko";
import { viContent } from "./content/vi";
import { zhContent } from "./content/zh";

type LocaleContextValue = {
  locale: LocaleId;
  setLocale: (locale: LocaleId) => void;
  ui: UiMessages;
  routes: Route[];
  clocks: [string, string, string][];
  concepts: [string, string][];
  questions: { q: string; opts: string[] }[];
  routeById: (id: string) => Route;
  t: (template: string, vars?: Record<string, string | number>) => string;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

const UI: Record<LocaleId, UiMessages> = {
  en: enUi,
  zh: zhUi,
  vi: viUi,
  es: esUi,
  ja: jaUi,
  ko: koUi,
};

function englishContent(): ContentCopy {
  return {
    routes: Object.fromEntries(
      ROUTES.map((route) => [
        route.id,
        {
          name: route.name,
          short: route.short,
          who: route.who,
          sponsor: route.sponsor,
          queue: route.queue,
          conditional: route.conditional,
          driver: route.driver,
          summary: route.summary,
          lane: route.lane as [string, string, string, string, string],
          branches: route.branches.map(([, label]) => label),
          states: route.states.map((state) => ({
            t: state.t,
            tag: state.tag,
            clock: state.clock,
            what: state.what,
            docs: state.docs,
            advance: state.advance,
            watch: state.watch,
          })),
        },
      ]),
    ) as ContentCopy["routes"],
    clocks: CLOCKS,
    concepts: CONCEPTS,
    questions: QUESTIONS.map((question) => ({
      q: question.q,
      opts: question.opts.map(([label]) => label),
    })),
  };
}

const CONTENT: Record<LocaleId, ContentCopy> = {
  en: englishContent(),
  zh: zhContent,
  vi: viContent,
  es: esContent,
  ja: jaContent,
  ko: koContent,
};

function localizeRoutes(content: ContentCopy): Route[] {
  return ROUTES.map((route) => {
    const copy = content.routes[route.id];
    return {
      ...route,
      name: copy.name,
      short: copy.short,
      who: copy.who,
      sponsor: copy.sponsor,
      queue: copy.queue,
      conditional: copy.conditional,
      driver: copy.driver,
      summary: copy.summary,
      lane: copy.lane,
      branches: route.branches.map(([id], index) => [
        id,
        copy.branches[index] ?? route.branches[index][1],
      ]),
      states: route.states.map((state, index) => ({
        ...state,
        ...(copy.states[index] ?? state),
      })),
    };
  });
}

function readStoredLocale(): LocaleId {
  try {
    const stored = localStorage.getItem(LOCALE_STORAGE_KEY);
    if (isLocale(stored)) return stored;
  } catch {
    /* private mode */
  }
  if (typeof navigator !== "undefined") {
    return detectLocale(navigator.language || navigator.languages?.[0] || "");
  }
  return DEFAULT_LOCALE;
}

function applyHtmlLang(locale: LocaleId) {
  document.documentElement.lang = localeMeta(locale).htmlLang;
}

let clientLocale: LocaleId | null = null;
const localeListeners = new Set<() => void>();

function emitLocale() {
  localeListeners.forEach((listener) => listener());
}

function subscribeLocale(listener: () => void) {
  localeListeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key !== LOCALE_STORAGE_KEY || !isLocale(event.newValue)) return;
    clientLocale = event.newValue;
    applyHtmlLang(event.newValue);
    emitLocale();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    localeListeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getClientLocale(): LocaleId {
  if (!clientLocale) clientLocale = readStoredLocale();
  return clientLocale;
}

function getServerLocale(): LocaleId {
  return DEFAULT_LOCALE;
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(
    subscribeLocale,
    getClientLocale,
    getServerLocale,
  );

  useEffect(() => {
    applyHtmlLang(locale);
  }, [locale]);

  const setLocale = useCallback((next: LocaleId) => {
    clientLocale = next;
    applyHtmlLang(next);
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, next);
    } catch {
      /* private mode */
    }
    emitLocale();
  }, []);

  const value = useMemo<LocaleContextValue>(() => {
    const content = CONTENT[locale];
    const routes = localizeRoutes(content);
    return {
      locale,
      setLocale,
      ui: UI[locale],
      routes,
      clocks: content.clocks,
      concepts: content.concepts,
      questions: content.questions,
      routeById: (id: string) =>
        routes.find((route) => route.id === id) ?? routes[0],
      t: (template, vars = {}) => formatMessage(template, vars),
    };
  }, [locale, setLocale]);

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocale() {
  const value = useContext(LocaleContext);
  if (!value) {
    throw new Error("useLocale must be used within LocaleProvider");
  }
  return value;
}

export function useLocalizedRoute(id: RouteId) {
  const { routeById } = useLocale();
  return routeById(id);
}
