import type { FinderQuestion } from "./types";

export const QUESTIONS: FinderQuestion[] = [
  {
    "q": "Where are you starting from?",
    "opts": [
      [
        "F-1 student in the U.S.",
        {
          "student": 3,
          "dv": 1
        }
      ],
      [
        "Working in the U.S. on a visa",
        {
          "student": 2,
          "selfpetition": 1
        }
      ],
      [
        "Outside the U.S.",
        {
          "family": 1,
          "investor": 1,
          "dv": 1,
          "marriage": 1
        }
      ],
      [
        "In the U.S. without status / unsure",
        {
          "humanitarian": 1,
          "asylum": 1
        }
      ]
    ]
  },
  {
    "q": "Is there a U.S. citizen or resident in your life?",
    "opts": [
      [
        "Spouse / fiancé(e) is a citizen",
        {
          "marriage": 4
        }
      ],
      [
        "Spouse is a green-card holder",
        {
          "family": 3,
          "marriage": 2
        }
      ],
      [
        "Parent / adult child / sibling is a citizen",
        {
          "family": 3
        }
      ],
      [
        "No close U.S. relative",
        {}
      ]
    ]
  },
  {
    "q": "What could an employer or your record support?",
    "opts": [
      [
        "Employer would sponsor me",
        {
          "student": 3
        }
      ],
      [
        "Strong publications / citations / acclaim",
        {
          "selfpetition": 4
        }
      ],
      [
        "Advanced degree + nationally important work",
        {
          "selfpetition": 3
        }
      ],
      [
        "Neither yet",
        {}
      ]
    ]
  },
  {
    "q": "Could you invest in a U.S. business?",
    "opts": [
      [
        "Yes — I can meet the current EB-5 minimum",
        {
          "investor": 4
        }
      ],
      [
        "Maybe, with partners/family help",
        {
          "investor": 2
        }
      ],
      [
        "No",
        {}
      ]
    ]
  },
  {
    "q": "Do you fear persecution if you return home?",
    "opts": [
      [
        "Yes — tied to race, religion, politics, group…",
        {
          "asylum": 4
        }
      ],
      [
        "I was harmed by crime, trafficking, or abuse",
        {
          "humanitarian": 4
        }
      ],
      [
        "No",
        {}
      ]
    ]
  },
  {
    "q": "Were you born in a low-immigration country?",
    "opts": [
      [
        "Likely yes (not India/China/Mexico/Philippines etc.)",
        {
          "dv": 3
        }
      ],
      [
        "No / not sure",
        {}
      ]
    ]
  },
  {
    "q": "Were you admitted as a refugee, or might a special law fit you?",
    "opts": [
      [
        "Yes — refugee admission, Cuban Adjustment, a citizen’s widow(er), or another special statute",
        {
          "statutory": 4
        }
      ],
      [
        "No / not sure",
        {}
      ]
    ]
  }
];
