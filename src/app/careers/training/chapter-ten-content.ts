import type { LessonCard } from "./chapter-one-lesson";

// Public practice examples only. The official question bank stays private.
export const chapterTenCards: LessonCard[] = [
  {
    "kicker": "Meet the equipment",
    "title": "Know what runs the pool.",
    "takeaway": "A pool has more than a pump and filter.",
    "photo": "/images/pump-proof-photo.png",
    "photoAlt": "Real pool equipment and plumbing",
    "visual": "finish",
    "steps": [
      {
        "title": "Controls",
        "text": "A timer or automation system can turn equipment on and off."
      },
      {
        "title": "Extra equipment",
        "text": "Heaters, salt cells, feeders and autofills help take care of the pool."
      },
      {
        "title": "Your job",
        "text": "Know what each part does, check what you can see safely and let leadership know what's wrong. No repairs or settings changes."
      }
    ],
    "check": {
      "prompt": "What does pool automation do?",
      "choices": [
        "Runs equipment and schedules.",
        "Replaces the filter.",
        "Tests all chemicals for you."
      ],
      "correct": 0,
      "why": "Automation runs equipment. You still need to clean, test and report."
    },
    "diagram": {
      "kind": "parts",
      "title": "Tap the equipment types",
      "items": [
        {
          "label": "Controls",
          "description": "Timers and automation."
        },
        {
          "label": "Heater",
          "description": "Warms the water."
        },
        {
          "label": "Salt cell",
          "description": "Helps make chlorine."
        },
        {
          "label": "Autofill",
          "description": "Helps maintain water level."
        }
      ]
    },
    "photoReference": {
      "label": "See a real pool automation system",
      "url": "https://www.flowandfiltrationsolutions.pentair.com/en-us/products/residential/pool-spa-equipment/pool-automation/easytouch_controlsystems.html"
    }
  },
  {
    "kicker": "Pump schedules",
    "title": "A pump can be off for a reason.",
    "takeaway": "Not every pool runs its pump all day.",
    "photo": "/images/services/pump-proof-photo.png",
    "photoAlt": "Real pool pump and plumbing",
    "visual": "finish",
    "steps": [
      {
        "title": "Know the schedule",
        "text": "Read the account notes and expected pump status. Timers and variable-speed pumps can follow a set schedule."
      },
      {
        "title": "Look before acting",
        "text": "If the pump is off or slower than expected, compare the notes and safe observations first. Don't assume it's broken or change the speed."
      },
      {
        "title": "No reprogramming",
        "text": "Don't adjust the clock, schedule, timer tabs, RPM or breaker to make it run longer. Tell leadership if it doesn't match the expected state."
      }
    ],
    "check": {
      "prompt": "The pump is off during its scheduled off time. What do you do?",
      "choices": [
        "Change the timer.",
        "Record what you see and follow the account's approved visit steps.",
        "Switch every breaker on."
      ],
      "correct": 1,
      "why": "An off pump can be normal. If service needs circulation and you can't safely complete it as trained, report the exception."
    },
    "diagram": {
      "kind": "steps",
      "title": "Read the schedule first",
      "items": [
        {
          "label": "Account notes",
          "description": "Expected schedule and speed."
        },
        {
          "label": "Observe",
          "description": "On, off, speed or visible flow."
        },
        {
          "label": "Report",
          "description": "Any mismatch or incomplete task."
        }
      ]
    },
    "photoReference": {
      "label": "See an actual mechanical pool timer",
      "url": "https://www.intermatic.com/Catalog/us/Products/Timer-Controls/Mechanical-Time-Switches/T104"
    }
  },
  {
    "kicker": "Automation modes",
    "title": "Don't leave a pool in manual mode.",
    "takeaway": "The controller can run the pool, spa, lights and more.",
    "photo": "/images/pump-proof-photo.png",
    "photoAlt": "Real pool equipment and plumbing",
    "visual": "finish",
    "steps": [
      {
        "title": "Auto",
        "text": "Usually means the controller follows its programmed schedule."
      },
      {
        "title": "Service / manual",
        "text": "May change or stop normal schedules and may allow equipment to start or stop differently. Timeout can also restart normal operation."
      },
      {
        "title": "Read, don't change",
        "text": "Only use the specifically approved pump control or breaker for trained service. Don't switch controller modes, menus, schedules or settings. Report a mode that doesn't match the account notes."
      }
    ],
    "check": {
      "prompt": "A controller says Service, but the account normally runs in Auto. What do you do?",
      "choices": [
        "Switch modes without asking.",
        "Ignore it.",
        "Document the display and tell leadership."
      ],
      "correct": 2,
      "why": "Mode changes can affect more than the pump. Leadership should confirm the correct setting."
    },
    "diagram": {
      "kind": "parts",
      "title": "Tap the example modes",
      "items": [
        {
          "label": "Auto",
          "description": "Runs saved schedules."
        },
        {
          "label": "Service / Manual",
          "description": "Local/manual operation; schedules may pause."
        },
        {
          "label": "Timeout",
          "description": "Manual mode may return to Auto on its own."
        }
      ]
    },
    "photoReference": {
      "label": "See EasyTouch mode examples (manufacturer guide)",
      "url": "https://www.pentair.com/content/dam/extranet/nam/pentair-pool/residential/automation/easytouch/manual/easytouch-control-system-8-and-4-users-guide.pdf"
    }
  },
  {
    "kicker": "Safety and freeze protection",
    "title": "Don't fight the system.",
    "takeaway": "A schedule or freeze protection can restart equipment on its own.",
    "photo": "/images/pump-proof-photo.png",
    "photoAlt": "Real pool equipment and plumbing",
    "visual": "finish",
    "steps": [
      {
        "title": "Freeze protection",
        "text": "Some systems run pumps when it's cold. Don't disable it or override it. If it seems wrong, contact leadership."
      },
      {
        "title": "Unexpected start",
        "text": "A stopped pump may restart automatically. Follow the safe isolation, restart prevention and pressure-release steps from Chapters 8 and 9 before trained service."
      },
      {
        "title": "Electrical warning",
        "text": "Never open electrical covers, touch wet/damaged controls, reset a tripped breaker or bypass a safety switch. Keep clear and tell leadership right away."
      }
    ],
    "check": {
      "prompt": "The pump is off, but its timer can turn it back on. Can you open the pump pod?",
      "choices": [
        "No. Use the full trained isolation and pressure-release procedure first.",
        "Yes, because it is quiet.",
        "Yes, if it's a quick cleaning."
      ],
      "correct": 0,
      "why": "Schedules can start equipment unexpectedly. Silence is not proof that it is safe."
    },
    "diagram": {
      "kind": "steps",
      "title": "Protect yourself from restart",
      "items": [
        {
          "label": "Stop",
          "description": "Use approved safe control."
        },
        {
          "label": "Isolate",
          "description": "Prevent automatic restart."
        },
        {
          "label": "Verify",
          "description": "Confirm safe pressure and energy state before authorized work."
        }
      ]
    }
  },
  {
    "kicker": "Heaters",
    "title": "Warm water takes more than one machine.",
    "takeaway": "Heaters and heat pumps warm water; they're not part of your repair duties.",
    "photo": "/images/pump-proof-photo.png",
    "photoAlt": "Real pool equipment and plumbing",
    "visual": "finish",
    "steps": [
      {
        "title": "Gas heater",
        "text": "Burns fuel to warm the water. An electric heat pump moves heat from the air into the water."
      },
      {
        "title": "Look at the display",
        "text": "If safe, note a warning code, current state and visible leaks. Don't change temperature or settings, force a start or test the heater."
      },
      {
        "title": "Gas smell or smoke",
        "text": "Leave the area, warn others away if safe, and call 911 or the gas utility from a safe location for suspected gas leaks; call 911 for fire. Don't touch switches or use a phone near a gas leak. Notify leadership once safe."
      }
    ],
    "check": {
      "prompt": "You smell gas near a pool heater. What do you do?",
      "choices": [
        "Turn the pump breaker off right there.",
        "Leave the area, keep others away if safe and call for emergency help from a safe location.",
        "Open the heater to check."
      ],
      "correct": 1,
      "why": "Do not operate switches or try to find or repair a gas leak."
    },
    "photoReference": {
      "label": "See a real gas pool heater",
      "url": "https://www.pentair.com/en-us/pool-spa/products/heaters-heat-pumps/mastertemp-high-performance-heater.html"
    }
  },
  {
    "kicker": "Salt systems",
    "title": "Saltwater still needs chlorine.",
    "takeaway": "A salt cell uses salt and electricity to make chlorine.",
    "photo": "/images/pump-proof-photo.png",
    "photoAlt": "Real pool equipment and plumbing",
    "visual": "finish",
    "steps": [
      {
        "title": "Find the salt cell",
        "text": "Often installed on the return plumbing. Look for the model and readable lights or display from a safe spot."
      },
      {
        "title": "Warning lights",
        "text": "Low salt, no flow, cold water or cell alerts can affect chlorine production. Meanings vary by model; record the exact display and actual water test."
      },
      {
        "title": "Don't guess",
        "text": "Never change output, boost, bypass flow protection, remove the cell or add salt based on a light alone. Follow the approved chemistry instructions and tell leadership about alerts."
      }
    ],
    "check": {
      "prompt": "The salt cell shows a no-flow warning. What should you do?",
      "choices": [
        "Turn up its output.",
        "Ignore it if the pool looks clear.",
        "Report the warning and actual test readings; check only safe visible flow signs."
      ],
      "correct": 2,
      "why": "A flow warning can mean the cell isn't making chlorine. Never bypass a safety sensor."
    },
    "diagram": {
      "kind": "parts",
      "title": "Tap the status examples",
      "items": [
        {
          "label": "Salt",
          "description": "Check the model's indicator; don't add salt from a light alone."
        },
        {
          "label": "Flow",
          "description": "May stop chlorine production if flow is too low."
        },
        {
          "label": "Cell / cold water",
          "description": "Record the exact status and compare with model guidance."
        }
      ]
    },
    "photoReference": {
      "label": "See a real salt chlorine generator",
      "url": "https://www.pentair.com/en-us/pool-spa/products/water-treatment/intellichlor-salt-chlorine-generator.html"
    }
  },
  {
    "kicker": "Chemical equipment",
    "title": "Leave feeders and dosing equipment closed.",
    "takeaway": "Automatic feeders help add chemicals, but they don't replace testing.",
    "photo": "/images/pump-proof-photo.png",
    "photoAlt": "Real pool equipment and plumbing",
    "visual": "finish",
    "steps": [
      {
        "title": "Recognize the equipment",
        "text": "Some pools have a tablet feeder, chemical tank, dosing pump or sensor. Read visible labels and note anything unusual."
      },
      {
        "title": "Don't open or adjust",
        "text": "No opening feeder lids, changing feed settings, refilling dosing tanks or mixing products. Only do separate approved water-care tasks."
      },
      {
        "title": "Leaks or fumes",
        "text": "Keep clear of leaking or fuming chemical equipment, stop affected work and contact leadership from a safe place. For breathing problems or serious exposure call 911 and follow Chapter 2 first aid."
      }
    ],
    "check": {
      "prompt": "A dosing tank is leaking. What should you do?",
      "choices": [
        "Keep clear, stop affected work and tell leadership.",
        "Open it and try to fix it.",
        "Add a different chemical."
      ],
      "correct": 0,
      "why": "Chemical equipment can contain concentrated chemicals. Report safely; do not repair or mix products."
    },
    "diagram": {
      "kind": "parts",
      "title": "Recognize the chemical system",
      "items": [
        {
          "label": "Feeder",
          "description": "May release sanitizer into water."
        },
        {
          "label": "Dosing pump",
          "description": "Can feed chemicals automatically."
        },
        {
          "label": "Sensors",
          "description": "May monitor water conditions; actual test results still matter."
        }
      ]
    }
  },
  {
    "kicker": "Water level and autofill",
    "title": "A pool shouldn't keep filling forever.",
    "takeaway": "An autofill tops up water when the level drops.",
    "photo": "/images/proof-pool-comparison-2.png",
    "photoAlt": "Real swimming pool service photo",
    "visual": "finish",
    "steps": [
      {
        "title": "Check the waterline",
        "text": "Compare with the pool's usual level and account notes. Look for a low or very high waterline, overflow or active water loss."
      },
      {
        "title": "Spot the warning",
        "text": "A stuck fill valve can waste water or overflow. A low water level can keep water from reaching the skimmer."
      },
      {
        "title": "Don't rebuild it",
        "text": "Don't adjust the float, open plumbing or change valves. Report the high/low level and visible symptom promptly. If the pump is at risk, safely stop affected operation if authorized."
      }
    ],
    "check": {
      "prompt": "The pool is overflowing and you hear water still running. What do you do?",
      "choices": [
        "Pull the float apart.",
        "Take safe photos, report the overflow promptly and follow leadership's instructions.",
        "Ignore it."
      ],
      "correct": 1,
      "why": "An overflow or low water level can cause property or equipment damage. Don't invent a repair."
    },
    "diagram": {
      "kind": "pool",
      "title": "Tap the water-level clues",
      "items": [
        {
          "label": "Too low",
          "description": "Skimmer may draw air; report."
        },
        {
          "label": "Expected level",
          "description": "Compare with account instructions."
        },
        {
          "label": "Too high",
          "description": "Look for active overflow or unusual filling."
        }
      ]
    }
  },
  {
    "kicker": "Spa and water features",
    "title": "One set of controls can run a lot.",
    "takeaway": "A shared pump may run different pool or spa features.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Real Shipwrecked swimming pool after service",
    "visual": "finish",
    "steps": [
      {
        "title": "Pool and spa mode",
        "text": "Some pool/spa systems share a pump, filter and heater. Automated valves can change where water goes."
      },
      {
        "title": "Waterfalls, lights and jets",
        "text": "These may run on their own schedule or a separate system. Don't switch modes, adjust valves or change settings to test them."
      },
      {
        "title": "Watch for problems",
        "text": "Low spa water, unusual draining, no flow, an unexpected feature or suspected electrical issue needs leadership. For possible electrical hazards, keep people out and away; call 911 if there is an emergency."
      }
    ],
    "check": {
      "prompt": "A spa is draining in an unexpected way. What do you do?",
      "choices": [
        "Switch the valves until it fills.",
        "Leave it without a report.",
        "Record its condition and tell leadership promptly."
      ],
      "correct": 2,
      "why": "A shared system can move water between pool and spa. Don't guess at valve positions."
    },
    "diagram": {
      "kind": "parts",
      "title": "Tap the shared system",
      "items": [
        {
          "label": "Pool",
          "description": "Normal pool circulation."
        },
        {
          "label": "Spa",
          "description": "May use the same pump and heater."
        },
        {
          "label": "Features",
          "description": "May have separate circuits and schedules."
        }
      ]
    }
  },
  {
    "kicker": "Before you leave",
    "title": "Check the equipment, then report.",
    "takeaway": "A clean pool matters. So does leaving the equipment right.",
    "photo": "/images/services/weekly-services-detail.png",
    "photoAlt": "Real pool cleaning service photo",
    "visual": "finish",
    "steps": [
      {
        "title": "Check the expected state",
        "text": "Look at pump status, visible flow, actual filter PSI, and visible control or equipment alerts. Confirm the approved operating state after any trained service."
      },
      {
        "title": "Document what you saw",
        "text": "Record the exact alert, model if readable, actual readings, safe photo, actions and any work you couldn't do. Tell leadership about exceptions."
      },
      {
        "title": "Finish the visit",
        "text": "Complete the rest of the required service and leave gates and fences as found. No guessed diagnosis or false checkmarks."
      }
    ],
    "check": {
      "prompt": "You can't confirm why the controller shows an error. What goes in the report?",
      "choices": [
        "Exact error, actual observations, any work missed and leadership notified.",
        "Everything working.",
        "A guessed repair diagnosis."
      ],
      "correct": 0,
      "why": "The actual warning and conditions help leadership decide what to do next."
    },
    "diagram": {
      "kind": "steps",
      "title": "Four checks before you leave",
      "items": [
        {
          "label": "Pump",
          "description": "Expected status and flow."
        },
        {
          "label": "Filter",
          "description": "Actual PSI."
        },
        {
          "label": "Extras",
          "description": "Visible equipment alerts and water level."
        },
        {
          "label": "Report",
          "description": "True notes, photos and exceptions."
        }
      ]
    }
  }
];

export const chapterTenQuestions = [
  {
    "id": "c10-demo-1",
    "text": "What is an automation controller mainly for?",
    "options": [
      "Store filter sand",
      "Run equipment and saved schedules",
      "Hold DE powder",
      "Remove leaves"
    ],
    "correct": "Run equipment and saved schedules",
    "seconds": 15
  },
  {
    "id": "c10-demo-2",
    "text": "The pump is slower than yesterday. What do you check first?",
    "options": [
      "Expected schedule and operating state",
      "Change its RPM",
      "Reset the breaker",
      "Open the motor"
    ],
    "correct": "Expected schedule and operating state",
    "seconds": 15
  },
  {
    "id": "c10-demo-3",
    "text": "A controller is in an unexpected mode. What's your next step?",
    "options": [
      "Remove the panel",
      "Change to Service",
      "Report the displayed mode to leadership",
      "Reprogram the schedule"
    ],
    "correct": "Report the displayed mode to leadership",
    "seconds": 15
  },
  {
    "id": "c10-demo-4",
    "text": "Can a timer or freeze protection restart an idle pump?",
    "options": [
      "Only with a customer present",
      "Never",
      "Only if the filter is clean",
      "Yes; use approved safe isolation before authorized work"
    ],
    "correct": "Yes; use approved safe isolation before authorized work",
    "seconds": 20
  },
  {
    "id": "c10-demo-5",
    "text": "What is the safest response to a suspected gas leak?",
    "options": [
      "Leave, avoid switches, call emergency help from safety",
      "Switch off everything at the heater",
      "Open the cover",
      "Keep cleaning"
    ],
    "correct": "Leave, avoid switches, call emergency help from safety",
    "seconds": 20
  },
  {
    "id": "c10-demo-6",
    "text": "What does a salt cell help create?",
    "options": [
      "Heat",
      "Chlorine",
      "Filter pressure",
      "Alkalinity"
    ],
    "correct": "Chlorine",
    "seconds": 15
  },
  {
    "id": "c10-demo-7",
    "text": "What do you do with an unexpected salt-cell warning?",
    "options": [
      "Add a bag of salt automatically",
      "Press Boost",
      "Document the warning and actual water tests",
      "Bypass the flow sensor"
    ],
    "correct": "Document the warning and actual water tests",
    "seconds": 15
  },
  {
    "id": "c10-demo-8",
    "text": "A chemical feeder has a leak. What is your job?",
    "options": [
      "Open the lid",
      "Add other chemicals",
      "Wipe it while it runs",
      "Keep clear, stop affected work and notify leadership"
    ],
    "correct": "Keep clear, stop affected work and notify leadership",
    "seconds": 20
  },
  {
    "id": "c10-demo-9",
    "text": "What might an autofill fault cause?",
    "options": [
      "Overflow or an unusual water level",
      "Higher pump RPM directly",
      "A clean filter by itself",
      "A changed heater set point"
    ],
    "correct": "Overflow or an unusual water level",
    "seconds": 15
  },
  {
    "id": "c10-demo-10",
    "text": "What should you report if a spa is draining unexpectedly?",
    "options": [
      "A made-up valve diagnosis",
      "Observed water level and conditions, safe photo and leadership notified",
      "Mark spa normal",
      "Change valve positions first"
    ],
    "correct": "Observed water level and conditions, safe photo and leadership notified",
    "seconds": 20
  }
];
