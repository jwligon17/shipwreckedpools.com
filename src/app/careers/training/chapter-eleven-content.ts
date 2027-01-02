import type { LessonCard } from "./chapter-one-lesson";

// Public practice examples only. The official question bank stays private.
export const chapterElevenCards: LessonCard[] = [
  {
    "kicker": "Water care",
    "title": "Clear water isn't always safe.",
    "takeaway": "A pool can look great and still have unsafe chemistry.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Real Shipwrecked pool after service",
    "visual": "finish",
    "steps": [
      {
        "title": "Clean",
        "text": "Remove leaves, dirt and algae using approved cleaning steps."
      },
      {
        "title": "Sanitized",
        "text": "The correct sanitizer level helps kill germs. You cannot see most germs."
      },
      {
        "title": "Balanced",
        "text": "The right combination of readings helps protect the pool surface and equipment. Test and record actual readings before deciding what the water needs."
      }
    ],
    "check": {
      "prompt": "A pool looks crystal clear. Can you skip the water test?",
      "choices": [
        "Yes, if it looks blue.",
        "No. Clear water does not prove safe chemistry.",
        "Yes, if the pump is on."
      ],
      "correct": 1,
      "why": "Clear water is only one clue. You still need actual water readings."
    },
    "diagram": {
      "kind": "parts",
      "title": "Three things a pool needs",
      "items": [
        {
          "label": "Clean",
          "description": "Remove visible dirt."
        },
        {
          "label": "Sanitized",
          "description": "Control germs with the right sanitizer."
        },
        {
          "label": "Balanced",
          "description": "Protect surfaces and equipment."
        }
      ]
    },
    "photoReference": {
      "label": "See an actual pool water test kit",
      "url": "https://taylortechnologies.com/products/complete%E2%84%A2-kit-for-chlorine-ph-alkalinity-hardness-cya-salt-fas-dpd-high-range-75-oz-bottles"
    }
  },
  {
    "kicker": "Chlorine",
    "title": "Free chlorine does the cleaning you can't see.",
    "takeaway": "FC is chlorine available to help kill germs.",
    "photo": "/images/services/algae-removal.png",
    "photoAlt": "Pool algae removal service photo",
    "visual": "finish",
    "steps": [
      {
        "title": "FC — Free chlorine",
        "text": "The part available to sanitize. Sunlight, swimmers, algae and dirt can use it up."
      },
      {
        "title": "CC — Combined chlorine",
        "text": "Chlorine that has reacted with substances in the water. A strong chlorine smell can be a sign of combined chlorine, not proof of enough FC."
      },
      {
        "title": "TC — Total chlorine",
        "text": "Free plus combined chlorine. Example: TC 4 ppm and FC 3 ppm means CC 1 ppm. Use your actual kit and account requirements."
      }
    ],
    "check": {
      "prompt": "Which reading tells you how much chlorine is available to sanitize?",
      "choices": [
        "Free chlorine (FC).",
        "Total alkalinity (TA).",
        "Calcium hardness (CH)."
      ],
      "correct": 0,
      "why": "FC is the available sanitizer reading. Total chlorine alone does not tell you how much is free."
    },
    "diagram": {
      "kind": "parts",
      "title": "Tap the chlorine readings",
      "items": [
        {
          "label": "FC",
          "description": "Available chlorine."
        },
        {
          "label": "CC",
          "description": "Combined chlorine."
        },
        {
          "label": "TC",
          "description": "FC plus CC."
        }
      ]
    },
    "photoReference": {
      "label": "Chlorine and pH guidance from CDC",
      "url": "https://www.cdc.gov/healthy-swimming/about/home-pool-and-hot-tub-water-treatment-and-testing.html"
    }
  },
  {
    "kicker": "pH",
    "title": "pH tells you how acidic the water is.",
    "takeaway": "pH is a big part of keeping swimmers comfortable and chlorine effective.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Real Shipwrecked pool after service",
    "visual": "finish",
    "steps": [
      {
        "title": "Low pH",
        "text": "More acidic. Can irritate swimmers and damage some surfaces or equipment."
      },
      {
        "title": "High pH",
        "text": "Less acidic, more basic. Can make chlorine less effective and contribute to scale."
      },
      {
        "title": "Know the target",
        "text": "Compare against the approved pool or spa range. pH is not ppm. Don't guess or add chemicals without the approved dosing process."
      }
    ],
    "check": {
      "prompt": "What can happen when pH is too high?",
      "choices": [
        "Chlorine can become less effective.",
        "The water is always safe.",
        "All calcium disappears."
      ],
      "correct": 0,
      "why": "Higher pH can reduce chlorine's germ-killing effectiveness. Both too high and too low matter."
    },
    "diagram": {
      "kind": "steps",
      "title": "Tap the pH scale",
      "items": [
        {
          "label": "Low pH",
          "description": "More acidic; potential damage or irritation."
        },
        {
          "label": "In range",
          "description": "Compare with the account's approved range."
        },
        {
          "label": "High pH",
          "description": "Less acidic; weaker chlorine action and possible scale."
        }
      ]
    }
  },
  {
    "kicker": "Total alkalinity",
    "title": "Think of alkalinity as a shock absorber.",
    "takeaway": "TA helps keep pH from swinging up and down.",
    "photo": "/images/proof-pool-comparison-2.png",
    "photoAlt": "Real pool service comparison photo",
    "visual": "finish",
    "steps": [
      {
        "title": "What it does",
        "text": "Total alkalinity measures the water's ability to resist changes in pH."
      },
      {
        "title": "Too low",
        "text": "pH may change quickly. Too high can make pH harder to manage and may contribute to scaling depending on the other readings."
      },
      {
        "title": "Not the same as pH",
        "text": "A pH reading can look fine while the TA is off. Measure both; follow the approved instructions."
      }
    ],
    "check": {
      "prompt": "What does total alkalinity help control?",
      "choices": [
        "The pool's water level.",
        "Changes in pH.",
        "The motor's RPM."
      ],
      "correct": 1,
      "why": "Alkalinity helps buffer pH changes. It is not a replacement for measuring pH."
    },
    "diagram": {
      "kind": "parts",
      "title": "Tap the relationship",
      "items": [
        {
          "label": "pH",
          "description": "How acidic or basic the water is now."
        },
        {
          "label": "TA",
          "description": "How easily pH can change."
        },
        {
          "label": "Both",
          "description": "Test them separately."
        }
      ]
    }
  },
  {
    "kicker": "Calcium hardness",
    "title": "Calcium is a mineral in the water.",
    "takeaway": "CH tells you how much dissolved calcium is present.",
    "photo": "/images/acid-wash-proof-before.png",
    "photoAlt": "Real pool before surface treatment",
    "visual": "finish",
    "steps": [
      {
        "title": "Low calcium",
        "text": "Depending on pH, alkalinity and the other readings, water may pull calcium from plaster or other cement-based finishes."
      },
      {
        "title": "High calcium",
        "text": "Along with other conditions, extra calcium can form hard white scale on surfaces or equipment."
      },
      {
        "title": "Check the whole picture",
        "text": "Pool finish matters. Don't diagnose every white deposit as calcium or treat it based on one reading. Report actual CH and what you see."
      }
    ],
    "check": {
      "prompt": "Which reading tells you how much dissolved calcium is in the water?",
      "choices": [
        "FC.",
        "CYA.",
        "Calcium hardness (CH)."
      ],
      "correct": 2,
      "why": "Calcium hardness measures calcium, not chlorine or stabilizer. Other readings also affect scale."
    },
    "diagram": {
      "kind": "parts",
      "title": "Tap the calcium clues",
      "items": [
        {
          "label": "Low CH",
          "description": "May contribute to damage to cement-based finishes."
        },
        {
          "label": "High CH",
          "description": "May contribute to scale."
        },
        {
          "label": "Balance",
          "description": "Other water readings and surface type matter."
        }
      ]
    }
  },
  {
    "kicker": "Stabilizer",
    "title": "CYA is like sunscreen for chlorine.",
    "takeaway": "Cyanuric acid helps protect chlorine from sunlight outdoors.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Real Shipwrecked pool after service",
    "visual": "finish",
    "steps": [
      {
        "title": "Too little",
        "text": "Sunlight can use up chlorine faster in an outdoor pool."
      },
      {
        "title": "Too much",
        "text": "CYA can slow chlorine's germ-killing action. The sanitizer target depends on the CYA and the account's rules."
      },
      {
        "title": "Know which pool",
        "text": "Some chlorine products add CYA over time. Do not add stabilizer by habit. Follow account rules; CDC recommends no CYA in hot tubs. Indoor and commercial pools may have specific restrictions."
      }
    ],
    "check": {
      "prompt": "Why is too much CYA a problem?",
      "choices": [
        "It can slow chlorine's ability to kill germs.",
        "It turns the pump off.",
        "It always lowers calcium to zero."
      ],
      "correct": 0,
      "why": "CYA can protect chlorine from the sun, but too much can reduce how quickly it sanitizes."
    },
    "diagram": {
      "kind": "parts",
      "title": "Tap the stabilizer effects",
      "items": [
        {
          "label": "Sun",
          "description": "Breaks down unstabilized chlorine faster outdoors."
        },
        {
          "label": "CYA",
          "description": "Helps shield chlorine."
        },
        {
          "label": "Too much",
          "description": "Can slow disinfection; check the correct account range."
        }
      ]
    }
  },
  {
    "kicker": "Salt, bromine and units",
    "title": "Know what the numbers mean.",
    "takeaway": "Salt is not the same thing as chlorine.",
    "photo": "/images/pump-proof-photo.png",
    "photoAlt": "Real pool equipment and plumbing",
    "visual": "finish",
    "steps": [
      {
        "title": "Saltwater",
        "text": "A salt cell helps turn dissolved salt into chlorine. You still test FC and the other required readings."
      },
      {
        "title": "Bromine",
        "text": "Another sanitizer used in some pools or spas. Know which system the account uses and use its own approved test and target."
      },
      {
        "title": "PPM",
        "text": "Parts per million is a unit for small amounts of a substance in water. Chlorine, salt, TA, CH and CYA may use ppm; pH uses its own scale."
      }
    ],
    "check": {
      "prompt": "A saltwater pool uses a salt cell. Which statement is true?",
      "choices": [
        "Salt replaces chlorine testing.",
        "You still test the chlorine.",
        "Salt and chlorine ppm mean the same thing."
      ],
      "correct": 1,
      "why": "Salt cells produce chlorine; measuring salt is not the same as measuring sanitizer."
    },
    "diagram": {
      "kind": "parts",
      "title": "Tap the water-care measurements",
      "items": [
        {
          "label": "Salt",
          "description": "Dissolved salt; the cell uses it."
        },
        {
          "label": "FC / Bromine",
          "description": "Sanitizer measurements; use the assigned system."
        },
        {
          "label": "pH",
          "description": "A separate scale, not ppm."
        }
      ]
    },
    "photoReference": {
      "label": "See a pool and salt water testing kit",
      "url": "https://taylortechnologies.com/products/complete%E2%84%A2-kit-for-chlorine-ph-alkalinity-hardness-cya-salt-fas-dpd-high-range-75-oz-bottles"
    }
  },
  {
    "kicker": "Water balance",
    "title": "The readings work as a team.",
    "takeaway": "One good number does not mean the whole pool is balanced.",
    "photo": "/images/pump-proof-photo.png",
    "photoAlt": "Real pool equipment and plumbing",
    "visual": "finish",
    "steps": [
      {
        "title": "Temperature matters",
        "text": "Warmer or colder water can affect sanitizer demand and the tendency to make scale or pull calcium from surfaces."
      },
      {
        "title": "The balance score",
        "text": "A tool called LSI (Langelier Saturation Index) combines pH, calcium hardness, corrected alkalinity, temperature and dissolved solids; CYA affects the alkalinity correction."
      },
      {
        "title": "What it means",
        "text": "Negative tends toward dissolving calcium carbonate, positive tends toward scale. Use the approved calculator and targets later in training. LSI does not tell you whether the water is safe to swim in."
      }
    ],
    "check": {
      "prompt": "What does a good LSI score tell you?",
      "choices": [
        "The water definitely has enough sanitizer.",
        "The pool has no germs.",
        "The water is closer to calcium balance; you still need sanitizer and pH tests."
      ],
      "correct": 2,
      "why": "LSI helps predict calcium balance. It does not measure germs or certify safe water."
    },
    "diagram": {
      "kind": "parts",
      "title": "Tap the balance clues",
      "items": [
        {
          "label": "pH and TA",
          "description": "Acidity and corrected alkalinity influence balance."
        },
        {
          "label": "CH and temperature",
          "description": "Calcium and temperature change scale/dissolving tendency."
        },
        {
          "label": "CYA and dissolved solids",
          "description": "CYA affects corrected TA; dissolved solids also matter."
        }
      ]
    },
    "photoReference": {
      "label": "Read about the LSI and its inputs",
      "url": "https://ask.orendatech.com/knowledge/what-is-the-lsi"
    }
  },
  {
    "kicker": "Spot the problem",
    "title": "Unsafe water needs action, not a guess.",
    "takeaway": "Don't call a pool safe just because it looks good.",
    "photo": "/images/services/algae-removal.png",
    "photoAlt": "Pool algae removal service photo",
    "visual": "finish",
    "steps": [
      {
        "title": "No sanitizer or unsafe reading",
        "text": "Retest promptly using the approved kit if you suspect an error. Warn against swimming and contact leadership right away. Do not clear the pool for use until the correct criteria are met."
      },
      {
        "title": "Cloudy water",
        "text": "If the bottom or main drain can't be clearly seen from the deck, do not let anyone use the pool; promptly notify leadership and the responsible facility/operator under the closure procedure."
      },
      {
        "title": "Algae or strong smell",
        "text": "Take a safe photo, note what you see, test and report actual results. No guessing at a cause or treatment."
      }
    ],
    "check": {
      "prompt": "The pool looks blue, but the test shows zero free chlorine. What next?",
      "choices": [
        "Tell the customer it's safe.",
        "Warn against use, check the test and notify leadership promptly.",
        "Add a random amount of chlorine."
      ],
      "correct": 1,
      "why": "Zero sanitizer is a warning even if water looks clear. Follow the approved safety and dosing procedure."
    },
    "diagram": {
      "kind": "steps",
      "title": "What to do with unsafe water",
      "items": [
        {
          "label": "Warn",
          "description": "Keep people out; follow the site's closure procedure."
        },
        {
          "label": "Check",
          "description": "Use the approved test method if safe; never fake a reading."
        },
        {
          "label": "Notify",
          "description": "Leadership and the responsible operator promptly."
        }
      ]
    },
    "photoReference": {
      "label": "CDC guidance on water treatment and testing",
      "url": "https://www.cdc.gov/healthy-swimming/about/home-pool-and-hot-tub-water-treatment-and-testing.html"
    }
  },
  {
    "kicker": "Chemical safety and reports",
    "title": "Test first. Treat second. Report honestly.",
    "takeaway": "Don't guess a dose or mix chemicals to save time.",
    "photo": "/images/services/weekly-services-detail.png",
    "photoAlt": "Real pool cleaning service photo",
    "visual": "finish",
    "steps": [
      {
        "title": "Follow the plan",
        "text": "Test as required, record the actual readings and take the required test kit photo. Follow the account's approved target and product directions. If unsure, ask leadership."
      },
      {
        "title": "Keep chemicals separate",
        "text": "Use the correct required splash goggles and gloves, follow the label, and never mix different products. Only dilute when directed, using a clean dedicated bucket and compatible tool."
      },
      {
        "title": "Before leaving",
        "text": "Record actual product and amount if used, readings, photos and exceptions. No treating swimmers in the water, and no claiming safe water if the required checks aren't met."
      }
    ],
    "check": {
      "prompt": "Chlorine and acid both need adjusting. Can you combine them in one bucket?",
      "choices": [
        "No. Never mix different pool chemicals.",
        "Yes, if the bucket has water.",
        "Yes, if you use a small amount."
      ],
      "correct": 0,
      "why": "Mixing chlorine and acid can release dangerous gas. Follow each approved process separately."
    },
    "diagram": {
      "kind": "steps",
      "title": "Use the same routine",
      "items": [
        {
          "label": "Test",
          "description": "Actual readings and required kit photo."
        },
        {
          "label": "Check",
          "description": "Approved account target, label and dose."
        },
        {
          "label": "Treat safely",
          "description": "One product at a time; required protection."
        },
        {
          "label": "Report",
          "description": "Actual work and any unresolved issue."
        }
      ]
    },
    "photoReference": {
      "label": "CDC pool chemical safety guide",
      "url": "https://www.cdc.gov/healthy-swimming/media/pdfs/Pool-Chemical-Safety-USE-poster-p.pdf"
    }
  }
];

export const chapterElevenQuestions = [
  {
    "id": "c11-demo-1",
    "text": "Can you tell the sanitizer level from clear water alone?",
    "options": [
      "Yes, if it smells clean",
      "No, use an approved water test",
      "Yes, when the filter is on",
      "Yes, if there are no leaves"
    ],
    "correct": "No, use an approved water test",
    "seconds": 15
  },
  {
    "id": "c11-demo-2",
    "text": "Which reading is free chlorine?",
    "options": [
      "FC",
      "CH",
      "TA",
      "CYA"
    ],
    "correct": "FC",
    "seconds": 15
  },
  {
    "id": "c11-demo-3",
    "text": "If TC is 5 ppm and FC is 4 ppm, what is CC?",
    "options": [
      "4 ppm",
      "9 ppm",
      "1 ppm",
      "5 ppm"
    ],
    "correct": "1 ppm",
    "seconds": 15
  },
  {
    "id": "c11-demo-4",
    "text": "What does pH describe?",
    "options": [
      "Filter pressure",
      "Dissolved salt",
      "Water temperature",
      "How acidic or basic water is"
    ],
    "correct": "How acidic or basic water is",
    "seconds": 15
  },
  {
    "id": "c11-demo-5",
    "text": "Which reading helps explain how stable the pH is?",
    "options": [
      "Total alkalinity",
      "Water level",
      "Salt",
      "Filter PSI"
    ],
    "correct": "Total alkalinity",
    "seconds": 15
  },
  {
    "id": "c11-demo-6",
    "text": "What can high calcium contribute to when the rest of the balance supports it?",
    "options": [
      "Chlorine production",
      "White mineral scale",
      "A broken timer",
      "Lower pool water level"
    ],
    "correct": "White mineral scale",
    "seconds": 15
  },
  {
    "id": "c11-demo-7",
    "text": "What does CYA help protect chlorine from?",
    "options": [
      "Pool brushes",
      "Rain alone",
      "Sunlight",
      "Filter backwash"
    ],
    "correct": "Sunlight",
    "seconds": 15
  },
  {
    "id": "c11-demo-8",
    "text": "What does LSI help predict?",
    "options": [
      "Whether the water is germ-free",
      "The filter's PSI",
      "Exact chlorine level",
      "Calcium scale or dissolving tendency"
    ],
    "correct": "Calcium scale or dissolving tendency",
    "seconds": 15
  },
  {
    "id": "c11-demo-9",
    "text": "The pool bottom cannot be seen through cloudy water. What is the safe action?",
    "options": [
      "Keep swimmers out and contact leadership and the responsible operator promptly",
      "Add chemicals with swimmers in the water",
      "Say it's safe if chlorine looks fine",
      "Ignore the cloudiness"
    ],
    "correct": "Keep swimmers out and contact leadership and the responsible operator promptly",
    "seconds": 20
  },
  {
    "id": "c11-demo-10",
    "text": "What is the rule for different pool chemicals?",
    "options": [
      "Mix if they are in small amounts",
      "Never mix them; use approved separate procedures",
      "Combine to save time",
      "Mix if the water is cold"
    ],
    "correct": "Never mix them; use approved separate procedures",
    "seconds": 20
  }
];
