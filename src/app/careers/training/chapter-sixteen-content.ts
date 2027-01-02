import type { LessonCard } from "./chapter-one-lesson";

// Public practice examples only. Official assessment bank stays private.
export const chapterSixteenCards: LessonCard[] = [
  {
    "kicker": "Know the account",
    "title": "More swimmers. More responsibility.",
    "takeaway": "Apartment, hotel and public pools have rules beyond a normal home pool.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Real pool after service; general pool-care example",
    "visual": "finish",
    "steps": [
      {
        "title": "Know your site",
        "text": "Read customer notes, check which pool or spa is included and know its hours, access, tasks and special instructions."
      },
      {
        "title": "Know your contacts",
        "text": "Know who the trained, certified pool operator is and who manages the property. Contact leadership if this information is missing."
      },
      {
        "title": "Know your role",
        "text": "Cleaners carry out trained duties under the operator's direction. An academy badge is not a state-required operator certification."
      }
    ],
    "check": {
      "prompt": "You're sent to a property with two pools and a spa. What should you do first?",
      "choices": [
        "Service whichever looks dirtiest.",
        "Check the account notes for the exact included pools and spa.",
        "Assume they're all included."
      ],
      "correct": 1,
      "why": "Each pool has its own scope, settings and records."
    },
    "diagram": {
      "kind": "steps",
      "title": "Know before you go",
      "items": [
        {
          "label": "Site",
          "description": "Which pool or spa?"
        },
        {
          "label": "Scope",
          "description": "Tasks and schedule."
        },
        {
          "label": "Contacts",
          "description": "Operator and leadership."
        }
      ]
    },
    "photoReference": {
      "label": "Texas public pool and spa rules",
      "url": "https://www.dshs.texas.gov/sites/default/files/CP-PoolSpa/docs/25-tac-chp-265-subchapter-l.pdf"
    }
  },
  {
    "kicker": "Safe arrival",
    "title": "Don't clean around swimmers.",
    "takeaway": "Ask nicely, keep access safe, and follow the site's plan.",
    "photo": "/images/careers/why-join-pool-photo.png",
    "photoAlt": "Pool and surrounding deck",
    "visual": "finish",
    "steps": [
      {
        "title": "Check access",
        "text": "Follow the approved entry method. If locked out, document it and contact leadership. Never share access codes or bypass a lock."
      },
      {
        "title": "Ask swimmers to exit",
        "text": "Politely ask everyone to leave the water during cleaning. If they refuse, skip cleaning and tell leadership and the facility contact."
      },
      {
        "title": "Respect closures",
        "text": "Never open a pool that is closed. Follow the site's rules for closing, signs, gates and safe exit. Take before photos."
      }
    ],
    "check": {
      "prompt": "Swimmers refuse to get out. What should you do?",
      "choices": [
        "Vacuum around them.",
        "Add the chemicals while they swim.",
        "Skip cleaning, document it and notify leadership and the facility contact."
      ],
      "correct": 2,
      "why": "Nobody should swim around your cleaning work. Don't argue or force anyone."
    },
    "diagram": {
      "kind": "steps",
      "title": "At the gate",
      "items": [
        {
          "label": "Access",
          "description": "Authorized only."
        },
        {
          "label": "Swimmers",
          "description": "Ask to exit."
        },
        {
          "label": "Closure",
          "description": "Respect signs and restrictions."
        }
      ]
    }
  },
  {
    "kicker": "Safety walk",
    "title": "Spot the problems before they hurt someone.",
    "takeaway": "Look around the deck and fence on every visit.",
    "photo": "/images/careers/why-join-pool-photo.png",
    "photoAlt": "Pool and surrounding deck",
    "visual": "finish",
    "steps": [
      {
        "title": "Look at barriers",
        "text": "Check for obvious broken gates, loose latches, fence damage or a gate stuck open. Note it on arrival and make a reasonable safe attempt to secure it."
      },
      {
        "title": "Look for obvious hazards",
        "text": "From the deck, note missing rescue gear, broken signs, sharp damage, glass, loose rails or unusual electrical hazards. Don't claim a code inspection."
      },
      {
        "title": "Act on danger",
        "text": "If a hazard makes use unsafe, warn swimmers, contact leadership and the operator right away and follow authorized closure steps. Never block emergency exit."
      }
    ],
    "check": {
      "prompt": "A gate won't latch and children can enter. What now?",
      "choices": [
        "Try to secure it safely, warn against unsafe access and notify leadership/operator right away.",
        "Ignore it because it was already broken.",
        "Leave it propped open."
      ],
      "correct": 0,
      "why": "A failed barrier is a serious safety problem. Document it and get the responsible people involved."
    },
    "diagram": {
      "kind": "zones",
      "title": "Safety sweep",
      "items": [
        {
          "label": "Fence and gate",
          "description": "Secure access."
        },
        {
          "label": "Deck",
          "description": "Visible hazards."
        },
        {
          "label": "Safety gear",
          "description": "Obvious missing or damaged items."
        },
        {
          "label": "Tell someone",
          "description": "Immediate safety concerns."
        }
      ]
    },
    "photoReference": {
      "label": "Abilene public pool inspection checklist",
      "url": "https://www.abilenetx.gov/DocumentCenter/View/28473/Public-Swimming-Pool-Inspection-Form-FILLABLE-PDF"
    }
  },
  {
    "kicker": "Water and drains",
    "title": "Check the bottom and the water level.",
    "takeaway": "A clean-looking pool can still be unsafe.",
    "photo": "/images/proof-pool-comparison-2.png",
    "photoAlt": "Real pool water condition comparison",
    "visual": "finish",
    "steps": [
      {
        "title": "Check visibility",
        "text": "From the deck, look for the bottom and the submerged drain or suction covers. If you can't see them clearly, warn against use and follow closure steps."
      },
      {
        "title": "Check covers and level",
        "text": "A missing, loose or broken suction cover or water below the designed operating level means the pool must be closed."
      },
      {
        "title": "Don't run an unsafe pump",
        "text": "Never run a pump with a missing or damaged suction cover. Warn swimmers, follow the site's safe shutdown/closure steps and call leadership/operator immediately. Don't repair it or enter the water."
      }
    ],
    "check": {
      "prompt": "You see a loose main drain cover. What comes first?",
      "choices": [
        "Keep the pump running and vacuum.",
        "Keep swimmers out, don't operate the pump, follow safe closure steps and notify leadership/operator.",
        "Get in to tighten it."
      ],
      "correct": 1,
      "why": "A damaged suction cover can trap a swimmer. The pool and pump must stay out of use until corrected."
    },
    "diagram": {
      "kind": "zones",
      "title": "Before use",
      "items": [
        {
          "label": "Bottom",
          "description": "Clearly visible."
        },
        {
          "label": "Drain covers",
          "description": "Intact from a safe view."
        },
        {
          "label": "Level",
          "description": "In the operating range."
        },
        {
          "label": "Unsafe?",
          "description": "Close and report."
        }
      ]
    },
    "photoReference": {
      "label": "Texas public pool and spa rules",
      "url": "https://www.dshs.texas.gov/sites/default/files/CP-PoolSpa/docs/25-tac-chp-265-subchapter-l.pdf"
    }
  },
  {
    "kicker": "Physical cleaning",
    "title": "Clean for the next hundred swimmers.",
    "takeaway": "The same basics matter, even on a big property.",
    "photo": "/images/services/weekly-services-detail.png",
    "photoAlt": "Real pool cleaning service and tools",
    "visual": "finish",
    "steps": [
      {
        "title": "Follow the route checklist",
        "text": "Skim, brush, vacuum ordinary debris and clean reachable surfaces. Only substitute brushing/skimming when clear photos prove why it's enough."
      },
      {
        "title": "Empty what's installed",
        "text": "Clean accessible skimmer, pump pot and robot baskets where applicable. Check flow and record filter PSI under comparable settings."
      },
      {
        "title": "Stay within scope",
        "text": "Use only approved equipment tasks, safe tools and site-specific steps. A contract that includes deep filter cleaning or repairs doesn't authorize you to do them."
      }
    ],
    "check": {
      "prompt": "A commercial contract includes a monthly cartridge filter clean. Can you open the filter housing as a cleaner?",
      "choices": [
        "Yes, if the site is busy.",
        "Yes, if the customer asks.",
        "No. Report it for an authorized, trained person."
      ],
      "correct": 2,
      "why": "What Shipwrecked promises a customer isn't the same as what an individual cleaner may do."
    },
    "diagram": {
      "kind": "steps",
      "title": "Service basics",
      "items": [
        {
          "label": "Surfaces",
          "description": "Skim, brush, vacuum."
        },
        {
          "label": "Baskets",
          "description": "Accessible and approved."
        },
        {
          "label": "Equipment",
          "description": "Flow and actual PSI."
        },
        {
          "label": "Limits",
          "description": "No unapproved repairs."
        }
      ]
    }
  },
  {
    "kicker": "Test the water",
    "title": "Test it yourself. Every visit.",
    "takeaway": "The controller won't replace your field test.",
    "photo": "/images/proof-pool-comparison-2.png",
    "photoAlt": "Real pool water condition comparison",
    "visual": "finish",
    "steps": [
      {
        "title": "Use the manual kit",
        "text": "Use the approved reagent kit and correct DPD sanitizer method. Record actual sanitizer, pH and all other required readings for this pool."
      },
      {
        "title": "Check installed monitors",
        "text": "If a controller or ORP meter is used, record the required displayed readings as well. Don't adjust programming, feeders or wiring without authorization."
      },
      {
        "title": "Verify unsafe readings",
        "text": "If water readings are unsafe or can't be verified, warn against swimming and follow closure steps. Notify leadership/operator promptly. Use the site's approved ranges."
      }
    ],
    "check": {
      "prompt": "The controller looks normal but the manual sanitizer test is unsafe. What now?",
      "choices": [
        "Verify the result, warn against use and notify leadership/operator.",
        "Trust the controller and leave.",
        "Copy the controller number as a manual test."
      ],
      "correct": 0,
      "why": "An automatic controller and a real test are different. Don't ignore a credible unsafe reading."
    },
    "diagram": {
      "kind": "steps",
      "title": "Test and compare",
      "items": [
        {
          "label": "Manual test",
          "description": "Today's actual readings."
        },
        {
          "label": "Monitor",
          "description": "Actual display where required."
        },
        {
          "label": "Evidence",
          "description": "Real test-kit photo."
        },
        {
          "label": "Decision",
          "description": "Safe care or escalation."
        }
      ]
    },
    "photoReference": {
      "label": "Texas public pool and spa rules",
      "url": "https://www.dshs.texas.gov/sites/default/files/CP-PoolSpa/docs/25-tac-chp-265-subchapter-l.pdf"
    }
  },
  {
    "kicker": "Chemical care",
    "title": "Keep chemicals away from swimmers.",
    "takeaway": "Use the right product, the right amount and the right safety steps.",
    "photo": "/images/services/weekly-services-detail.png",
    "photoAlt": "Real pool cleaning service and tools",
    "visual": "finish",
    "steps": [
      {
        "title": "Close before hand dosing",
        "text": "For hand dosing, follow the site's closure steps: no swimmers, restricted access, and signs as required. Don't dose if you can't secure safe conditions."
      },
      {
        "title": "Follow the label",
        "text": "Use approved products, correct dose, required goggles/gloves and other protection. Never mix chemicals or use the skimmer to dispense water-treatment chemicals at a public pool."
      },
      {
        "title": "Don't guess reentry",
        "text": "Follow required circulation, wait and retest procedures. Only the designated authorized operator/person may clear the pool for use after safety is verified."
      }
    ],
    "check": {
      "prompt": "A teenager jumps in as you're about to hand-add chemicals. What now?",
      "choices": [
        "Pour them slowly anyway.",
        "Hold the dose, get swimmers out and follow the closure steps before dosing.",
        "Pour chemicals into the skimmer instead."
      ],
      "correct": 1,
      "why": "Never add chemicals by hand around swimmers. Keep the pool closed until the required conditions are verified."
    },
    "diagram": {
      "kind": "steps",
      "title": "Safe chemical work",
      "items": [
        {
          "label": "Close",
          "description": "No swimmers."
        },
        {
          "label": "Verify",
          "description": "Product, dose, protection."
        },
        {
          "label": "Apply",
          "description": "Approved label and site steps."
        },
        {
          "label": "Recheck",
          "description": "Authorized safe reentry."
        }
      ]
    },
    "photoReference": {
      "label": "Texas public pool and spa rules",
      "url": "https://www.dshs.texas.gov/sites/default/files/CP-PoolSpa/docs/25-tac-chp-265-subchapter-l.pdf"
    }
  },
  {
    "kicker": "The logbook",
    "title": "The logbook is part of the job.",
    "takeaway": "The report isn't finished without the required commercial record and photo.",
    "photo": "/images/services/weekly-services-detail.png",
    "photoAlt": "Real pool cleaning service and tools",
    "visual": "finish",
    "steps": [
      {
        "title": "Use the right log",
        "text": "Record the exact pool or spa, real date and time, actual test values and required units. Log any required ORP/controller readings."
      },
      {
        "title": "Record what changed",
        "text": "Record actual products and doses, retests, closures or significant water problems as required. Never write readings for visits you didn't make."
      },
      {
        "title": "Take both photos",
        "text": "Take a clear current test-kit photo and a readable photo of your completed log entry. Enter actual work in Skimmer too. If the log is missing, report it and don't fake it."
      }
    ],
    "check": {
      "prompt": "You serviced the pool yesterday but forgot its log entry. What should you do?",
      "choices": [
        "Fill in today's readings as yesterday's.",
        "Copy another cleaner's values.",
        "Tell leadership, follow the honest correction process and never invent data."
      ],
      "correct": 2,
      "why": "The log is a real safety record, not just a box to check."
    },
    "diagram": {
      "kind": "steps",
      "title": "Two records, one visit",
      "items": [
        {
          "label": "Log",
          "description": "Pool, time and actual readings."
        },
        {
          "label": "Test photo",
          "description": "Current, readable result."
        },
        {
          "label": "Log photo",
          "description": "Current, readable entry."
        },
        {
          "label": "Skimmer",
          "description": "Matching actual tasks and dose."
        }
      ]
    },
    "photoReference": {
      "label": "Texas public pool and spa rules",
      "url": "https://www.dshs.texas.gov/sites/default/files/CP-PoolSpa/docs/25-tac-chp-265-subchapter-l.pdf"
    }
  },
  {
    "kicker": "Between visits",
    "title": "Your visit isn't the whole week.",
    "takeaway": "A facility needs a plan even when we're not there.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Real pool after service; general pool-care example",
    "visual": "finish",
    "steps": [
      {
        "title": "Know the schedule",
        "text": "Check the site's actual cleaning and monitoring schedule. Different public pool classes and controller setups have different testing rules."
      },
      {
        "title": "Do your part",
        "text": "Test and log every scheduled Shipwrecked visit. Missing between-visit records or an unclear plan should be reported to leadership/operator."
      },
      {
        "title": "Don't promise coverage",
        "text": "The account's responsible people arrange required monitoring outside our visits. If a service is missed, weekends or holidays are coming, tell leadership about any known gaps."
      }
    ],
    "check": {
      "prompt": "A property has weekly service, but nobody knows who tests between visits. What should you do?",
      "choices": [
        "Report the gap to leadership and the operator so the required plan can be confirmed.",
        "Say weekly service is enough.",
        "Fill the log for future days."
      ],
      "correct": 0,
      "why": "Cleaning frequency is not the same thing as legally required testing frequency."
    },
    "diagram": {
      "kind": "lanes",
      "title": "Who does what",
      "items": [
        {
          "label": "Cleaner",
          "description": "Actual visit and report."
        },
        {
          "label": "Operator",
          "description": "Required monitoring plan."
        },
        {
          "label": "Facility contact",
          "description": "Access and agreed site duties."
        },
        {
          "label": "Leadership",
          "description": "Resolve missing coverage."
        }
      ]
    },
    "photoReference": {
      "label": "Texas public pool and spa rules",
      "url": "https://www.dshs.texas.gov/sites/default/files/CP-PoolSpa/docs/25-tac-chp-265-subchapter-l.pdf"
    }
  },
  {
    "kicker": "Final handoff",
    "title": "Leave the pool and its records right.",
    "takeaway": "When something is unsafe, a checked box isn't enough.",
    "photo": "/images/careers/why-join-pool-photo.png",
    "photoAlt": "Pool and surrounding deck",
    "visual": "finish",
    "steps": [
      {
        "title": "Finish and secure",
        "text": "Recheck actual work, visible conditions, tools and flow. Take after photos. Secure service gates, equipment rooms and chemicals; don't undo a safety closure."
      },
      {
        "title": "Report issues now",
        "text": "Unsafe water, contamination, failed barriers/drain covers, low water or dangerous equipment need prompt notice to leadership/operator. Follow the emergency plan and call emergency help when needed."
      },
      {
        "title": "Be honest with inspectors",
        "text": "Cooperate with officials, show available records when requested, don't guess or promise compliance, and notify leadership. Never reopen without authorized verification."
      }
    ],
    "check": {
      "prompt": "A health inspector arrives during service. What do you do?",
      "choices": [
        "Tell them to come back when leadership is there.",
        "Cooperate, provide available factual records and notify leadership.",
        "Promise the pool will pass."
      ],
      "correct": 1,
      "why": "Inspection cooperation matters. You don't need to guess or certify the site."
    },
    "diagram": {
      "kind": "steps",
      "title": "Before you leave",
      "items": [
        {
          "label": "Check",
          "description": "Real work and safe conditions."
        },
        {
          "label": "Secure",
          "description": "Gates and equipment."
        },
        {
          "label": "Report",
          "description": "Photos, log and exceptions."
        },
        {
          "label": "Handoff",
          "description": "Operator and leadership."
        }
      ]
    },
    "photoReference": {
      "label": "Abilene public pool inspection checklist",
      "url": "https://www.abilenetx.gov/DocumentCenter/View/28473/Public-Swimming-Pool-Inspection-Form-FILLABLE-PDF"
    }
  }
];

export const chapterSixteenQuestions = [
  {
    "id": "c16-demo-1",
    "text": "Who oversees day-to-day commercial pool operation?",
    "options": [
      "Any resident",
      "The designated trained and certified pool operator",
      "The last visitor",
      "Nobody"
    ],
    "correct": "The designated trained and certified pool operator",
    "seconds": 15
  },
  {
    "id": "c16-demo-2",
    "text": "Swimmers refuse to exit for cleaning. What now?",
    "options": [
      "Clean around them",
      "Hand-dose anyway",
      "Skip cleaning, document and notify leadership/site contact",
      "Close the report without notes"
    ],
    "correct": "Skip cleaning, document and notify leadership/site contact",
    "seconds": 20
  },
  {
    "id": "c16-demo-3",
    "text": "A gate will not latch. What is the right response?",
    "options": [
      "Try to secure safely, warn and report the hazard immediately",
      "Leave it propped",
      "Ignore old damage",
      "Wait for the next visit"
    ],
    "correct": "Try to secure safely, warn and report the hazard immediately",
    "seconds": 20
  },
  {
    "id": "c16-demo-4",
    "text": "A submerged suction cover is loose. What now?",
    "options": [
      "Enter the water to tighten it",
      "Operate the pump normally",
      "Vacuum over it",
      "Keep use and pump operation stopped; follow closure and notify"
    ],
    "correct": "Keep use and pump operation stopped; follow closure and notify",
    "seconds": 20
  },
  {
    "id": "c16-demo-5",
    "text": "The site contract includes a filter teardown. Does that authorize a cleaner to open housing?",
    "options": [
      "Yes",
      "No; route it to an authorized trained person",
      "Only if late",
      "If the pool is clear"
    ],
    "correct": "No; route it to an authorized trained person",
    "seconds": 15
  },
  {
    "id": "c16-demo-6",
    "text": "The controller is normal but your sanitizer test is unsafe. What now?",
    "options": [
      "Copy the controller",
      "Leave the pool open",
      "Verify test, warn against use and notify leadership/operator",
      "Skip the reading"
    ],
    "correct": "Verify test, warn against use and notify leadership/operator",
    "seconds": 20
  },
  {
    "id": "c16-demo-7",
    "text": "When is hand dosing allowed?",
    "options": [
      "After swimmers exit and approved closure and dosing conditions are met",
      "While people swim",
      "Whenever the pump is on",
      "Through a public pool skimmer"
    ],
    "correct": "After swimmers exit and approved closure and dosing conditions are met",
    "seconds": 15
  },
  {
    "id": "c16-demo-8",
    "text": "What proof is required for a commercial visit?",
    "options": [
      "Just the pool photo",
      "A picture of last week's log",
      "A verbal report",
      "Actual report, test-kit photo and completed log-entry photo"
    ],
    "correct": "Actual report, test-kit photo and completed log-entry photo",
    "seconds": 15
  },
  {
    "id": "c16-demo-9",
    "text": "Does a weekly service visit replace between-visit monitoring?",
    "options": [
      "Yes",
      "No; follow the site's required testing plan",
      "Only if water is blue",
      "If a resident says so"
    ],
    "correct": "No; follow the site's required testing plan",
    "seconds": 15
  },
  {
    "id": "c16-demo-10",
    "text": "A public health inspector asks for records during service. What now?",
    "options": [
      "Refuse access",
      "Make up missing records",
      "Cooperate with factual available records and notify leadership",
      "Promise that the permit is valid"
    ],
    "correct": "Cooperate with factual available records and notify leadership",
    "seconds": 15
  }
];
