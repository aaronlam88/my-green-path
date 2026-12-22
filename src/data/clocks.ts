import type { ClockItem, RouteId } from "./types";

export const CLOCKS: ClockItem[] = [
  [
    "1 year",
    "Asylum filing deadline",
    "From your last arrival in the U.S. to file Form I-589, with narrow changed/extraordinary-circumstance exceptions."
  ],
  [
    "90 days",
    "K-1 marriage deadline",
    "After entering on a fiancé(e) visa, marry the petitioner within 90 days or the route closes."
  ],
  [
    "90 days",
    "Conditional-card window",
    "I-751 (marriage) and I-829 (EB-5) must be filed in the 90 days before the 2-year card expires."
  ],
  [
    "Sep 30",
    "Diversity Visa expiry",
    "Selection, visa issuance, or adjustment must complete by September 30 of the program year. No carryover."
  ],
  [
    "90 / 150 days",
    "OPT unemployment budget",
    "90 days on post-completion OPT; 150 total across OPT + STEM OPT. Exceeding it can end F-1 status."
  ],
  [
    "March",
    "H-1B registration",
    "Cap-subject employers register in a short March window for an October 1 start. Miss it, wait a year."
  ],
  [
    "60 days",
    "F-1 grace period",
    "After program/OPT completion to depart, transfer, or change status — you cannot work in the grace period."
  ],
  [
    "2 years",
    "Asylee family petition",
    "Form I-730 for spouse/children abroad generally within 2 years of the asylum grant."
  ],
  [
    "Jan 1, 2027",
    "EB-5 amount adjustment",
    "Statutory inflation adjustment to the $800k/$1.05M minimums for petitions filed on/after this date — verify current figures."
  ]
];

export const CLOCK_ROUTES: RouteId[] = [
  "asylum","marriage","marriage","dv","student","student","student","asylum","investor",
];
