import type { Route } from "./types";

export const ROUTES: Route[] = [
  {
    "id": "student",
    "name": "International student → employment",
    "short": "Student → work",
    "color": "#12805a",
    "who": "F-1 students (the main audience)",
    "sponsor": "Employer (usually)",
    "queue": "Yes — EB cap + country queue",
    "conditional": "No — 10-year card",
    "driver": "H-1B lottery luck, then your EB category + country queue",
    "summary": "There is no student green card. F-1 is a bridge: OPT buys work time, STEM OPT buys more lottery entries, H-1B (or another work status) buys years, and an employer-sponsored EB-2/EB-3 petition — or a self-petition if your record is strong — is the actual green-card door. Plan backwards from your OPT end date.",
    "lane": [
      "F-1 student",
      "OPT → H-1B → PERM + I-140",
      "Visa Bulletin queue",
      "I-485 or consular interview",
      "Green card"
    ],
    "branches": [
      [
        "marriage",
        "Marrying a U.S. citizen? That route skips the lottery"
      ],
      [
        "selfpetition",
        "Strong research record? Self-petition (NIW / EB-1A)"
      ],
      [
        "dv",
        "Enter the DV lottery every year you are eligible"
      ]
    ],
    "states": [
      {
        "t": "F-1 student status",
        "tag": "Bridge status",
        "clock": "Program length on your I-20 + 60-day grace period after completion",
        "what": "You study full-time and maintain status: full course load, valid passport, address updates, no unauthorized work. F-1 requires nonimmigrant intent, so timing of immigrant filings matters — get advice before filing anything immigrant-intent while on F-1.",
        "docs": [
          "Form I-20 from your school (DSO)",
          "Valid passport + F-1 visa / I-94 record",
          "Full-time enrollment each term",
          "Report address & program changes to DSO"
        ],
        "advance": "Graduate (or reach your final term) in valid status — that unlocks OPT.",
        "watch": "Unauthorized employment or dropping below a full load can terminate your SEVIS record and end every downstream state."
      },
      {
        "t": "Post-completion OPT",
        "tag": "Work authorization",
        "clock": "Up to 12 months · max 90 days of unemployment total",
        "what": "Work in your field of study for any employer. File Form I-765 up to 90 days before your program end date and no later than 60 days after, and within 30 days after your DSO enters the OPT recommendation in SEVIS. You cannot work until the EAD card arrives and its start date hits.",
        "docs": [
          "DSO OPT recommendation in SEVIS",
          "Form I-765 + fee",
          "Passport, I-94, prior EADs / I-20s",
          "Job directly related to your major"
        ],
        "advance": "Land a qualifying job and keep unemployment under 90 days while the next clock runs.",
        "watch": "Unemployment days are cumulative from the start date on your EAD. Only days without a qualifying job count. A day you are employed in a qualifying job does not count, and unused days do not reset."
      },
      {
        "t": "STEM OPT extension",
        "tag": "Work authorization",
        "clock": "+24 months (36 total) · 150 unemployment days across OPT + STEM",
        "what": "If your degree is on the DHS STEM Designated Degree Program List and your employer is E-Verify enrolled, extend OPT by 24 months with a formal training plan. This is what turns one H-1B lottery entry into up to three.",
        "docs": [
          "STEM degree on the DHS list",
          "E-Verify employer",
          "Form I-983 training plan signed by employer",
          "Form I-765 filed up to 90 days before OPT ends, within 60 days of the DSO recommendation, and before the current EAD expires"
        ],
        "advance": "Stay employed, file 6/12/18/24-month validation reports and I-983 evaluations on time.",
        "watch": "Non-STEM degrees get no extension — one OPT year, usually one lottery shot. A second, higher degree can restart OPT."
      },
      {
        "t": "H-1B (or another work status)",
        "tag": "Bridge status",
        "clock": "H-1B: 3 + 3 years (6 max, extendable with a pending green-card case) · registration each March",
        "what": "A cap-subject employer registers you in the March H-1B selection (65,000 + 20,000 U.S. master's numbers). When registrations exceed the cap, USCIS currently uses a weighted selection based on wage level, not a pure random draw — confirm that year's instructions. If selected, the employer files Form I-129 for an October 1 start. Cap-gap can extend F-1/OPT while a timely change-of-status petition is pending. Alternatives that skip the cap: cap-exempt employers (universities, nonprofits), O-1 for extraordinary ability, L-1 intracompany transfer, TN/E-3 by nationality.",
        "docs": [
          "Employer willing to register you in March",
          "Degree + credential evaluation if foreign",
          "Labor Condition Application (LCA)",
          "Form I-129 petition if selected"
        ],
        "advance": "Get selected and approved — or secure a lottery-free status — before OPT runs out.",
        "watch": "Not selected and OPT expiring? Options narrow fast: another degree, cap-exempt job, work abroad and transfer back (L-1), or a different route entirely. Decide before the last lottery, not after."
      },
      {
        "t": "PERM labor certification",
        "tag": "Petition step 1 of 2",
        "clock": "Employer-driven; the filing date becomes your priority date — your place in line",
        "what": "For most EB-2/EB-3 cases the employer proves to the Department of Labor that no qualified U.S. worker is available: prevailing-wage determination, recruitment ads, then Form ETA-9089. You cannot pay for or control this step — it is the employer's filing.",
        "docs": [
          "Permanent full-time job offer",
          "Prevailing wage determination",
          "Recruitment record (ads, applicants)",
          "Form ETA-9089 filed by employer"
        ],
        "advance": "DOL certifies the PERM; its filing date is now your priority date.",
        "watch": "Changing employers generally restarts PERM from zero. Ask about green-card sponsorship policy before accepting the job, not after."
      },
      {
        "t": "Form I-140 immigrant petition",
        "tag": "Petition step 2 of 2",
        "clock": "File while PERM is valid (180 days after certification)",
        "what": "The employer files Form I-140 proving you meet the job's requirements and it can pay the wage. Approval locks in your EB category and priority date; with an approved I-140 you can extend H-1B beyond 6 years while you wait for a visa number.",
        "docs": [
          "Signed PERM approval (ETA-9089 Final Determination)",
          "Form I-140 + employer financials",
          "Degree / experience evidence",
          "Premium processing available for a fee"
        ],
        "advance": "I-140 approved — you now hold a place in the queue even if you later change jobs (with rules).",
        "watch": "EB-2 vs EB-3 choice and your country of birth can mean years of difference in the queue. Model both before filing."
      },
      {
        "t": "Wait for your priority date",
        "tag": "Queue",
        "clock": "Months to many years — set by category + country of birth in the monthly Visa Bulletin",
        "what": "Congress caps employment-based green cards per year and per country. Your priority date must be earlier than the Visa Bulletin cut-off for your category/country before the final step can be approved (filing may open earlier under the Dates-for-Filing chart).",
        "docs": [
          "Track the Visa Bulletin monthly",
          "Keep underlying status valid (H-1B extensions)",
          "Keep passport valid",
          "Tell USCIS/employer about address changes"
        ],
        "advance": "Your date becomes current on the applicable chart.",
        "watch": "Dates can retrogress — move backwards. A current date today is not a promise for next month."
      },
      {
        "t": "Adjustment or consular processing",
        "tag": "Final door",
        "clock": "File Form I-485 when eligible; work/travel permits (EAD/AP) can come with it",
        "what": "In the U.S. in valid status: file Form I-485 to adjust status, with medical exam (I-693) and biometrics; interview may be waived. Abroad: National Visa Center + DS-260 + consular interview, then enter as a permanent resident.",
        "docs": [
          "Form I-485 + I-693 medical (sealed)",
          "Birth certificate + translations",
          "Status history (I-94s, approval notices)",
          "Optional I-765 work permit / I-131 travel permit"
        ],
        "advance": "Approval = lawful permanent resident. Card arrives by mail; keep status documents until it does.",
        "watch": "Traveling while I-485 is pending without advance parole (or a valid H-1B/L-1) can abandon the application."
      }
    ]
  },
  {
    "id": "marriage",
    "name": "Marriage to a U.S. citizen or resident",
    "short": "Marriage",
    "color": "#b3541e",
    "who": "Spouses & fiancé(e)s",
    "sponsor": "Your spouse",
    "queue": "Citizen spouse: no cap · Resident spouse: F2A queue",
    "conditional": "Yes if married < 2 years at approval (I-751 later)",
    "driver": "Petition + interview scheduling; no queue for citizen spouses",
    "summary": "The fastest family route when the sponsor is a U.S. citizen: spouses are 'immediate relatives' with no annual cap. The government must be convinced the marriage is real, and if you have been married under two years at approval, your first card is conditional for two years.",
    "lane": [
      "Couple (married or engaged)",
      "I-130 petition (or I-129F → K-1)",
      "No queue if citizen spouse",
      "I-485 or consular interview",
      "Conditional or 10-yr card"
    ],
    "branches": [
      [
        "family",
        "Sponsor is a resident, not a citizen? See family preference F2A"
      ],
      [
        "humanitarian",
        "Marriage is abusive? VAWA self-petition needs no sponsor cooperation"
      ]
    ],
    "states": [
      {
        "t": "Genuine relationship, legally free to marry",
        "tag": "Eligibility",
        "clock": "K-1 fiancé(e) route: must have met in person within 2 years before filing (waivers are narrow)",
        "what": "Two doors: marry first (anywhere legal) and file as spouses, or the U.S. citizen files Form I-129F for a K-1 fiancé(e) visa, you enter, and must marry that petitioner within 90 days. Start gathering bona-fide-marriage evidence now — shared life, not just a certificate.",
        "docs": [
          "Proof prior marriages ended (divorce/death certs)",
          "Evidence of meeting + relationship history",
          "Photos, messages, travel records over time",
          "Joint finances / lease / insurance if available"
        ],
        "advance": "Married (spouse route) or I-129F approved + K-1 visa issued (fiancé(e) route).",
        "watch": "A marriage entered to evade immigration law is fraud — lifetime consequences. Never pay or accept payment for a marriage."
      },
      {
        "t": "Form I-130 petition (+ I-130A)",
        "tag": "Petition",
        "clock": "No filing deadline, but nothing else moves until it is filed",
        "what": "The citizen/resident spouse files Form I-130 proving the legal marriage and their status. If you are in the U.S. and eligible to adjust (typically entered lawfully), I-130 and I-485 can often be filed together for citizen spouses. If abroad, I-130 approval goes to the National Visa Center.",
        "docs": [
          "Form I-130 + I-130A (spouse beneficiary)",
          "Marriage certificate + translations",
          "Sponsor's citizenship / green card proof",
          "Bona fide marriage evidence"
        ],
        "advance": "I-130 approved (or filed concurrently with I-485 where allowed).",
        "watch": "Entered without inspection or have prior immigration violations? Adjustment may be barred — get counsel before filing anything."
      },
      {
        "t": "Affidavit of Support + medical",
        "tag": "Paperwork gate",
        "clock": "Sponsor income generally ≥ 125% of federal poverty guideline for household size",
        "what": "The sponsor signs Form I-864, a legally enforceable promise to support you, backed by tax returns. You complete a medical exam (I-693 in the U.S., panel physician abroad) and gather civil documents: birth, police, marriage records.",
        "docs": [
          "Form I-864 + sponsor tax transcripts",
          "Joint sponsor if income is short",
          "Medical exam (sealed results)",
          "Civil documents with certified translations"
        ],
        "advance": "Financial + medical + civil packet accepted as complete.",
        "watch": "The I-864 obligation can last until you naturalize or earn 40 qualifying quarters — it survives divorce."
      },
      {
        "t": "Interview — prove the marriage is real",
        "tag": "Final door",
        "clock": "Scheduled by USCIS (adjustment) or consulate; K-1 holders must marry within 90 days of entry, then file I-485",
        "what": "Both spouses typically attend. Officers test the shared-life story against the evidence. Approval grants residence; denial can mean appeal, refiling, or removal proceedings depending on status.",
        "docs": [
          "Form I-485 (adjustment) or DS-260 (consular)",
          "Original civil documents",
          "Updated joint-life evidence",
          "Valid passport + status documents"
        ],
        "advance": "Approved: permanent resident. Married under 2 years → conditional 2-year card.",
        "watch": "Inconsistent answers or thin evidence triggers a second, harder interview (Stokes) or a fraud investigation."
      },
      {
        "t": "Remove conditions (Form I-751)",
        "tag": "After the card",
        "clock": "File in the 90 days before the conditional card expires — not earlier, never late",
        "what": "Conditional residents must jointly file Form I-751 with two more years of shared-life evidence (waivers exist for divorce, abuse, or hardship). Approval yields the 10-year card. Missing the window terminates status.",
        "docs": [
          "Form I-751 signed by both spouses (or waiver)",
          "2 years of joint tax, housing, finance records",
          "Children's birth certificates if any",
          "Copy of conditional green card"
        ],
        "advance": "Conditions removed — full 10-year permanent residence.",
        "watch": "Calendar this the day the conditional card arrives. Late filing needs a good-cause explanation and can still fail."
      }
    ]
  },
  {
    "id": "family",
    "name": "Family sponsorship (preference categories)",
    "short": "Family",
    "color": "#7a4fa3",
    "who": "Relatives of citizens & residents",
    "sponsor": "Citizen/resident relative",
    "queue": "Yes — F1/F2/F3/F4 caps; can be many years",
    "conditional": "Only via marriage < 2 years",
    "driver": "The queue: category + country (Mexico/Philippines often longest)",
    "summary": "Citizens can sponsor parents, adult children, and siblings; residents can sponsor spouses and unmarried children. Immediate relatives of citizens (spouse, unmarried child under 21, parent) skip the cap. Everyone else joins a numbered queue — the petition is quick, the wait is the process.",
    "lane": [
      "U.S. relative",
      "I-130 petition",
      "Priority-date queue (years)",
      "NVC / I-485 + interview",
      "Green card"
    ],
    "branches": [
      [
        "marriage",
        "Sponsoring a spouse of a citizen? That is the marriage route — no queue"
      ]
    ],
    "states": [
      {
        "t": "Qualifying relationship",
        "tag": "Eligibility",
        "clock": "Child's age/marital status can change the category — aging out is a real risk",
        "what": "Categories: IR (immediate relative of citizen, no cap) · F1 unmarried adult children of citizens · F2A spouses/minor children of residents · F2B unmarried adult children of residents · F3 married children of citizens · F4 siblings of adult citizens. Cousins, grandparents, and in-laws cannot be sponsored directly.",
        "docs": [
          "Birth/marriage certificates proving the link",
          "Sponsor's citizenship or green card",
          "Proof of legal name changes",
          "Translations for all civil documents"
        ],
        "advance": "Relationship fits a category and sponsor is eligible to file.",
        "watch": "A resident's child who marries falls out of F2 entirely. A citizen's child who marries drops from F1 to slower F3."
      },
      {
        "t": "Form I-130 petition",
        "tag": "Petition",
        "clock": "Filing date = priority date = your place in line. File early even if the wait is long",
        "what": "The relative files Form I-130. Approval confirms the relationship but grants no status and no work permit by itself — it only holds your queue position.",
        "docs": [
          "Form I-130 + fee",
          "Relationship evidence",
          "Sponsor status proof",
          "Beneficiary passport / birth record"
        ],
        "advance": "I-130 approved and sent to the National Visa Center (or held for adjustment).",
        "watch": "The beneficiary generally cannot live in the U.S. on the basis of a pending I-130 alone — a separate status is needed."
      },
      {
        "t": "The queue: priority date vs Visa Bulletin",
        "tag": "Queue",
        "clock": "F2A often fastest; F4 siblings and some countries can wait well over a decade",
        "what": "Each month the State Department publishes cut-off dates. When your priority date is earlier than the cut-off, a visa number exists for you. The Child Status Protection Act (CSPA) formula can freeze a child's age for part of the wait — calculate it, do not guess.",
        "docs": [
          "Track Visa Bulletin monthly",
          "Keep NVC case alive (contact at least yearly)",
          "Update address / marital status changes",
          "CSPA age calculation for children"
        ],
        "advance": "Priority date current → case becomes documentarily qualified.",
        "watch": "After NVC notifies you that a visa is available, failing to apply within one year can terminate the petition. Contact NVC at least yearly, and respond to every notice."
      },
      {
        "t": "NVC / adjustment + interview",
        "tag": "Final door",
        "clock": "After current: document review, then interview scheduling",
        "what": "Abroad: DS-260, Affidavit of Support (I-864), civil documents, medical, consular interview. In the U.S. lawfully: possibly Form I-485 instead. Derivatives (spouse/minor children of the beneficiary) can often come along in preference categories.",
        "docs": [
          "DS-260 or Form I-485",
          "Form I-864 Affidavit of Support",
          "Medical exam + police certificates",
          "Original civil documents"
        ],
        "advance": "Visa issued / I-485 approved → enter or adjust as permanent resident.",
        "watch": "Sponsor must be domiciled in the U.S. (or re-establishing domicile) by the time of issuance."
      }
    ]
  },
  {
    "id": "selfpetition",
    "name": "Self-petition: EB-1A & EB-2 NIW",
    "short": "EB-1A / NIW",
    "color": "#1e6fb3",
    "who": "Researchers, founders, exceptional professionals",
    "sponsor": "Yourself — no employer needed",
    "queue": "Yes — EB-1/EB-2 caps by country",
    "conditional": "No — 10-year card",
    "driver": "Building a record that meets the legal test, then the queue",
    "summary": "Two doors need no employer and no labor certification. EB-1A extraordinary ability demands sustained national/international acclaim at the very top of a field. EB-2 National Interest Waiver asks that your endeavor has substantial merit and national importance, you are well positioned to advance it, and waiving the job-offer requirement benefits the U.S. Popular with PhD students and researchers.",
    "lane": [
      "Strong record / endeavor",
      "I-140 self-petition",
      "Visa Bulletin queue",
      "I-485 or consular",
      "Green card"
    ],
    "branches": [
      [
        "student",
        "Still on F-1/OPT? Mind nonimmigrant-intent timing"
      ],
      [
        "marriage",
        "Parallel routes are allowed — many run NIW + marriage or NIW + PERM"
      ]
    ],
    "states": [
      {
        "t": "Build the record",
        "tag": "Eligibility",
        "clock": "No deadline — but evidence must exist at filing, not be promised",
        "what": "EB-1A: a major international award, or at least 3 of 10 criteria (publications, citations, judging, leading roles, high salary, media, original contributions…) plus a final-merits showing you are among the small percentage at the top. NIW: advanced degree or exceptional ability + a nationally important endeavor (research, health, technology, entrepreneurship).",
        "docs": [
          "Publications + citation record",
          "Independent expert letters",
          "Awards, grants, patents, media coverage",
          "Clear statement of proposed endeavor (NIW)"
        ],
        "advance": "An honest audit says the record meets the test today — not 'in two years'.",
        "watch": "Paying for vanity publications, fake citations, or purchased authorship destroys credibility and can be fraud."
      },
      {
        "t": "Form I-140 self-petition",
        "tag": "Petition",
        "clock": "Filing date = priority date; premium processing available for a fee",
        "what": "You file Form I-140 yourself with a petition letter mapping evidence to each legal element. No PERM, no employer, no job offer. Requests for Evidence (RFEs) are common and answerable if the record is real.",
        "docs": [
          "Form I-140 + ETA-9089 Appendix A and Final Determination not certified by DOL (NIW)",
          "Petition letter + exhibit index",
          "Expert letters (independent > collaborators)",
          "Degree / credential evidence"
        ],
        "advance": "I-140 approved — category and priority date locked, portable across employers.",
        "watch": "Approval of the petition is not status: you still need valid status (or departure) until the final step."
      },
      {
        "t": "Wait for priority date",
        "tag": "Queue",
        "clock": "EB-1 usually faster; EB-2 for India/China-born applicants can be years",
        "what": "Same Visa Bulletin mechanics as employer cases. Meanwhile keep your underlying status (F-1/OPT, H-1B, O-1…) valid, or plan consular processing from abroad.",
        "docs": [
          "Monthly Visa Bulletin check",
          "Maintain bridge status",
          "Keep building the record",
          "Address updates (AR-11)"
        ],
        "advance": "Date current on filing/final-action chart as applicable.",
        "watch": "Filing I-140 while on F-1 can complicate future F-1 visas/extensions that require nonimmigrant intent — sequence carefully."
      },
      {
        "t": "Adjustment or consular processing",
        "tag": "Final door",
        "clock": "I-485 when eligible; EAD/AP available with it",
        "what": "Identical final door to other EB routes: I-485 + medical + biometrics in the U.S., or DS-260 + consular interview abroad. Spouse and unmarried children under 21 derive with you.",
        "docs": [
          "Form I-485 + I-693 medical",
          "Birth/marriage certificates",
          "Status history",
          "Optional I-765 / I-131"
        ],
        "advance": "Approval = 10-year permanent residence for you and derivatives.",
        "watch": "You must still intend to continue the endeavor/field — a complete career pivot before approval can draw scrutiny."
      }
    ]
  },
  {
    "id": "investor",
    "name": "Investor: EB-5",
    "short": "EB-5 investor",
    "color": "#946b00",
    "who": "Investors & their families",
    "sponsor": "Your capital",
    "queue": "Yes — set-asides (rural/high-unemployment/infrastructure) vs unreserved",
    "conditional": "Yes — 2 years, then I-829",
    "driver": "Petition adjudication + visa availability by country/category",
    "summary": "Through Dec 31, 2026, invest at least $800,000 in a targeted employment area or infrastructure project, or $1,050,000 elsewhere. USCIS has announced that petitions filed on or after Jan 1, 2027 need at least $937,500 or $1,250,000. The money must go into a new U.S. commercial enterprise creating 10 full-time jobs. Direct investment you run yourself, or a regional-center project you fund passively. Spouse and unmarried children under 21 included.",
    "lane": [
      "Capital + lawful source",
      "Invest → I-526 / I-526E",
      "Visa availability",
      "I-485 or consular",
      "Conditional card → I-829"
    ],
    "branches": [
      [
        "dv",
        "No capital requirement: DV lottery if your birth country qualifies"
      ],
      [
        "selfpetition",
        "Founder with acclaim? EB-1A/NIW costs evidence, not capital"
      ]
    ],
    "states": [
      {
        "t": "Choose structure & project",
        "tag": "Eligibility",
        "clock": "Regional Center Program authorized through Sep 30, 2027 — timing matters",
        "what": "Direct (standalone): you own/run the business, jobs on its payroll, Form I-526. Regional center: pooled project, up to 90% indirect jobs, Form I-526E. Set-aside categories reserve visas for rural (20%), high-unemployment (10%), and infrastructure (2%) projects, which can mean a shorter queue.",
        "docs": [
          "Project offering documents (read all of them)",
          "Regional center designation / I-956F filing",
          "Business plan + job-creation methodology",
          "Independent immigration + securities counsel"
        ],
        "advance": "Project chosen with eyes open: capital is at risk by law — guaranteed returns are a red flag.",
        "watch": "EB-5 history includes fraud and failed projects. The green card and the money are both at risk; due diligence is the job."
      },
      {
        "t": "Prove lawful source of funds",
        "tag": "Paperwork gate",
        "clock": "Assemble before investing; paper trail can span years",
        "what": "Every dollar must be traced to a lawful source: earnings, business sale, property, gift, or loan (with rules). Bank records, tax returns, and transaction chains must connect source → your account → the enterprise.",
        "docs": [
          "Tax returns + income records",
          "Bank statements showing the path of funds",
          "Sale/gift/loan documentation",
          "Currency-exchange and transfer records"
        ],
        "advance": "A complete, documented chain an officer can follow without guessing.",
        "watch": "Thin source-of-funds evidence is the most common reason strong projects still get denied."
      },
      {
        "t": "Invest + file I-526 / I-526E",
        "tag": "Petition",
        "clock": "Investment must be committed and at risk. Through Dec 31, 2026 the minimums are $800,000 or $1,050,000; petitions filed on or after Jan 1, 2027 use $937,500 or $1,250,000",
        "what": "Capital goes into the new commercial enterprise and the petition is filed. If you are lawfully in the U.S. and a visa is available, Form I-485 can be filed concurrently — bringing work/travel permits while the petition pends. This concurrent-filing feature makes EB-5 popular with students already in status.",
        "docs": [
          "Form I-526 (direct) or I-526E (regional center)",
          "Proof of investment / escrow release",
          "Source-of-funds package",
          "Optional concurrent I-485 + I-765 + I-131"
        ],
        "advance": "Petition approved and visa number available.",
        "watch": "Concurrent I-485 requires lawful status at filing. Entering as a tourist with preconceived intent to adjust can create misrepresentation issues."
      },
      {
        "t": "Conditional residence",
        "tag": "Final door",
        "clock": "2-year conditional card for investor + derivatives",
        "what": "I-485 approval in the U.S., or immigrant visa + entry from abroad. You are a full permanent resident — work, travel, sponsor relatives — but the card is conditional on the investment actually creating the jobs.",
        "docs": [
          "Form I-485 or DS-260 consular packet",
          "Medical exam",
          "Civil documents",
          "Investment records kept current"
        ],
        "advance": "Conditional green card issued; the 2-year clock starts.",
        "watch": "Keep the enterprise and jobs alive through the conditional period — that evidence is your I-829."
      },
      {
        "t": "Remove conditions (Form I-829)",
        "tag": "After the card",
        "clock": "File in the 90 days before the 2nd anniversary of conditional residence",
        "what": "Prove the capital stayed invested and 10 full-time jobs were created (or will be within a reasonable time). Approval removes conditions → 10-year card. Denial terminates status.",
        "docs": [
          "Form I-829 + fee",
          "Job-creation evidence (payroll / economic report)",
          "Sustained-investment records",
          "Tax returns of the enterprise"
        ],
        "advance": "Conditions removed — full permanent residence, capital return governed by project terms.",
        "watch": "Project failure can mean losing both money and status. There is no government refund."
      }
    ]
  },
  {
    "id": "asylum",
    "name": "Asylum & refugee protection",
    "short": "Asylum",
    "color": "#a33327",
    "who": "People fearing persecution",
    "sponsor": "None — protection-based",
    "queue": "No visa cap; court/office backlog instead",
    "conditional": "No — 10-year card after adjustment",
    "driver": "Interview/court scheduling; then 1-year wait after grant",
    "summary": "Asylum protects people unable or unwilling to return home because of persecution or a well-founded fear of it on account of race, religion, nationality, membership in a particular social group, or political opinion. It is not a general hardship or economic visa, credibility is everything, and the one-year filing deadline is unforgiving. Refugees are processed abroad and admitted already protected.",
    "lane": [
      "Fear of persecution",
      "I-589 within 1 year",
      "Interview / immigration court",
      "Grant → wait 1 year → I-485",
      "Green card"
    ],
    "branches": [
      [
        "humanitarian",
        "Victim of crime/trafficking or abuse? U/T/VAWA may fit better"
      ]
    ],
    "states": [
      {
        "t": "Assess the claim honestly",
        "tag": "Eligibility",
        "clock": "Clock already running: generally file within 1 year of last arrival",
        "what": "Map facts to the five protected grounds and to country conditions. Changed or extraordinary circumstances can excuse a late filing only if you then file within a reasonable time. Withholding of removal and Convention Against Torture protection have no one-year deadline but no green-card path.",
        "docs": [
          "Personal declaration (detailed, consistent)",
          "Country-condition reports",
          "Evidence of harm/threats if available",
          "Identity + arrival documents (I-94)"
        ],
        "advance": "A credible, ground-linked claim prepared with counsel or a reputable legal-aid org.",
        "watch": "Filing a frivolous asylum claim permanently bars almost all immigration benefits. Never invent facts."
      },
      {
        "t": "File Form I-589",
        "tag": "Petition",
        "clock": "Within 1 year of last arrival (narrow exceptions) — keep proof of the filing date",
        "what": "Affirmative: file with USCIS if not in removal proceedings. Defensive: file with the immigration court if you are. Spouse and unmarried children under 21 in the U.S. can be included as derivatives.",
        "docs": [
          "Form I-589 (English, complete)",
          "Declaration + supporting evidence",
          "Identity / arrival proof",
          "Translations with certificates"
        ],
        "advance": "Receipt notice + biometrics; case pending and you may remain while it is decided.",
        "watch": "Form I-589 has no USCIS filing fee, but the principal applicant currently owes a separate asylum application fee when filing and an annual asylum fee while the case stays pending. Amounts change — check the current USCIS fee schedule and I-589 instructions before filing."
      },
      {
        "t": "Work permit while pending",
        "tag": "Bridge benefit",
        "clock": "Apply for EAD 150 days after filing; cannot be issued before 180 days (clock rules apply)",
        "what": "Pending asylum applicants can get an Employment Authorization Document under category (c)(8). Applicant-caused delays stop the clock. A grant makes you work-authorized immediately, EAD or not.",
        "docs": [
          "Form I-765 category (c)(8)",
          "I-589 receipt notice",
          "Biometrics completed",
          "Track clock-stop events"
        ],
        "advance": "EAD in hand → lawful work while the case pends.",
        "watch": "Working without authorization can hurt credibility and other relief — wait for the EAD."
      },
      {
        "t": "Interview or court hearing",
        "tag": "Decision",
        "clock": "Backlogs can mean years; expedite requests are narrow",
        "what": "An asylum officer interviews you (affirmative) or an immigration judge hears the case (defensive). Outcomes: grant, referral to court, or denial with appeal rights. Refugees skip this state — they were vetted and admitted from abroad.",
        "docs": [
          "Updated declaration + evidence packet",
          "Country reports (current)",
          "Witnesses / expert if needed",
          "Interpreter where required"
        ],
        "advance": "Asylum granted → asylee status, work authorization, derivative family protections.",
        "watch": "Inconsistencies between the I-589, border statements, and testimony are the most common reason genuine claims fail."
      },
      {
        "t": "One year as an asylee → green card",
        "tag": "Final door",
        "clock": "Apply for residence after 1 year of physical presence following the grant (refugees: 1 year after admission, and must apply)",
        "what": "File Form I-485 as an asylee/refugee. No visa queue. You must still meet the refugee definition, not be firmly resettled elsewhere, and be admissible. Each derivative files their own I-485. Spouse/children abroad: Form I-730 within 2 years of grant.",
        "docs": [
          "Form I-485 per family member",
          "Asylum grant / refugee admission proof",
          "Medical exam (I-693)",
          "Form I-730 for family abroad (2-year clock)"
        ],
        "advance": "Approval = 10-year permanent residence; residence date is backdated one year for asylees.",
        "watch": "Traveling back to the country you fled, or using its passport, can undermine or terminate asylee status — get advice first."
      }
    ]
  },
  {
    "id": "dv",
    "name": "Diversity Visa lottery",
    "short": "DV lottery",
    "color": "#0e7c86",
    "who": "Natives of low-immigration countries",
    "sponsor": "None — random selection",
    "queue": "55,000 visas/year; rank number controls timing",
    "conditional": "No — 10-year card",
    "driver": "Luck, then rank number + processing speed before Sep 30",
    "summary": "Up to 55,000 immigrant visas a year for people born in countries with low U.S. immigration rates, allocated by random drawing. Registration currently costs $1, and the State Department announces each year's window and result date — do not assume October–November. Selection is only permission to apply, and everything must finish by September 30 of the program year.",
    "lane": [
      "Eligible birth country",
      "$1 entry in the announced window",
      "Selected? Rank number queue",
      "DS-260 or I-485 + interview",
      "Green card"
    ],
    "branches": [
      [
        "student",
        "Students: enter every year you are eligible — the official registration fee is $1, and entering does not by itself end F-1"
      ],
      [
        "investor",
        "Not eligible by birth? EB-5 has no country-of-birth lottery"
      ]
    ],
    "states": [
      {
        "t": "Check eligibility",
        "tag": "Eligibility",
        "clock": "Country list changes yearly — check the current instructions",
        "what": "Born in an eligible country (chargeability can sometimes use a spouse's or parent's birth country) AND high-school education or equivalent, or 2 years of qualifying work experience in the past 5 years. Citizenship/residence does not substitute for birth country.",
        "docs": [
          "Birth country vs current eligible list",
          "Education records",
          "Work-experience evidence if using that prong",
          "Spouse/children details for the entry"
        ],
        "advance": "Eligible on both prongs → ready to enter when the window opens.",
        "watch": "Listing a spouse/children incorrectly on the entry — or omitting them — is a classic disqualifier at interview."
      },
      {
        "t": "Enter during the window",
        "tag": "Lottery",
        "clock": "The State Department sets each year's window · one entry per person, duplicates disqualify all",
        "what": "Submit the electronic entry only at the official State Department site. Pay the $1 registration fee, upload a compliant photo, and provide a valid passport number plus a scan of the biographic and signature page unless a narrow exemption applies. Save the confirmation number — it is the only way to check results; the government will not email you that you won.",
        "docs": [
          "Official entry form (dvprogram.state.gov)",
          "Compliant digital photo",
          "Valid passport number and biographic-page scan, unless exempt",
          "Confirmation number saved safely",
          "Exact biographic data"
        ],
        "advance": "Entry accepted with confirmation number in hand.",
        "watch": "Scam sites charge more than the official $1 fee and harvest data. Register only on the .gov site, and confirm the current fee there."
      },
      {
        "t": "Selection + rank number",
        "tag": "Queue",
        "clock": "Results on the date in that year's instructions; visas issued Oct 1 – Sep 30 of the program year",
        "what": "More people are selected than visas exist. Your rank/case number and region determine when (if ever) you can be scheduled. Low numbers move early; high numbers may never become current.",
        "docs": [
          "Entrant Status Check with confirmation number",
          "DS-260 filed promptly if selected",
          "Civil documents gathered early",
          "Medical + interview preparation"
        ],
        "advance": "Rank number current in the Visa Bulletin → interview scheduled.",
        "watch": "Selection expires September 30. No extensions, no carryover — speed after selection is everything."
      },
      {
        "t": "Interview & issuance",
        "tag": "Final door",
        "clock": "Visa must be issued (or I-485 approved) by Sep 30 of the program year",
        "what": "Consular route: DS-260, documents, medical, interview, immigrant visa, enter the U.S. as a resident. Already lawfully in the U.S.: adjustment via Form I-485 may be possible if timing allows completion before Sep 30.",
        "docs": [
          "DS-260 or Form I-485",
          "Education/work proof",
          "Medical exam + civil documents",
          "Diversity visa fee at interview"
        ],
        "advance": "Visa issued / adjustment approved → permanent residence on entry/approval.",
        "watch": "Inadmissibility (health, criminal, prior violations, public-charge) applies in full — selection waives nothing."
      }
    ]
  },
  {
    "id": "humanitarian",
    "name": "Humanitarian & special categories",
    "short": "VAWA / T / U / SIJS / EB-4",
    "color": "#5b5bd6",
    "who": "Abuse, crime & trafficking victims; special immigrants",
    "sponsor": "Often yourself — no abuser/employer cooperation",
    "queue": "Varies; U visa has a long capped queue",
    "conditional": "Generally no",
    "driver": "Certification/petition backlogs, then adjustment rules per category",
    "summary": "Circumstance-based routes Congress created for people the main categories fail: VAWA self-petitions for abused spouses/children/parents, T status for trafficking victims, U status for crime victims who assist law enforcement, Special Immigrant Juvenile Status for abused/neglected/abandoned children, and EB-4 special immigrants (certain religious workers, translators, and others). Non-minister religious-worker EB-4 is currently authorized only through March 19, 2027, unless Congress extends it; ministers are not on that sunset.",
    "lane": [
      "Qualifying circumstance",
      "I-360 / I-914 / I-918 petition",
      "Status or queue wait",
      "I-485 adjustment",
      "Green card"
    ],
    "branches": [
      [
        "asylum",
        "Fear of persecution abroad? Asylum is the protection route"
      ],
      [
        "marriage",
        "Safe marriage to a citizen? Standard marriage route is faster"
      ]
    ],
    "states": [
      {
        "t": "Identify the category",
        "tag": "Eligibility",
        "clock": "Some clocks are strict (e.g., SIJS generally before 21; U certification validity)",
        "what": "VAWA: abuse by a citizen/resident spouse, parent, or adult child. T: trafficking victim present on account of trafficking, cooperating as required. U: victim of a qualifying crime, suffered substantial abuse, helpful to law enforcement. SIJS: child with a state-court order finding abuse/neglect/abandonment and that return is not in their best interest. EB-4: defined special-immigrant classes.",
        "docs": [
          "Evidence of abuse / crime / trafficking",
          "Police, court, medical records if safe to get",
          "State-court order (SIJS)",
          "Identity + status documents"
        ],
        "advance": "Category identified with a legal-aid or immigration attorney — these cases are evidence-sensitive.",
        "watch": "You do not need the abuser's permission or knowledge for VAWA. Safety planning comes before paperwork."
      },
      {
        "t": "File the petition",
        "tag": "Petition",
        "clock": "U visa: 10,000/year cap creates a multi-year queue with waitlist protections",
        "what": "VAWA/SIJS/EB-4: Form I-360. T: Form I-914. U: Form I-918 plus law-enforcement certification (Supplement B). Many categories bring work authorization and protection from removal while pending or waitlisted.",
        "docs": [
          "Form I-360 / I-914 / I-918 as applicable",
          "Law-enforcement certification (U)",
          "Personal declaration + corroboration",
          "Fee waiver request if eligible"
        ],
        "advance": "Approved petition or granted T/U status; queue position where capped.",
        "watch": "U certification is discretionary — agencies can refuse. Document every request and response."
      },
      {
        "t": "Hold status / wait",
        "tag": "Queue",
        "clock": "T/U status typically 4 years; adjustment after 3 years (T: sometimes earlier if investigation complete)",
        "what": "Maintain status, keep cooperating where required, and avoid conduct that revokes protection. VAWA and SIJS cases wait for visa availability in their categories before adjusting.",
        "docs": [
          "Status extension filings on time",
          "Continued cooperation records (U/T)",
          "Address updates",
          "Work permit renewals"
        ],
        "advance": "Adjustment eligibility window opens (time-in-status + visa available).",
        "watch": "Travel abroad on T/U status is restricted and can abandon the case — advice first, always."
      },
      {
        "t": "Adjust to permanent residence",
        "tag": "Final door",
        "clock": "File Form I-485 when your category's window opens",
        "what": "Each category has its own adjustment statute and admissibility waivers — often more forgiving than standard routes, because Congress designed them that way. Derivatives may adjust too.",
        "docs": [
          "Form I-485 + category evidence",
          "Medical exam (I-693)",
          "Continued-eligibility proof",
          "Waiver requests if needed"
        ],
        "advance": "Approval = permanent residence, independent of abuser, employer, or sponsor.",
        "watch": "Deadlines after status expires are unforgiving — calendar the adjustment window the day status is granted."
      }
    ]
  },
  {
    "id": "statutory",
    "name": "Refugees & other statutory routes",
    "short": "Refugee / special laws",
    "color": "#6b7c2e",
    "who": "Refugees; specific nationality/history-based classes",
    "sponsor": "None — statute-based",
    "queue": "Usually none; eligibility is the gate",
    "conditional": "No — 10-year card",
    "driver": "Proving you fit the specific statute",
    "summary": "Narrow doors Congress wrote for specific people: refugees admitted from abroad (must apply for residence after 1 year), Cuban Adjustment Act, NACARA (certain Nicaraguans, Cubans, Salvadorans, Guatemalans, and former Soviet-bloc nationals), HRIFA (certain Haitians), registry (continuous residence since before Jan 1, 1972), widow(er)s of citizens, and Amerasian and other legacy classes. If one fits, it can be the simplest route of all — if not, it does not exist for you.",
    "lane": [
      "Refugee admission / specific class",
      "Statute-specific filing",
      "Usually no queue",
      "I-485 adjustment",
      "Green card"
    ],
    "branches": [
      [
        "asylum",
        "Fear persecution but not admitted as a refugee? Asylum"
      ],
      [
        "humanitarian",
        "Abuse/crime/trafficking? VAWA / T / U / SIJS"
      ]
    ],
    "states": [
      {
        "t": "Refugee admission (processed abroad)",
        "tag": "Eligibility",
        "clock": "Must apply for a green card 1 year after admission — for refugees it is required, not optional",
        "what": "Unlike asylum, refugee status is granted before arrival through overseas processing and vetting. You enter already protected, work-authorized, with resettlement support. Family abroad may follow through Form I-730 (generally within 2 years).",
        "docs": [
          "Refugee admission documents / I-94",
          "Form I-730 for spouse/children abroad",
          "Identity + travel documents",
          "Resettlement agency records"
        ],
        "advance": "One year of physical presence in the U.S. after admission.",
        "watch": "Refugee admissions levels and processing are set by annual presidential determination and policy — availability varies sharply by year and nationality."
      },
      {
        "t": "Check the special statutes",
        "tag": "Eligibility",
        "clock": "Each statute has its own presence/class dates — some are effectively closed to new arrivals",
        "what": "Cuban Adjustment: Cuban nationals/natives inspected, admitted, or paroled and physically present 1 year. NACARA/HRIFA: defined nationality + presence/application-date classes from the 1990s. Registry: continuous residence since before Jan 1, 1972 with good moral character. Widow(er): married to a citizen at their death, generally file I-360 within 2 years (exceptions if already in process).",
        "docs": [
          "Proof of nationality / class membership",
          "Presence records covering the statutory period",
          "Marriage + death certificates (widow(er))",
          "Entry/parole documents"
        ],
        "advance": "Facts squarely inside one statute's class definition.",
        "watch": "These classes are date-frozen by design. Similar hardship outside the class does not qualify — counsel can confirm in one consult."
      },
      {
        "t": "File the statute-specific petition / I-485",
        "tag": "Petition",
        "clock": "Widow(er) I-360 generally within 2 years of the citizen spouse's death",
        "what": "Most of these routes go straight to Form I-485 adjustment under their statute (refugees included, with no I-485 fee for refugees); widow(er)s file Form I-360 first. No employer, no sponsor, usually no queue.",
        "docs": [
          "Form I-485 (or I-360 for widow(er)s)",
          "Class-membership evidence",
          "Medical exam (I-693)",
          "Civil documents + translations"
        ],
        "advance": "Filing accepted; biometrics and background checks run.",
        "watch": "Admissibility still applies, though some statutes waive specific grounds — know which before filing."
      },
      {
        "t": "Adjustment approval",
        "tag": "Final door",
        "clock": "No visa-number wait in most of these classes",
        "what": "Approval grants 10-year permanent residence. For refugees the residence date is the admission date; for asylees it is backdated one year — which speeds the later citizenship clock.",
        "docs": [
          "Approval notice",
          "Green card by mail",
          "Update Social Security record",
          "Calendar naturalization eligibility"
        ],
        "advance": "Lawful permanent resident — same rights and duties as every other route's finish line.",
        "watch": "Keep proof of the statutory basis; it matters if status is ever questioned at naturalization."
      }
    ]
  }
] as Route[];

export function routeById(id: string): Route {
  return ROUTES.find((r) => r.id === id) ?? ROUTES[0];
}
