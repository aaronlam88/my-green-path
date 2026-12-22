# MyGreenPath — Build Specification

**Document type:** Implementation blueprint for an AI coding agent  
**Version:** 1.0  
**Date:** 2026-12-20  
**Product:** Web-first green-card navigation, planning, checklist, and deadline app  
**Primary users:** International students  
**Secondary users:** Marriage couples, family-sponsored applicants, investors, asylum seekers and other humanitarian applicants  
**Future platforms:** iOS and Android using the same API, graph content, rules, and deadline engine
**Tagline:** See every route to a green card — and every deadline on the way.  
**App-store title:** MyGreenPath: Green Card Planner  
**Preferred domains to register:** `mygreenpath.app` and `getmygreenpath.com` (RDAP check Dec 20, 2026 found no registration record; confirm registrar price/availability before purchase). `mygreenpath.com` was already registered.  
**Naming caution:** An unrelated MyGreenPath finance app already exists, so use the green-card subtitle consistently and complete trademark clearance before public launch.

> Give this entire file to the building agent. The agent must implement the product from this specification, create seed data from the graph/state/form tables in this file, and verify time-sensitive immigration details against official sources before marking content as published.

---

# 0. Instructions to the building AI agent

## 0.1 Mission

Build a production-quality MVP of **MyGreenPath**:

1. An explorable graph of all major U.S. green-card routes.
2. A personalized student-lane plan with saved progress.
3. State-by-state requirements, forms, paperwork, clocks, owners, risks, and exit evidence.
4. A deadline center computed from user-entered dates.
5. Primary and backup route plans.
6. Route comparison and a route finder.
7. Official-source links and last-verified dates for consequential content.

## 0.2 Non-negotiable product boundaries

The app provides **general immigration information and planning tools**. It must not:

- determine that a user is eligible for a benefit;
- provide legal advice for a specific person;
- predict approval;
- draft legal arguments;
- auto-fill or submit government forms in v1;
- interpret a denial, RFE, NOID, removal notice, or court order for a specific user;
- present a processing estimate as a legal deadline;
- present checklist progress as approval probability.

Required language pattern:

- “Potentially relevant”
- “What would need to be true”
- “Unknown — verify”
- “Computed from the date you entered”
- “Discuss with an immigration attorney or accredited representative”

Prohibited language pattern:

- “You qualify”
- “You are eligible”
- “Guaranteed”
- “Approved path”
- “Safe route”
- “No risk”

## 0.3 Content accuracy rule

Immigration forms, fees, filing addresses, editions, processing times, visa-bulletin dates, and policy rules change.

The building agent must:

1. Treat this document as the product/domain blueprint, not as the final legal source.
2. Verify every published state, form, clock rule, and eligibility guard against an official source.
3. Prefer USCIS, U.S. Department of State, U.S. Department of Labor, DHS Study in the States/SEVP, and EOIR.
4. Store `source_url`, `last_verified_at`, `content_version`, and `review_status` for consequential content.
5. Never hard-code a government fee into prose. Fees belong in a dated `fee_snapshot` table.
6. Never hard-code a filing address into client code. Filing location belongs in versioned content/reference data.
7. Mark unverified content as `draft` or `needs_review`; do not compute personalized hard deadlines from unverified rules.

## 0.4 MVP scope decision

### Fully personalized in v1

**Student lane only**

```text
F-1
-> CPT / student employment planning
-> post-completion OPT
-> STEM OPT where applicable
-> H-1B / cap-exempt / O-1 / L-1 / TN / E / J-1 / other bridge
-> PERM + I-140 OR EB-1A OR EB-2 NIW OR EB-1B/EB-1C
-> visa availability
-> I-485 adjustment OR DS-260 consular processing
-> permanent residence
```

### Explorable educational content in v1

- Marriage and K-1/K-2.
- Family preference F1/F2A/F2B/F3/F4.
- EB-1/EB-2/EB-3/EB-4.
- EB-5 standalone and regional center.
- Asylum and refugee.
- VAWA, T status, U status, SIJ.
- Diversity Visa.
- TPS/parole/protection routes that are not direct green-card routes.
- Special statutory and long-tail routes.

These lanes must appear in the graph with states, forms, requirements, clocks, and branches. They do not need personalized deadline computation in v1 unless implementation time remains after the student lane passes acceptance tests.

## 0.5 Definition of done for the MVP

The MVP is done only when:

- Anonymous users can explore the full graph.
- A student can complete onboarding and receive candidate routes with reasons and unknowns.
- A signed-in student can save a primary plan and backup plans.
- Checklist progress persists.
- Key dates can be entered and edited.
- Deadlines recompute deterministically from key dates and clock rules.
- Reminders can be scheduled.
- Every state displays requirements, forms, owner, clock type, exit evidence, risks, branches, and source.
- Route comparison works.
- Export and account deletion work.
- Accessibility, mobile layout, security, and deadline-rule tests pass.
- No sensitive identifiers are collected in v1.

---

# 1. Product summary

## 1.1 Core user questions

The app answers:

1. Where am I now?
2. What routes could lead from here to permanent residence?
3. What must be true for each route?
4. What forms and evidence are required?
5. What expires, opens, or becomes due next?
6. What should I prepare now?
7. What is my backup plan if the primary route fails?

## 1.2 Core objects

```text
RouteFamily
Route
State
Transition
Guard
ClockRule
ChecklistTemplateItem
FormReference
EvidenceRequirement
SourceCitation
ContentVersion

User
UserProfile
UserCase
UserPlan
UserStateProgress
UserChecklistItem
UserKeyDate
DeadlineInstance
Reminder
```

## 1.3 Three zoom levels

### Universe view

Shows route families:

- Student Bridges
- Family & Marriage
- Employment
- Investment
- Humanitarian & Protection
- Diversity Visa
- Special Statutory
- Final Processing
- After Green Card

### Route-lane view

Shows one route as a sequence of states with branches.

Desktop: graph canvas.  
Mobile: vertical journey with branch chips and a mini-map.

Mobile information-density rule: the first screen must be dense but calm. Default to **Focus mode** — current state, next deadline/clock, next action, and only the next few states ahead. Provide an explicit **Explore mode** for the full graph, alternate paths, branches, comparison, and long-tail routes. Use progressive disclosure: compact summary rows first; tap to expand requirements, forms, paperwork, risks, and sources. Do not shrink the desktop graph onto a phone or show every route/state at once by default.

Navigation rule (Aaron, Dec 21, 2026): use tabs so users do not have to scroll down to discover other features. Maximum four primary tabs — **My Path** (Focus), **Explore**, **Deadlines**, **Finder**. Bottom tab bar on mobile, top tabs on desktop. Each tab should fit mostly on one screen; details expand in place or in a bottom sheet.

### State-detail view

Shows:

- purpose;
- entry guards;
- requirements;
- forms;
- paperwork/evidence;
- owner;
- clock/deadline;
- checklist;
- exit evidence;
- failure branches;
- recovery/alternative branches;
- official source;
- last-verified date.

---

# 2. Recommended technical stack

The building agent may adapt the stack if the repository already has one. If starting from scratch, use:

| Layer | Choice |
|---|---|
| Web framework | Next.js with TypeScript |
| UI | React, Tailwind CSS, accessible component primitives |
| Graph rendering | React Flow or equivalent for desktop; custom vertical journey for mobile |
| API | Next.js route handlers or separate TypeScript API service |
| Database | PostgreSQL |
| ORM | Prisma |
| Auth | Managed identity provider with email, Google, and Apple sign-in |
| Background jobs | Queue + scheduler, e.g. BullMQ/Redis or managed equivalent |
| Email | Transactional email provider |
| Push | Web Push in v1; native push later |
| File storage | None in v1; object storage only when document vault is approved |
| Analytics | Privacy-respecting product analytics; no sensitive free text |
| Error tracking | Sentry or equivalent with PII scrubbing |
| Testing | Vitest/Jest, Playwright, accessibility checks |
| Deployment | Managed web host + managed PostgreSQL + managed Redis/queue |

## 2.1 Architecture

```text
Web / PWA
Future iOS
Future Android
      |
      v
API layer
      |
      +-- Published graph content service
      +-- Recommendation/rules engine
      +-- Deadline computation service
      +-- User case/progress service
      +-- Notification service
      +-- Reference-data ingestion
      |
      v
PostgreSQL
Redis / job queue
Transactional email
Web Push
```

## 2.2 Repository structure

```text
apps/
  web/
    app/
      (public)/
        page.tsx
        map/
        routes/[routeId]/
        states/[stateId]/
        compare/
        learn/
      (app)/
        onboarding/
        my-plan/
        deadlines/
        account/
      api/
    components/
      graph/
      state-detail/
      checklist/
      deadlines/
      route-finder/
      compare/
    lib/
      api-client.ts
      formatting.ts
      analytics.ts
packages/
  domain/
    graph-types.ts
    guard-engine.ts
    recommendation-engine.ts
    deadline-engine.ts
    clock-rules.ts
  content/
    graph.seed.json
    forms.seed.json
    states.seed.json
    transitions.seed.json
    clock-rules.seed.json
    sources.seed.json
  db/
    prisma/schema.prisma
    prisma/seed.ts
  ui/
    design-tokens.ts
    components/
tests/
  unit/
    guard-engine.test.ts
    deadline-engine.test.ts
    recommendation-engine.test.ts
  e2e/
    anonymous-map.spec.ts
    student-onboarding.spec.ts
    saved-plan.spec.ts
    deadlines.spec.ts
docs/
  content-review.md
  legal-boundaries.md
  privacy.md
  runbook.md
```

## 2.3 Seed-data requirement

The building agent must convert the tables in this document into structured seed files:

```text
packages/content/graph.seed.json
packages/content/routes.seed.json
packages/content/states.seed.json
packages/content/transitions.seed.json
packages/content/forms.seed.json
packages/content/clock-rules.seed.json
packages/content/checklists.seed.json
packages/content/sources.seed.json
```

Seed data must be validated by schema tests:

- every transition references existing states;
- every state belongs to a route or shared pipeline;
- every form reference exists in the form registry;
- every clock rule has a clock type and source placeholder;
- every route has at least one entry state and one terminal or branch outcome;
- no state has an empty purpose;
- no hard-deadline rule lacks an anchor fact or fixed-date rule;
- no published consequential content lacks a source URL and verification date.

---

# 3. User experience specification

## 3.1 Navigation

```text
Map
My Plan
Deadlines
Compare
Learn
Account
```

## 3.2 Public landing page

Must include:

- plain-language value proposition;
- persona entry points:
  - International student
  - Married or engaged
  - Family member
  - Investor
  - Need protection
  - Not sure
- all-paths map preview;
- route-finder call to action;
- legal-information boundary notice;
- official-source trust statement.

## 3.3 Map page

Features:

- route-family filter;
- persona filter;
- search by status, form number, category, or life event;
- graph canvas on desktop;
- route-family cards and vertical lanes on mobile;
- legend for bridge, immigrant basis, protection, final processing, post-residence;
- selected-state detail panel/bottom sheet.

## 3.4 Route page

Features:

- route summary;
- who it may be relevant to;
- sponsor dependency;
- queue sensitivity;
- conditional residence indicator;
- state sequence;
- branch routes;
- forms used;
- major clocks;
- save as primary/backup;
- compare action.

## 3.5 State detail

Required sections:

1. What this state means.
2. Who owns the next action.
3. What must be true to enter.
4. Requirements.
5. Forms.
6. Paperwork/evidence.
7. Clock and deadline explanation.
8. Checklist.
9. Exit evidence.
10. What can go wrong.
11. Recovery and alternative branches.
12. Official source and last-verified date.

## 3.6 Student onboarding

Progressive questions:

1. Current status.
2. Program end date or status end date.
3. Degree level.
4. STEM-designated degree: yes/no/not sure.
5. Country of birth.
6. Employer/job-search stage.
7. Employer sponsorship discussion status.
8. Optional spouse/family information.
9. Optional research/achievement indicators.
10. Optional investment-capacity band.
11. Protection-concern routing flag.

Every question must explain why it is asked and allow “not sure” where appropriate.

Do not ask for:

- passport number;
- A-number;
- SEVIS ID;
- receipt numbers;
- exact home address;
- bank balances;
- persecution/abuse narrative;
- criminal-history details.

## 3.7 Recommendation results

Each candidate route card shows:

- relevance level;
- why it may be relevant;
- conditions that must be true;
- unknowns;
- nearest clock;
- next state;
- major risks;
- backup route;
- “Walk this route”;
- “Save as primary”;
- “Save as backup.”

## 3.8 My Plan

Shows:

- current state;
- primary route;
- backup/watch routes;
- next three actions;
- upcoming deadlines;
- state checklist progress;
- evidence-building tasks;
- key dates with edit controls;
- content-version/change notices.

## 3.9 Deadline center

Groups:

- Overdue.
- Due in 7 days.
- Due in 30 days.
- Filing windows currently open.
- Status expirations.
- Reporting obligations.
- Queue watches.
- Completed/dismissed.

Each deadline shows:

- title;
- date/window;
- clock type;
- severity;
- anchor date used;
- rule explanation;
- source;
- last-verified date;
- complete/snooze/dismiss actions where appropriate.

## 3.10 Compare page

Compare two or three routes by:

- route type;
- sponsor dependency;
- self-petition possible;
- PERM required;
- queue sensitivity;
- conditional residence;
- deadline sensitivity;
- evidence burden;
- employer dependency;
- major failure modes;
- final-processing options.

---

# 4. Master graph

## 4.1 Graph semantics

| Concept | Meaning |
|---|---|
| Route family | Broad territory, e.g. Employment |
| Route | Named path, e.g. `student_h1b_perm_eb2_eb3` |
| State | Legal/preparation stage |
| Transition | Possible movement between states |
| Guard | Condition required for transition |
| Clock | Time rule attached to state/transition |
| Checklist | Preparation/filing tasks |
| Exit evidence | Artifact proving completion |
| Failure branch | Denial, non-selection, expiration, retrogression, etc. |
| Recovery branch | Refile, appeal/motion where available, alternate route, legal help |

## 4.2 Universe graph in Mermaid

```mermaid
flowchart TD
    START[Start: current situation]

    START --> STUDENT[International student]
    START --> FAMILY[Marriage / family]
    START --> WORK[Worker / professional]
    START --> INVESTOR[Investor]
    START --> PROTECTION[Need protection]
    START --> DV[Diversity Visa]
    START --> SPECIAL[Special statutory]
    START --> MILITARY[Military-related benefits]

    STUDENT --> F1[F-1 status]
    F1 --> CPT[CPT / student employment]
    F1 --> OPT[Post-completion OPT]
    OPT --> STEM[STEM OPT]
    OPT --> BRIDGE[Work bridge]
    STEM --> BRIDGE
    BRIDGE --> H1B[H-1B]
    BRIDGE --> CAPEXEMPT[Cap-exempt H-1B]
    BRIDGE --> O1[O-1]
    BRIDGE --> L1[L-1]
    BRIDGE --> TN[TN]
    BRIDGE --> E[E-1 / E-2]
    BRIDGE --> J1[J-1]

    H1B --> PERM[PERM]
    CAPEXEMPT --> PERM
    PERM --> I140_EMP[I-140 EB-2 / EB-3]
    STUDENT --> NIW[EB-2 NIW]
    STUDENT --> EB1A[EB-1A]
    WORK --> EB1[EB-1A / EB-1B / EB-1C]
    WORK --> EB2[EB-2]
    WORK --> EB3[EB-3]
    WORK --> EB4[EB-4 special immigrant]
    NIW --> I140_SELF[I-140 self-petition]
    EB1A --> I140_SELF
    EB1 --> I140_EMP
    EB2 --> PERM
    EB3 --> PERM

    FAMILY --> IR[Immediate relative]
    FAMILY --> F1CAT[F1]
    FAMILY --> F2A[F2A]
    FAMILY --> F2B[F2B]
    FAMILY --> F3[F3]
    FAMILY --> F4[F4]
    FAMILY --> K1[K-1 / K-2]
    FAMILY --> WIDOW[Widow(er)]
    IR --> I130[I-130]
    F1CAT --> I130
    F2A --> I130
    F2B --> I130
    F3 --> I130
    F4 --> I130
    K1 --> MARRY90[Marry petitioner within 90 days]
    WIDOW --> I360_W[I-360]

    INVESTOR --> EB5[EB-5]
    EB5 --> I526[I-526 / I-526E]

    PROTECTION --> ASYLUM[Asylum]
    PROTECTION --> REFUGEE[Refugee]
    PROTECTION --> VAWA[VAWA]
    PROTECTION --> TSTATUS[T status]
    PROTECTION --> USTATUS[U status]
    PROTECTION --> SIJ[Special Immigrant Juvenile]
    PROTECTION --> WITHHOLDING[Withholding / CAT]
    PROTECTION --> TPS[TPS / parole]

    DV --> DV_ENTRY[DV entry]
    DV_ENTRY --> DV_SELECT[Selection]
    DV_SELECT --> DV_RANK[Rank available]

    SPECIAL --> STATUTORY[Cuban / NACARA / HRIFA / registry / other]
    MILITARY --> MAVNI_CLOSED[MAVNI recruiting ceased 2016]
    MILITARY --> LPR_ENLIST[Green card first, then enlist]
    MILITARY --> ARMED_FORCES_SI[Narrow Armed Forces special immigrant]
    MILITARY --> MIL_FAMILY[Military family parole/deferred action review]
    ARMED_FORCES_SI --> I360_M[I-360]
    I360_M --> VISA
    LPR_ENLIST --> NATURALIZATION

    I130 --> VISA[Visa availability]
    I140_EMP --> VISA
    I140_SELF --> VISA
    I526 --> VISA
    EB4 --> VISA
    DV_RANK --> FINAL[Final processing]
    MARRY90 --> AOS[Adjustment of Status I-485]
    ASYLUM --> ASYLEE_WAIT[Asylee waiting period]
    REFUGEE --> REFUGEE_WAIT[Refugee waiting period]
    VAWA --> I360_V[I-360]
    SIJ --> I360_S[I-360]
    TSTATUS --> T_WAIT[T-status presence period]
    USTATUS --> U_WAIT[U-status presence period]
    I360_W --> VISA
    I360_V --> VISA
    I360_S --> VISA
    ASYLEE_WAIT --> AOS
    REFUGEE_WAIT --> AOS
    T_WAIT --> AOS
    U_WAIT --> AOS
    STATUTORY --> AOS

    VISA --> FINAL
    FINAL --> AOS
    FINAL --> CONSULAR[Consular Processing DS-260]
    AOS --> DECISION[Decision]
    CONSULAR --> DECISION
    DECISION --> CPR[Conditional permanent residence]
    DECISION --> LPR[Lawful permanent residence]
    CPR --> REMOVE[Remove conditions I-751 / I-829]
    REMOVE --> LPR
    LPR --> MAINTAIN[Maintain residence]
    MAINTAIN --> NATURALIZATION[Optional naturalization]
```

## 4.3 Student graph in Mermaid

```mermaid
flowchart TD
    F1[Maintain F-1] --> CPT[CPT planning]
    F1 --> OPT_PREP[OPT preparation]
    CPT --> OPT_PREP
    OPT_PREP --> OPT_FILE[I-765 OPT filing]
    OPT_FILE --> OPT_PENDING[OPT pending]
    OPT_PENDING --> OPT_WORK[Work on OPT]
    OPT_WORK --> STEM_PREP[STEM OPT preparation]
    STEM_PREP --> STEM_FILE[I-765 STEM OPT filing]
    STEM_FILE --> STEM_WORK[Work on STEM OPT]
    OPT_WORK --> H1B_REG[H-1B registration]
    STEM_WORK --> H1B_REG
    H1B_REG -->|Selected| H1B_PET[I-129 H-1B petition]
    H1B_REG -->|Not selected| BACKUP[Backup bridge planning]
    BACKUP --> CAPEXEMPT[Cap-exempt job]
    BACKUP --> O1[O-1]
    BACKUP --> L1[L-1]
    BACKUP --> TN[TN]
    BACKUP --> SCHOOL[Further study]
    BACKUP --> ABROAD[Work abroad / future transfer]
    H1B_PET --> H1B_STATUS[H-1B status]
    CAPEXEMPT --> H1B_STATUS
    H1B_STATUS --> SPONSOR[Sponsorship decision]
    SPONSOR --> PWD[Prevailing wage]
    PWD --> RECRUIT[PERM recruitment]
    RECRUIT --> PERM_FILE[ETA-9089 PERM]
    PERM_FILE --> I140[I-140]
    OPT_WORK --> NIW_EVIDENCE[NIW evidence building]
    STEM_WORK --> NIW_EVIDENCE
    H1B_STATUS --> NIW_EVIDENCE
    NIW_EVIDENCE --> NIW_I140[I-140 NIW]
    OPT_WORK --> EB1A_EVIDENCE[EB-1A evidence building]
    EB1A_EVIDENCE --> EB1A_I140[I-140 EB-1A]
    I140 --> VISA_WAIT[Visa availability wait]
    NIW_I140 --> VISA_WAIT
    EB1A_I140 --> VISA_WAIT
    VISA_WAIT --> AOS[I-485 adjustment]
    VISA_WAIT --> CONSULAR[DS-260 consular]
    AOS --> LPR[Permanent residence]
    CONSULAR --> LPR
```

## 4.4 Family/marriage graph in Mermaid

```mermaid
flowchart TD
    REL[Qualifying relationship] --> IR[Immediate relative]
    REL --> PREF[Family preference F1-F4]
    REL --> K1[K-1 fiance]
    REL --> WIDOW[Widow(er)]
    REL --> VAWA[VAWA]
    IR --> I130[I-130]
    PREF --> I130
    I130 --> PD[Priority date]
    PD --> VISA[Visa availability]
    K1 --> I129F[I-129F]
    I129F --> K_VISA[K-1 visa process]
    K_VISA --> K_ENTRY[Enter as K-1]
    K_ENTRY --> MARRY[Marry petitioner within 90 days]
    WIDOW --> I360[I-360]
    VAWA --> I360
    I360 --> VISA
    VISA --> AOS[I-485]
    VISA --> CONSULAR[DS-260]
    MARRY --> AOS
    AOS --> DECISION[Decision]
    CONSULAR --> DECISION
    DECISION --> CPR[Conditional residence if marriage under 2 years]
    DECISION --> LPR[Permanent residence]
    CPR --> I751[I-751 remove conditions]
    I751 --> LPR
```

## 4.5 Employment graph in Mermaid

```mermaid
flowchart TD
    WORKER[Worker] --> EB1A[EB-1A extraordinary ability]
    WORKER --> EB1B[EB-1B outstanding researcher]
    WORKER --> EB1C[EB-1C multinational manager]
    WORKER --> EB2[EB-2 advanced degree / exceptional ability]
    WORKER --> NIW[EB-2 NIW]
    WORKER --> PHYS[Physician NIW]
    WORKER --> EB3[EB-3 professional / skilled / other]
    WORKER --> EB4[EB-4 special immigrant]
    EB2 --> PERM[PERM]
    EB3 --> PERM
    PERM --> I140[I-140]
    EB1A --> I140
    EB1B --> I140
    EB1C --> I140
    NIW --> I140
    PHYS --> I140
    EB4 --> I360[I-360 or category-specific petition]
    I140 --> VISA[Visa availability]
    I360 --> VISA
    VISA --> AOS[I-485]
    VISA --> CONSULAR[DS-260]
    AOS --> LPR[Permanent residence]
    CONSULAR --> LPR
```

## 4.6 EB-5 graph in Mermaid

```mermaid
flowchart TD
    INVESTOR[Investor] --> SOURCE[Source/path of funds]
    SOURCE --> PROJECT[Project / enterprise diligence]
    PROJECT --> STANDALONE[Standalone investment]
    PROJECT --> REGIONAL[Regional center investment]
    STANDALONE --> I526[I-526]
    REGIONAL --> I956F[I-956F project approval context]
    I956F --> I526E[I-526E]
    I526 --> VISA[Visa availability]
    I526E --> VISA
    VISA --> AOS[I-485]
    VISA --> CONSULAR[DS-260]
    AOS --> CPR[2-year conditional residence]
    CONSULAR --> CPR
    CPR --> I829[I-829 remove conditions]
    I829 --> LPR[Permanent residence]
```

## 4.7 Humanitarian graph in Mermaid

```mermaid
flowchart TD
    PERSON[Person needing protection] --> ASYLUM[Asylum]
    PERSON --> REFUGEE[Refugee processing abroad]
    PERSON --> VAWA[VAWA]
    PERSON --> T[T status]
    PERSON --> U[U status]
    PERSON --> SIJ[SIJ]
    PERSON --> TPS[TPS]
    PERSON --> WITHHOLD[Withholding / CAT]
    ASYLUM --> I589[I-589]
    I589 --> ASYLUM_DECISION[Asylum decision]
    ASYLUM_DECISION -->|Granted| ASYLEE[Asylee]
    ASYLUM_DECISION -->|Referred / denied| COURT[Immigration court / legal help]
    REFUGEE --> I590[I-590 / refugee processing]
    I590 --> REFUGEE_ADMISSION[Refugee admission]
    VAWA --> I360[I-360]
    SIJ --> COURT_ORDER[Juvenile court order]
    COURT_ORDER --> I360
    T --> I914[I-914]
    U --> I918[I-918]
    ASYLEE --> WAIT1[1-year physical presence]
    REFUGEE_ADMISSION --> WAIT1
    T --> WAIT_T[T presence/cooperation requirements]
    U --> WAIT_U[U presence requirements]
    I360 --> VISA[Visa availability where applicable]
    WAIT1 --> AOS[I-485]
    WAIT_T --> AOS
    WAIT_U --> AOS
    VISA --> AOS
    AOS --> LPR[Permanent residence]
    TPS --> NO_DIRECT[Not a direct green-card route]
    WITHHOLD --> NO_DIRECT
```

## 4.8 Diversity Visa graph in Mermaid

```mermaid
flowchart TD
    ELIG[Country + education/work eligibility] --> ENTRY[One DV entry]
    ENTRY --> SELECT[Selection check]
    SELECT -->|Not selected| END_YEAR[End for program year]
    SELECT -->|Selected| RANK[Rank number availability]
    RANK --> DS260[DS-260 consular]
    RANK --> AOS[I-485 adjustment if eligible]
    DS260 --> INTERVIEW[Medical + interview]
    AOS --> ADJUDICATION[USCIS adjudication]
    INTERVIEW --> DECISION[Decision by Sept 30]
    ADJUDICATION --> DECISION
    DECISION --> LPR[Permanent residence]
```

## 4.9 Shared final-processing graph

```mermaid
flowchart TD
    BASIS[Immigrant basis] --> PETITION[Petition / qualifying status]
    PETITION --> QUEUE[Priority date / rank / waiting period]
    QUEUE --> AVAILABLE[Visa available]
    AVAILABLE --> CHOICE{Inside or outside U.S.?}
    CHOICE -->|Adjustment| I485[I-485]
    CHOICE -->|Consular| NVC[NVC / consular case]
    I485 --> BIOMETRICS[Biometrics]
    I485 --> MEDICAL[I-693 medical]
    I485 --> INTERVIEW_AOS[Interview if required]
    NVC --> DS260[DS-260]
    DS260 --> CIVIL[Civil + financial documents]
    CIVIL --> MEDICAL_CONSULAR[Panel physician medical]
    MEDICAL_CONSULAR --> INTERVIEW_CONSULAR[Consular interview]
    BIOMETRICS --> DECISION[Decision]
    MEDICAL --> DECISION
    INTERVIEW_AOS --> DECISION
    INTERVIEW_CONSULAR --> DECISION
    DECISION -->|Approved| RESIDENCE[Permanent residence]
    DECISION -->|RFE / 221g / admin processing| ACTION[Action required]
    ACTION --> DECISION
    DECISION -->|Denied / refused| LEGAL[Legal review / motion / appeal where available]
```

---

# 5. State registry

The building agent must seed every state below. Additional substates may be added, but IDs below are stable and must not be renamed after launch.

## 5.1 Student and bridge states

| State ID | State | Owner | Main forms | Clock type | Exit evidence |
|---|---|---|---|---|---|
| `student_admission` | School admission / I-20 issued | School + student | I-20, DS-160, I-901 SEVIS fee | Program start | I-20 |
| `f1_maintain_status` | Maintain F-1 status | Student + DSO | I-20 | Program/I-20 end | Completion or transition |
| `cpt_planning` | CPT planning/authorization | DSO + student | I-20 CPT authorization | CPT dates | CPT I-20 |
| `pre_completion_opt` | Pre-completion OPT | Student + DSO + USCIS | I-20, I-765 | Filing window/EAD dates | EAD |
| `opt_preparation` | Post-completion OPT preparation | Student + DSO | I-20 recommendation | Filing window | OPT I-20 |
| `opt_filing` | OPT I-765 filing | Student + USCIS | I-765 | Hard filing window | Receipt notice |
| `opt_pending` | OPT application pending | USCIS | I-765, I-907 if applicable | Processing estimate | EAD/decision |
| `opt_employment` | Work on OPT | Student + employer | EAD, I-9 | OPT end/unemployment limit | STEM/H-1B/other transition |
| `stem_opt_preparation` | STEM OPT preparation | Student + DSO + employer | I-983, I-20 | Filing window | STEM I-20 |
| `stem_opt_filing` | STEM OPT I-765 filing | Student + USCIS | I-765, I-20, degree | Hard filing window | Receipt notice |
| `stem_opt_employment` | Work on STEM OPT | Student + employer + DSO | I-983 updates | STEM end/reporting/unemployment | Bridge/immigrant transition |
| `h1b_registration` | H-1B registration | Employer | USCIS registration system | Annual window | Selection result |
| `h1b_petition` | H-1B petition | Employer + USCIS | ETA-9035 LCA, I-129, I-907 | Filing window/validity | Approval notice |
| `h1b_status` | H-1B status | Employer + worker | I-797, I-94 | Status end/max period | Extension/immigrant transition |
| `cap_exempt_employment` | Cap-exempt H-1B employment | Employer | ETA-9035, I-129 | Status end | Extension/immigrant transition |
| `o1_petition` | O-1 petition | Employer/agent + USCIS | I-129, advisory opinion | Validity | Approval notice |
| `l1_petition` | L-1 petition | Employer + USCIS | I-129, I-129S if blanket | Validity | Approval notice |
| `tn_status` | TN status | Employer + CBP/USCIS | I-129 or border/consular process | Validity | Admission/approval |
| `e_status` | E-1/E-2 status | Investor/employer + USCIS/consulate | I-129 or DS-160/DS-156E context | Validity | Visa/approval |
| `j1_status` | J-1 exchange visitor | Sponsor + participant | DS-2019, DS-160 | Program end | Completion/waiver/transition |
| `j1_waiver` | J-1 home-residence waiver | Participant + agencies | DS-3035, I-612 where applicable | Processing estimate | Waiver approval |
| `change_of_status` | Change/extend nonimmigrant status | Applicant/employer | I-539 or I-129 | Status expiration | Approval notice |
| `status_recovery_legal` | Status problem / reinstatement / legal review | Attorney/DSO | Case-specific | Urgent | Legal plan |

## 5.2 Employment immigrant states

| State ID | State | Owner | Main forms | Clock type | Exit evidence |
|---|---|---|---|---|---|
| `sponsorship_decision` | Employer sponsorship decision | Employer + worker | None | Planning deadline | Written sponsorship plan |
| `perm_prevailing_wage` | PERM prevailing wage | Employer + DOL | ETA-9141 | Wage validity | Wage determination |
| `perm_recruitment` | PERM recruitment | Employer | Recruitment records | Recruitment windows | Recruitment report |
| `perm_filing` | PERM filing/audit | Employer + DOL | ETA-9089 | Processing/audit deadline | Certified PERM |
| `schedule_a` | Schedule A labor certification | Employer | ETA-9089 uncertified + wage | Filing validity | I-140 filing |
| `eb1a_evidence` | EB-1A evidence building | Worker | Evidence portfolio | Planning | Filing decision |
| `eb1b_evidence` | EB-1B evidence/offer | Employer + worker | Offer/evidence | Planning | I-140 filing |
| `eb1c_evidence` | EB-1C multinational evidence | Employer | Corporate/employment evidence | Planning | I-140 filing |
| `niw_evidence` | EB-2 NIW evidence building | Worker | Endeavor/impact evidence | Planning | Filing decision |
| `physician_niw_service` | Physician NIW service commitment | Physician + employer/agency | I-140, service evidence | Service period | Completion/approval |
| `i140_filing` | I-140 filing | Employer or self-petitioner | I-140, ETA-9089 if required, I-907 | PERM validity/premium clock | Receipt/priority date |
| `i140_pending` | I-140 pending/RFE | USCIS | RFE response | Response deadline | Approval/denial |
| `eb4_petition` | EB-4 special immigrant petition | Varies | I-360 or category process | Category-specific | Approval |
| `visa_availability_wait` | Wait for visa availability | Applicant | Visa Bulletin | Queue | Filing/final-action availability |
| `job_portability_review` | Job change/portability review | Attorney/employer | I-485 Supplement J where applicable | Legal timing | Legal plan |

## 5.3 Family and marriage states

| State ID | State | Owner | Main forms | Clock type | Exit evidence |
|---|---|---|---|---|---|
| `relationship_qualification` | Qualifying relationship review | Petitioner + beneficiary | Civil documents | Age/marital status | Category identified |
| `i130_filing` | I-130 filing | Petitioner | I-130, I-130A for spouse where required | Priority date | Receipt notice |
| `i130_pending` | I-130 pending | USCIS | RFE response | Processing/RFE deadline | Approval/denial |
| `family_priority_wait` | Family preference queue | Beneficiary | Visa Bulletin | Queue | Visa available |
| `k1_petition` | K-1 petition | U.S. citizen petitioner | I-129F | Processing estimate | Approval |
| `k1_visa_process` | K-1 visa process | Beneficiary + consulate | DS-160, medical, civil docs | Visa validity | K-1 visa |
| `k1_entry_marriage` | Enter and marry petitioner | Couple | Marriage certificate | 90-day hard deadline | Marriage certificate |
| `widower_petition` | Widow(er) petition | Beneficiary | I-360 | Filing deadline where applicable | Approval |
| `affidavit_support_prep` | Affidavit of Support preparation | Sponsor | I-864/I-864EZ/I-864A/I-864W | Tax/document freshness | Completed affidavit |
| `derivative_family_planning` | Derivative spouse/children planning | Family | Category-specific | Age-out/CSPA | Derivative plan |
| `cspa_age_review` | Child age-out/CSPA review | Attorney | Petition/visa records | Age deadline | Legal plan |

## 5.4 EB-5 states

| State ID | State | Owner | Main forms | Clock type | Exit evidence |
|---|---|---|---|---|---|
| `eb5_source_funds` | Source/path of funds | Investor | Financial records | Document freshness | Source-of-funds package |
| `eb5_project_diligence` | Enterprise/project diligence | Investor + advisers | Offering/project docs | Investment timing | Investment decision |
| `eb5_investment` | Capital investment | Investor + enterprise | Subscription/transfer records | Sustainment period | Investment evidence |
| `eb5_i526` | Standalone investor petition | Investor + USCIS | I-526 | Processing estimate | Approval |
| `eb5_i526e` | Regional-center investor petition | Investor + USCIS | I-526E, I-956F context | Processing estimate | Approval |
| `eb5_conditional_residence` | Conditional residence | Investor + derivatives | Green card | 2-year validity | I-829 window opens |
| `eb5_i829` | Remove EB-5 conditions | Investor | I-829 | 90-day filing window | Approval |

## 5.5 Humanitarian states

| State ID | State | Owner | Main forms | Clock type | Exit evidence |
|---|---|---|---|---|---|
| `protection_legal_screening` | Protection legal screening | Attorney/legal aid | Case-specific | Urgent deadlines | Legal plan |
| `asylum_preparation` | Asylum preparation | Applicant + attorney | I-589, declaration/evidence | 1-year filing deadline | Filed I-589 |
| `asylum_pending` | Asylum pending | USCIS/court | I-765 where eligible | EAD clock/hearing dates | Decision |
| `asylum_granted` | Asylee status | Asylee | I-730 for qualifying family | 1-year presence for I-485 | I-485 filing |
| `refugee_processing` | Refugee processing abroad | Agencies | I-590 | Processing/security/medical validity | Refugee admission |
| `refugee_admitted` | Refugee in U.S. | Refugee | I-730, I-485 later | 1-year presence | I-485 filing |
| `vawa_petition` | VAWA self-petition | Self-petitioner | I-360 | Category-specific | Approval |
| `t_status_application` | T status application | Applicant | I-914, supplements | Status/presence | Approval |
| `t_status_presence` | T-status presence period | T holder | I-539/I-765 where applicable | Presence/cooperation | I-485 eligibility review |
| `u_status_application` | U status application | Applicant + certifying agency | I-918, I-918 Supplement B | Cap/waitlist | Approval/bona fide determination |
| `u_status_presence` | U-status presence period | U holder | I-539/I-765 where applicable | 3-year presence | I-485 eligibility review |
| `sij_court_order` | SIJ juvenile court proceedings | Child + attorney/court | State court order | Before age 21 for I-360 | Predicate order |
| `sij_petition` | SIJ classification | Child + USCIS | I-360 | Visa availability | Approval |
| `tps_status` | Temporary Protected Status | Applicant | I-821, I-765 | Registration/renewal windows | TPS approval |
| `withholding_cat` | Withholding/CAT protection | Court/USCIS | I-589 | Court deadlines | Protection grant |
| `parole_status` | Parole | Government + parolee | I-131/I-94 context | Parole expiration | Separate basis or departure plan |

## 5.6 Diversity Visa states

| State ID | State | Owner | Main forms | Clock type | Exit evidence |
|---|---|---|---|---|---|
| `dv_eligibility` | DV eligibility check | Entrant | Country/education/work records | Annual program rules | Entry decision |
| `dv_entry` | DV entry | Entrant | Electronic entry | Registration window | Confirmation number |
| `dv_selection` | Selection check | Entrant | Entrant Status Check | Annual schedule | Selection result |
| `dv_rank_wait` | Rank-number wait | Selectee | Visa Bulletin | Fiscal-year queue | Rank available |
| `dv_final_processing` | DV final processing | Selectee + consulate/USCIS | DS-260 or I-485 | Sept 30 hard cutoff | Visa/adjustment approval |

## 5.7 Final-processing and post-residence states

| State ID | State | Owner | Main forms | Clock type | Exit evidence |
|---|---|---|---|---|---|
| `final_processing_choice` | Adjustment vs consular choice | Applicant + attorney | Case review | Status/travel timing | Processing route selected |
| `aos_preparation` | Adjustment preparation | Applicant | I-485, I-693, I-864 if applicable | Visa filing availability | Filing package |
| `aos_filing` | Adjustment filing | Applicant + USCIS | I-485, I-765, I-131 | Filing availability | Receipt notices |
| `aos_pending` | Adjustment pending | USCIS | Biometrics, RFE response | Processing/RFE deadline | Decision |
| `aos_interview` | Adjustment interview | Applicant + USCIS | Original documents | Appointment date | Interview completed |
| `nvc_processing` | National Visa Center processing | Applicant/petitioner | DS-261, DS-260, I-864 | Documentarily qualified queue | Interview scheduled |
| `consular_medical` | Consular medical exam | Panel physician | DS-2054/DS-3025 context | Medical validity | Medical results |
| `consular_interview` | Consular interview | Applicant + consulate | DS-260 confirmation, civil docs | Appointment/visa validity | Visa/refusal/admin processing |
| `immigrant_admission` | Admission as permanent resident | CBP + immigrant | Immigrant visa packet | Visa expiration | Admission stamp/record |
| `conditional_residence_marriage` | Marriage conditional residence | Resident + spouse | Green card | 2-year validity | I-751 window |
| `i751_removal_conditions` | Remove marriage conditions | Resident/spouse | I-751 | 90-day window/waiver timing | Approval |
| `lpr_maintenance` | Maintain permanent residence | Resident | AR-11, I-90, I-131 | Card/address/travel clocks | Continued residence |
| `naturalization` | Naturalization | Resident + USCIS | N-400 | Residence/physical presence | Certificate of Naturalization |
| `rfe_noid_response` | RFE/NOID response | Applicant/petitioner + attorney | Evidence response | Hard response deadline | Response filed |
| `denial_legal_review` | Denial/refusal legal review | Attorney | I-290B/EOIR forms where available | Appeal/motion deadline | Legal plan |
| `removal_proceedings_legal` | Removal proceedings | Attorney + court | EOIR forms | Court deadlines | Court outcome |

## 5.8 Special statutory states

| State ID | State | Owner | Main forms | Clock type | Exit evidence |
|---|---|---|---|---|---|
| `cuban_adjustment` | Cuban Adjustment Act | Applicant | I-485 | Presence/status rules | Decision |
| `nacara` | NACARA | Applicant/court | I-881 or EOIR process | Statutory eligibility | Decision |
| `hrifa` | Haitian Refugee Immigration Fairness Act | Applicant | I-485 | Statutory eligibility | Decision |
| `indochinese_parolee` | Indochinese parolee adjustment | Applicant | I-485 | Statutory eligibility | Decision |
| `amerasian` | Amerasian route | Applicant/petitioner | I-360/I-485 context | Statutory eligibility | Decision |
| `registry` | Registry | Applicant | I-485 | Continuous residence since statutory date | Decision |
| `cancellation_removal` | Cancellation of removal | Attorney + court | EOIR-42A/EOIR-42B | Court deadlines | Court decision |
| `adoption_immigration` | Intercountry adoption immigration | Parents + agencies | I-600/I-600A or I-800/I-800A | Country/process deadlines | Child admission/status |

## 5.9 Military-related states

Military service is **not** a general green-card route for a person who does not already have permanent residence. In the graph it must be modeled mainly as a post-green-card naturalization accelerator, plus narrow special-immigrant and military-family branches.

| State ID | State | Owner | Main forms | Clock type | Exit evidence |
|---|---|---|---|---|---|
| `military_enlistment_eligibility` | Military enlistment eligibility check | Applicant + recruiter | Service-specific enlistment documents | Age/medical/education/status rules | Enlistment decision |
| `mavni_closed` | MAVNI historical program | Applicant + legal review | Historical enlistment records | Program closed to new recruiting | Legal plan for prior enlistees only |
| `lpr_military_service` | Permanent resident serving in U.S. armed forces | Service member | Military service records | Service period | Certified service |
| `military_naturalization` | Military naturalization | Service member/veteran + USCIS | N-400, N-426 where required | INA 328/329 service rules | Certificate of Naturalization |
| `armed_forces_special_immigrant` | Armed Forces special immigrant | Service member/veteran + USCIS | I-360, service certification | 6+6 or 12-year service rule | Approved I-360 |
| `military_family_discretionary` | Military family parole in place/deferred action review | Family + attorney/USCIS | I-131 or case-specific request | Discretionary/policy dependent | Decision/legal plan |
| `military_survivor_benefits` | Military survivor immigration benefits | Family + attorney/USCIS | Case-specific | Statutory deadlines | Decision |

---



# 6. Forms registry

The building agent must seed every form below into `forms.seed.json`.

For each form, store:

```text
id
form_number
official_name
agency
filer
purpose
routes[]
states[]
requirement_level: required | conditional | optional | informational
official_url
edition_date
fee_snapshot_id
last_verified_at
review_status
```

Do not invent edition dates or fees. Populate them from official sources during content verification.

## 6.1 Student and exchange-visitor forms/documents

| Form/document | Agency | Filer/issuer | Purpose | Used in |
|---|---|---|---|---|
| Form I-20 | DHS/SEVP school | DSO | Certificate of Eligibility for F/M student status; OPT/CPT recommendations | F-1, CPT, OPT, STEM OPT |
| DS-160 | Department of State | Applicant | Online nonimmigrant visa application | F-1 visa, J-1 visa, K visa, other consular nonimmigrant visas |
| Form I-901 | DHS/SEVP | Student/exchange visitor | SEVIS fee payment | F/M/J initial status |
| Form I-765 | USCIS | Applicant | Employment Authorization Document application | OPT, STEM OPT, adjustment, asylum, TPS, other EAD categories |
| Form I-983 | DHS | Student + employer + DSO | STEM OPT training plan | STEM OPT |
| Form I-539 | USCIS | Applicant | Extend/change nonimmigrant status where I-539 is proper form | F/J/B and dependent changes/extensions |
| Form I-539A | USCIS | Co-applicants | Supplemental information for I-539 | Dependents |
| Form I-907 | USCIS | Petitioner/applicant | Premium processing request where eligible | I-129, I-140, certain I-765/I-539 |
| DS-2019 | Department of State sponsor | Exchange visitor sponsor | Certificate of Eligibility for J-1 | J-1 |
| DS-3035 | Department of State | J-1 waiver applicant | J-1 waiver recommendation application | J-1 212(e) waiver |
| Form I-612 | USCIS | Applicant | Waiver of foreign residence requirement where applicable | J-1 waiver |
| Form AR-11 | USCIS | Noncitizen | Change of address | Status holders and permanent residents |

## 6.2 Temporary-worker bridge forms

| Form/document | Agency | Filer | Purpose | Used in |
|---|---|---|---|---|
| ETA-9035 | Department of Labor | Employer | Labor Condition Application | H-1B, H-1B1, E-3 |
| Form I-129 | USCIS | Employer/petitioner | Petition for nonimmigrant worker | H-1B, L-1, O-1, TN, E, P, Q, R-1 |
| I-129 H supplement | USCIS | Employer | H classification supplement | H-1B/H-2/H-3 |
| I-129 L supplement | USCIS | Employer | L classification supplement | L-1 |
| I-129 O/P supplement | USCIS | Employer/agent | O/P classification supplement | O-1/O-2/P |
| I-129 E supplement | USCIS | Employer/investor | E classification supplement | E-1/E-2/E-3 |
| Form I-129S | USCIS | Employer | Blanket L petition | L-1 blanket |
| Form I-539 | USCIS | Dependents | Extend/change dependent status | H-4, L-2, O-3, TD, etc. where proper |
| Form I-765 | USCIS | Dependent/applicant | EAD where category permits | H-4/L-2/E dependent/asylum/adjustment |
| DS-160 | Department of State | Applicant | Nonimmigrant visa application | Consular work visas |
| DS-156E | Department of State | E applicant/enterprise | Treaty investor/trader supplemental form where required | E-1/E-2 consular |
| Advisory opinion letter | Peer group/union/expert | Petitioner obtains | Consultation evidence | O-1/P/R-1 contexts |

## 6.3 Employment immigrant forms

| Form/document | Agency | Filer | Purpose | Used in |
|---|---|---|---|---|
| ETA-9141 | Department of Labor | Employer | Prevailing Wage Determination request | PERM, H-2B, other labor certifications |
| ETA-9089 | Department of Labor | Employer | Permanent Employment Certification | EB-2/EB-3 PERM, Schedule A |
| Form I-140 | USCIS | Employer or self-petitioner | Immigrant Petition for Alien Worker | EB-1, EB-2, EB-3 |
| Form I-907 | USCIS | Petitioner | Premium processing where eligible | I-140/I-129 |
| Form I-485 Supplement J | USCIS | Applicant/employer | Confirmation of job offer or job portability | Employment-based adjustment |
| Form I-864W | USCIS | Applicant | Affidavit of Support exemption where applicable | Certain employment/self-petition cases |
| Credential evaluation | Private evaluator | Applicant/employer | Foreign degree equivalency evidence | EB-2/EB-3/H-1B |
| Experience letters | Prior employers | Applicant obtains | Prove qualifying experience | PERM/I-140/H-1B |

## 6.4 Family and marriage forms

| Form/document | Agency | Filer | Purpose | Used in |
|---|---|---|---|---|
| Form I-130 | USCIS | U.S. citizen/LPR petitioner | Petition for Alien Relative | Immediate relative, F1-F4 |
| Form I-130A | USCIS | Spouse beneficiary | Supplemental information for spouse beneficiary | Spouse I-130 |
| Form I-129F | USCIS | U.S. citizen petitioner | Petition for Alien Fiancé(e) | K-1/K-2, K-3/K-4 context |
| DS-160 | Department of State | K applicant | Nonimmigrant visa application | K-1/K-2 |
| Form I-864 | USCIS/State | Sponsor | Affidavit of Support | Family adjustment/consular |
| Form I-864EZ | USCIS/State | Sponsor | Simplified Affidavit of Support where eligible | Family cases |
| Form I-864A | USCIS/State | Household member | Contract between sponsor and household member | Family cases |
| Form I-864W | USCIS/State | Applicant | Affidavit exemption request | Qualifying exempt applicants |
| Form I-864P | USCIS | Reference | Federal Poverty Guidelines for affidavit | Family cases |
| Form I-751 | USCIS | Conditional resident/spouse | Remove conditions on residence | Marriage conditional residence |
| Form I-824 | USCIS | Petitioner/applicant | Action on approved petition/application | Follow-to-join, duplicate approval, consular notification |
| Form I-601 | USCIS | Applicant | Waiver of grounds of inadmissibility | Family/humanitarian/other waivers |
| Form I-601A | USCIS | Applicant | Provisional unlawful-presence waiver | Consular family cases |
| Form I-212 | USCIS | Applicant | Permission to reapply after removal/deportation | Prior removal cases |
| Form I-290B | USCIS | Petitioner/applicant | Appeal/motion where available | Certain USCIS denials |
| Form EOIR-29 | EOIR | Petitioner | Appeal of I-130/I-360 widow decision to BIA where applicable | Family petitions |
| Form I-600 | USCIS | Adoptive parent | Classify orphan as immediate relative | Non-Hague adoption |
| Form I-600A | USCIS | Prospective adoptive parent | Advance processing for orphan adoption | Non-Hague adoption |
| Form I-800 | USCIS | Adoptive parent | Classify Hague adoptee as immediate relative | Hague adoption |
| Form I-800A | USCIS | Prospective adoptive parent | Hague adoption suitability/eligibility | Hague adoption |

## 6.5 EB-4, VAWA, widow(er), SIJ, and special immigrant forms

| Form/document | Agency | Filer | Purpose | Used in |
|---|---|---|---|---|
| Form I-360 | USCIS | Petitioner/self-petitioner | Petition for Amerasian, Widow(er), or Special Immigrant | VAWA, widow(er), SIJ, religious worker, EB-4 categories |
| Juvenile court predicate order | State court | Child/attorney | Abuse/neglect/abandonment and best-interest findings | SIJ |
| Form I-485 | USCIS | Applicant | Adjustment of status | SIJ/VAWA/EB-4 where eligible |
| Form I-765 | USCIS | Applicant | EAD where eligible | VAWA/SIJ/adjustment contexts |
| Form I-601 | USCIS | Applicant | Inadmissibility waiver where available | Humanitarian/family |
| Form I-824 | USCIS | Petitioner | Follow-to-join/consular action | Derivatives |
| COM approval / SIV documents | Department of State | Afghan/Iraqi applicant | Chief of Mission approval and SIV processing | Afghan/Iraqi special immigrants |
| DS-260 | Department of State | Immigrant visa applicant | Immigrant visa application | EB-4/SIV consular |

## 6.6 EB-5 forms

| Form/document | Agency | Filer | Purpose | Used in |
|---|---|---|---|---|
| Form I-526 | USCIS | Standalone investor | Immigrant Petition by Standalone Investor | EB-5 standalone |
| Form I-526E | USCIS | Regional-center investor | Immigrant Petition by Regional Center Investor | EB-5 regional center |
| Form I-956 | USCIS | Regional center | Application for designation/amendment | Regional center |
| Form I-956F | USCIS | Regional center | Approval of investment in commercial enterprise/project | Regional-center offering |
| Form I-956G | USCIS | Regional center | Annual statement | Regional center compliance |
| Form I-956H | USCIS | Regional center principals | Bona fides of persons involved | Regional center compliance |
| Form I-956K | USCIS | Promoters | Registration of direct/third-party promoters | EB-5 promotion |
| Form I-829 | USCIS | Investor/derivatives | Remove conditions on permanent residence | EB-5 conditional residence |
| Form I-485 | USCIS | Investor/derivatives | Adjustment to conditional residence | EB-5 in U.S. |
| DS-260 | Department of State | Investor/derivatives | Immigrant visa application | EB-5 consular |
| Form I-765/I-131 | USCIS | Applicant | EAD/advance parole where eligible | EB-5 adjustment pending |

## 6.7 Humanitarian forms

| Form/document | Agency | Filer | Purpose | Used in |
|---|---|---|---|---|
| Form I-589 | USCIS/EOIR | Applicant | Asylum and withholding of removal | Asylum/withholding/CAT context |
| Form I-765 | USCIS | Applicant | EAD | Asylum pending, asylee, refugee, TPS, adjustment |
| Form I-730 | USCIS | Refugee/asylee petitioner | Refugee/Asylee Relative Petition | Spouse/children of refugee/asylee |
| Form I-590 | USCIS/State context | Refugee applicant | Registration for Classification as Refugee | Refugee processing |
| Form I-602 | USCIS | Refugee | Waiver of grounds of inadmissibility/excludability | Refugee adjustment |
| Form I-914 | USCIS | Applicant | T Nonimmigrant Status | Trafficking victims |
| Form I-914 Supplement A | USCIS | Principal | Derivative T status | T derivatives |
| Form I-914 Supplement B | Law enforcement | Certifying official | Declaration of law-enforcement cooperation | T status |
| Form I-918 | USCIS | Applicant | U Nonimmigrant Status | Crime victims |
| Form I-918 Supplement A | USCIS | Principal | Derivative U status | U derivatives |
| Form I-918 Supplement B | Law enforcement | Certifying official | U status certification | U status |
| Form I-929 | USCIS | U principal | Petition for qualifying family member of U holder | U family |
| Form I-192 | USCIS | Applicant | Advance permission/waiver for T/U inadmissibility context | T/U |
| Form I-360 | USCIS | Self-petitioner/child | VAWA/SIJ/special immigrant petition | VAWA/SIJ/EB-4 |
| Form I-821 | USCIS | Applicant | Temporary Protected Status | TPS |
| Form I-881 | USCIS | Applicant | NACARA relief | NACARA |
| EOIR-42A | EOIR | Respondent | Cancellation of removal for permanent residents | Court relief |
| EOIR-42B | EOIR | Respondent | Cancellation of removal for nonpermanent residents | Court relief |
| EOIR-26 | EOIR | Respondent | Appeal to Board of Immigration Appeals | Court appeal |

## 6.8 Diversity Visa forms/documents

| Form/document | Agency | Filer | Purpose | Used in |
|---|---|---|---|---|
| Electronic Diversity Visa Entry | Department of State | Entrant | Annual DV registration | DV entry |
| Entrant Status Check | Department of State | Selectee | Selection and appointment information | DV selection |
| DS-260 | Department of State | Selectee/derivatives | Immigrant visa application | DV consular |
| Form I-485 | USCIS | Selectee/derivatives | Adjustment of status | DV in U.S. |
| Education/work evidence | Applicant | Selectee | Prove DV education/work requirement | DV interview/adjudication |
| Civil documents | Applicant | Selectee/derivatives | Birth/marriage/police/court records as required | DV final processing |

## 6.9 Final-processing forms

| Form/document | Agency | Filer | Purpose | Used in |
|---|---|---|---|---|
| Form I-485 | USCIS | Applicant | Register permanent residence/adjust status | Adjustment |
| I-485 Supplement A | USCIS | Applicant | Adjustment under INA 245(i) | Qualifying old petition/labor cert cases |
| I-485 Supplement J | USCIS | Applicant/employer | Job offer confirmation/portability | Employment adjustment |
| Form I-693 | USCIS/civil surgeon | Applicant + civil surgeon | Immigration medical exam/vaccination record | Adjustment |
| Form I-765 | USCIS | Applicant | EAD while adjustment pending or other category | Adjustment/humanitarian/student |
| Form I-131 | USCIS | Applicant | Travel document/advance parole/reentry permit/refugee travel document | Adjustment/LPR/humanitarian |
| Form I-864 series | USCIS/State | Sponsor | Affidavit of Support | Family and some employment cases |
| Form I-601 | USCIS | Applicant | Inadmissibility waiver | Adjustment/consular |
| Form I-212 | USCIS | Applicant | Permission to reapply after removal | Prior removal |
| Form G-28 | USCIS/EOIR | Attorney/accredited representative | Notice of entry of appearance | Represented cases |
| Form G-1145 | USCIS | Applicant/petitioner | E-notification of application/petition acceptance | Paper filings |
| Form I-912 | USCIS | Applicant | Fee waiver request where eligible | Certain USCIS filings |
| DS-261 | Department of State | Applicant | Choice of address and agent | NVC processing |
| DS-260 | Department of State | Applicant | Immigrant Visa and Alien Registration Application | Consular processing |
| DS-2054 | Panel physician/State | Physician | Medical examination report | Consular medical |
| DS-3025 | Panel physician/State | Physician | Vaccination documentation worksheet | Consular medical |
| Immigrant visa packet | Department of State/CBP | Consulate | Sealed/electronic immigrant record | Admission |
| USCIS Immigrant Fee | USCIS | Immigrant | Green-card production fee after immigrant visa | Consular admission |

## 6.10 Post-residence forms

| Form/document | Agency | Filer | Purpose | Used in |
|---|---|---|---|---|
| Form I-751 | USCIS | Conditional resident/spouse | Remove marriage conditions | Marriage CPR |
| Form I-829 | USCIS | Investor/derivatives | Remove EB-5 conditions | EB-5 CPR |
| Form I-90 | USCIS | Permanent resident | Replace/renew green card | LPR maintenance |
| Form AR-11 | USCIS | Resident/noncitizen | Change of address | LPR/status holders |
| Form I-131 | USCIS | Resident/refugee/asylee | Reentry permit/refugee travel document/advance parole | Travel |
| Form N-400 | USCIS | Permanent resident/service member | Naturalization | Citizenship/military naturalization |
| Form N-426 | USCIS/DoD | Service member | Request for Certification of Military or Naval Service | Military naturalization where required |
| Form N-470 | USCIS | Permanent resident | Preserve residence for naturalization | Qualifying employment abroad |
| Form N-600 | USCIS | Citizen/applicant | Certificate of Citizenship | Derivative/acquired citizenship |
| Form I-824 | USCIS | Petitioner/applicant | Follow-to-join/action on approved case | Derivatives |

---

# 7. Requirements and paperwork by route/state

The building agent must convert each checklist below into `checklist_template_item` seed records. Items marked **legal review** must display a warning and must not be auto-evaluated as satisfied by the app.

## 7.1 Universal identity and civil-document set

Used across many routes, with category-specific variations:

- Passport biographic page.
- Birth certificate.
- Marriage certificate, if married.
- Divorce/annulment/death certificates for prior marriages.
- Legal name-change documents.
- Police certificates where required.
- Court records for arrests/charges/convictions, if any. **Legal review.**
- Military records where required.
- Passport-style photographs meeting agency specifications.
- Certified English translations for foreign-language documents.
- Prior immigration notices, visas, I-94 records, approval notices.
- Proof of lawful entry/inspection/parole where adjustment is planned. **Legal review.**
- Medical examination and vaccination records at final-processing stage.

Product rule: v1 stores checklist status and dates only. It does not upload or store these documents.

## 7.2 F-1 maintenance requirements

Checklist:

- [ ] Valid I-20 and program end date recorded.
- [ ] Full-time enrollment maintained or authorized exception documented.
- [ ] Passport validity tracked.
- [ ] Address and reporting obligations understood.
- [ ] Employment restrictions understood.
- [ ] DSO contact recorded.
- [ ] CPT/OPT timing discussed with DSO.
- [ ] Travel signature validity checked before travel.
- [ ] Academic progress and program completion plan recorded.

Risks:

- Unauthorized employment.
- SEVIS termination.
- Dropping below full course load without authorization.
- Missing program-end/OPT planning window.

## 7.3 CPT requirements

Checklist:

- [ ] CPT is required or integral to curriculum where applicable.
- [ ] DSO authorization obtained before employment starts.
- [ ] Employer name, location, dates, and full/part-time status match I-20.
- [ ] Full-time CPT duration tracked for OPT impact.
- [ ] Employment records preserved.

Clock:

- CPT start/end dates on I-20.
- OPT eligibility impact review.

## 7.4 Post-completion OPT requirements

Eligibility guards to verify:

- F-1 status maintained.
- Full-time enrollment for required academic period.
- Degree/program completion requirements met.
- Proposed employment directly related to major.
- DSO recommendation entered in SEVIS and endorsed on I-20.

Paperwork:

- [ ] DSO OPT recommendation requested.
- [ ] OPT I-20 received.
- [ ] Form I-765 prepared.
- [ ] Passport/I-94/prior EAD copies where required.
- [ ] Photographs meeting USCIS specifications.
- [ ] Filing fee or fee-waiver eligibility checked from current fee snapshot.
- [ ] Application filed within window.
- [ ] Receipt notice recorded.
- [ ] EAD received before OPT employment begins.
- [ ] Employer/address reporting process understood.

Clock rules to verify and encode:

- Earliest filing relative to program end.
- Latest filing relative to program end.
- Filing deadline after DSO recommendation.
- Requested start-date window.
- OPT end date.
- Unemployment-day limit.

## 7.5 STEM OPT requirements

Eligibility guards to verify:

- Valid post-completion OPT.
- Qualifying STEM degree on current STEM Designated Degree Program List.
- Employer enrolled in and using E-Verify.
- Bona fide employer-employee relationship and training plan.
- DSO recommendation.

Paperwork:

- [ ] STEM degree eligibility confirmed.
- [ ] Employer E-Verify information confirmed.
- [ ] Form I-983 completed and signed.
- [ ] STEM OPT I-20 received.
- [ ] Form I-765 prepared.
- [ ] Degree copy included.
- [ ] Application filed within window.
- [ ] Receipt notice recorded.
- [ ] Reporting/evaluation calendar created.
- [ ] Unemployment days tracked across OPT and STEM OPT.

Clocks:

- Filing window before current OPT expires.
- Filing deadline after DSO recommendation.
- STEM OPT end date.
- Six-month reporting/validation points.
- Annual self-evaluations.
- Material-change reporting.
- Total unemployment limit.

## 7.6 H-1B requirements

Employer/worker guards:

- Specialty occupation.
- Worker degree/equivalency/experience qualifications.
- Employer-employee relationship.
- Offered wage meets prevailing/actual wage requirements.
- Worksite and duties defined.
- Cap registration/selection where cap-subject.
- Cap-exempt employer status where claimed.

Paperwork:

- [ ] Registration submitted during annual window, if cap-subject.
- [ ] Selection notice recorded, if selected.
- [ ] ETA-9035 Labor Condition Application certified.
- [ ] Form I-129 and H supplement prepared.
- [ ] Degree/credential evaluation included.
- [ ] Employer support letter and itinerary/worksite evidence where required.
- [ ] Change/extension of status or consular notification selected.
- [ ] Premium processing decision recorded.
- [ ] Approval notice and I-94 dates recorded.
- [ ] Dependent H-4 plan created.

Clocks:

- Registration window.
- Petition filing window after selection.
- Requested start date.
- Cap-gap period.
- Petition/status validity.
- Extension filing window.
- Maximum period and extension exceptions. **Legal review.**

## 7.7 Other bridge requirements

### O-1

- Extraordinary ability/achievement evidence.
- Specific job/event/itinerary.
- Employer/agent petitioner.
- Advisory opinion/consultation.
- Form I-129 and O supplement.

### L-1

- Qualifying U.S. and foreign organizations.
- Qualifying employment abroad.
- Managerial/executive or specialized-knowledge role.
- Form I-129/L supplement or I-129S blanket process.

### TN

- Canadian/Mexican citizenship.
- Listed profession.
- Qualifying credentials.
- U.S. employer/job offer.
- I-129, border, or consular process depending on nationality/location.

### E-1/E-2

- Treaty nationality.
- Qualifying trade or investment.
- Enterprise ownership/control.
- Substantial investment and non-marginal enterprise for E-2.
- I-129 or consular DS-160/DS-156E process.

### J-1

- Designated sponsor and DS-2019.
- Program category and funding.
- Insurance requirements.
- Two-year home-residence requirement review.
- DS-3035/I-612 waiver process where applicable.

## 7.8 PERM requirements

Employer guards:

- Bona fide permanent full-time job offer.
- Job requirements are actual minimum requirements.
- Prevailing wage determined.
- Recruitment conducted as required.
- No qualified, able, willing, and available U.S. worker found through required process, or other lawful basis for certification.
- Employer can pay offered wage at I-140 stage.

Paperwork:

- [ ] Job description and minimum requirements finalized.
- [ ] ETA-9141 prevailing-wage request submitted.
- [ ] Wage determination received and validity tracked.
- [ ] Recruitment plan created.
- [ ] Required advertisements/postings completed.
- [ ] Resumes/applications reviewed lawfully.
- [ ] Recruitment report prepared.
- [ ] ETA-9089 filed.
- [ ] Audit file retained.
- [ ] Audit response filed if selected.
- [ ] Certified PERM recorded.
- [ ] I-140 deadline calendared.

Clocks:

- Prevailing-wage validity.
- Recruitment timing.
- PERM filing timing after recruitment.
- Audit response deadline.
- PERM certification validity for I-140.

## 7.9 EB-1A requirements

Evidence areas:

- Major internationally recognized award, or at least three qualifying criteria where applicable:
  - lesser nationally/internationally recognized prizes or awards;
  - membership requiring outstanding achievement;
  - published material about the person;
  - judging others’ work;
  - original contributions of major significance;
  - scholarly authorship;
  - leading/critical role;
  - high remuneration;
  - commercial success in performing arts;
  - display of work at artistic exhibitions/showcases.
- Sustained national or international acclaim.
- Intent to continue work in area of extraordinary ability.
- Substantial benefit to the United States.

Paperwork:

- [ ] Evidence inventory by criterion.
- [ ] Independent documentation collected.
- [ ] Expert letters evaluated for usefulness.
- [ ] Petition statement prepared by qualified counsel where retained.
- [ ] Form I-140 filed.
- [ ] Premium-processing decision recorded.
- [ ] RFE/NOID response plan created.

Product rule: evidence tracker only; no eligibility score.

## 7.10 EB-1B requirements

Guards:

- International recognition as outstanding in academic field.
- Required teaching/research experience.
- Qualifying tenure/tenure-track or comparable research position.
- Employer meets institutional/research requirements.
- At least two qualifying evidence criteria where applicable.

Paperwork:

- Offer letter.
- Evidence of recognition and achievements.
- Employer ability-to-pay evidence.
- Form I-140.

## 7.11 EB-1C requirements

Guards:

- Qualifying multinational organization relationship.
- Qualifying employment abroad in managerial/executive capacity.
- U.S. role is managerial/executive.
- U.S. employer doing business and meeting requirements.

Paperwork:

- Corporate structure/ownership evidence.
- Foreign and U.S. payroll/organizational evidence.
- Job-duty breakdowns.
- Form I-140.

## 7.12 EB-2 / EB-3 PERM-route requirements

Category guards:

- EB-2 advanced degree: job requires advanced degree or bachelor’s plus required experience equivalent, and worker meets it.
- EB-2 exceptional ability: job and worker meet exceptional-ability requirements.
- EB-3 professional: job requires bachelor’s degree and worker holds it or foreign equivalent.
- EB-3 skilled: job requires at least two years training/experience and worker meets it.
- EB-3 other worker: job requires less than two years and worker can perform it.

Paperwork:

- Certified ETA-9089 or Schedule A package.
- Degree/transcripts/credential evaluation.
- Experience letters.
- Employer ability-to-pay evidence.
- Form I-140.
- Priority date recorded.

## 7.13 EB-2 NIW requirements

Guards:

- EB-2 classification through advanced degree or exceptional ability.
- Proposed endeavor has substantial merit and national importance.
- Person is well positioned to advance the endeavor.
- On balance, waiving job offer and labor certification benefits the United States.

Evidence areas:

- Degree/exceptional-ability evidence.
- Endeavor description.
- Publications/citations/patents/funding/adoption/impact.
- Letters from experts/users/organizations.
- Business/research plan where relevant.
- Evidence of progress and demand.

Paperwork:

- [ ] Endeavor statement drafted.
- [ ] Impact evidence inventoried.
- [ ] Recommendation-letter plan created.
- [ ] Form I-140 filed.
- [ ] Premium-processing decision recorded where available.

Product rule: preparation tracker only; filing decision requires legal review.

## 7.14 Physician NIW requirements

Guards:

- Qualifying physician credentials/licensure.
- Full-time clinical practice commitment in designated underserved area or qualifying facility.
- Required service period and agency/employer documentation.
- Other statutory/regulatory requirements.

Paperwork:

- Employment/service contract.
- Facility/area designation evidence.
- License/credential evidence.
- Form I-140.
- Service-completion evidence.

## 7.15 Family-route requirements

Relationship guards:

- Petitioner status: U.S. citizen or lawful permanent resident.
- Qualifying relationship category.
- Petitioner age requirement for parent/sibling cases.
- Beneficiary age/marital status for child/son/daughter categories.
- Legal marriage validity.
- Prior marriage termination.
- Adoption/step-relationship timing where applicable.

Paperwork:

- [ ] Petitioner status evidence.
- [ ] Relationship civil documents.
- [ ] Form I-130 filed.
- [ ] Form I-130A included for spouse beneficiary where required.
- [ ] Bona fide marriage evidence for spouse cases.
- [ ] Priority date recorded.
- [ ] Visa Bulletin category/country tracked.
- [ ] Affidavit of Support prepared at final stage.
- [ ] Derivative children and CSPA reviewed.

## 7.16 K-1 requirements

Guards:

- Petitioner is U.S. citizen.
- Both parties legally free to marry.
- Bona fide intent to marry.
- In-person meeting requirement or waiver. **Legal review.**
- Marriage to petitioner within 90 days after K-1 admission.

Paperwork:

- [ ] Form I-129F filed.
- [ ] Relationship/meeting evidence.
- [ ] DS-160 and consular documents.
- [ ] Medical examination.
- [ ] K-1 visa issued.
- [ ] Admission date recorded.
- [ ] Marriage completed within 90 days.
- [ ] Form I-485 filed after marriage.
- [ ] Conditional-residence/I-751 clock created if applicable.

## 7.17 EB-5 requirements

Guards:

- Required investment amount for enterprise/location/category.
- Lawful source and path of funds.
- Investment in new commercial enterprise.
- At-risk capital and sustainment requirements.
- Creation/preservation of at least 10 qualifying full-time jobs.
- Regional-center/project compliance where applicable.

Paperwork:

- [ ] Source-of-funds records.
- [ ] Path-of-funds transfer records.
- [ ] Enterprise/project documents.
- [ ] Subscription/investment documents.
- [ ] Business plan/job-creation evidence.
- [ ] Form I-526 or I-526E filed.
- [ ] Visa availability tracked.
- [ ] I-485 or DS-260 completed.
- [ ] Conditional residence dates recorded.
- [ ] Form I-829 filed in window.
- [ ] Job-creation and sustainment evidence updated.

Product rule: investment-risk and fraud warnings required; no project recommendation in v1.

## 7.18 Asylum requirements

Guards/legal issues:

- Physical presence in the United States for affirmative asylum.
- Refugee definition: persecution or well-founded fear on protected ground.
- One-year filing deadline or exception.
- Bars to asylum. **Legal review.**
- Credibility and corroboration.
- Derivative spouse/children rules.

Paperwork:

- [ ] Legal screening completed.
- [ ] Form I-589 prepared/filed.
- [ ] Personal declaration prepared with counsel where retained.
- [ ] Identity/nationality evidence.
- [ ] Country-condition and corroborating evidence.
- [ ] Biometrics/interview/hearing dates tracked.
- [ ] EAD eligibility clock reviewed.
- [ ] Form I-730 deadline tracked after grant.
- [ ] One-year physical-presence date tracked for I-485.

Product rule: no persecution narrative collection in v1; discreet notifications; legal-aid routing.

## 7.19 Refugee requirements

Paperwork/process:

- Referral/access to U.S. Refugee Admissions Program.
- Form I-590/refugee processing.
- Security checks.
- Medical examination.
- Cultural orientation/travel arrangements where applicable.
- Admission documents.
- Form I-730 for qualifying family where applicable.
- Form I-485 after required physical-presence period.
- Form I-602 waiver where required.

## 7.20 VAWA requirements

Guards/legal issues:

- Qualifying abusive U.S. citizen/LPR spouse, parent, or adult child relationship.
- Battery or extreme cruelty.
- Qualifying marriage/relationship validity.
- Residence/good-faith marriage issues where applicable.
- Good moral character where required.

Paperwork:

- [ ] Confidential legal screening.
- [ ] Form I-360 prepared/filed.
- [ ] Relationship/status evidence.
- [ ] Abuse/extreme-cruelty evidence handled outside app in v1.
- [ ] Prima facie/approval notices tracked by date only.
- [ ] I-485/I-765 plan created where eligible.

Product rule: no abuse narrative or evidence upload in v1.

## 7.21 T-status requirements

Guards:

- Victim of severe form of trafficking.
- Physical presence on account of trafficking.
- Compliance with reasonable law-enforcement requests or exception.
- Extreme hardship involving unusual/severe harm if removed, where required.
- Admissibility/waiver review.

Paperwork:

- Form I-914.
- Supplement A for derivatives.
- Supplement B law-enforcement declaration where available.
- Form I-192 waiver where required.
- Presence/cooperation records for later I-485.

## 7.22 U-status requirements

Guards:

- Victim of qualifying criminal activity.
- Substantial physical/mental abuse.
- Information about criminal activity.
- Helpfulness to law enforcement.
- Crime occurred in U.S. or violated U.S. law.
- Admissibility/waiver review.

Paperwork:

- Form I-918.
- Supplement B certification.
- Supplement A for derivatives.
- Form I-192 waiver where required.
- Form I-929 for qualifying family where applicable.
- Presence/helpfulness records for later I-485.

## 7.23 SIJ requirements

Guards:

- Child under 21 when Form I-360 properly filed.
- Juvenile court dependency/custody/guardianship or equivalent order.
- Reunification with one or both parents not viable due to abuse/neglect/abandonment or similar state-law basis.
- Not in child’s best interest to return to country of nationality/last residence.
- Visa availability for adjustment.

Paperwork:

- [ ] State court predicate order.
- [ ] Form I-360 filed before 21st birthday.
- [ ] Birth/age evidence.
- [ ] Visa Bulletin EB-4/SIJ availability tracked.
- [ ] Form I-485 prepared when eligible.

## 7.24 Diversity Visa requirements

Guards:

- Native of eligible country or qualifying alternate chargeability.
- High-school-equivalent education or qualifying work experience.
- One entry per person per registration period.
- Selection and rank availability.
- Visa issuance/adjustment approval by September 30 of program year.
- Admissibility.

Paperwork:

- [ ] Eligibility checked.
- [ ] Entry submitted during window.
- [ ] Confirmation number saved outside sensitive-data fields.
- [ ] Selection checked.
- [ ] DS-260 or I-485 completed.
- [ ] Civil/medical/education/work evidence prepared.
- [ ] Interview/adjudication completed before fiscal-year cutoff.

## 7.25 Adjustment of Status requirements

General guards:

- Properly filed Form I-485.
- Physically present in United States.
- Inspected/admitted or paroled, or statutory exception.
- Immigrant visa available where required.
- Eligible to receive immigrant visa.
- No applicable adjustment bar or exception applies.
- Admissible or waiver available.
- Favorable discretion.

Paperwork:

- [ ] Form I-485.
- [ ] Form I-693 medical/vaccination record where required.
- [ ] Birth/marriage/civil documents.
- [ ] Passport, visa, I-94/admission evidence.
- [ ] Form I-864 where required.
- [ ] Form I-765 optional EAD.
- [ ] Form I-131 optional advance parole/travel document.
- [ ] Supplement A/J where applicable.
- [ ] Form I-601/I-212 where applicable. **Legal review.**
- [ ] Biometrics appointment.
- [ ] Interview preparation.
- [ ] RFE/NOID response if issued.

Travel warning:

- Leaving the United States while adjustment is pending can abandon the application or create status issues unless an exception/advance parole applies. Display legal-review warning.

## 7.26 Consular Processing requirements

Paperwork/process:

- [ ] Approved petition/qualifying basis sent to NVC/consulate where applicable.
- [ ] DS-261 agent choice where instructed.
- [ ] Fees paid through official channels.
- [ ] DS-260 submitted.
- [ ] Affidavit of Support and financial documents where required.
- [ ] Civil documents uploaded/submitted.
- [ ] Documentarily qualified status reached where NVC applies.
- [ ] Medical examination completed.
- [ ] Interview attended with originals.
- [ ] Administrative processing tracked if imposed.
- [ ] Visa validity/admission deadline tracked.
- [ ] USCIS Immigrant Fee and green-card delivery tracked.

## 7.27 Conditional residence requirements

### Marriage

- Conditional residence if marriage was less than two years old when residence granted.
- Form I-751 generally filed during 90 days before second anniversary for joint filing.
- Waiver/individual filing timing differs. **Legal review.**
- Evidence of bona fide marriage and shared life.

### EB-5

- Two-year conditional residence.
- Form I-829 filed during 90 days before second anniversary.
- Evidence investment sustained and jobs created/preserved as required.

## 7.28 Permanent-residence maintenance

Checklist:

- [ ] Green card received and details checked.
- [ ] Address changes reported with AR-11 where required.
- [ ] Card renewal/replacement tracked with I-90.
- [ ] Travel/residence intent reviewed before long trips.
- [ ] Reentry permit considered for extended absence. **Legal review.**
- [ ] Tax/residency obligations referred to qualified professionals.
- [ ] Naturalization eligibility clock tracked separately.

## 7.29 Military-related requirements and graph treatment

### General rule for the app

Do **not** present “join the military” as a normal way for an F-1 student, tourist, asylum seeker, or other nonresident to obtain a green card.

Current general enlistment model:

```text
Green card / lawful permanent residence first
-> enlist if otherwise qualified
-> honorable military service
-> expedited or special naturalization rules may apply
```

### MAVNI

- Military Accessions Vital to the National Interest (MAVNI) formerly allowed certain nonresidents with critical language/medical skills to enlist.
- DoD ceased MAVNI recruiting in 2016.
- The app may include MAVNI only as a historical/closed branch and legal-review branch for prior enlistees.
- Do not recommend MAVNI as an available route unless official DoD/USCIS sources show a current reopening.

### Military naturalization

- Permanent residents who serve honorably may qualify under special naturalization provisions.
- INA 328 covers qualifying peacetime service.
- INA 329 covers qualifying service during designated hostilities.
- Forms commonly include N-400 and, where required for current service members, N-426 certification.
- Discharge characterization and service certification matter. **Legal review.**

### Narrow Armed Forces special immigrant route

A narrow EB-4/special-immigrant category exists for certain people who originally enlisted outside the United States under a treaty/agreement in effect on October 1, 1991, served honorably on active duty for 12 years, or served 6 years and reenlisted for a total obligation of at least 12 years, are nationals of a qualifying treaty/agreement state, and are recommended by the executive department.

- Petition form: I-360.
- This is not a general student or foreign-national enlistment route.
- Model as `legal_help_only` / long-tail special immigrant.

### Military family discretionary options

- Certain family members of service members/veterans may be considered for parole in place, deferred action, or other discretionary options.
- These are not guaranteed green-card categories by themselves.
- Model as legal-review branch that may affect adjustment strategy.

---

# 8. Clock-rule specification

## 8.1 Clock types

```text
hard_deadline
filing_window
status_expiration
waiting_period
processing_estimate
visa_queue
fiscal_year_cutoff
reporting_obligation
validity_period
recurring
```

## 8.2 Clock-rule seed table

Offsets must be verified against official sources before publication. The table defines the rule shape and anchor facts the engine must support.

| Rule ID | State | Clock type | Anchor fact | Computation |
|---|---|---|---|---|
| `opt_filing_window` | `opt_filing` | filing_window | `program_end_date`, `dso_opt_recommendation_date` | Earliest/latest filing dates from verified OPT rule |
| `opt_unemployment_limit` | `opt_employment` | validity_period | `opt_start_date`, unemployment days | Remaining unemployment allowance |
| `stem_opt_filing_window` | `stem_opt_filing` | filing_window | `opt_end_date`, `dso_stem_recommendation_date` | Earliest/latest filing dates from verified STEM rule |
| `stem_reporting` | `stem_opt_employment` | reporting_obligation | `stem_opt_start_date`, employment change date | Six-month validations, evaluations, change reports |
| `stem_unemployment_limit` | `stem_opt_employment` | validity_period | OPT/STEM unemployment days | Remaining total allowance |
| `h1b_registration_window` | `h1b_registration` | filing_window | Annual USCIS announcement | Registration open/close |
| `h1b_petition_window` | `h1b_petition` | hard_deadline | `h1b_selection_date` | Petition filing deadline from selection notice/rule |
| `cap_gap` | `opt_employment`/`stem_opt_employment` | validity_period | H-1B filing/start dates | Cap-gap end/review date |
| `status_expiration` | Any status state | status_expiration | `status_end_date` | Days remaining and extension prompts |
| `perm_wage_validity` | `perm_prevailing_wage` | validity_period | `prevailing_wage_issue_date` | Wage expiration |
| `perm_certification_validity` | `perm_filing` | hard_deadline | `perm_certification_date` | I-140 filing deadline |
| `rfe_response_deadline` | `rfe_noid_response` | hard_deadline | `rfe_notice_date`, stated due date | User-entered official due date; no inference |
| `priority_date_queue` | `visa_availability_wait` | visa_queue | category, country, priority date | Compare with Visa Bulletin snapshot |
| `k1_marriage_deadline` | `k1_entry_marriage` | hard_deadline | `k1_admission_date` | Admission + 90 days |
| `asylum_one_year` | `asylum_preparation` | hard_deadline | `last_arrival_date` | One-year filing deadline/exception warning |
| `asylee_i485_wait` | `asylum_granted` | waiting_period | `asylum_grant_date`, physical presence | Earliest I-485 review date |
| `refugee_i485_wait` | `refugee_admitted` | waiting_period | `refugee_admission_date`, physical presence | Earliest I-485 review date |
| `i730_deadline` | `asylum_granted`/`refugee_admitted` | hard_deadline | grant/admission date | Family petition deadline from verified rule |
| `u_presence_period` | `u_status_presence` | waiting_period | `u_status_start_date`, absences | Three-year presence review |
| `t_presence_period` | `t_status_presence` | waiting_period | `t_status_start_date`, investigation/prosecution status | I-485 eligibility review |
| `sij_age_deadline` | `sij_court_order`/`sij_petition` | hard_deadline | date of birth | I-360 filing before 21st birthday |
| `dv_entry_window` | `dv_entry` | filing_window | Annual State Dept announcement | Entry open/close |
| `dv_fiscal_year_cutoff` | `dv_final_processing` | fiscal_year_cutoff | Program year | September 30 cutoff |
| `i751_window` | `conditional_residence_marriage` | filing_window | `conditional_residence_start_date` | 90-day window before second anniversary |
| `i829_window` | `eb5_conditional_residence` | filing_window | `conditional_residence_start_date` | 90-day window before second anniversary |
| `green_card_expiration` | `lpr_maintenance` | validity_period | `green_card_expiration_date` | Renewal prompt |
| `address_change` | `lpr_maintenance`/status states | reporting_obligation | move date | AR-11 prompt from verified rule |
| `naturalization_clock` | `naturalization` | waiting_period | residence start, trips, marital status | Earliest filing review; legal review |

## 8.3 Deadline computation rules

1. Deadline computation is deterministic.
2. Every deadline stores anchor facts and content version.
3. Estimated anchor dates produce estimated deadlines with visible warnings.
4. Official notice due dates entered by the user override computed estimates.
5. Hard deadlines require verified clock rules.
6. Processing estimates must be labeled as estimates and sourced from dated snapshots.
7. Visa-queue movement must not be converted into a guaranteed wait time.
8. Timezone handling:
   - store dates as dates when the legal rule is date-based;
   - store timestamps in UTC;
   - display in user timezone;
   - agency filing deadlines must show timezone basis where relevant.

## 8.4 Reminder policy

| Clock type | Default reminders |
|---|---|
| Hard deadline | 90, 30, 14, 7, 2, 0 days before |
| Filing window | 30 days before open, open day, midpoint, 14 days before close, 3 days before close |
| Status expiration | 180, 90, 30, 7 days before |
| Reporting obligation | 14, 3, 0 days before; immediate prompt after reported change |
| Visa queue | Monthly or when relevant bulletin changes |
| Processing estimate | No urgent reminders; status-check prompt only |
| Fiscal-year cutoff | 90, 30, 14, 7, 2, 0 days before |

Sensitive routes use generic notification text:

```text
You have an upcoming immigration deadline. Open the app to review.
```

Do not put asylum, VAWA, trafficking, abuse, or court details in push previews.

---

# 9. Database schema

Use PostgreSQL. The following is a Prisma-like schema outline; the building agent must implement migrations, indexes, constraints, and seed scripts.

```prisma
model ContentVersion {
  id             String   @id @default(uuid())
  versionLabel   String   @unique
  status         String   // draft, in_review, published, superseded, rolled_back
  effectiveFrom  DateTime?
  publishedAt    DateTime?
  changeSummary  String?
  createdBy      String?
  reviewedBy     String?
  createdAt      DateTime @default(now())
  updatedAt      DateTime @updatedAt
}

model RouteFamily {
  id               String @id
  name             String
  description      String
  iconKey          String?
  sortOrder        Int
  sensitivityLevel String @default("standard")
  routes           Route[]
}

model Route {
  id                     String @id
  familyId               String
  name                   String
  shortDescription       String
  routeKind              String
  primaryPersonas        String[]
  sponsorDependency      String
  selfPetitionPossible   Boolean @default(false)
  queueSensitive         Boolean @default(false)
  conditionalResidence   Boolean @default(false)
  trackingLevelV1        String // full, educational, legal_help_only
  contentVersionId       String
  isActive               Boolean @default(true)
  family                 RouteFamily @relation(fields: [familyId], references: [id])
  states                 State[]
}

model State {
  id                         String @id
  routeId                    String?
  name                       String
  plainLanguageSummary       String
  purpose                    String
  stateKind                  String
  ownerType                  String
  entryGuardSummary          String?
  exitCriteriaSummary        String?
  riskLevel                  String
  isTerminal                 Boolean @default(false)
  isSharedPipelineState      Boolean @default(false)
  sortOrder                  Int
  contentVersionId           String
  route                      Route? @relation(fields: [routeId], references: [id])
  outgoingTransitions        Transition[] @relation("FromState")
  incomingTransitions        Transition[] @relation("ToState")
  checklistItems             ChecklistTemplateItem[]
  clockRules                 ClockRule[]
  formLinks                  StateForm[]
  sourceLinks                StateSource[]
}

model Transition {
  id                  String @id @default(uuid())
  fromStateId         String
  toStateId           String
  transitionType      String // normal, branch, parallel, failure, recovery, optional, terminal
  label               String
  guardExpression     Json?
  isDefaultNext       Boolean @default(false)
  parallelAllowed     Boolean @default(false)
  requiresLegalReview Boolean @default(false)
  sortOrder           Int
  contentVersionId    String
  fromState           State @relation("FromState", fields: [fromStateId], references: [id])
  toState             State @relation("ToState", fields: [toStateId], references: [id])

  @@unique([fromStateId, toStateId, label, contentVersionId])
}

model ClockRule {
  id                String @id @default(uuid())
  stateId           String?
  transitionId      String?
  ruleKey           String
  name              String
  clockType         String
  anchorFact        String?
  offsetDaysStart   Int?
  offsetDaysEnd     Int?
  fixedMonthDay     String?
  timezoneBasis     String @default("user_local")
  severity          String
  reminderPolicy    Json?
  explanation       String
  sourceCitationId  String?
  contentVersionId  String
  state             State? @relation(fields: [stateId], references: [id])
}

model ChecklistTemplateItem {
  id                  String @id @default(uuid())
  stateId             String
  itemKey             String
  label               String
  description         String?
  ownerType           String
  requirementLevel    String // required, recommended, conditional, optional
  evidenceType        String?
  guardExpression     Json?
  requiresLegalReview Boolean @default(false)
  sortOrder           Int
  sourceCitationId    String?
  contentVersionId    String
  state               State @relation(fields: [stateId], references: [id])

  @@unique([stateId, itemKey, contentVersionId])
}

model FormReference {
  id               String @id
  formNumber       String
  officialName     String
  agency           String
  filer            String
  purpose          String
  officialUrl      String?
  editionDate      DateTime?
  lastVerifiedAt   DateTime?
  reviewStatus     String @default("needs_review")
  stateLinks       StateForm[]
}

model StateForm {
  stateId          String
  formId           String
  requirementLevel String // required, conditional, optional, informational
  notes            String?
  state            State @relation(fields: [stateId], references: [id])
  form             FormReference @relation(fields: [formId], references: [id])

  @@id([stateId, formId])
}

model SourceCitation {
  id             String @id @default(uuid())
  publisher      String
  title          String
  url            String
  accessedAt     DateTime?
  effectiveDate  DateTime?
  lastVerifiedAt DateTime?
  reviewStatus   String @default("needs_review")
  notes          String?
  stateLinks     StateSource[]
}

model StateSource {
  stateId  String
  sourceId String
  state    State @relation(fields: [stateId], references: [id])
  source   SourceCitation @relation(fields: [sourceId], references: [id])

  @@id([stateId, sourceId])
}

model User {
  id           String @id @default(uuid())
  email        String @unique
  authProvider String?
  locale       String @default("en-US")
  timezone     String @default("America/Los_Angeles")
  createdAt    DateTime @default(now())
  deletedAt    DateTime?
  profile      UserProfile?
  cases        UserCase[]
}

model UserProfile {
  userId                       String @id
  displayName                  String?
  countryOfBirth               String?
  countriesOfCitizenship       String[] @default([])
  currentStatus                String?
  degreeLevel                  String?
  stemDegree                   Boolean?
  employerSponsorshipStatus    String?
  maritalStatus                String?
  spouseStatus                 String?
  researchProfileFlags         Json?
  notificationPreferences      Json?
  privacyMode                  String @default("standard")
  user                         User @relation(fields: [userId], references: [id])
}

model UserCase {
  id                String @id @default(uuid())
  userId            String
  caseLabel         String
  subjectRelationship String @default("self")
  primaryRouteId    String?
  currentStateId    String?
  contentVersionId  String
  status            String @default("active")
  createdAt         DateTime @default(now())
  updatedAt         DateTime @updatedAt
  user              User @relation(fields: [userId], references: [id])
  plans             UserPlan[]
  keyDates          UserKeyDate[]
  deadlines         DeadlineInstance[]
}

model UserPlan {
  id           String @id @default(uuid())
  userCaseId   String
  routeId      String
  planRole     String // primary, backup, watch, completed, abandoned
  targetStateId String @default("lpr_maintenance")
  notes        String?
  isActive     Boolean @default(true)
  startedAt    DateTime @default(now())
  userCase     UserCase @relation(fields: [userCaseId], references: [id])
  progress     UserStateProgress[]
}

model UserStateProgress {
  id                   String @id @default(uuid())
  userPlanId           String
  stateId              String
  status               String // not_started, preparing, ready_to_file, submitted, waiting_on_government, action_required, approved, denied_or_blocked, completed, skipped_not_applicable, expired
  startedAt            DateTime?
  submittedAt          DateTime?
  completedAt          DateTime?
  exitEvidenceType     String?
  exitEvidenceDate     DateTime?
  userOverride         Boolean @default(false)
  overrideReason       String?
  updatedAt            DateTime @updatedAt
  userPlan             UserPlan @relation(fields: [userPlanId], references: [id])
  checklistItems       UserChecklistItem[]

  @@unique([userPlanId, stateId])
}

model UserChecklistItem {
  id                        String @id @default(uuid())
  userStateProgressId       String
  checklistTemplateItemId   String
  status                    String // todo, in_progress, done, not_applicable, blocked
  completedAt               DateTime?
  dueDateOverride           DateTime?
  notes                     String?
  progress                  UserStateProgress @relation(fields: [userStateProgressId], references: [id])

  @@unique([userStateProgressId, checklistTemplateItemId])
}

model UserKeyDate {
  id                         String @id @default(uuid())
  userCaseId                 String
  dateType                   String
  dateValue                  DateTime
  source                     String // user_entered, derived, imported, official_notice
  confidence                 String // confirmed, estimated, unknown
  verifiedAgainstDocument    Boolean @default(false)
  notes                      String?
  createdAt                  DateTime @default(now())
  updatedAt                  DateTime @updatedAt
  userCase                   UserCase @relation(fields: [userCaseId], references: [id])

  @@unique([userCaseId, dateType])
}

model DeadlineInstance {
  id                String @id @default(uuid())
  userCaseId        String
  userPlanId        String?
  clockRuleId       String?
  ruleKey           String
  title             String
  clockType         String
  startsAt          DateTime?
  endsAt            DateTime?
  severity          String
  status            String // upcoming, open, due_soon, overdue, completed, dismissed, superseded
  computedFrom      Json
  contentVersionId  String
  lastRecomputedAt  DateTime @default(now())
  userCase          UserCase @relation(fields: [userCaseId], references: [id])
  reminders         Reminder[]
}

model Reminder {
  id                 String @id @default(uuid())
  deadlineInstanceId String
  channel            String // email, push, in_app
  scheduledFor       DateTime
  status             String // scheduled, sent, failed, cancelled, snoozed
  templateKey        String
  discreetText       Boolean @default(false)
  sentAt             DateTime?
  deadline           DeadlineInstance @relation(fields: [deadlineInstanceId], references: [id])
}

model ConsentRecord {
  id          String @id @default(uuid())
  userId      String
  consentType String
  version     String
  granted     Boolean
  source      String
  recordedAt  DateTime @default(now())
}

model AuditEvent {
  id         String @id @default(uuid())
  userId     String?
  eventType  String
  metadata   Json?
  createdAt  DateTime @default(now())
}

model VisaBulletinSnapshot {
  id              String @id @default(uuid())
  bulletinMonth   String
  category        String
  country         String
  chartType       String // final_action, dates_for_filing
  cutoffDate      DateTime?
  isCurrent       Boolean @default(false)
  isUnavailable   Boolean @default(false)
  sourceUrl       String
  retrievedAt     DateTime @default(now())

  @@unique([bulletinMonth, category, country, chartType])
}

model FeeSnapshot {
  id             String @id @default(uuid())
  formId         String
  feeType        String
  amountCents    Int?
  currency       String @default("USD")
  effectiveDate  DateTime?
  sourceUrl      String
  lastVerifiedAt DateTime
}
```

## 9.1 Required indexes

- `Route.familyId`
- `State.routeId`
- `Transition.fromStateId`
- `Transition.toStateId`
- `ClockRule.stateId`
- `ChecklistTemplateItem.stateId`
- `UserCase.userId`
- `UserPlan.userCaseId`
- `UserStateProgress.userPlanId`
- `UserKeyDate.userCaseId`
- `DeadlineInstance.userCaseId, status, endsAt`
- `Reminder.status, scheduledFor`
- `VisaBulletinSnapshot.bulletinMonth, category, country`

## 9.2 Data constraints

- One active primary plan per case.
- Deadline instances are derived and recomputable.
- User progress references stable state IDs.
- Published content changes create a new content version.
- User notes must warn against entering sensitive identifiers.
- Account deletion removes or anonymizes user profile, cases, plans, progress, key dates, deadlines, reminders, and consent records according to retention policy.

---

# 10. API specification

## 10.1 Public content APIs

```text
GET /api/v1/graph/version
GET /api/v1/route-families
GET /api/v1/routes
GET /api/v1/routes/{routeId}
GET /api/v1/routes/{routeId}/graph
GET /api/v1/states/{stateId}
GET /api/v1/forms
GET /api/v1/forms/{formId}
GET /api/v1/search?q=
GET /api/v1/concepts
GET /api/v1/sources/{sourceId}
```

Every response includes:

```json
{
  "contentVersion": "2026.12.20.1",
  "data": {}
}
```

## 10.2 Recommendation API

```text
POST /api/v1/recommendations
```

Request:

```json
{
  "currentStatus": "f1_opt",
  "programEndDate": "2027-05-15",
  "statusEndDate": "2028-05-14",
  "degreeLevel": "masters",
  "stemDegree": true,
  "countryOfBirth": "IN",
  "employerSponsorshipStatus": "discussed",
  "maritalStatus": "single",
  "spouseStatus": null,
  "researchProfileFlags": {
    "publications": true,
    "citations": true,
    "patents": false,
    "awards": false
  },
  "investmentCapacityBand": null,
  "protectionConcern": false
}
```

Response:

```json
{
  "contentVersion": "2026.12.20.1",
  "disclaimer": "General information only. This is not an eligibility determination or legal advice.",
  "recommendations": [
    {
      "routeId": "student_h1b_perm_eb2_eb3",
      "relevance": "high",
      "reasons": ["You are on OPT and your employer has discussed sponsorship."],
      "conditionsThatMustBeTrue": [
        "Employer submits H-1B registration or qualifies as cap-exempt.",
        "Employer completes PERM where required.",
        "Immigrant visa becomes available for your category and country of birth."
      ],
      "unknowns": ["Whether your employer will start PERM before your work authorization expires."],
      "nextStateId": "h1b_registration",
      "nearestClockRuleKey": "h1b_registration_window",
      "majorRisks": ["H-1B non-selection", "Job loss", "Visa-queue delay"],
      "backupRouteIds": ["student_niw", "diversity_visa"]
    }
  ]
}
```

Anonymous recommendation facts must not be persisted unless the user explicitly saves a plan.

## 10.3 Authenticated case APIs

```text
GET    /api/v1/me
PATCH  /api/v1/me/profile
POST   /api/v1/cases
GET    /api/v1/cases/{caseId}
PATCH  /api/v1/cases/{caseId}
POST   /api/v1/cases/{caseId}/plans
PATCH  /api/v1/plans/{planId}
GET    /api/v1/plans/{planId}/progress
PATCH  /api/v1/state-progress/{progressId}
PATCH  /api/v1/checklist-items/{itemId}
POST   /api/v1/cases/{caseId}/key-dates
PATCH  /api/v1/key-dates/{keyDateId}
GET    /api/v1/cases/{caseId}/deadlines
POST   /api/v1/cases/{caseId}/deadlines/recompute
POST   /api/v1/deadlines/{deadlineId}/complete
POST   /api/v1/deadlines/{deadlineId}/snooze
POST   /api/v1/deadlines/{deadlineId}/dismiss
GET    /api/v1/me/export
DELETE /api/v1/me
```

## 10.4 Notification APIs

```text
GET   /api/v1/me/notification-preferences
PATCH /api/v1/me/notification-preferences
POST  /api/v1/devices/push-token
DELETE /api/v1/devices/push-token/{tokenId}
```

## 10.5 Admin/content APIs

```text
POST  /admin/content-versions
POST  /admin/content-versions/{id}/clone
PATCH /admin/states/{stateId}
PATCH /admin/transitions/{transitionId}
PATCH /admin/clock-rules/{clockRuleId}
PATCH /admin/forms/{formId}
POST  /admin/content-versions/{id}/submit-review
POST  /admin/content-versions/{id}/publish
POST  /admin/content-versions/{id}/rollback
GET   /admin/content-versions/{id}/diff
GET   /admin/affected-users?contentVersionId=
```

Admin endpoints require MFA, role-based access, and audit logging.

---

# 11. Recommendation and guard engine

## 11.1 Guard expression format

```json
{
  "all": [
    { "fact": "current_status", "operator": "in", "value": ["f1_opt", "f1_stem_opt"] },
    { "fact": "stem_degree", "operator": "equals", "value": true },
    { "fact": "employer_e_verify", "operator": "equals", "value": true }
  ]
}
```

Supported operators:

```text
equals
not_equals
in
not_in
greater_than
less_than
date_before
date_after
exists
not_exists
```

Guard result:

```text
satisfied
not_satisfied
unknown
legal_review_required
```

Unknown is never treated as satisfied.

## 11.2 Student ranking rules

Implement explainable rules, not a black-box score.

Examples:

- If `current_status = f1` and program end is within 12 months, rank OPT preparation high.
- If `stem_degree = true`, show STEM OPT as potentially relevant and list E-Verify/training-plan unknowns.
- If `stem_degree = null`, show STEM OPT as unknown, not irrelevant.
- If employer sponsorship is `committed`, rank H-1B/PERM higher.
- If employer sponsorship is `refused` or `no_employer`, rank cap-exempt, NIW preparation, further study, and backup planning higher.
- If research flags are strong, show NIW/EB-1A evidence-building with legal-review language.
- If spouse status is U.S. citizen, show marriage route as parallel candidate.
- If country of birth may be DV-eligible for current program year, show DV as watch/backup, not primary.
- If investment capacity band meets EB-5 range, show EB-5 educational route with fraud/diligence warnings.
- If `protection_concern = true`, stop ordinary ranking and show humanitarian/legal-help routing.

## 11.3 Route relevance output

```text
high
medium
low
unknown
legal_help_only
not_relevant_based_on_answers
```

Every relevance result must include reasons and unknowns.

---

# 12. Seed-data format

## 12.1 Route seed example

```json
{
  "id": "student_h1b_perm_eb2_eb3",
  "familyId": "student_bridges",
  "name": "F-1 to H-1B to employer-sponsored green card",
  "shortDescription": "Student work authorization, H-1B bridge, PERM, I-140, visa availability, and final processing.",
  "routeKind": "composite",
  "primaryPersonas": ["international_student"],
  "sponsorDependency": "employer",
  "selfPetitionPossible": false,
  "queueSensitive": true,
  "conditionalResidence": false,
  "trackingLevelV1": "full"
}
```

## 12.2 State seed example

```json
{
  "id": "opt_filing",
  "routeId": "student_h1b_perm_eb2_eb3",
  "name": "File post-completion OPT application",
  "plainLanguageSummary": "File Form I-765 after DSO recommendation and within the OPT filing window.",
  "purpose": "Obtain temporary work authorization directly related to the degree.",
  "stateKind": "filing",
  "ownerType": "mixed",
  "entryGuardSummary": "DSO recommendation entered and OPT filing window open.",
  "exitCriteriaSummary": "USCIS receipt notice recorded; EAD required before OPT employment.",
  "riskLevel": "high",
  "sortOrder": 40,
  "formIds": ["i_765", "i_20"],
  "clockRuleKeys": ["opt_filing_window"],
  "sourceIds": ["uscis_opt", "study_in_the_states_opt"]
}
```

## 12.3 Form seed example

```json
{
  "id": "i_765",
  "formNumber": "I-765",
  "officialName": "Application for Employment Authorization",
  "agency": "USCIS",
  "filer": "Applicant",
  "purpose": "Request an Employment Authorization Document in an eligible category.",
  "officialUrl": "https://www.uscis.gov/i-765",
  "editionDate": null,
  "lastVerifiedAt": null,
  "reviewStatus": "needs_review"
}
```

## 12.4 Clock-rule seed example

```json
{
  "ruleKey": "opt_filing_window",
  "stateId": "opt_filing",
  "name": "Post-completion OPT filing window",
  "clockType": "filing_window",
  "anchorFact": "program_end_date",
  "severity": "hard_deadline",
  "timezoneBasis": "america_new_york",
  "explanation": "Computed from program end date and DSO recommendation date. Verify against Form I-20 and DSO guidance.",
  "sourceCitationId": "uscis_opt",
  "reviewStatus": "needs_review"
}
```

Exact offsets must be added only after official-source verification.

---

# 13. Content operations

## 13.1 Content lifecycle

```text
draft
-> editor review
-> legal review where required
-> staging preview
-> publish content version
-> recompute affected deadlines
-> notify affected users if material
-> supersede or rollback if needed
```

## 13.2 Review tiers

| Content | Minimum review |
|---|---|
| General concept | Editor |
| Route/state description | Editor + source check |
| Form reference | Official form page check |
| Fee snapshot | Official fee schedule check |
| Clock/deadline rule | Editor + legal review |
| Eligibility guard | Legal review |
| Recommendation ranking | Product + legal review |
| Humanitarian workflow | Attorney/legal-aid review |

## 13.3 Freshness intervals

| Content | Review interval |
|---|---|
| Hard-deadline rules | Quarterly and on agency announcement |
| Visa Bulletin | Monthly |
| Form editions/fees | Monthly automated check + manual review |
| H-1B registration rules | Before each registration season |
| DV program rules | Before each entry period |
| General education | Every 6 months |
| Humanitarian content | Quarterly and on policy change |

Stale hard-deadline rules must not power personalized reminders until re-verified.

## 13.4 Change impact

When content changes:

1. Diff old vs new content version.
2. Identify affected routes/states/clock rules.
3. Identify active user plans using affected states.
4. Recompute deadlines in staging.
5. Flag deadlines that move earlier.
6. Publish change note.
7. Notify affected users.
8. Preserve audit history.

---

# 14. Privacy, security, and legal design

## 14.1 Data minimization

Do not collect in v1:

- passport number;
- A-number;
- SEVIS ID;
- USCIS receipt numbers;
- exact home address;
- employer EIN;
- bank/investment account details;
- persecution narrative;
- abuse/trafficking narrative;
- medical records;
- criminal-history details;
- document uploads.

## 14.2 Security controls

- Managed authentication.
- MFA for admin.
- Role-based admin access.
- Encryption in transit and at rest.
- PII scrubbing in logs/error tracking.
- Rate limiting.
- CSRF/XSS/SQL-injection protections through framework best practices.
- Audit logs for admin and sensitive account actions.
- Export and deletion with re-authentication.
- No advertising trackers on authenticated or humanitarian pages.
- No sale of personal data.

## 14.3 Discreet mode

For humanitarian/sensitive routes:

- generic push/email subject lines;
- no route details in notification previews;
- optional app PIN/biometric lock in native apps;
- quick-exit link to a neutral page;
- minimal analytics;
- legal-aid resources prominent.

## 14.4 High-risk legal routing

Show legal-help escalation for:

- removal proceedings;
- prior denial/removal order;
- unlawful presence/unauthorized employment concerns;
- fraud/misrepresentation;
- criminal history;
- persecution/abuse/trafficking/child protection;
- imminent status expiration;
- travel with pending application;
- age-out risk;
- inadmissibility/waiver questions;
- RFE/NOID/denial/refusal.

---

# 15. Analytics and metrics

## 15.1 North-star metric

Weekly active planners with an upcoming clock who complete or update at least one preparation action.

## 15.2 Events

Track only non-sensitive product events:

```text
map_viewed
persona_selected
route_viewed
state_viewed
route_finder_started
route_finder_completed
plan_saved
backup_plan_saved
key_date_entered
deadline_viewed
checklist_item_completed
reminder_enabled
compare_viewed
export_requested
account_deleted
```

Do not track free-text notes or sensitive narratives.

## 15.3 Quality metrics

- Percentage of states with verified sources.
- Percentage of clock rules reviewed on schedule.
- Deadline error reports.
- Broken source links.
- Recommendation unknown-guard rate.
- User confusion reports by state.
- Reminder delivery failure rate.

---

# 16. Implementation plan for the building agent

## Milestone 1: Repository and domain foundation

- [ ] Create monorepo structure.
- [ ] Set up TypeScript, linting, formatting, tests.
- [ ] Create database schema and migrations.
- [ ] Create seed-data schemas and validators.
- [ ] Seed route families, routes, states, transitions, forms, clock rules, checklists, sources from this document.
- [ ] Add seed validation tests.

## Milestone 2: Public graph explorer

- [ ] Landing page.
- [ ] Persona entry points.
- [ ] Universe map.
- [ ] Route pages.
- [ ] State detail pages.
- [ ] Search.
- [ ] Compare page.
- [ ] Learn/concepts pages.
- [ ] Mobile vertical journey.
- [ ] Accessibility pass.

## Milestone 3: Route finder

- [ ] Student onboarding flow.
- [ ] Guard engine.
- [ ] Recommendation engine.
- [ ] Candidate route cards with reasons/unknowns.
- [ ] Anonymous completion without persistence.
- [ ] Legal-boundary notices.

## Milestone 4: Accounts and saved plans

- [ ] Authentication.
- [ ] User profile.
- [ ] User case creation.
- [ ] Primary/backup/watch plans.
- [ ] State progress.
- [ ] Checklist persistence.
- [ ] Key-date entry/editing.
- [ ] Export/delete.

## Milestone 5: Deadline engine and reminders

- [ ] Clock-rule computation.
- [ ] Deadline instances.
- [ ] Deadline center.
- [ ] Reminder scheduling.
- [ ] Email reminders.
- [ ] Web Push reminders.
- [ ] Discreet notification templates.
- [ ] Deadline recomputation on key-date/content changes.

## Milestone 6: Content verification and admin

- [ ] Source citation management.
- [ ] Content-version workflow.
- [ ] Form edition/fee snapshot verification.
- [ ] Stale-content flags.
- [ ] Affected-user diff.
- [ ] Admin audit logs.

## Milestone 7: Hardening and launch readiness

- [ ] E2E tests.
- [ ] Accessibility audit.
- [ ] Security review.
- [ ] Privacy review.
- [ ] Attorney review of language/deadline rules.
- [ ] Analytics with PII scrubbing.
- [ ] Error tracking.
- [ ] Backup/restore test.
- [ ] Production deployment runbook.

---

# 17. Acceptance tests

## 17.1 Graph/content tests

- Every transition references existing states.
- Every route has entry and terminal/branch states.
- Every state has purpose, owner, risk level, and at least one source placeholder.
- Every form in state detail exists in form registry.
- Every hard-deadline clock rule has anchor fact or fixed-date rule.
- No published consequential content lacks source URL and verification date.
- Search finds states by form number, e.g. `I-485`, `I-140`, `I-589`.

## 17.2 Student flow tests

Given:

```text
current_status = f1
program_end_date = 2027-05-15
stem_degree = true
country_of_birth = IN
employer_sponsorship_status = discussed
```

Expected:

- OPT preparation is recommended.
- STEM OPT is shown as potentially relevant with E-Verify/I-983 unknowns.
- H-1B/PERM route is shown.
- NIW evidence-building is shown only if research flags or user explores it.
- DV is backup/watch only if country/program-year eligibility is verified.
- No result says “you qualify.”

## 17.3 Deadline tests

- Changing program end date recomputes OPT filing window.
- Changing OPT end date recomputes STEM OPT filing window.
- K-1 admission date computes marriage deadline.
- Conditional residence start computes I-751/I-829 windows.
- DV program year computes September 30 cutoff.
- Estimated anchor date displays estimated-deadline warning.
- Official due date override replaces computed estimate.
- Stale unverified hard-deadline rule does not schedule reminders.

## 17.4 Progress tests

- User can save primary and backup plans.
- Checklist completion persists after logout/login.
- State cannot advance with required items incomplete unless user overrides with warning.
- Completed state records exit evidence type/date.
- Export contains profile, plans, progress, key dates, deadlines.
- Account deletion removes personal planning data.

## 17.5 UX/accessibility tests

- Mobile route view has no horizontal overflow.
- State detail is reachable by keyboard.
- Graph nodes have text equivalents.
- Color is not the only indicator of route type/severity.
- Deadline severity is labeled in text.
- Forms have labels and error messages.
- Contrast passes WCAG AA.

## 17.6 Privacy/security tests

- Anonymous recommendation does not persist facts.
- Sensitive notification preview contains no route-specific detail.
- Admin endpoints require MFA and role.
- Logs do not contain notes or sensitive profile fields.
- Export/delete require re-authentication.
- No v1 field accepts passport/A-number/SEVIS/receipt identifiers.

---

# 18. Open decisions for product owner

The building agent should use defaults below unless the owner changes them.

| Decision | Default |
|---|---|
| Brand | MyGreenPath |
| First platform | Responsive web/PWA |
| MVP lane | International student |
| Account required | Only for saving plans/reminders |
| Reminder channels | Email + Web Push |
| Document vault | Not in v1 |
| Form auto-fill | Not in v1 |
| Attorney marketplace | Not in v1 |
| Pricing | Free map/finder; paid planning/deadline layer to test |
| Languages | English first |
| Humanitarian tracking | Educational + legal-help routing in v1 |

---

# 19. Official-source starter list

The building agent must verify and expand this list. Use official pages, not blogs, for consequential rules.

| Topic | Publisher | Starting point |
|---|---|---|
| Green-card eligibility categories | USCIS | https://www.uscis.gov/green-card/green-card-eligibility-categories |
| Family of U.S. citizens | USCIS | https://www.uscis.gov/family/family-of-us-citizens |
| Family of green-card holders | USCIS | https://www.uscis.gov/family/family-of-green-card-holders-permanent-residents |
| Permanent workers | USCIS | https://www.uscis.gov/working-in-the-united-states/permanent-workers |
| EB-1 | USCIS | https://www.uscis.gov/working-in-the-united-states/permanent-workers/employment-based-immigration-first-preference-eb-1 |
| EB-5 process | USCIS | https://www.uscis.gov/working-in-the-united-states/permanent-workers/employment-based-immigration-fifth-preference-eb-5/eb-5-immigrant-investor-process |
| OPT | USCIS | https://www.uscis.gov/working-in-the-united-states/students-and-exchange-visitors/optional-practical-training-opt-for-f-1-students |
| STEM OPT | USCIS | https://www.uscis.gov/working-in-the-united-states/students-and-exchange-visitors/optional-practical-training-extension-for-stem-students-stem-opt |
| I-129 | USCIS | https://www.uscis.gov/i-129 |
| I-539 | USCIS | https://www.uscis.gov/i-539 |
| I-765 | USCIS | https://www.uscis.gov/i-765 |
| I-485 | USCIS | https://www.uscis.gov/i-485 |
| I-130 | USCIS | https://www.uscis.gov/i-130 |
| I-140 | USCIS | https://www.uscis.gov/i-140 |
| I-360 | USCIS | https://www.uscis.gov/i-360 |
| I-589 | USCIS | https://www.uscis.gov/i-589 |
| I-751 | USCIS | https://www.uscis.gov/i-751 |
| Visa Bulletin | Department of State | https://travel.state.gov/content/travel/en/legal/visa-law0/visa-bulletin.html |
| Diversity Visa | Department of State | https://travel.state.gov/content/travel/en/us-visas/immigrate/diversity-visa-program-entry.html |
| PERM | Department of Labor | https://www.dol.gov/agencies/eta/foreign-labor/programs/permanent |
| Study in the States | DHS | https://studyinthestates.dhs.gov/ |

---

# 20. Final instruction to the building agent

Build the smallest product that proves the core loop:

```text
Student enters current status and dates
-> sees realistic primary and backup routes
-> understands next state, forms, paperwork, and clock
-> saves plan
-> completes preparation checklist
-> receives deadline reminders
-> returns before a window closes
```

Do not start with native mobile, document upload, form auto-fill, or attorney marketplace. The defensible core is the **versioned graph + guard engine + deadline engine + preparation checklists**.

When uncertain about an immigration rule, do not guess. Mark the content `needs_review`, link the official source to check, and keep it out of personalized hard-deadline computation until verified.
