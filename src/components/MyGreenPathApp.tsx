"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { CLOCK_ROUTES, QUESTIONS, type RouteId } from "@/data";
import {
  IconClock,
  IconExplore,
  IconPath,
  IconSearch,
} from "@/components/icons";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import SiteFooter from "@/components/SiteFooter";
import TopAdBanner from "@/components/TopAdBanner";
import { FINDER_REASONS } from "@/i18n/finderReasons";
import { useLocale } from "@/i18n/LocaleProvider";
import {
  resetPlannerProgress,
  updateProgress,
  usePlannerProgress,
} from "@/lib/progress";
import {
  HASH_TABS,
  TAB_IDS,
  isNarrow,
  scrollToId,
  type TabId,
} from "@/lib/tabs";

function firstSentence(summary: string) {
  const cjk = summary.indexOf("。");
  let latin = -1;
  const pattern = /[.!?](?=\s|$)/g;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(summary))) {
    const before = summary.slice(Math.max(0, match.index - 6), match.index);
    if (match[0] === "." && /(?:^|[^A-Za-z])[A-Z]$/.test(before)) continue;
    if (match[0] === "." && /\b(?:Mr|Mrs|Ms|Dr|St|vs|No)$/i.test(before)) continue;
    latin = match.index;
    break;
  }
  if (cjk >= 0 && (latin < 0 || cjk < latin)) return summary.slice(0, cjk + 1);
  if (latin >= 0) return summary.slice(0, latin + 1);
  return summary;
}

const TAB_ICONS = {
  mypath: IconPath,
  explore: IconExplore,
  deadlines: IconClock,
  finder: IconSearch,
} as const;

type ModalState = {
  title: string;
  body: string;
  confirmLabel: string;
  action: () => void;
};

type ToastState = {
  kind: "switched" | "undone" | "reset";
  routeId?: RouteId;
  undo?: () => void;
};

type SwitchSnapshot = {
  route: RouteId;
  state: number;
  tab: TabId;
};

export default function MyGreenPathApp() {
  const { locale, ui, routes, clocks, concepts, questions, routeById, t } =
    useLocale();
  const { progress, hasSaved } = usePlannerProgress();
  const currentRoute = progress.currentRoute;
  const done = progress.done;
  const checked = progress.checked;
  const answers = progress.answers;
  const deadlineFilter = progress.deadlineFilter;
  const [currentTab, setCurrentTab] = useState<TabId>("mypath");
  const [showAllStates, setShowAllStates] = useState(false);
  const [summaryExpanded, setSummaryExpanded] = useState(false);
  const [modal, setModal] = useState<ModalState | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [resultHighlight, setResultHighlight] = useState(false);
  const toastTimer = useRef<number | null>(null);
  const modalConfirmRef = useRef<HTMLButtonElement>(null);
  const lastFocused = useRef<HTMLElement | null>(null);
  const currentTabRef = useRef<TabId>("mypath");
  const stages = [ui.colStart, ui.colPetition, ui.colQueue, ui.colFinalDoor];

  const route = routeById(currentRoute);
  const currentState = Math.max(
    0,
    Math.min(progress.currentState, route.states.length - 1),
  );

  const selectRoute = useCallback(
    (id: RouteId) => {
      const next = routeById(id);
      updateProgress((prev) => {
        const lastState = {
          ...prev.lastState,
          [prev.currentRoute]: prev.currentState,
        };
        const remembered = lastState[id] ?? 0;
        return {
          ...prev,
          lastState,
          currentRoute: id,
          currentState: Math.min(remembered, next.states.length - 1),
        };
      });
      setSummaryExpanded(false);
    },
    [routeById],
  );

  const setTab = useCallback(
    (
      next: TabId,
      opts: {
        keepHash?: boolean;
        keepScroll?: boolean;
        scrollTo?: string;
        smooth?: boolean;
        focusPanel?: boolean;
      } = {},
    ) => {
      setCurrentTab(next);
      currentTabRef.current = next;
      if (!opts.keepHash) {
        try {
          history.replaceState(null, "", `#${next}`);
        } catch {
          /* ignore */
        }
      }
      if (opts.scrollTo) {
        requestAnimationFrame(() => scrollToId(opts.scrollTo!, opts.smooth));
      } else if (!opts.keepScroll) {
        window.scrollTo(0, 0);
      }
      if (opts.focusPanel) {
        requestAnimationFrame(() => {
          document.getElementById(`panel-${next}`)?.focus({ preventScroll: true });
        });
      }
    },
    [],
  );

  const hideToast = useCallback(() => {
    setToast(null);
    if (toastTimer.current) {
      window.clearTimeout(toastTimer.current);
      toastTimer.current = null;
    }
  }, []);

  const showToast = useCallback(
    (kind: ToastState["kind"], routeId?: RouteId, undo?: () => void) => {
      setToast({ kind, routeId, undo });
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
      toastTimer.current = window.setTimeout(() => {
        setToast(null);
        toastTimer.current = null;
      }, 10000);
    },
    [],
  );

  const toastText = toast
    ? toast.kind === "reset"
      ? ui.resetDone
      : t(toast.kind === "switched" ? ui.switchedToast : ui.undoneToast, {
          route: routeById(toast.routeId ?? currentRoute).short,
        })
    : "";

  const closeModal = useCallback(() => {
    setModal(null);
    lastFocused.current?.focus();
  }, []);

  const openModal = useCallback((next: ModalState) => {
    lastFocused.current = document.activeElement as HTMLElement | null;
    setModal(next);
  }, []);

  const restoreSwitch = useCallback(
    (previous: SwitchSnapshot) => {
      updateProgress((prev) => ({
        ...prev,
        currentRoute: previous.route,
        currentState: previous.state,
        lastState: { ...prev.lastState, [previous.route]: previous.state },
      }));
      setSummaryExpanded(false);
      setTab(previous.tab, { focusPanel: true });
      showToast("undone", previous.route);
    },
    [setTab, showToast],
  );

  const requestRouteSwitch = useCallback(
    (id: RouteId) => {
      if (id === currentRoute) {
        setTab("mypath", { scrollTo: "explorer", focusPanel: true });
        return;
      }
      const target = routeById(id);
      const previous: SwitchSnapshot = {
        route: currentRoute,
        state: currentState,
        tab: currentTab,
      };
      openModal({
        title: t(ui.switchTitle, { route: target.short }),
        body: t(ui.switchBody, { route: routeById(previous.route).short }),
        confirmLabel: ui.switchConfirm,
        action: () => {
          selectRoute(id);
          setTab("mypath", { scrollTo: "explorer", focusPanel: true });
          showToast("switched", id, () => restoreSwitch(previous));
        },
      });
    },
    [
      currentRoute,
      currentState,
      currentTab,
      openModal,
      restoreSwitch,
      routeById,
      selectRoute,
      setTab,
      showToast,
      t,
      ui.switchBody,
      ui.switchConfirm,
      ui.switchTitle,
    ],
  );

  const onRouteSelect = (id: RouteId) => {
    if (id === currentRoute) return;
    const previous: SwitchSnapshot = {
      route: currentRoute,
      state: currentState,
      tab: currentTab,
    };
    selectRoute(id);
    scrollToId("explorer", true);
    showToast("switched", id, () => restoreSwitch(previous));
  };

  useEffect(() => {
    currentTabRef.current = currentTab;
  }, [currentTab]);

  useEffect(() => {
    const applyHash = () => {
      const hash = (location.hash || "").replace("#", "");
      const target = HASH_TABS[hash];
      if (!target) return;
      if (target !== currentTabRef.current) {
        setTab(target, { keepHash: true, keepScroll: true });
      }
      if (document.getElementById(hash)) scrollToId(hash, true);
    };
    window.addEventListener("hashchange", applyHash);
    const hash = (location.hash || "").replace("#", "");
    const target = HASH_TABS[hash] || "mypath";
    queueMicrotask(() => {
      setCurrentTab(target);
      if (hash && document.getElementById(hash) && hash !== target) {
        scrollToId(hash);
      }
    });
    return () => window.removeEventListener("hashchange", applyHash);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- mount-only hash bootstrap
  }, []);

  useEffect(() => {
    if (!modal) return;
    modalConfirmRef.current?.focus();
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeModal, modal]);

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, []);

  const onTabKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const idx = TAB_IDS.indexOf(currentTab);
    let next: TabId | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      next = TAB_IDS[(idx + 1) % TAB_IDS.length];
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      next = TAB_IDS[(idx + TAB_IDS.length - 1) % TAB_IDS.length];
    } else if (e.key === "Home") next = TAB_IDS[0];
    else if (e.key === "End") next = TAB_IDS[TAB_IDS.length - 1];
    if (next) {
      e.preventDefault();
      setTab(next);
      requestAnimationFrame(() => document.getElementById(`tab-${next}`)?.focus());
    }
  };

  const doneCount = useMemo(() => {
    const d = done[route.id] || {};
    return Object.values(d).filter(Boolean).length;
  }, [done, route.id]);

  const pct = Math.round((doneCount / route.states.length) * 100);
  const now = route.states[currentState];
  const nextState =
    currentState < route.states.length - 1 ? route.states[currentState + 1] : null;

  const visibleIndices = useMemo(() => {
    const all = route.states.map((_, i) => i);
    if (showAllStates) return all;
    const start = Math.min(currentState, Math.max(0, route.states.length - 3));
    return all.slice(start, start + 3);
  }, [route.states, showAllStates, currentState]);

  const docKey = (d: number) => `${route.id}|${currentState}|${d}`;
  const checkedN = now.docs.filter((_, d) => checked[docKey(d)]).length;
  const isDone = !!(done[route.id] || {})[currentState];
  const allReady = checkedN === now.docs.length;

  const setCurrentStateRemembered = (i: number) => {
    updateProgress((prev) => ({
      ...prev,
      currentState: i,
      lastState: { ...prev.lastState, [route.id]: i },
    }));
    if (isNarrow()) requestAnimationFrame(() => scrollToId("detail", true));
  };

  const toggleDoc = (d: number, value: boolean) => {
    const key = docKey(d);
    updateProgress((prev) => ({
      ...prev,
      checked: { ...prev.checked, [key]: value },
    }));
  };

  const toggleComplete = () => {
    updateProgress((prev) => {
      const routeDone = { ...(prev.done[route.id] || {}) };
      const already = !!routeDone[currentState];
      if (already) delete routeDone[currentState];
      else routeDone[currentState] = true;
      const nextState =
        !already && currentState < route.states.length - 1
          ? currentState + 1
          : currentState;
      return {
        ...prev,
        done: { ...prev.done, [route.id]: routeDone },
        currentState: nextState,
        lastState: { ...prev.lastState, [route.id]: nextState },
      };
    });
    if (isNarrow()) requestAnimationFrame(() => scrollToId("detail", true));
  };

  const ranked = useMemo(() => {
    const scores: Record<string, number> = {};
    const reasons: Record<string, string[]> = {};
    let answered = 0;
    const reasonTable = FINDER_REASONS[locale];
    answers.forEach((a, qi) => {
      if (a < 0) return;
      answered += 1;
      const pts = QUESTIONS[qi].opts[a][1];
      const reason = reasonTable[qi]?.[a];
      for (const k of Object.keys(pts)) {
        scores[k] = (scores[k] || 0) + (pts[k as RouteId] || 0);
        if (reason) {
          reasons[k] = reasons[k] || [];
          reasons[k].push(reason);
        }
      }
    });
    const rankedIds = Object.keys(scores)
      .sort((a, b) => scores[b] - scores[a])
      .slice(0, 3) as RouteId[];
    return { answered, rankedIds, reasons };
  }, [answers, locale]);

  const shownClocks = useMemo(() => {
    return clocks
      .map((clock, index) => ({ clock, routes: CLOCK_ROUTES[index] || [] }))
      .filter(
        (item) =>
          deadlineFilter === "all" || item.routes.includes(currentRoute),
      );
  }, [clocks, currentRoute, deadlineFilter]);

  const progressSummary = t(ui.stateOf, {
    n: currentState + 1,
    total: route.states.length,
    tag: route.short,
  });

  const highlightResults = (scroll: boolean) => {
    setResultHighlight(true);
    window.setTimeout(() => setResultHighlight(false), 1600);
    if (scroll) requestAnimationFrame(() => scrollToId("quizResult", true));
  };

  const requestReset = () => {
    openModal({
      title: ui.resetTitle,
      body: ui.resetBody,
      confirmLabel: ui.resetConfirm,
      action: () => {
        resetPlannerProgress();
        setSummaryExpanded(false);
        setTab("mypath", { focusPanel: true });
        showToast("reset");
      },
    });
  };

  return (
    <>
      <div className="chrome-top">
        <header className="app-topbar" aria-label={ui.appBar}>
          <div className="brand">
            MyGreenPath<small>{ui.brandSubtitle}</small>
          </div>
          <div className="app-topbar-actions">
            <LanguageSwitcher />
          </div>
        </header>

        <div className="tabbar">
          <div className="wrap">
            <div className="brand">
              MyGreenPath<small>{ui.brandSubtitle}</small>
            </div>
            <div
              className="tabs"
              role="tablist"
              aria-label={ui.sections}
              onKeyDown={onTabKeyDown}
            >
              {TAB_IDS.map((id) => {
                const Icon = TAB_ICONS[id];
                const active = id === currentTab;
                return (
                  <button
                    key={id}
                    className="tab"
                    role="tab"
                    id={`tab-${id}`}
                    aria-controls={`panel-${id}`}
                    aria-selected={active}
                    tabIndex={active ? 0 : -1}
                    type="button"
                    onClick={() => setTab(id)}
                  >
                    <Icon />
                    <span>
                      <span className="tab-label">{ui.tabs[id].label}</span>
                      <span className="tab-sub">{ui.tabs[id].sub}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <main className="wrap">
        <div
          className="tab-panel"
          role="tabpanel"
          id="panel-mypath"
          aria-labelledby="tab-mypath"
          tabIndex={-1}
          hidden={currentTab !== "mypath"}
        >
          <header className="hero">
            <div className="hero-inner">
              <div className="hero-copy">
                <h1>{ui.heroTitle}</h1>
                <p className="lede">{ui.heroLede}</p>
              </div>
            </div>
          </header>

          <div className="start-card">
            <button
              className="start-primary"
              type="button"
              onClick={() => setTab("finder", { focusPanel: true })}
            >
              <span>
                {ui.startFinder}
                <small>{ui.startFinderHint}</small>
              </span>
              <span className="chev" aria-hidden="true">
                ›
              </span>
            </button>
            <p className="start-or">{ui.startOr}</p>
            <div className="path-picker">
              <label htmlFor="routeSelect">
                {ui.knowRoute}
                <select
                  id="routeSelect"
                  aria-label={ui.knowRouteAria}
                  value={currentRoute}
                  onChange={(e) => onRouteSelect(e.target.value as RouteId)}
                >
                  {routes.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.short}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            {hasSaved ? (
              <div className="saved-note show">
                <span>
                  {t(ui.savedProgress, { summary: progressSummary })}
                </span>
                <button
                  type="button"
                  onClick={() => scrollToId("explorer", true)}
                >
                  {ui.continuePath} ›
                </button>
              </div>
            ) : null}
          </div>

          <section id="explorer">
            <div className="section-head">
              <h2 id="explorerTitle">{ui.aheadTitle}</h2>
              <p id="explorerIntro">{ui.aheadIntro}</p>
            </div>

            <div className="route-summary" id="routeSummary">
              <h3>{route.name}</h3>
              <p className={`summary-text${summaryExpanded ? " expanded" : ""}`}>
                {route.summary}
              </p>
              <button
                className="row-action summary-toggle"
                type="button"
                aria-expanded={summaryExpanded}
                onClick={() => setSummaryExpanded((v) => !v)}
              >
                <span>{summaryExpanded ? ui.showLess : ui.moreAboutRoute}</span>
                <span className="chev" aria-hidden="true">
                  ›
                </span>
              </button>
              <div className="meta">
                <div>
                  <b>{ui.forLabel}</b>
                  {route.who}
                </div>
                <div>
                  <b>{ui.sponsorLabel}</b>
                  {route.sponsor}
                </div>
                <div>
                  <b>{ui.queueLabel}</b>
                  {route.queue}
                </div>
                <div>
                  <b>{ui.firstCardLabel}</b>
                  {route.conditional}
                </div>
              </div>
              <div className="ahead-strip">
                <span className="now">
                  {ui.nowLabel} <b>{now.t}</b>
                </span>
                <span className="next">
                  {nextState ? `${ui.nextLabel} ${nextState.t}` : ui.finalState}
                </span>
                <span className="progress-row">
                  <span className="progress-track">
                    <span
                      className="progress-fill"
                      style={{ display: "block", width: `${pct}%` }}
                    />
                  </span>
                  <b>
                    {t(ui.doneCount, {
                      done: doneCount,
                      total: route.states.length,
                    })}
                  </b>
                </span>
              </div>
              <button
                className="row-action"
                type="button"
                onClick={() => setTab("explore", { focusPanel: true })}
              >
                <span>{ui.compareAllRoutes}</span>
                <span className="chev" aria-hidden="true">
                  ›
                </span>
              </button>
            </div>

            <TopAdBanner />

            <div className="graph-label">
              <h3 id="graphLabel">
                {showAllStates ? ui.allStates : ui.nowAndNext}
              </h3>
              <button
                className="row-action"
                type="button"
                aria-expanded={showAllStates}
                onClick={() => setShowAllStates((v) => !v)}
              >
                <span>
                  {showAllStates
                    ? ui.showOnlyAhead
                    : t(ui.showAllStates, { count: route.states.length })}
                </span>
                <span className="chev" aria-hidden="true">
                  ›
                </span>
              </button>
            </div>

            <div className="graph" id="graph" role="group" aria-label={ui.statesOnRoute}>
              {visibleIndices.map((i, vi) => {
                const s = route.states[i];
                const stateDone = !!(done[route.id] || {})[i];
                const pos =
                  stateDone && i !== currentState
                    ? "done"
                    : i === currentState
                      ? "now"
                      : i === currentState + 1
                        ? "next"
                        : "ahead";
                const status =
                  stateDone && i !== currentState
                    ? ui.statusDone
                    : i === currentState
                      ? ui.statusNow
                      : i === currentState + 1
                        ? ui.statusNext
                        : ui.statusAhead;
                return (
                  <span key={i} style={{ display: "contents" }}>
                    {vi > 0 ? (
                      <span className="connector" aria-hidden="true">
                        →
                      </span>
                    ) : null}
                    <button
                      className="node"
                      type="button"
                      data-pos={pos}
                      aria-current={i === currentState ? "step" : undefined}
                      aria-label={t(ui.stateAria, {
                        n: i + 1,
                        total: route.states.length,
                        title: s.t,
                        status,
                      })}
                      onClick={() => setCurrentStateRemembered(i)}
                    >
                      <span className="node-num">
                        {pos === "done" ? "✓" : i + 1}
                      </span>
                      <span className="node-main">
                        <span className="step">
                          {t(ui.stateStep, { n: i + 1, tag: s.tag })}
                        </span>
                        <b>{s.t}</b>
                        <span className="clock">
                          {ui.timeLimit}: {s.clock.split("·")[0]}
                        </span>
                      </span>
                      <span className="node-status">{status}</span>
                      <span className="node-chev" aria-hidden="true">
                        ›
                      </span>
                    </button>
                  </span>
                );
              })}
            </div>

            <div className="detail" id="detail">
              <div className="card">
                <span className="tag">
                  {t(ui.stateOf, {
                    n: currentState + 1,
                    total: route.states.length,
                    tag: now.tag,
                  })}
                </span>
                <h3 style={{ fontSize: 21 }}>{now.t}</h3>
                <div className="clock-box">
                  <b>{ui.timeLimit}</b>
                  {now.clock}
                </div>
                <details className="expander" key={`${route.id}-${currentState}`}>
                  <summary>
                    {ui.detailsPitfalls}
                    <span className="chev" aria-hidden="true">
                      ›
                    </span>
                  </summary>
                  <div className="expander-body">
                    <p className="advance">
                      <b>{ui.toAdvance}</b> {now.advance}
                    </p>
                    <p>{now.what}</p>
                    <div className="watch">
                      <b>{ui.watchOut}</b> {now.watch}
                    </div>
                  </div>
                </details>
              </div>
              <div className="card">
                <h3>{ui.paperworkTitle}</h3>
                <p className="small" style={{ marginTop: 4 }}>
                  {ui.paperworkHint}
                </p>
                <div className="paper-progress">
                  <span className="progress-track">
                    <span
                      className="progress-fill"
                      style={{
                        display: "block",
                        width: `${Math.round((checkedN / now.docs.length) * 100)}%`,
                      }}
                    />
                  </span>
                  <b>
                    {t(ui.readyCount, {
                      done: checkedN,
                      total: now.docs.length,
                    })}
                  </b>
                </div>
                <ul className="checklist">
                  {now.docs.map((doc, d) => (
                    <li key={d}>
                      <label>
                        <input
                          type="checkbox"
                          checked={!!checked[docKey(d)]}
                          onChange={(e) => toggleDoc(d, e.target.checked)}
                        />
                        <span>{doc}</span>
                      </label>
                    </li>
                  ))}
                </ul>
                <button
                  className="btn"
                  type="button"
                  disabled={checkedN < now.docs.length && !isDone}
                  onClick={toggleComplete}
                >
                  {isDone
                    ? ui.stateCompleteUndo
                    : currentState === route.states.length - 1
                      ? ui.completeFinal
                      : ui.markComplete}
                </button>
                {isDone ? (
                  <p className="ready-note">{ui.stepCompleteNote}</p>
                ) : allReady ? (
                  <p className="ready-note">{ui.allReady}</p>
                ) : (
                  <p
                    className="small"
                    style={{ marginTop: 8, textAlign: "center" }}
                  >
                    {t(ui.unlockAdvance, { count: now.docs.length })}
                  </p>
                )}
                <div className="state-nav">
                  <button
                    className="btn secondary"
                    type="button"
                    disabled={currentState === 0}
                    onClick={() => setCurrentStateRemembered(currentState - 1)}
                  >
                    {ui.previous}
                  </button>
                  <button
                    className="btn secondary"
                    type="button"
                    disabled={currentState === route.states.length - 1}
                    onClick={() => setCurrentStateRemembered(currentState + 1)}
                  >
                    {ui.nextState}
                  </button>
                </div>
                <p className="small" style={{ marginTop: 8, textAlign: "center" }}>
                  {ui.previewNote}
                </p>
                <p className="small filing-note">{ui.filingNote}</p>
              </div>
            </div>

            <div className="branches" id="branches">
              <h4>{ui.otherPossibilities}</h4>
              {route.branches.map(([id, label]) => {
                const target = routeById(id);
                const already = id === currentRoute;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => requestRouteSwitch(id)}
                  >
                    <span className="branch-main">
                      <b>
                        {already
                          ? t(ui.alreadyOnPath, { route: target.short })
                          : t(ui.switchPathTo, { route: target.short })}
                      </b>
                      <small>{label}</small>
                    </span>
                    <span className="chev" aria-hidden="true">
                      ›
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        <div
          className="tab-panel"
          role="tabpanel"
          id="panel-explore"
          aria-labelledby="tab-explore"
          tabIndex={-1}
          hidden={currentTab !== "explore"}
        >
          <div className="panel-head">
            <h2>{ui.exploreTitle}</h2>
            <p>{ui.exploreIntro}</p>
            <nav className="subnav" aria-label={ui.exploreSections}>
              <a href="#map">{ui.mapLink}</a>
              <a href="#compare">{ui.compareLink}</a>
            </nav>
          </div>
          <section id="map">
            <div className="section-head">
              <h2>{ui.mapTitle}</h2>
              <p>
                {ui.mapIntroBefore}<strong>{ui.mapIntroStart}</strong>
                {ui.mapIntroMid}<strong>{ui.mapIntroPetition}</strong>
                {ui.mapIntroQueueLead}<strong>{ui.mapIntroQueue}</strong>
                {ui.mapIntroEnd}
              </p>
            </div>
            <div id="lanes">
              {routes.map((r) => {
                const isCurrent = r.id === currentRoute;
                return (
                  <article
                    key={r.id}
                    className={`lane-card${isCurrent ? " is-current" : ""}`}
                  >
                    <div className="lane-head">
                      <span className="dot" style={{ background: r.color }} />
                      <h3>{r.short}</h3>
                      {isCurrent ? (
                        <span className="lane-current-tag">{ui.yourPathTag}</span>
                      ) : null}
                    </div>
                    <p className="lane-one">{firstSentence(r.summary)}</p>
                    <details className="expander">
                      <summary>
                        {ui.details}
                        <span className="chev" aria-hidden="true">
                          ›
                        </span>
                      </summary>
                      <div className="expander-body">
                        <div className="meta">
                          <div>
                            <b>{ui.forLabel}</b>
                            {r.who}
                          </div>
                          <div>
                            <b>{ui.sponsorLabel}</b>
                            {r.sponsor}
                          </div>
                          <div>
                            <b>{ui.queueLabel}</b>
                            {r.queue}
                          </div>
                          <div>
                            <b>{ui.firstCardLabel}</b>
                            {r.conditional}
                          </div>
                        </div>
                        <span className="lane-chain">
                          {r.lane.map((x, i) => (
                            <span key={`${r.id}-${i}`}>
                              {i > 0 ? " → " : null}
                              <b>{x}</b>
                            </span>
                          ))}
                        </span>
                        <span className="sr-only">{stages.join(", ")}</span>
                      </div>
                    </details>
                    <button
                      className={`lane-cta${isCurrent ? " is-current" : ""}`}
                      type="button"
                      onClick={() => requestRouteSwitch(r.id)}
                    >
                      <span>{isCurrent ? ui.viewMySteps : ui.makeThisPath}</span>
                      <span className="chev" aria-hidden="true">
                        ›
                      </span>
                    </button>
                  </article>
                );
              })}
            </div>
          </section>

          <section id="compare">
            <div className="section-head">
              <h2>{ui.compareTitle}</h2>
              <p>{ui.compareIntro}</p>
            </div>
            <div className="table-wrap">
              <table id="compareTable">
                <thead>
                  <tr>
                    <th>{ui.colRoute}</th>
                    <th>{ui.sponsorNeeded}</th>
                    <th>{ui.capQueue}</th>
                    <th>{ui.drivesTime}</th>
                    <th>{ui.firstCard}</th>
                  </tr>
                </thead>
                <tbody>
                  {routes.map((r) => (
                    <tr key={r.id}>
                      <td>
                        <button
                          className="route-link"
                          type="button"
                          onClick={() => requestRouteSwitch(r.id)}
                        >
                          <span>
                            {r.id === currentRoute
                              ? t(ui.alreadyOnPath, { route: r.short })
                              : t(ui.switchPathTo, { route: r.short })}
                          </span>
                          <span className="chev" aria-hidden="true">
                            ›
                          </span>
                        </button>
                      </td>
                      <td data-label={ui.sponsorNeeded}>{r.sponsor}</td>
                      <td data-label={ui.capQueue}>{r.queue}</td>
                      <td data-label={ui.drivesTime}>{r.driver}</td>
                      <td data-label={ui.firstCard}>{r.conditional}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        <div
          className="tab-panel"
          role="tabpanel"
          id="panel-deadlines"
          aria-labelledby="tab-deadlines"
          tabIndex={-1}
          hidden={currentTab !== "deadlines"}
        >
          <div className="panel-head">
            <h2>{ui.deadlinesTitle}</h2>
            <p>{ui.deadlinesIntro}</p>
            <nav className="subnav" aria-label={ui.deadlinesSections}>
              <a href="#clocks">{ui.hardDeadlines}</a>
              <a href="#sources">{ui.officialSources}</a>
            </nav>
          </div>
          <section id="clocks">
            <div className="deadline-filter" role="group" aria-label={ui.hardDeadlines}>
              <button
                type="button"
                aria-pressed={deadlineFilter === "mine"}
                onClick={() =>
                  updateProgress((prev) => ({ ...prev, deadlineFilter: "mine" }))
                }
              >
                {t(ui.deadlineMine, { route: route.short })}
              </button>
              <button
                type="button"
                aria-pressed={deadlineFilter === "all"}
                onClick={() =>
                  updateProgress((prev) => ({ ...prev, deadlineFilter: "all" }))
                }
              >
                {ui.deadlineAll}
              </button>
            </div>
            <p className="deadline-scope">
              {deadlineFilter === "mine"
                ? t(ui.deadlineScopeMine, { route: route.short })
                : t(ui.deadlineScopeAll, { route: route.short })}
            </p>
            {shownClocks.length === 0 ? (
              <p className="deadline-scope">{ui.deadlinesEmpty}</p>
            ) : (
              <div className="grid3" id="clockGrid">
                {shownClocks.map(({ clock, routes: clockRoutes }, i) => {
                  const applies = clockRoutes
                    .map((id) => routeById(id).short)
                    .join(" · ");
                  const onCurrent = clockRoutes.includes(currentRoute);
                  const onlyRoute =
                    !onCurrent && clockRoutes.length === 1
                      ? clockRoutes[0]
                      : null;
                  return (
                    <div className="mini" key={`${clock[1]}-${i}`}>
                      <div className="big">{clock[0]}</div>
                      <h3>{clock[1]}</h3>
                      <p>{clock[2]}</p>
                      <p className="small" style={{ marginTop: 8 }}>
                        <strong>{ui.appliesTo}</strong> {applies}
                      </p>
                      {onCurrent ? (
                        <button
                          className="clock-open"
                          type="button"
                          onClick={() =>
                            setTab("mypath", {
                              scrollTo: "explorer",
                              focusPanel: true,
                            })
                          }
                        >
                          <span>{ui.viewSteps}</span>
                          <span className="chev" aria-hidden="true">
                            ›
                          </span>
                        </button>
                      ) : onlyRoute ? (
                        <button
                          className="clock-open"
                          type="button"
                          aria-label={t(ui.openInMyPathAria, {
                            route: routeById(onlyRoute).short,
                            clock: clock[1],
                          })}
                          onClick={() => requestRouteSwitch(onlyRoute)}
                        >
                          <span>
                            {t(ui.openInMyPath, {
                              route: routeById(onlyRoute).short,
                            })}
                          </span>
                          <span className="chev" aria-hidden="true">
                            ›
                          </span>
                        </button>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            )}
          </section>
          <footer className="sources" id="sources">
            <h3>{ui.sourcesTitle}</h3>
            <ul>
              {(
                [
                  [
                    "https://www.uscis.gov/green-card/green-card-eligibility-categories",
                    ui.sourceEligibility,
                    ui.sourceEligibilityNote,
                  ],
                  [
                    "https://www.uscis.gov/working-in-the-united-states/permanent-workers",
                    ui.sourceWorkers,
                    "",
                  ],
                  [
                    "https://www.uscis.gov/working-in-the-united-states/permanent-workers/employment-based-immigration-fifth-preference-eb-5/eb-5-immigrant-investor-process",
                    ui.sourceEb5,
                    "",
                  ],
                  [
                    "https://www.uscis.gov/green-card/green-card-eligibility/green-card-for-fiancee-of-us-citizen",
                    ui.sourceK1,
                    "",
                  ],
                  ["https://www.uscis.gov/i-751", ui.sourceI751, ""],
                  [
                    "https://www.uscis.gov/humanitarian/refugees-and-asylum/asylum/obtaining-asylum-in-the-united-states",
                    ui.sourceAsylum,
                    "",
                  ],
                  [
                    "https://studyinthestates.dhs.gov/stem-opt-hub/additional-resources/stem-opt-extension-overview",
                    ui.sourceStem,
                    "",
                  ],
                  [
                    "https://studyinthestates.dhs.gov/students/work/applying-for-practical-training",
                    ui.sourceOpt,
                    "",
                  ],
                  [
                    "https://travel.state.gov/content/visas/en/immigrate/diversity-visa/instructions.html",
                    ui.sourceDv,
                    "",
                  ],
                  [
                    "https://www.uscis.gov/green-card/green-card-processes-and-procedures/visa-availability-priority-dates/when-to-file-your-adjustment-of-status-application-for-family-sponsored-or-employment-based-131",
                    ui.sourceVisaBulletin,
                    "",
                  ],
                ] as const
              ).map(([href, title, note]) => (
                <li key={href}>
                  <a href={href} target="_blank" rel="noopener noreferrer">
                    <span className="src-main">
                      <b>{title}</b>
                      {note ? <span>{note}</span> : null}
                    </span>
                    <span className="chev" aria-hidden="true">
                      ›
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="fine">{ui.sourcesFine}</p>
          </footer>
        </div>

        <div
          className="tab-panel"
          role="tabpanel"
          id="panel-finder"
          aria-labelledby="tab-finder"
          tabIndex={-1}
          hidden={currentTab !== "finder"}
        >
          <div className="panel-head">
            <h2>{ui.finderTitle}</h2>
            <p>{ui.finderIntro}</p>
            <nav className="subnav" aria-label={ui.finderSections}>
              <a href="#finder">{ui.routeFinder}</a>
              <a href="#concepts">{ui.keyConcepts}</a>
            </nav>
          </div>
          <section id="finder">
            <div className="finder-grid">
              <div className="card" id="quiz">
                <div className="finder-progress">
                  <div className="fp-row">
                    <span>
                      {ranked.answered === QUESTIONS.length
                        ? t(ui.finderAllAnswered, { total: QUESTIONS.length })
                        : t(ui.finderProgress, {
                            n: Math.min(ranked.answered + 1, QUESTIONS.length),
                            total: QUESTIONS.length,
                          })}
                    </span>
                    <span>
                      {t(ui.finderAnswered, {
                        n: ranked.answered,
                        total: QUESTIONS.length,
                      })}
                    </span>
                  </div>
                  <span className="progress-track" style={{ display: "block" }}>
                    <span
                      className="progress-fill"
                      style={{
                        display: "block",
                        width: `${Math.round((ranked.answered / QUESTIONS.length) * 100)}%`,
                      }}
                    />
                  </span>
                  <p className="small" style={{ marginTop: 7 }}>
                    {ui.finderProgressHint}
                  </p>
                </div>
                {questions.map((item, qi) => (
                  <div className="q" key={item.q}>
                    <p>
                      {qi + 1}. {item.q}
                    </p>
                    <div className="opts">
                      {item.opts.map((opt, oi) => (
                        <button
                          key={opt}
                          type="button"
                          aria-pressed={answers[qi] === oi}
                          onClick={() => {
                            const next = [...answers];
                            next[qi] = next[qi] === oi ? -1 : oi;
                            updateProgress((prev) => ({ ...prev, answers: next }));
                            const answered = next.filter((value) => value >= 0).length;
                            highlightResults(answered === QUESTIONS.length);
                          }}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
                <div className="quiz-actions">
                  <button
                    className="row-action"
                    type="button"
                    onClick={() => highlightResults(true)}
                  >
                    <span>{ui.seeRanked}</span>
                    <span className="chev" aria-hidden="true">
                      ›
                    </span>
                  </button>
                  {ranked.answered ? (
                    <button
                      className="row-action"
                      type="button"
                      onClick={() => {
                        updateProgress((prev) => ({
                          ...prev,
                          answers: QUESTIONS.map(() => -1),
                        }));
                        scrollToId("finder", true);
                      }}
                    >
                      <span>{ui.clearAnswers}</span>
                      <span className="chev" aria-hidden="true">
                        ›
                      </span>
                    </button>
                  ) : null}
                </div>
              </div>
              <div
                className={`card${resultHighlight ? " highlight" : ""}`}
                id="quizResult"
                aria-live="polite"
              >
                {!ranked.answered ? (
                  <>
                    <h3>{ui.likelyRoutes}</h3>
                    <p style={{ color: "var(--muted)", marginTop: 8 }}>
                      {ui.likelyEmpty}
                    </p>
                  </>
                ) : !ranked.rankedIds.length ? (
                  <>
                    <h3>{ui.noMatchTitle}</h3>
                    <p className="small" style={{ margin: "6px 0 10px" }}>
                      {ranked.answered === QUESTIONS.length
                        ? ui.finderStatusDone
                        : t(ui.finderStatusPartial, {
                            n: ranked.answered,
                            total: QUESTIONS.length,
                          })}
                    </p>
                    <p style={{ color: "var(--muted)" }}>{ui.noMatchBody}</p>
                    <button
                      className="row-action"
                      type="button"
                      onClick={() => setTab("explore", { focusPanel: true })}
                    >
                      <span>{ui.compareAllRoutes}</span>
                      <span className="chev" aria-hidden="true">
                        ›
                      </span>
                    </button>
                  </>
                ) : (
                  <>
                    <h3>{ui.likelyRoutes}</h3>
                    <p className="small" style={{ margin: "6px 0 14px" }}>
                      {ranked.answered === QUESTIONS.length
                        ? ui.finderStatusDone
                        : t(ui.finderStatusPartial, {
                            n: ranked.answered,
                            total: QUESTIONS.length,
                          })}{" "}
                      {ui.rankedNote}
                    </p>
                    {ranked.rankedIds.map((id, idx) => {
                      const r = routeById(id);
                      const why = (ranked.reasons[id] || []).slice(0, 2).join(" ");
                      const isCurrent = id === currentRoute;
                      return (
                        <div className="rec" key={id}>
                          <span className="match">
                            {idx === 0 ? ui.strongestMatch : ui.alsoPossible}
                            {isCurrent ? ` · ${ui.currentPathMatch}` : ""}
                          </span>
                          <h3>{r.name}</h3>
                          {why ? <p className="reason">{why}</p> : null}
                          <p>{firstSentence(r.summary)}</p>
                          <p style={{ marginTop: 6 }}>
                            <strong>{ui.queueLabel}:</strong> {r.queue}
                          </p>
                          <button
                            type="button"
                            onClick={() => requestRouteSwitch(id)}
                          >
                            <span>
                              {isCurrent ? ui.viewMySteps : ui.useThisRoute}
                            </span>
                            <span className="chev" aria-hidden="true">
                              ›
                            </span>
                          </button>
                        </div>
                      );
                    })}
                  </>
                )}
              </div>
            </div>
          </section>

          <section id="concepts">
            <div className="section-head">
              <h2>{ui.conceptsTitle}</h2>
            </div>
            <div className="grid2" id="conceptGrid">
              {concepts.map((c) => (
                <div className="mini" key={c[0]}>
                  <h3>{c[0]}</h3>
                  <p>{c[1]}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      <div className="wrap home-foot">
        <details className="foot-notice">
          <summary>
            {ui.noticeSummary}
            <span className="chev" aria-hidden="true">
              ›
            </span>
          </summary>
          <p>{ui.noticeBody}</p>
        </details>
        <p>{ui.footerSaved}</p>
        <button className="row-action" type="button" onClick={requestReset}>
          <span>{ui.resetProgress}</span>
          <span className="chev" aria-hidden="true">
            ›
          </span>
        </button>
      </div>
      <SiteFooter />

      {modal ? (
        <div
          className="modal-backdrop"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeModal();
          }}
        >
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modalTitle"
            aria-describedby="modalBody"
          >
            <h2 id="modalTitle">{modal.title}</h2>
            <p id="modalBody">{modal.body}</p>
            <div className="modal-actions">
              <button className="modal-cancel" type="button" onClick={closeModal}>
                {ui.cancel}
              </button>
              <button
                className="modal-confirm"
                type="button"
                ref={modalConfirmRef}
                onClick={() => {
                  const action = modal.action;
                  closeModal();
                  action();
                }}
              >
                {modal.confirmLabel}
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {toast ? (
        <div className="toast" role="status" aria-live="polite">
          <p>{toastText}</p>
          {toast.undo ? (
            <button
              className="toast-undo"
              type="button"
              onClick={() => {
                const action = toast.undo;
                hideToast();
                action?.();
              }}
            >
              {ui.undo}
            </button>
          ) : null}
          <button
            className="toast-close"
            type="button"
            aria-label={ui.dismiss}
            onClick={hideToast}
          >
            ×
          </button>
        </div>
      ) : null}
    </>
  );
}
