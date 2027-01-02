import type { LessonCard } from "./chapter-one-lesson";

// Public practice examples only. The official question bank stays private.
export const chapterNineCards: LessonCard[] = [
  {
    "kicker": "What filters do",
    "title": "Catch the dirt you can't skim.",
    "takeaway": "The pump moves water. The filter traps small dirt.",
    "photo": "/images/pump-proof-photo.png",
    "photoAlt": "Real pool equipment pad with pump, filter and plumbing",
    "visual": "finish",
    "steps": [
      {
        "title": "Pump",
        "text": "Pushes water through the system."
      },
      {
        "title": "Filter",
        "text": "Catches smaller dirt as water passes through."
      },
      {
        "title": "Returns",
        "text": "Send filtered water back. Chemicals still matter; filtering alone doesn't sanitize."
      }
    ],
    "check": {
      "prompt": "What catches the smaller dirt?",
      "choices": [
        "The filter.",
        "The return jet.",
        "The pool light."
      ],
      "correct": 0,
      "why": "The filter traps small particles. The pump provides circulation."
    },
    "diagram": {
      "kind": "flow",
      "title": "Follow the water",
      "items": [
        {
          "label": "Pool",
          "description": "Water leaves through suction outlets."
        },
        {
          "label": "Pump",
          "description": "Moves the water."
        },
        {
          "label": "Filter",
          "description": "Catches fine debris."
        },
        {
          "label": "Returns",
          "description": "Water goes back to the pool."
        }
      ]
    }
  },
  {
    "kicker": "Know your filter",
    "title": "Three filters. Three ways to work.",
    "takeaway": "Know which type you're dealing with before touching a valve.",
    "photo": "/images/pump-proof-photo.png",
    "photoAlt": "Real pool equipment pad with pump, filter and plumbing",
    "visual": "finish",
    "steps": [
      {
        "title": "Sand",
        "text": "Uses a bed of filter sand or approved media. Some have a valve for backwash and rinse."
      },
      {
        "title": "Cartridge",
        "text": "Uses folded filter material. Cleaners do not open the tank or clean cartridges."
      },
      {
        "title": "DE",
        "text": "Uses special filter powder on grids or elements. Only trained backwashing and recharging are allowed."
      }
    ],
    "check": {
      "prompt": "Which filter uses folded material?",
      "choices": [
        "Sand.",
        "Cartridge.",
        "DE."
      ],
      "correct": 1,
      "why": "Cartridge filters use pleated material. Don't judge by shape alone; check the label."
    },
    "diagram": {
      "kind": "media",
      "title": "Tap the three filter types",
      "items": [
        {
          "label": "Sand",
          "description": "Sand or approved media traps dirt."
        },
        {
          "label": "Cartridge",
          "description": "Folded material catches dirt; no routine backwash."
        },
        {
          "label": "DE",
          "description": "Powder coats the filter elements."
        }
      ]
    },
    "photoReference": {
      "label": "See an actual sand filter (manufacturer example)",
      "url": "https://www.pentair.com/en-us/pool-spa/products/filters/triton-ii-side-mount-filters-with-clearpro-technology.html"
    }
  },
  {
    "kicker": "Pressure",
    "title": "Read the gauge, not your gut.",
    "takeaway": "PSI tells you pressure, not how clean the pool is.",
    "photo": "/images/services/pump-proof-photo.png",
    "photoAlt": "Real pool pump and connected plumbing",
    "visual": "finish",
    "steps": [
      {
        "title": "Read it",
        "text": "Record the actual number and pump status or speed when known."
      },
      {
        "title": "Compare it",
        "text": "Use the account's clean-filter reading at the same pump speed and the model's approved cleaning point."
      },
      {
        "title": "Report it",
        "text": "If pressure is unusual, unreadable, or flow is weak, tell leadership. Never guess or use one PSI rule for every pool."
      }
    ],
    "check": {
      "prompt": "A pump runs faster than usual and PSI rises. What now?",
      "choices": [
        "Assume it needs a backwash.",
        "Record PSI and speed; compare like conditions.",
        "Ignore the gauge."
      ],
      "correct": 1,
      "why": "Pump speed affects pressure. Make a fair comparison before deciding what the reading means."
    },
    "diagram": {
      "kind": "steps",
      "title": "Read, compare, report",
      "items": [
        {
          "label": "Read",
          "description": "Actual PSI."
        },
        {
          "label": "Compare",
          "description": "Clean baseline at matching speed."
        },
        {
          "label": "Report",
          "description": "Unusual results or missing baseline."
        }
      ]
    }
  },
  {
    "kicker": "Safety first",
    "title": "Pressure can be dangerous.",
    "takeaway": "Never loosen a filter lid, clamp, or drain plug.",
    "photo": "/images/pump-proof-photo.png",
    "photoAlt": "Real pool equipment pad with pump, filter and plumbing",
    "visual": "finish",
    "steps": [
      {
        "title": "Stay clear",
        "text": "If the tank, clamp, gauge or fittings look damaged, or pressure is unsafe, stop affected work and notify leadership."
      },
      {
        "title": "Never open the tank",
        "text": "Even if the pump sounds off. Cartridge cleaning, opening filters and repairs aren't cleaner tasks."
      },
      {
        "title": "Only trained work",
        "text": "Use the approved safe shutdown, power isolation, restart prevention and pressure release before moving valves or servicing."
      }
    ],
    "check": {
      "prompt": "The filter lid leaks near the clamp. What do you do?",
      "choices": [
        "Tighten the clamp.",
        "Open the tank.",
        "Stay clear, safely stop operation if authorized, and tell leadership."
      ],
      "correct": 2,
      "why": "A pressurized filter can cause serious injury. Never adjust the clamp."
    },
    "diagram": {
      "kind": "parts",
      "title": "Know the boundaries",
      "items": [
        {
          "label": "Gauge",
          "description": "Observe and record."
        },
        {
          "label": "Air relief valve",
          "description": "Use only the trained model-specific procedure."
        },
        {
          "label": "Tank and clamp",
          "description": "Do not loosen, open or repair."
        }
      ]
    },
    "photoReference": {
      "label": "See a real cartridge filter (manufacturer example)",
      "url": "https://flowandfiltrationsolutions.pentair.com/en-us/pool-spa/products/filters/clean-and-clear-plus-cartridge-filters.html"
    }
  },
  {
    "kicker": "Air relief",
    "title": "Get air out safely.",
    "takeaway": "Only use a filter's air relief valve after training for that model.",
    "photo": "/images/pump-proof-photo.png",
    "photoAlt": "Real pool equipment pad with pump, filter and plumbing",
    "visual": "finish",
    "steps": [
      {
        "title": "Before service",
        "text": "Turn off and isolate the pump, prevent restart, open the approved air relief safely and verify pressure is gone per the model."
      },
      {
        "title": "During approved restart",
        "text": "Follow the model's steps; keep clear of the tank and close the air relief as directed once air is gone and water flows steadily."
      },
      {
        "title": "Something off?",
        "text": "If the valve, gauge, lid or clamp is damaged, pressure won't release, or air keeps coming back, stop and tell leadership. Never repair it."
      }
    ],
    "check": {
      "prompt": "The gauge still shows pressure after shutdown and air relief. What now?",
      "choices": [
        "Keep clear and tell leadership.",
        "Loosen the clamp.",
        "Start the pump again."
      ],
      "correct": 0,
      "why": "Pressure must be safely relieved and verified; don't work on a system you cannot confirm is safe."
    },
    "diagram": {
      "kind": "steps",
      "title": "Safe air relief",
      "items": [
        {
          "label": "Shut down",
          "description": "Isolate power and prevent restart."
        },
        {
          "label": "Relieve",
          "description": "Use only the trained air relief procedure."
        },
        {
          "label": "Verify",
          "description": "Confirm safe pressure; stop if not safe."
        }
      ]
    }
  },
  {
    "kicker": "Sand filter",
    "title": "Backwash. Rinse. Filter.",
    "takeaway": "For a trained multiport sand filter, use the model's approved sequence.",
    "photo": "/images/pump-proof-photo.png",
    "photoAlt": "Real pool equipment pad with pump, filter and plumbing",
    "visual": "finish",
    "steps": [
      {
        "title": "Before starting",
        "text": "Confirm the model, approved need for cleaning and discharge path. Shut down, isolate, prevent restart and relieve pressure before valve changes."
      },
      {
        "title": "Backwash, then rinse",
        "text": "Use the trained times or clear-water cues. Stop, isolate and relieve pressure before each valve change. Only rinse if the model has that step."
      },
      {
        "title": "Return to filter",
        "text": "Follow model-specific restart and air relief. Check return flow, normal PSI and leaks. If unsure, stop and ask leadership."
      }
    ],
    "check": {
      "prompt": "Before moving the filter valve to Rinse, what must you do?",
      "choices": [
        "Leave the pump running.",
        "Safely shut down, isolate, prevent restart and relieve pressure.",
        "Move it halfway."
      ],
      "correct": 1,
      "why": "Never move filter valves while the pump is running or the system is pressurized."
    },
    "diagram": {
      "kind": "steps",
      "title": "Tap the typical sand sequence",
      "items": [
        {
          "label": "Backwash",
          "description": "Sends trapped dirt out the approved waste path."
        },
        {
          "label": "Rinse",
          "description": "Settles media and clears waste, only if the model calls for it."
        },
        {
          "label": "Filter",
          "description": "Return to normal filtration. Safe shutdown before each valve move."
        }
      ]
    },
    "photoReference": {
      "label": "See a real sand filter and its valve",
      "url": "https://www.pentair.com/en-us/pool-spa/products/filters/triton-ii-side-mount-filters-with-clearpro-technology.html"
    }
  },
  {
    "kicker": "Cartridge filter",
    "title": "Look, record, report.",
    "takeaway": "A dirty cartridge is not a reason to open the filter tank.",
    "photo": "/images/pump-proof-photo.png",
    "photoAlt": "Real pool equipment pad with pump, filter and plumbing",
    "visual": "finish",
    "steps": [
      {
        "title": "Check the gauge",
        "text": "Compare the actual reading to the account's baseline at the same pump speed."
      },
      {
        "title": "Look for poor flow",
        "text": "Watch for unusual performance from a safe spot."
      },
      {
        "title": "Tell leadership",
        "text": "Report the readings and symptoms. Cartridge cleaning and filter repairs are not authorized."
      }
    ],
    "check": {
      "prompt": "A cartridge filter is due for cleaning. What is your job?",
      "choices": [
        "Open the tank and hose the cartridges.",
        "Backwash it like sand.",
        "Record what you found and tell leadership."
      ],
      "correct": 2,
      "why": "Cleaning cartridges requires opening the tank; this is outside your authorized work."
    },
    "photoReference": {
      "label": "See real cartridge filter equipment",
      "url": "https://flowandfiltrationsolutions.pentair.com/en-us/pool-spa/products/filters/clean-and-clear-plus-cartridge-filters.html"
    }
  },
  {
    "kicker": "DE filter",
    "title": "Backwash, then recharge.",
    "takeaway": "DE means diatomaceous earth: powder that helps the filter catch dirt.",
    "photo": "/images/pump-proof-photo.png",
    "photoAlt": "Real pool equipment pad with pump, filter and plumbing",
    "visual": "finish",
    "steps": [
      {
        "title": "Confirm the job",
        "text": "Use the actual model and account procedure. Confirm the correct valve positions, waste path, powder type and amount before starting."
      },
      {
        "title": "Backwash safely",
        "text": "Follow the trained DE procedure. Shut down, isolate and release pressure before valve changes. Don't copy sand steps unless the DE manual calls for them."
      },
      {
        "title": "Recharge the filter",
        "text": "Use the model's approved restart and promptly add the exact required pool-grade DE amount through the designated skimmer. No guessing and no normal operation without its required charge."
      }
    ],
    "check": {
      "prompt": "When should you decide the required DE amount?",
      "choices": [
        "Before starting, using approved model and procedure.",
        "Use the same amount at every pool.",
        "After leaving the pool."
      ],
      "correct": 0,
      "why": "Different models and service procedures can call for different charges. Confirm the exact amount before backwash."
    },
    "diagram": {
      "kind": "steps",
      "title": "DE service overview",
      "items": [
        {
          "label": "Confirm",
          "description": "Actual filter, approved dose and waste route."
        },
        {
          "label": "Backwash",
          "description": "Trained steps and safe valve changes."
        },
        {
          "label": "Recharge",
          "description": "Approved restart and required DE charge."
        },
        {
          "label": "Check",
          "description": "Verify flow and PSI; report."
        }
      ]
    },
    "photoReference": {
      "label": "See a real DE filter and manufacturer guidance",
      "url": "https://www.pentair.com/en-us/pool-spa/education-support/homeowner-support/pool-filter-product-safety-help-center/fns-plus-product-support.html"
    }
  },
  {
    "kicker": "DE powder",
    "title": "Keep the dust out of your lungs.",
    "takeaway": "Use the right product, amount and protection.",
    "photo": "/images/pump-proof-photo.png",
    "photoAlt": "Real pool equipment pad with pump, filter and plumbing",
    "visual": "finish",
    "steps": [
      {
        "title": "Read the label",
        "text": "Use only pool-grade DE and the protective equipment required by the label/SDS and company training. If missing, don't handle it."
      },
      {
        "title": "Avoid dust",
        "text": "Keep dust down. If the model calls for a water mixture, use a clean dedicated bucket and stir gently; never mix with other chemicals."
      },
      {
        "title": "Add as trained",
        "text": "Use the designated skimmer, with the system in the exact approved operating condition. Do not dry-dump or guess a dose."
      }
    ],
    "check": {
      "prompt": "You're out of the required DE protection. What do you do?",
      "choices": [
        "Add the powder anyway.",
        "Skip the affected task and tell leadership.",
        "Use a different powder."
      ],
      "correct": 1,
      "why": "DE dust can harm lungs. Don't start a service if you can't complete it safely."
    },
    "photoReference": {
      "label": "DE filter manufacturer's recharge instructions",
      "url": "https://www.pentair.com/en-us/pool-spa/education-support/homeowner-support/pool-filter-product-safety-help-center/fns-plus-product-support.html"
    }
  },
  {
    "kicker": "Before you leave",
    "title": "Leave the filter doing its job.",
    "takeaway": "A service isn't finished until you check the result.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Real clean swimming pool after service",
    "visual": "finish",
    "steps": [
      {
        "title": "Confirm",
        "text": "Normal filter position, expected flow, actual PSI and no visible new leaks. Restore the approved operating state."
      },
      {
        "title": "Report",
        "text": "Record real PSI and pump status, what you did, DE dose if used, photos and any issues. If you couldn't finish, say why and tell leadership."
      },
      {
        "title": "Finish the visit",
        "text": "Complete remaining service and leave gates and fences as found. Never check a task you didn't do."
      }
    ],
    "check": {
      "prompt": "PSI remains unusual after approved service. What's next?",
      "choices": [
        "Report the reading and symptoms to leadership.",
        "Change more valves until it improves.",
        "Mark it fixed."
      ],
      "correct": 0,
      "why": "The reading and symptoms help leadership decide next steps. Don't troubleshoot beyond your training."
    },
    "diagram": {
      "kind": "steps",
      "title": "Four final checks",
      "items": [
        {
          "label": "Setting",
          "description": "Normal approved filtration state."
        },
        {
          "label": "Flow",
          "description": "Expected return flow."
        },
        {
          "label": "PSI",
          "description": "Actual reading and pump status."
        },
        {
          "label": "Report",
          "description": "Tasks, dose, photos and exceptions."
        }
      ]
    }
  }
];

export const chapterNineQuestions = [
  {
    "id": "c9-demo-1",
    "text": "Which filter uses pool-grade powder on its elements?",
    "options": [
      "Cartridge",
      "Sand",
      "DE",
      "Pump basket"
    ],
    "correct": "DE",
    "seconds": 15
  },
  {
    "id": "c9-demo-2",
    "text": "Which maintenance is outside cleaner duties?",
    "options": [
      "Checking PSI",
      "Opening a cartridge filter tank",
      "Approved sand backwash",
      "Trained air relief"
    ],
    "correct": "Opening a cartridge filter tank",
    "seconds": 15
  },
  {
    "id": "c9-demo-3",
    "text": "What does the filter gauge measure?",
    "options": [
      "Pressure",
      "Chlorine",
      "Water temperature",
      "Pump speed"
    ],
    "correct": "Pressure",
    "seconds": 15
  },
  {
    "id": "c9-demo-4",
    "text": "What must happen before changing a filter valve?",
    "options": [
      "Leave pump on",
      "Rotate quickly",
      "Move to waste first",
      "Safely shut down, isolate, prevent restart and relieve pressure"
    ],
    "correct": "Safely shut down, isolate, prevent restart and relieve pressure",
    "seconds": 20
  },
  {
    "id": "c9-demo-5",
    "text": "Which reading is a fair comparison with the clean baseline?",
    "options": [
      "Any pump speed",
      "Same pump speed and operating conditions",
      "Only yesterday's reading",
      "The largest reading"
    ],
    "correct": "Same pump speed and operating conditions",
    "seconds": 15
  },
  {
    "id": "c9-demo-6",
    "text": "What do you do with a damaged filter clamp?",
    "options": [
      "Keep clear and contact leadership; safely stop if authorized",
      "Tighten it",
      "Remove it",
      "Ignore it"
    ],
    "correct": "Keep clear and contact leadership; safely stop if authorized",
    "seconds": 20
  },
  {
    "id": "c9-demo-7",
    "text": "For a trained multiport sand filter with rinse, which is the normal cleaning sequence?",
    "options": [
      "Filter, rinse, backwash",
      "Waste, filter, rinse",
      "Backwash, rinse, filter; safe shutdown each valve move",
      "Rinse only"
    ],
    "correct": "Backwash, rinse, filter; safe shutdown each valve move",
    "seconds": 20
  },
  {
    "id": "c9-demo-8",
    "text": "What determines the DE charge after backwashing?",
    "options": [
      "Pool size alone",
      "The color of the water",
      "Whatever is left in the bucket",
      "The approved model and specific service procedure"
    ],
    "correct": "The approved model and specific service procedure",
    "seconds": 15
  },
  {
    "id": "c9-demo-9",
    "text": "What should happen if required DE protective gear is missing?",
    "options": [
      "Use a smaller scoop",
      "Tell leadership and don't start the affected task",
      "Work faster",
      "Ask a customer to pour it"
    ],
    "correct": "Tell leadership and don't start the affected task",
    "seconds": 15
  },
  {
    "id": "c9-demo-10",
    "text": "What belongs in the filter service report?",
    "options": [
      "Actual pressure, operating condition, tasks, dose if used and exceptions",
      "Only clean or dirty",
      "A guessed reading",
      "Only the date"
    ],
    "correct": "Actual pressure, operating condition, tasks, dose if used and exceptions",
    "seconds": 20
  }
];
