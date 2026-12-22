"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import {
  CLOCKS,
  CLOCK_ROUTES,
  CONCEPTS,
  QUESTIONS,
  ROUTES,
  routeById,
  type RouteId,
} from "@/data";
import {
  IconClock,
  IconExplore,
  IconPath,
  IconSearch,
} from "@/components/icons";
import TopAdBanner from "@/components/TopAdBanner";
import {
  HASH_TABS,
  TAB_IDS,
  TAB_META,
  isNarrow,
  scrollToId,
  type TabId,
} from "@/lib/tabs";

const TAB_ICONS = {
  mypath: IconPath,
  explore: IconExplore,
  deadlines: IconClock,
  finder: IconSearch,
} as const;

const STAGES = ["Start", "Petition / status", "Queue", "Final door"];

export default function MyGreenPathApp() {
  const [currentTab, setCurrentTab] = useState<TabId>("mypath");
  const [currentRoute, setCurrentRoute] = useState<RouteId>("student");
  const [currentState, setCurrentState] = useState(0);
  const [done, setDone] = useState<Record<string, Record<number, boolean>>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const lastStateByRoute = useRef<Record<string, number>>({});
  const [showAllStates, setShowAllStates] = useState(false);
  const [summaryExpanded, setSummaryExpanded] = useState(false);
  const [answers, setAnswers] = useState<number[]>(() => QUESTIONS.map(() => -1));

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
    [currentRoute, currentState],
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
    setCurrentTab(target);
    if (hash && document.getElementById(hash) && hash !== target) {
      requestAnimationFrame(() => scrollToId(hash));
    }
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
        <TopAdBanner />
        <header className="app-topbar" aria-label="App bar">
          <div className="brand">
            MyGreenPath<small>Green Card Planner</small>
          </div>
          <div className="route-chip" id="routeChip" aria-live="polite">
            {route.short}
          </div>
        </header>

        <div className="tabbar">
          <div className="wrap">
            <div className="brand">
              MyGreenPath<small>Green Card Planner</small>
            </div>
            <div
              className="tabs"
              role="tablist"
              aria-label="MyGreenPath sections"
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
                      <span className="tab-label">{TAB_META[id].label}</span>
                      <span className="tab-sub">{TAB_META[id].sub}</span>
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
                <p className="eyebrow">MyGreenPath · Green Card Planner</p>
                <h1>
                  See every route to a green card — and every deadline on the way.
                </h1>
                <p className="lede">
                  Pick your path below and see only what&rsquo;s ahead — step by
                  step, with each clock and its paperwork. The other tabs hold the
                  full map, every hard deadline, and the route finder.
                </p>
                <div className="hero-stats">
                  <span>
                    <b>9</b>routes mapped
                  </span>
                  <span>
                    <b>~45</b>states with clocks &amp; paperwork
                  </span>
                  <span>
                    <b>2</b>final doors: I-485 or consular
                  </span>
                </div>
              </div>
              <details className="notice">
                <summary>
                  Educational map, not legal advice — read before filing
                </summary>
                <p>
                  Rules, fees, and queues change — sometimes mid-case. Confirm every
                  deadline on USCIS / State Department pages (in the Deadlines tab)
                  and talk to an immigration attorney before filing, especially if
                  you have ever overstayed, been denied, or fear return to your
                  country. Content checked December 2026.
                </p>
              </details>
            </div>
          </header>

          <section id="explorer">
            <div className="section-head">
              <h2 id="explorerTitle">What&rsquo;s ahead</h2>
              <p id="explorerIntro">
                Only your path: where you are, what comes next, and the paperwork
                to get there. Tick the paperwork, then mark the state complete to
                advance.
              </p>
            </div>

            <div className="path-picker">
              <label>
                Your path
                <select
                  id="routeSelect"
                  aria-label="Choose your path"
                  value={currentRoute}
                  onChange={(e) => selectRoute(e.target.value as RouteId)}
                >
                  {ROUTES.map((r) => (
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
                All paths
              </button>
            </div>

            <div className="route-tabs" role="group" aria-label="Choose a route">
              {ROUTES.map((r) => (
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
                {summaryExpanded ? "Show less" : "More about this route"}
              </button>
              <div className="meta">
                <div>
                  <b>For</b>
                  {route.who}
                </div>
                <div>
                  <b>Sponsor</b>
                  {route.sponsor}
                </div>
                <div>
                  <b>Queue</b>
                  {route.queue}
                </div>
                <div>
                  <b>First card</b>
                  {route.conditional}
                </div>
              </div>
              <div className="ahead-strip">
                <span className="now">
                  Now: <b>{now.t}</b>
                </span>
                <span className="next">
                  {nextState ? `Next: ${nextState.t}` : "Final state on this route"}
                </span>
                <span className="progress-row">
                  <span className="progress-track">
                    <span
                      className="progress-fill"
                      style={{ display: "block", width: `${pct}%` }}
                    />
                  </span>
                  <b>
                    {doneCount}/{route.states.length} done
                  </b>
                </span>
              </div>
            </div>

            <div className="graph-label">
              <h3 id="graphLabel">
                {showAllStates ? "All states" : "Now & next"}
              </h3>
              <button
                type="button"
                onClick={() => setShowAllStates((v) => !v)}
              >
                {showAllStates
                  ? "Show only what's ahead"
                  : `Show all ${route.states.length} states`}
              </button>
            </div>

            <div className="graph" id="graph" role="group" aria-label="States on this route">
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
                    ? "Done"
                    : i === currentState
                      ? "Now"
                      : i === currentState + 1
                        ? "Next"
                        : "Ahead";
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
                      aria-label={`State ${i + 1} of ${route.states.length}: ${s.t} (${status})`}
                      onClick={() => setCurrentStateRemembered(i)}
                    >
                      <span className="node-num">
                        {pos === "done" ? "✓" : i + 1}
                      </span>
                      <span className="node-main">
                        <span className="step">
                          State {i + 1} · {s.tag}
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
                  State {currentState + 1} of {route.states.length} · {now.tag}
                </span>
                <h3 style={{ fontSize: 21 }}>{now.t}</h3>
                <div className="clock-box">
                  <b>Time limit / clock</b>
                  {now.clock}
                </div>
                <p className="advance">
                  <b>To advance:</b> {now.advance}
                </p>
                <p>{now.what}</p>
                <div className="watch">
                  <b>Watch out:</b> {now.watch}
                </div>
              </div>
              <div className="card">
                <h3>Paperwork for this state</h3>
                <p className="small" style={{ marginTop: 4 }}>
                  Tick items as you prepare them. Progress is kept for this session
                  only.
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
                    ? "State complete — tap to undo"
                    : currentState === route.states.length - 1
                      ? "Complete final state"
                      : "Mark complete & advance"}
                </button>
                {checkedN < now.docs.length && !isDone ? (
                  <p
                    className="small"
                    style={{ marginTop: 8, textAlign: "center" }}
                  >
                    Complete the paperwork to unlock advancing — like the real
                    process.
                  </p>
                ) : null}
                <div className="state-nav">
                  <button
                    className="btn secondary"
                    type="button"
                    disabled={currentState === 0}
                    onClick={() => setCurrentStateRemembered(currentState - 1)}
                  >
                    ← Previous
                  </button>
                  <button
                    className="btn secondary"
                    type="button"
                    disabled={currentState === route.states.length - 1}
                    onClick={() => setCurrentStateRemembered(currentState + 1)}
                  >
                    Next state →
                  </button>
                </div>
              </div>
            </div>

            <div className="branches" id="branches">
              <h4>Other possibilities from here</h4>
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
            <h2>Explore every route</h2>
            <p>
              Backups, branches, and parallel routes — compare them here, then tap
              any lane to make it your path.
            </p>
            <nav className="subnav" aria-label="Explore sections">
              <a href="#map">All-paths map</a>
              <a href="#compare">Compare side by side</a>
            </nav>
          </div>
          <section id="map">
            <div className="section-head">
              <h2>The all-paths map</h2>
              <p>
                Nearly every green card passes through the same skeleton: a{" "}
                <strong>starting point</strong>, a{" "}
                <strong>qualifying petition or status</strong>, sometimes a{" "}
                <strong>queue for a visa number</strong>, then one of two final
                doors. Tap any lane to focus on that route.
              </p>
            </div>
            <div className="map-head" aria-hidden="true">
              <span>Route</span>
              <span>Start</span>
              <span>Petition / status</span>
              <span>Queue</span>
              <span>Final door</span>
              <span>Result</span>
            </div>
            <div id="lanes">
              {ROUTES.map((r) => (
                <button
                  key={r.id}
                  className="lane"
                  type="button"
                  aria-label={`Focus on route: ${r.name}`}
                  onClick={() => openRouteInMyPath(r.id)}
                >
                  <span className="route-name">
                    <span className="dot" style={{ background: r.color }} />
                    <span>
                      {r.short}
                      <small>{r.who}</small>
                    </span>
                  </span>
                  {STAGES.map((stage, i) => (
                    <span key={stage} className="cell" data-stage={stage}>
                      <b>{r.lane[i]}</b>
                    </span>
                  ))}
                  <span className="cell final" data-stage="Result">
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
                    <b>Queue:</b> {r.queue} · <b>First card:</b> {r.conditional}
                  </span>
                </button>
              ))}
            </div>
          </section>

          <section id="compare">
            <div className="section-head">
              <h2>Compare the routes side by side</h2>
              <p>
                The honest differences: who must sponsor you, whether a numerical
                cap creates a queue, what actually drives the total time, and
                whether your first card is conditional. Tap a route name to open
                it in My Path.
              </p>
            </div>
            <div className="table-wrap">
              <table id="compareTable">
                <thead>
                  <tr>
                    <th>Route</th>
                    <th>Sponsor needed</th>
                    <th>Cap / queue</th>
                    <th>What drives total time</th>
                    <th>First card</th>
                  </tr>
                </thead>
                <tbody>
                  {ROUTES.map((r) => (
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
                      <td data-label="Sponsor needed">{r.sponsor}</td>
                      <td data-label="Cap / queue">{r.queue}</td>
                      <td data-label="What drives total time">{r.driver}</td>
                      <td data-label="First card">{r.conditional}</td>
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
            <h2>Deadlines</h2>
            <p>
              Every hard clock in one place. Processing times are soft — these are
              not, and missing one can close a route permanently.
            </p>
            <nav className="subnav" aria-label="Deadlines sections">
              <a href="#clocks">Hard deadlines</a>
              <a href="#sources">Official sources</a>
            </nav>
          </div>
          <section id="clocks">
            <div className="grid3" id="clockGrid">
              {CLOCKS.map((c, i) => {
                const r = routeById(CLOCK_ROUTES[i]);
                return (
                  <div className="mini" key={c[1]}>
                    <div className="big">{c[0]}</div>
                    <h3>{c[1]}</h3>
                    <p>{c[2]}</p>
                    <button
                      className="clock-open"
                      type="button"
                      aria-label={`Open ${r.short} in My Path (${c[1]})`}
                      onClick={() => openRouteInMyPath(r.id)}
                    >
                      Open {r.short} in My Path →
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
          <footer className="sources" id="sources">
            <h3>Official sources — verify before you file</h3>
            <ul>
              <li>
                <a
                  href="https://www.uscis.gov/green-card/green-card-eligibility-categories"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  USCIS — Green Card Eligibility Categories
                </a>{" "}
                (the master list every route here comes from)
              </li>
              <li>
                <a
                  href="https://www.uscis.gov/working-in-the-united-states/permanent-workers"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  USCIS — Permanent Workers (EB-1 to EB-5)
                </a>
              </li>
              <li>
                <a
                  href="https://www.uscis.gov/working-in-the-united-states/permanent-workers/employment-based-immigration-fifth-preference-eb-5/eb-5-immigrant-investor-process"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  USCIS — EB-5 Immigrant Investor Process
                </a>
              </li>
              <li>
                <a
                  href="https://www.uscis.gov/green-card/green-card-eligibility/green-card-for-fiancee-of-us-citizen"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  USCIS — Green Card for Fiancé(e) of a U.S. Citizen (K-1)
                </a>{" "}
                ·{" "}
                <a
                  href="https://www.uscis.gov/i-751"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Form I-751, Remove Conditions
                </a>
              </li>
              <li>
                <a
                  href="https://www.uscis.gov/humanitarian/refugees-and-asylum/asylum/obtaining-asylum-in-the-united-states"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  USCIS — Obtaining Asylum in the United States
                </a>
              </li>
              <li>
                <a
                  href="https://studyinthestates.dhs.gov/stem-opt-hub/additional-resources/stem-opt-extension-overview"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  DHS Study in the States — STEM OPT Extension
                </a>{" "}
                ·{" "}
                <a
                  href="https://studyinthestates.dhs.gov/students/work/applying-for-practical-training"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Applying for Practical Training (OPT)
                </a>
              </li>
              <li>
                <a
                  href="https://travel.state.gov/content/visas/en/immigrate/diversity-visa/instructions.html"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  State Department — Diversity Visa Instructions
                </a>
              </li>
              <li>
                <a
                  href="https://www.uscis.gov/green-card/green-card-processes-and-procedures/visa-availability-priority-dates/when-to-file-your-adjustment-of-status-application-for-family-sponsored-or-employment-based-131"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  USCIS — When to File Adjustment of Status (Visa Bulletin charts)
                </a>
              </li>
            </ul>
            <p className="fine">
              MyGreenPath is a prototype for education and product exploration. It
              simplifies a legal system with many exceptions — inadmissibility
              grounds, waivers, country-specific queues, and status-specific rules
              can change any route. Nothing here is legal advice or creates an
              attorney–client relationship. Fees are deliberately omitted because
              they change; check the current USCIS fee schedule for your form
              edition before filing.
            </p>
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
            <h2>Find your path</h2>
            <p>
              Answer what applies — most people qualify for more than one route,
              and running two in parallel is often the smart play. This is a
              starting point for research, not an eligibility determination.
            </p>
            <nav className="subnav" aria-label="Finder sections">
              <a href="#finder">Route finder</a>
              <a href="#concepts">Key concepts</a>
            </nav>
          </div>
          <section id="finder">
            <div className="finder-grid">
              <div className="card" id="quiz">
                {QUESTIONS.map((item, qi) => (
                  <div className="q" key={item.q}>
                    <p>
                      {qi + 1}. {item.q}
                    </p>
                    <div className="opts">
                      {item.opts.map((opt, oi) => (
                        <button
                          key={opt[0]}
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
                          {opt[0]}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="card" id="quizResult" aria-live="polite">
                {!ranked.answered ? (
                  <>
                    <h3>Your likely routes</h3>
                    <p style={{ color: "var(--muted)", marginTop: 8 }}>
                      Answer a question or two and matching routes will appear
                      here, ranked. Running two routes in parallel is common and
                      usually allowed.
                    </p>
                  </>
                ) : !ranked.rankedIds.length ? (
                  <>
                    <h3>No clear match yet</h3>
                    <p style={{ color: "var(--muted)", marginTop: 8 }}>
                      Based on these answers, no route lights up strongly. The DV
                      lottery (if your birth country qualifies) and building toward
                      an employment or self-petition record are the usual long
                      games — explore the map above.
                    </p>
                  </>
                ) : (
                  <>
                    <h3>Your likely routes</h3>
                    <p className="small" style={{ margin: "6px 0 14px" }}>
                      Ranked by your answers — not an eligibility ruling.
                    </p>
                    {ranked.rankedIds.map((id, idx) => {
                      const r = routeById(id);
                      return (
                        <div className="rec" key={id}>
                          <span className="match">
                            {idx === 0 ? "Strongest match" : "Also possible"}
                          </span>
                          <h4>{r.name}</h4>
                          <p>{r.summary.split(". ")[0]}.</p>
                          <p style={{ marginTop: 6 }}>
                            <strong>Queue:</strong> {r.queue}
                          </p>
                          <button
                            type="button"
                            onClick={() => openRouteInMyPath(id)}
                          >
                            Focus on this route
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
              <h2>Six concepts that explain the whole graph</h2>
            </div>
            <div className="grid2" id="conceptGrid">
              {CONCEPTS.map((c) => (
                <div className="mini" key={c[0]}>
                  <h3>{c[0]}</h3>
                  <p>{c[1]}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
