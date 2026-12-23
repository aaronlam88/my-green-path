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
import { useLocale } from "@/i18n/LocaleProvider";
import {
  HASH_TABS,
  TAB_IDS,
  isNarrow,
  scrollToId,
  type TabId,
} from "@/lib/tabs";

function firstSentence(summary: string) {
  const latin = summary.search(/\.\s/);
  const cjk = summary.indexOf("。");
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

export default function MyGreenPathApp() {
  const { ui, routes, clocks, concepts, questions, routeById, t } = useLocale();
  const [currentTab, setCurrentTab] = useState<TabId>("mypath");
  const [currentRoute, setCurrentRoute] = useState<RouteId>("student");
  const [currentState, setCurrentState] = useState(0);
  const [done, setDone] = useState<Record<string, Record<number, boolean>>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const lastStateByRoute = useRef<Record<string, number>>({});
  const [showAllStates, setShowAllStates] = useState(false);
  const [summaryExpanded, setSummaryExpanded] = useState(false);
  const [answers, setAnswers] = useState<number[]>(() => QUESTIONS.map(() => -1));
  const stages = [ui.colStart, ui.colPetition, ui.colQueue, ui.colFinalDoor];

  const route = routeById(currentRoute);

  const selectRoute = useCallback(
    (id: RouteId) => {
      const next = routeById(id);
      lastStateByRoute.current = {
        ...lastStateByRoute.current,
        [currentRoute]: currentState,
      };
      const remembered = lastStateByRoute.current[id] ?? 0;
      setCurrentRoute(id);
      setCurrentState(Math.min(remembered, next.states.length - 1));
      setSummaryExpanded(false);
    },
    [currentRoute, currentState, routeById],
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

  const openRouteInMyPath = useCallback(
    (id: RouteId) => {
      selectRoute(id);
      setTab("mypath", { scrollTo: "explorer", focusPanel: true });
    },
    [selectRoute, setTab],
  );

  useEffect(() => {
    const applyHash = () => {
      const hash = (location.hash || "").replace("#", "");
      const target = HASH_TABS[hash];
      if (!target) return;
      if (target !== currentTab) setTab(target, { keepHash: true, keepScroll: true });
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

  const setCurrentStateRemembered = (i: number) => {
    setCurrentState(i);
    lastStateByRoute.current = { ...lastStateByRoute.current, [route.id]: i };
    if (isNarrow()) requestAnimationFrame(() => scrollToId("detail", true));
  };

  const toggleDoc = (d: number, value: boolean) => {
    setChecked((prev) => ({ ...prev, [docKey(d)]: value }));
  };

  const toggleComplete = () => {
    setDone((prev) => {
      const routeDone = { ...(prev[route.id] || {}) };
      if (routeDone[currentState]) {
        delete routeDone[currentState];
        return { ...prev, [route.id]: routeDone };
      }
      routeDone[currentState] = true;
      return { ...prev, [route.id]: routeDone };
    });
    if (!isDone && currentState < route.states.length - 1) {
      const next = currentState + 1;
      setCurrentState(next);
      lastStateByRoute.current = {
        ...lastStateByRoute.current,
        [route.id]: next,
      };
    }
    if (isNarrow()) requestAnimationFrame(() => scrollToId("detail", true));
  };

  const ranked = useMemo(() => {
    const scores: Record<string, number> = {};
    let answered = 0;
    answers.forEach((a, qi) => {
      if (a < 0) return;
      answered += 1;
      const pts = QUESTIONS[qi].opts[a][1];
      for (const k of Object.keys(pts)) {
        scores[k] = (scores[k] || 0) + (pts[k as RouteId] || 0);
      }
    });
    const rankedIds = Object.keys(scores)
      .sort((a, b) => scores[b] - scores[a])
      .slice(0, 3) as RouteId[];
    return { answered, rankedIds };
  }, [answers]);

  return (
    <>
      <div className="chrome-top">
        <header className="app-topbar" aria-label={ui.appBar}>
          <div className="brand">
            MyGreenPath<small>{ui.brandSubtitle}</small>
          </div>
          <div className="app-topbar-actions">
            <div className="route-chip" id="routeChip" aria-live="polite">
              {route.short}
            </div>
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
                <p className="eyebrow">{ui.heroEyebrow}</p>
                <h1>{ui.heroTitle}</h1>
                <p className="lede">{ui.heroLede}</p>
                <div className="hero-stats">
                  <span>
                    <b>9</b>
                    {ui.statRoutes}
                  </span>
                  <span>
                    <b>~45</b>
                    {ui.statStates}
                  </span>
                  <span>
                    <b>2</b>
                    {ui.statDoors}
                  </span>
                </div>
              </div>
              <details className="notice">
                <summary>{ui.noticeSummary}</summary>
                <p>{ui.noticeBody}</p>
              </details>
            </div>
          </header>

          <section id="explorer">
            <div className="section-head">
              <h2 id="explorerTitle">{ui.aheadTitle}</h2>
              <p id="explorerIntro">{ui.aheadIntro}</p>
            </div>

            <div className="path-picker">
              <label>
                {ui.yourPath}
                <select
                  id="routeSelect"
                  aria-label={ui.choosePath}
                  value={currentRoute}
                  onChange={(e) => selectRoute(e.target.value as RouteId)}
                >
                  {routes.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.short}
                    </option>
                  ))}
                </select>
              </label>
              <button
                className="all-paths"
                type="button"
                onClick={() => setTab("explore", { focusPanel: true })}
              >
                {ui.allPaths}
              </button>
            </div>

            <div className="route-tabs" role="group" aria-label={ui.chooseRoute}>
              {routes.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  aria-pressed={r.id === currentRoute}
                  onClick={() => selectRoute(r.id)}
                >
                  {r.short}
                </button>
              ))}
            </div>

            <div className="route-summary" id="routeSummary">
              <h3>{route.name}</h3>
              <p className={`summary-text${summaryExpanded ? " expanded" : ""}`}>
                {route.summary}
              </p>
              <button
                className="summary-toggle"
                type="button"
                onClick={() => setSummaryExpanded((v) => !v)}
              >
                {summaryExpanded ? ui.showLess : ui.moreAboutRoute}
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
            </div>

            <TopAdBanner />

            <div className="graph-label">
              <h3 id="graphLabel">
                {showAllStates ? ui.allStates : ui.nowAndNext}
              </h3>
              <button
                type="button"
                onClick={() => setShowAllStates((v) => !v)}
              >
                {showAllStates
                  ? ui.showOnlyAhead
                  : t(ui.showAllStates, { count: route.states.length })}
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
                        <span className="clock">{s.clock.split("·")[0]}</span>
                      </span>
                      <span className="node-status">{status}</span>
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
                <p className="advance">
                  <b>{ui.toAdvance}</b> {now.advance}
                </p>
                <p>{now.what}</p>
                <div className="watch">
                  <b>{ui.watchOut}</b> {now.watch}
                </div>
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
                    {checkedN}/{now.docs.length}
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
                {checkedN < now.docs.length && !isDone ? (
                  <p
                    className="small"
                    style={{ marginTop: 8, textAlign: "center" }}
                  >
                    {ui.unlockAdvance}
                  </p>
                ) : null}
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
              </div>
            </div>

            <div className="branches" id="branches">
              <h4>{ui.otherPossibilities}</h4>
              {route.branches.map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => openRouteInMyPath(id)}
                >
                  {label}
                  <span aria-hidden="true">→</span>
                </button>
              ))}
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
                {ui.mapIntroBefore} <strong>{ui.mapIntroStart}</strong>
                {ui.mapIntroMid} <strong>{ui.mapIntroPetition}</strong>
                {ui.mapIntroQueueLead} <strong>{ui.mapIntroQueue}</strong>
                {ui.mapIntroEnd}
              </p>
            </div>
            <div className="map-head" aria-hidden="true">
              <span>{ui.colRoute}</span>
              <span>{ui.colStart}</span>
              <span>{ui.colPetition}</span>
              <span>{ui.colQueue}</span>
              <span>{ui.colFinalDoor}</span>
              <span>{ui.colResult}</span>
            </div>
            <div id="lanes">
              {routes.map((r) => (
                <button
                  key={r.id}
                  className="lane"
                  type="button"
                  aria-label={t(ui.focusRoute, { name: r.name })}
                  onClick={() => openRouteInMyPath(r.id)}
                >
                  <span className="route-name">
                    <span className="dot" style={{ background: r.color }} />
                    <span>
                      {r.short}
                      <small>{r.who}</small>
                    </span>
                  </span>
                  {stages.map((stage, i) => (
                    <span key={stage} className="cell" data-stage={stage}>
                      <b>{r.lane[i]}</b>
                    </span>
                  ))}
                  <span className="cell final" data-stage={ui.colResult}>
                    {r.lane[4]}
                  </span>
                  <span className="lane-chain">
                    {r.lane.map((x, i) => (
                      <span key={`${r.id}-${i}`}>
                        {i > 0 ? " → " : null}
                        <b>{x}</b>
                      </span>
                    ))}
                  </span>
                  <span className="lane-meta">
                    <b>{ui.queueLabel}:</b> {r.queue} · <b>{ui.firstCardLabel}:</b>{" "}
                    {r.conditional}
                  </span>
                </button>
              ))}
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
                          onClick={() => openRouteInMyPath(r.id)}
                        >
                          {r.short}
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
            <div className="grid3" id="clockGrid">
              {clocks.map((c, i) => {
                const r = routeById(CLOCK_ROUTES[i]);
                return (
                  <div className="mini" key={`${c[1]}-${i}`}>
                    <div className="big">{c[0]}</div>
                    <h3>{c[1]}</h3>
                    <p>{c[2]}</p>
                    <button
                      className="clock-open"
                      type="button"
                      aria-label={t(ui.openInMyPathAria, {
                        route: r.short,
                        clock: c[1],
                      })}
                      onClick={() => openRouteInMyPath(r.id)}
                    >
                      {t(ui.openInMyPath, { route: r.short })}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
          <footer className="sources" id="sources">
            <h3>{ui.sourcesTitle}</h3>
            <ul>
              <li>
                <a
                  href="https://www.uscis.gov/green-card/green-card-eligibility-categories"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {ui.sourceEligibility}
                </a>{" "}
                {ui.sourceEligibilityNote}
              </li>
              <li>
                <a
                  href="https://www.uscis.gov/working-in-the-united-states/permanent-workers"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {ui.sourceWorkers}
                </a>
              </li>
              <li>
                <a
                  href="https://www.uscis.gov/working-in-the-united-states/permanent-workers/employment-based-immigration-fifth-preference-eb-5/eb-5-immigrant-investor-process"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {ui.sourceEb5}
                </a>
              </li>
              <li>
                <a
                  href="https://www.uscis.gov/green-card/green-card-eligibility/green-card-for-fiancee-of-us-citizen"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {ui.sourceK1}
                </a>{" "}
                ·{" "}
                <a
                  href="https://www.uscis.gov/i-751"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {ui.sourceI751}
                </a>
              </li>
              <li>
                <a
                  href="https://www.uscis.gov/humanitarian/refugees-and-asylum/asylum/obtaining-asylum-in-the-united-states"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {ui.sourceAsylum}
                </a>
              </li>
              <li>
                <a
                  href="https://studyinthestates.dhs.gov/stem-opt-hub/additional-resources/stem-opt-extension-overview"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {ui.sourceStem}
                </a>{" "}
                ·{" "}
                <a
                  href="https://studyinthestates.dhs.gov/students/work/applying-for-practical-training"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {ui.sourceOpt}
                </a>
              </li>
              <li>
                <a
                  href="https://travel.state.gov/content/visas/en/immigrate/diversity-visa/instructions.html"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {ui.sourceDv}
                </a>
              </li>
              <li>
                <a
                  href="https://www.uscis.gov/green-card/green-card-processes-and-procedures/visa-availability-priority-dates/when-to-file-your-adjustment-of-status-application-for-family-sponsored-or-employment-based-131"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {ui.sourceVisaBulletin}
                </a>
              </li>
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
                          onClick={() =>
                            setAnswers((prev) => {
                              const next = [...prev];
                              next[qi] = next[qi] === oi ? -1 : oi;
                              return next;
                            })
                          }
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="card" id="quizResult" aria-live="polite">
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
                    <p style={{ color: "var(--muted)", marginTop: 8 }}>
                      {ui.noMatchBody}
                    </p>
                  </>
                ) : (
                  <>
                    <h3>{ui.likelyRoutes}</h3>
                    <p className="small" style={{ margin: "6px 0 14px" }}>
                      {ui.rankedNote}
                    </p>
                    {ranked.rankedIds.map((id, idx) => {
                      const r = routeById(id);
                      return (
                        <div className="rec" key={id}>
                          <span className="match">
                            {idx === 0 ? ui.strongestMatch : ui.alsoPossible}
                          </span>
                          <h4>{r.name}</h4>
                          <p>{firstSentence(r.summary)}</p>
                          <p style={{ marginTop: 6 }}>
                            <strong>{ui.queueLabel}:</strong> {r.queue}
                          </p>
                          <button
                            type="button"
                            onClick={() => openRouteInMyPath(id)}
                          >
                            {ui.focusThisRoute}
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
      <SiteFooter />
    </>
  );
}
