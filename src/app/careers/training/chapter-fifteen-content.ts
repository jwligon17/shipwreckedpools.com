import type { LessonCard } from "./chapter-one-lesson";

// Public practice examples only. Official assessment bank stays private.
export const chapterFifteenCards: LessonCard[] = [
  {
    "kicker": "Know your stop",
    "title": "A spa isn't just a small pool.",
    "takeaway": "Small amounts of water can change fast.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Real pool after service; general water-care example",
    "visual": "finish",
    "steps": [
      {
        "title": "Know the setup",
        "text": "Is this a standalone hot tub or a spa attached to a pool? Read the customer notes and identify which water and equipment the visit covers."
      },
      {
        "title": "Know the volume",
        "text": "Use the approved water volume and sanitizer type for this spa. Don't borrow the numbers from a swimming pool or guess."
      },
      {
        "title": "Know your limits",
        "text": "Routine care is your job. Repairs, control changes and special treatments go to leadership."
      }
    ],
    "check": {
      "prompt": "You arrive at a new spa with no confirmed water volume. What now?",
      "choices": [
        "Use the pool's volume.",
        "Check the customer profile and ask leadership before dosing.",
        "Guess based on seat count."
      ],
      "correct": 1,
      "why": "A small dosing mistake can make a big difference in a spa."
    },
    "diagram": {
      "kind": "steps",
      "title": "Three things to know",
      "items": [
        {
          "label": "Setup",
          "description": "Standalone or attached."
        },
        {
          "label": "Volume",
          "description": "Confirmed gallons."
        },
        {
          "label": "Sanitizer",
          "description": "Approved system."
        }
      ]
    }
  },
  {
    "kicker": "Arrive safely",
    "title": "Check access before you start.",
    "takeaway": "A locked or heavy cover isn't a challenge to beat.",
    "photo": "/images/services/weekly-services-detail.png",
    "photoAlt": "Real pool service and cleaning equipment",
    "visual": "finish",
    "steps": [
      {
        "title": "Check the notes",
        "text": "Customers normally open the cover before service and secure it afterward, unless their account says otherwise."
      },
      {
        "title": "Ask swimmers to exit",
        "text": "Ask politely. If they refuse, skip cleaning and tell leadership. Never force a cover or lift one that is unsafe."
      },
      {
        "title": "Take before photos",
        "text": "Photograph the actual condition and note access problems. Do only the work you can safely reach; report anything skipped."
      }
    ],
    "check": {
      "prompt": "The cover is locked and you can't reach the water. What do you do?",
      "choices": [
        "Force it open.",
        "Mark all tasks complete.",
        "Document it, contact leadership and do only safe accessible work."
      ],
      "correct": 2,
      "why": "Never force access or claim a service you couldn't do."
    },
    "diagram": {
      "kind": "steps",
      "title": "Safe arrival",
      "items": [
        {
          "label": "Access",
          "description": "Cover, gate, swimmers."
        },
        {
          "label": "Evidence",
          "description": "Before photos."
        },
        {
          "label": "Decision",
          "description": "Proceed safely or report."
        }
      ]
    }
  },
  {
    "kicker": "Water level and heat",
    "title": "Check the water before running equipment.",
    "takeaway": "Low water and too much heat are warning signs.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Real pool after service; general water-care example",
    "visual": "finish",
    "steps": [
      {
        "title": "Check the level",
        "text": "Use the spa's approved water-level marks or site instructions. If low water makes circulation unsafe, don't run equipment or dose."
      },
      {
        "title": "Check temperature",
        "text": "Read the actual water temperature with the approved method. Above 104°F is unsafe for use; warn against use and tell leadership/operator."
      },
      {
        "title": "Don't change settings",
        "text": "If heat, level or a reading is unsafe or uncertain, follow site safety steps. Don't change heater controls or install an autofill."
      }
    ],
    "check": {
      "prompt": "The spa is 106°F. What's the right move?",
      "choices": [
        "Warn against use and notify leadership/operator.",
        "Turn up the heater.",
        "Finish and say it's ready to swim."
      ],
      "correct": 0,
      "why": "Water above 104°F is unsafe for hot tub use. Don't clear it for use."
    },
    "diagram": {
      "kind": "parts",
      "title": "Level and heat",
      "items": [
        {
          "label": "Water level",
          "description": "Check against site instructions."
        },
        {
          "label": "Temperature",
          "description": "Measure actual temperature."
        },
        {
          "label": "Safety",
          "description": "Warn and report unsafe conditions."
        }
      ]
    },
    "photoReference": {
      "label": "CDC hot tub safety",
      "url": "https://www.cdc.gov/healthy-swimming/about/about-hot-tub-safety.html"
    }
  },
  {
    "kicker": "Routine cleaning",
    "title": "Clean the spots people touch.",
    "takeaway": "Seats, steps and the waterline count too.",
    "photo": "/images/services/weekly-services-detail.png",
    "photoAlt": "Real pool service and cleaning equipment",
    "visual": "finish",
    "steps": [
      {
        "title": "Skim and brush",
        "text": "Use approved tools for the surface. Clean the waterline, seats, steps, benches and reachable walls safely."
      },
      {
        "title": "Remove debris",
        "text": "Vacuum ordinary debris when needed within the visit. Only substitute brushing and skimming when photos clearly show why that's enough."
      },
      {
        "title": "Empty baskets",
        "text": "Clean accessible skimmer, pump pot and robot baskets where installed and authorized. Follow the safe equipment steps from earlier chapters."
      }
    ],
    "check": {
      "prompt": "The seat and steps have dirt on them. Is skimming enough?",
      "choices": [
        "Yes, if the surface looks clear.",
        "No. Clean the reachable seats and steps too.",
        "Yes, if the report is already open."
      ],
      "correct": 1,
      "why": "You're cleaning the whole spa, not just the top of the water."
    },
    "diagram": {
      "kind": "zones",
      "title": "Where dirt hides",
      "items": [
        {
          "label": "Seats and steps",
          "description": "Brush accessible surfaces."
        },
        {
          "label": "Waterline",
          "description": "Use surface-safe tools."
        },
        {
          "label": "Floor and baskets",
          "description": "Remove actual debris."
        }
      ]
    }
  },
  {
    "kicker": "Circulation",
    "title": "Bubbles don't prove the filter works.",
    "takeaway": "Jets and filtration are not always the same thing.",
    "photo": "/images/pump-proof-photo.png",
    "photoAlt": "Real pool circulation equipment; layout varies by spa",
    "visual": "finish",
    "steps": [
      {
        "title": "Look for flow",
        "text": "Know which returns and pump normally circulate the water. Jets may run on a different cycle."
      },
      {
        "title": "Listen for changes",
        "text": "Weak flow, loud gurgling, leaks or a pump that sounds wrong are clues, not a diagnosis. Check water level and accessible items only."
      },
      {
        "title": "Stop at your limits",
        "text": "Never open a motor, change wiring or override controls. If required flow is missing, don't add a chemical that needs circulation. Tell leadership."
      }
    ],
    "check": {
      "prompt": "Jets are bubbling but normal filter return flow is missing. What now?",
      "choices": [
        "Assume the filter works.",
        "Raise pump speed.",
        "Report missing flow and hold treatment that requires circulation."
      ],
      "correct": 2,
      "why": "Bubbles alone don't prove safe circulation."
    },
    "diagram": {
      "kind": "flow",
      "title": "Follow the water",
      "items": [
        {
          "label": "Water level",
          "description": "Safe for circulation?"
        },
        {
          "label": "Filter flow",
          "description": "Actual normal return?"
        },
        {
          "label": "Jets",
          "description": "May be separate."
        },
        {
          "label": "Report",
          "description": "No repairs or guesses."
        }
      ]
    }
  },
  {
    "kicker": "Filter care",
    "title": "Know what you're allowed to touch.",
    "takeaway": "Filter type and access decide the next step.",
    "photo": "/images/services/filter-cleaning.png",
    "photoAlt": "Real pool filter service equipment; not a spa-specific model",
    "visual": "finish",
    "steps": [
      {
        "title": "Check the type",
        "text": "Cartridge, sand and DE filters have different steps. Follow the approved account and model instructions, including baseline PSI where applicable."
      },
      {
        "title": "Stay in scope",
        "text": "A cartridge rinse is only allowed if specifically approved, trained and the cartridge is safely accessible without opening a housing or disassembly."
      },
      {
        "title": "Use approved tasks only",
        "text": "Authorized pump basket cleaning, air release, sand backwash/rinse and DE backwash/recharge only as applicable. Opening filters or other repairs go to leadership."
      }
    ],
    "check": {
      "prompt": "A spa cartridge can only be reached by opening its pressurized housing. What do you do?",
      "choices": [
        "Leave it alone and notify leadership.",
        "Open it quickly.",
        "Ask a customer to hold the lid."
      ],
      "correct": 0,
      "why": "Opening a filter housing isn't routine cleaner work."
    },
    "diagram": {
      "kind": "parts",
      "title": "Filter choices",
      "items": [
        {
          "label": "Cartridge",
          "description": "Only safe explicitly approved access."
        },
        {
          "label": "Sand",
          "description": "Approved backwash/rinse."
        },
        {
          "label": "DE",
          "description": "Approved backwash and recharge."
        }
      ]
    }
  },
  {
    "kicker": "Water testing",
    "title": "Know which sanitizer you're testing.",
    "takeaway": "Chlorine and bromine aren't interchangeable.",
    "photo": "/images/proof-pool-comparison-2.png",
    "photoAlt": "Real water condition comparison; not a verified spa diagnosis",
    "visual": "finish",
    "steps": [
      {
        "title": "Check the account",
        "text": "Use the approved chlorine or bromine system, and the correct test method. Don't convert a system or assume the type."
      },
      {
        "title": "Test today's water",
        "text": "Check sanitizer, pH, temperature and other required readings. Use actual test results, approved ranges and a test-kit photo; never copy old numbers."
      },
      {
        "title": "Know when use is unsafe",
        "text": "Warm spa water can grow germs quickly. If sanitizer, pH or visibility is unsafe or can't be verified, warn against use, follow closure steps and tell leadership/operator."
      }
    ],
    "check": {
      "prompt": "A bromine spa has an unclear sanitizer reading. What's first?",
      "choices": [
        "Use a chlorine pool number instead.",
        "Verify with the approved bromine test method and report if unsafe or uncertain.",
        "Add any sanitizer until it looks clear."
      ],
      "correct": 1,
      "why": "Clear water can still be unsafe. Use the correct test and verified reading."
    },
    "diagram": {
      "kind": "steps",
      "title": "Test the right things",
      "items": [
        {
          "label": "Sanitizer",
          "description": "Correct system and test."
        },
        {
          "label": "pH",
          "description": "Actual reading."
        },
        {
          "label": "Temperature",
          "description": "Measure, don't assume."
        },
        {
          "label": "Record",
          "description": "Test evidence and results."
        }
      ]
    },
    "photoReference": {
      "label": "CDC hot tub safety",
      "url": "https://www.cdc.gov/healthy-swimming/about/about-hot-tub-safety.html"
    }
  },
  {
    "kicker": "Dosing",
    "title": "Small spa, small margin for error.",
    "takeaway": "Measure twice before adding anything.",
    "photo": "/images/services/weekly-services-detail.png",
    "photoAlt": "Real pool service and cleaning equipment",
    "visual": "finish",
    "steps": [
      {
        "title": "Use the right inputs",
        "text": "Confirm actual gallons, current test reading, approved target, product strength and dose. If any input is missing, ask leadership."
      },
      {
        "title": "Follow the label",
        "text": "Use required eye and hand protection, separate clean tools and exact product directions. Never mix chemicals; dilute only when the label directs it."
      },
      {
        "title": "Check before you leave",
        "text": "Follow circulation, wait and retest instructions. Don't assume adding a chemical makes the water safe. Log the actual dose and any follow-up."
      }
    ],
    "check": {
      "prompt": "You aren't sure how much of a product to add. What now?",
      "choices": [
        "Use a full pool scoop.",
        "Add a little and guess.",
        "Hold the dose and verify the inputs with leadership."
      ],
      "correct": 2,
      "why": "A normal pool dose may seriously overdose a smaller spa."
    },
    "diagram": {
      "kind": "steps",
      "title": "Before the dose",
      "items": [
        {
          "label": "Verify",
          "description": "Gallons, reading and target."
        },
        {
          "label": "Measure",
          "description": "Product strength and exact amount."
        },
        {
          "label": "Apply",
          "description": "Label, protection, circulation."
        },
        {
          "label": "Record",
          "description": "Actual dose and retest."
        }
      ]
    }
  },
  {
    "kicker": "Problem water",
    "title": "Cloudy, foamy or slimy? Don't guess.",
    "takeaway": "Look, test and report the real problem.",
    "photo": "/images/proof-pool-comparison-2.png",
    "photoAlt": "Real water condition comparison; not a verified spa diagnosis",
    "visual": "finish",
    "steps": [
      {
        "title": "Look for clues",
        "text": "Note cloudiness, foam, slime, odor and recent use or refills. Test the water and check flow; a smell or appearance alone doesn't tell you the cause."
      },
      {
        "title": "Keep people safe",
        "text": "If the bottom or suction outlets aren't clearly visible, readings are unsafe, or contamination is suspected, warn against use and promptly contact leadership/operator."
      },
      {
        "title": "Track repeat problems",
        "text": "If the account has the three-visit cloudy-water rule, flag the same issue after three completed visits addressing it. Leadership decides the drain/refill; don't do it yourself."
      }
    ],
    "check": {
      "prompt": "The same cloudy issue remains after three completed visits treating it under that agreement. What now?",
      "choices": [
        "Flag leadership for the agreed follow-up; don't drain it yourself.",
        "Keep adding random chemicals.",
        "Promise a free refill."
      ],
      "correct": 0,
      "why": "The next service decision belongs to leadership. Unsafe water must be addressed immediately, not after three visits."
    },
    "diagram": {
      "kind": "steps",
      "title": "Problem water decision",
      "items": [
        {
          "label": "Observe",
          "description": "Clarity, foam, slime."
        },
        {
          "label": "Test + flow",
          "description": "Actual readings and circulation."
        },
        {
          "label": "Escalate",
          "description": "Unsafe now, repeat issue by agreement."
        }
      ]
    },
    "photoReference": {
      "label": "Texas public pool and spa requirements",
      "url": "https://www.dshs.texas.gov/sites/default/files/CP-PoolSpa/docs/25-tac-chp-265-subchapter-l.pdf"
    }
  },
  {
    "kicker": "Wrap up",
    "title": "Leave a report someone can trust.",
    "takeaway": "Show what happened, not just what was scheduled.",
    "photo": "/images/services/weekly-services-detail.png",
    "photoAlt": "Real pool service and cleaning equipment",
    "visual": "finish",
    "steps": [
      {
        "title": "Check the result",
        "text": "Recheck the water level, normal flow and final visible condition. Take after photos. Restore gates and locks as found; report damage or unsafe access."
      },
      {
        "title": "Log real work",
        "text": "Record actual tests, chemical amounts, required PSI, cleaning tasks, skipped items and reason. Include required commercial log and photo where applicable."
      },
      {
        "title": "Hand off the right things",
        "text": "Follow the account's cover/security arrangement. Tell leadership/operator about unresolved problems and safety warnings. A visit isn't a promise the spa stays safe between services."
      }
    ],
    "check": {
      "prompt": "A cover was locked and you couldn't test. What goes in the report?",
      "choices": [
        "Last visit's readings.",
        "Actual access problem, skipped tasks, photos and who was notified.",
        "All tasks marked complete."
      ],
      "correct": 1,
      "why": "Honest reports protect the customer and the team."
    },
    "diagram": {
      "kind": "steps",
      "title": "Final four",
      "items": [
        {
          "label": "Check",
          "description": "Water, flow and security."
        },
        {
          "label": "Photo",
          "description": "Actual after condition."
        },
        {
          "label": "Report",
          "description": "Readings, work and exceptions."
        },
        {
          "label": "Hand off",
          "description": "Unresolved concerns."
        }
      ]
    }
  }
];

export const chapterFifteenQuestions = [
  {
    "id": "c15-demo-1",
    "text": "A new spa has no confirmed volume. What should you do?",
    "options": [
      "Use the pool volume",
      "Verify the spa volume before dosing",
      "Guess from the seats",
      "Use the last customer's amount"
    ],
    "correct": "Verify the spa volume before dosing",
    "seconds": 15
  },
  {
    "id": "c15-demo-2",
    "text": "The cover is locked. What do you do?",
    "options": [
      "Force it open",
      "Mark complete",
      "Document, notify leadership and do only safe accessible work",
      "Skip the report"
    ],
    "correct": "Document, notify leadership and do only safe accessible work",
    "seconds": 20
  },
  {
    "id": "c15-demo-3",
    "text": "The water measures 105°F. What now?",
    "options": [
      "Warn against use and contact leadership/operator",
      "Tell the customer it's fine",
      "Add chemicals to cool it",
      "Raise the heat"
    ],
    "correct": "Warn against use and contact leadership/operator",
    "seconds": 20
  },
  {
    "id": "c15-demo-4",
    "text": "Where does routine spa brushing include?",
    "options": [
      "Only the floor",
      "Only the waterline",
      "Accessible seats, steps, walls and waterline",
      "Only the edge"
    ],
    "correct": "Accessible seats, steps, walls and waterline",
    "seconds": 15
  },
  {
    "id": "c15-demo-5",
    "text": "Do bubbles automatically prove filter circulation?",
    "options": [
      "Yes",
      "No; verify normal filter return flow",
      "Yes, if the jets are loud",
      "Only if the water is clear"
    ],
    "correct": "No; verify normal filter return flow",
    "seconds": 15
  },
  {
    "id": "c15-demo-6",
    "text": "A filter needs its housing opened. What should a cleaner do?",
    "options": [
      "Open it",
      "Loosen the clamp",
      "Ask the customer to open it",
      "Report to leadership"
    ],
    "correct": "Report to leadership",
    "seconds": 15
  },
  {
    "id": "c15-demo-7",
    "text": "Which test do you use for a bromine spa?",
    "options": [
      "Approved bromine test method",
      "A guessed chlorine result",
      "The pool's old reading",
      "Only pH"
    ],
    "correct": "Approved bromine test method",
    "seconds": 15
  },
  {
    "id": "c15-demo-8",
    "text": "You have no confirmed dose. What now?",
    "options": [
      "Use a pool scoop",
      "Guess half the normal amount",
      "Hold the dose and verify",
      "Add more next week"
    ],
    "correct": "Hold the dose and verify",
    "seconds": 15
  },
  {
    "id": "c15-demo-9",
    "text": "Same cloudy condition after three completed addressed visits under the agreement?",
    "options": [
      "Drain now yourself",
      "Flag leadership for follow-up",
      "Ignore the issue",
      "Promise a free refill"
    ],
    "correct": "Flag leadership for follow-up",
    "seconds": 20
  },
  {
    "id": "c15-demo-10",
    "text": "If you couldn't test, what should the report show?",
    "options": [
      "Normal values",
      "Old results",
      "All tasks completed",
      "Actual skipped work, reason and notification"
    ],
    "correct": "Actual skipped work, reason and notification",
    "seconds": 15
  }
];
