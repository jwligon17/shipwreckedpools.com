import type { LessonCard } from "./chapter-one-lesson";

// Public practice examples only. The official question bank stays private.
export const chapterEightCards: LessonCard[] = [
  {
    "kicker": "Follow the water",
    "title": "The pump keeps water moving.",
    "takeaway": "Think of the pool pump as the heart of the pool.",
    "photo": "/images/services/pump-proof-photo.png",
    "photoAlt": "Real pool pump with basket lid, motor and plumbing",
    "visual": "finish",
    "steps": [
      {
        "title": "Water comes in",
        "text": "Water travels from the pool's skimmers and other suction outlets to the pump basket."
      },
      {
        "title": "The pump pushes water",
        "text": "The motor turns a part inside called the impeller. It moves water through the filter."
      },
      {
        "title": "Cleaned water returns",
        "text": "Water goes back to the pool through the return jets, sometimes passing through a heater or other equipment first."
      }
    ],
    "check": {
      "prompt": "What does the pump do?",
      "choices": [
        "Catches all the tiny dirt by itself.",
        "Moves water through the pool system.",
        "Adds chlorine by itself."
      ],
      "correct": 1,
      "why": "The pump moves the water. The filter catches finer dirt."
    },
    "diagram": {
      "kind": "flow",
      "title": "Tap the water's path",
      "items": [
        {
          "label": "Pool intakes",
          "description": "Skimmers and other suction outlets draw water."
        },
        {
          "label": "Pump basket & pump",
          "description": "Basket catches larger debris; the pump moves water."
        },
        {
          "label": "Filter",
          "description": "Catches smaller dirt."
        },
        {
          "label": "Return jets",
          "description": "Send water back to the pool."
        }
      ]
    },
    "photoReference": {
      "label": "See the actual pump and its parts (manufacturer example)",
      "url": "https://www.pentair.com/content/dam/extranet/nam/pentair-pool/residential/pumps/whisperflo/manuals/whisperflo-DOE-manual-2021-english.pdf"
    }
  },
  {
    "kicker": "Find the parts",
    "title": "Know what you're looking at.",
    "takeaway": "You don't need to be a repair tech to spot a problem.",
    "photo": "/images/pump-proof-photo.png",
    "photoAlt": "Real swimming pool equipment with pump and filter",
    "visual": "finish",
    "steps": [
      {
        "title": "Pump pod",
        "text": "The front housing has a lid over the removable basket. The basket catches leaves and debris."
      },
      {
        "title": "Motor and impeller",
        "text": "The motor turns the impeller inside the pump. You cannot tell that it is turning just because you hear a noise."
      },
      {
        "title": "Filter gauge and returns",
        "text": "Look at the filter pressure reading and the water moving at the returns. Do not take parts apart to check them."
      }
    ],
    "check": {
      "prompt": "Where is the pump pod basket?",
      "choices": [
        "Inside the pump's front housing under the lid.",
        "Inside the pool filter tank.",
        "Behind the electrical cover."
      ],
      "correct": 0,
      "why": "The basket in the front housing is the only pump part you are trained to remove for normal cleaning."
    },
    "diagram": {
      "kind": "parts",
      "title": "Tap each pump area",
      "items": [
        {
          "label": "Lid & basket",
          "description": "Removable lid and basket for routine cleaning, only after safe isolation."
        },
        {
          "label": "Impeller housing",
          "description": "Moves water internally. Do not open or reach inside."
        },
        {
          "label": "Motor",
          "description": "Drives the impeller. Do not open or repair."
        }
      ]
    },
    "photoReference": {
      "label": "See the actual pump and its parts (manufacturer example)",
      "url": "https://www.pentair.com/content/dam/extranet/nam/pentair-pool/residential/pumps/whisperflo/manuals/whisperflo-DOE-manual-2021-english.pdf"
    }
  },
  {
    "kicker": "Normal circulation",
    "title": "Listen, look and compare.",
    "takeaway": "A pump can sound like it's on without actually moving water.",
    "photo": "/images/services/pump-proof-photo.png",
    "photoAlt": "Installed pool pump and basket housing",
    "visual": "finish",
    "steps": [
      {
        "title": "Listen from a safe spot",
        "text": "A working pump usually has a steady motor sound. Variable-speed pumps can be very quiet or change tone."
      },
      {
        "title": "Look for water movement",
        "text": "Look through the clear lid if fitted and check for visible flow at the returns. Check the pool water level and the gauge reading against the account's normal setup."
      },
      {
        "title": "Is it meant to be on?",
        "text": "Some pumps are scheduled to be off or run at low speed. Read the customer notes. Don't change settings to test it."
      }
    ],
    "check": {
      "prompt": "A pump sounds normal, but there is no visible circulation when it should be running. What's next?",
      "choices": [
        "Assume it's working because you hear it.",
        "Change its speed and valves at random.",
        "Treat it as a possible problem; check visible clues and contact leadership."
      ],
      "correct": 2,
      "why": "Sound alone is not proof of circulation. Compare with the normal account setup and report missing flow."
    }
  },
  {
    "kicker": "Humming isn't running",
    "title": "Hear a hum? Look for flow.",
    "takeaway": "A steady hum with no flow can mean the motor is trying to start but is stuck.",
    "photo": "/images/services/pump-proof-photo.png",
    "photoAlt": "Real pool pump motor and plumbing; sound clues described separately",
    "visual": "finish",
    "steps": [
      {
        "title": "Normal sound",
        "text": "A normal motor may hum softly, but a working pump also shows water moving when it should be running."
      },
      {
        "title": "Warning sounds",
        "text": "A loud, steady buzz with no flow, grinding, squealing, rattling or repeated attempts to start can signal trouble. Sound alone cannot tell you what broke."
      },
      {
        "title": "Don't force it",
        "text": "If the pump appears stalled or abnormal, stop it only using the approved safe control if trained; keep clear and tell leadership. Do not restart repeatedly, reach into it or try to turn the impeller."
      }
    ],
    "check": {
      "prompt": "The pump is loudly humming, but water isn't moving. What do you do?",
      "choices": [
        "Keep it running until it frees itself.",
        "Safely stop it if authorized, document the symptom and tell leadership.",
        "Turn the impeller by hand while powered."
      ],
      "correct": 1,
      "why": "A jammed impeller is one possible cause, but a stalled motor or electrical fault may also be involved. Stop and get qualified help."
    },
    "diagram": {
      "kind": "steps",
      "title": "Listen → look → act",
      "items": [
        {
          "label": "Listen",
          "description": "Buzzing, grinding or repeated starts are clues, not a diagnosis."
        },
        {
          "label": "Look",
          "description": "Check visible movement and the normal account setup from a safe place."
        },
        {
          "label": "Stop if authorized",
          "description": "Use only the approved safe control; don't touch powered parts."
        },
        {
          "label": "Report",
          "description": "Tell leadership the symptoms, when they started and what you observed."
        }
      ]
    }
  },
  {
    "kicker": "Air or no water",
    "title": "Don't let it run dry.",
    "takeaway": "A pump needs water to work. Running without water can damage it fast.",
    "photo": "/images/pump-proof-photo.png",
    "photoAlt": "Pool pump and filter equipment pad",
    "visual": "finish",
    "steps": [
      {
        "title": "Look for clues",
        "text": "An empty or partly empty pump pot, lots of bubbles, no return flow, low pool water or a slurping skimmer may indicate an issue. Small bubbles during normal startup can be temporary."
      },
      {
        "title": "Check before assuming",
        "text": "Compare the water level, visible baskets, schedule and pressure with the account instructions. Do not open a pump that ran dry, failed to prime, is hot or may be under pressure."
      },
      {
        "title": "Protect the pump",
        "text": "If it's running dry or not moving water as expected, safely stop it if authorized and notify leadership. Don't keep restarting it or open it to add water."
      }
    ],
    "check": {
      "prompt": "The pump is running with an empty pot and no flow. What should you do?",
      "choices": [
        "Safely stop it if authorized; do not open it and tell leadership.",
        "Unscrew the hot lid to add water.",
        "Wait until the end of the visit to tell anyone."
      ],
      "correct": 0,
      "why": "A dry or failed-to-prime pump can have dangerous heat and trapped pressure. Keep clear; get leadership."
    },
    "diagram": {
      "kind": "steps",
      "title": "When circulation looks wrong",
      "items": [
        {
          "label": "Water level",
          "description": "Is the pool water at the account's normal level?"
        },
        {
          "label": "Visible pot and flow",
          "description": "Look through the lid, check returns and note the gauge."
        },
        {
          "label": "Protect equipment",
          "description": "If dry or stalled, stop only by approved safe control if trained."
        },
        {
          "label": "Escalate",
          "description": "Document and contact leadership; no priming a failed pump yourself."
        }
      ]
    }
  },
  {
    "kicker": "Before opening the pot",
    "title": "Off isn't always safe.",
    "takeaway": "Timers can restart a pump. Pressure can still be trapped after it stops.",
    "photo": "/images/services/pump-proof-photo.png",
    "photoAlt": "Pump lid and pressurized filtration plumbing",
    "visual": "finish",
    "steps": [
      {
        "title": "Only if trained",
        "text": "Use the exact account and pump model's basket-cleaning procedure. If you don't know it or can't follow it safely, tell leadership."
      },
      {
        "title": "Isolate power and pressure",
        "text": "Use the approved shutdown and energy-isolation procedure, prevent automatic or accidental restart, release pressure by the approved filter air-relief steps and verify it's safe. A quiet motor or zero gauge alone isn't enough."
      },
      {
        "title": "Never open a suspect pump",
        "text": "Don't open the lid if the pump ran dry, failed to prime, is hot, damaged or may still hold pressure. No electrical covers, tripped breaker resets or unknown valves."
      }
    ],
    "check": {
      "prompt": "The motor has stopped on its timer. Can you open the pump pot?",
      "choices": [
        "Yes, because it is quiet.",
        "Yes, if you work quickly.",
        "No. Follow the trained isolation, restart prevention and pressure-release checks first."
      ],
      "correct": 2,
      "why": "A timer can restart the pump. Stored pressure and hot water can cause injury even after the motor stops."
    },
    "diagram": {
      "kind": "steps",
      "title": "The safety check before opening",
      "items": [
        {
          "label": "Trained & authorized",
          "description": "Know the exact account/model procedure; otherwise stop and ask."
        },
        {
          "label": "Power isolated",
          "description": "Follow the approved energy-control procedure and prevent restart."
        },
        {
          "label": "Pressure released",
          "description": "Use trained air-relief procedure; verify pressure is gone."
        },
        {
          "label": "Safe condition",
          "description": "Only open routine basket lid if cool, safe and confirmed; no dry-run or failed-prime pump."
        }
      ]
    }
  },
  {
    "kicker": "Pump pod basket",
    "title": "Empty it, rinse it, seat it.",
    "takeaway": "A packed basket restricts water and can strain the pump.",
    "photo": "/images/services/pump-proof-photo.png",
    "photoAlt": "Pump basket lid and housing on installed pool equipment",
    "visual": "finish",
    "steps": [
      {
        "title": "Open only when safe",
        "text": "After the trained isolation and pressure checks, remove only the normal basket lid and basket. No reaching into openings at the back of the pot."
      },
      {
        "title": "Clean the basket",
        "text": "Dispose of debris in the proper spot and rinse the basket. Check for cracks or damage. Do not force a stuck lid or basket."
      },
      {
        "title": "Put it back correctly",
        "text": "Seat the basket in its proper position. Check the lid seal for dirt or damage and close the lid as taught. If it won't seal, report it and don't run it."
      }
    ],
    "check": {
      "prompt": "The pump basket is cracked or the lid won't seat properly. What do you do?",
      "choices": [
        "Force the lid shut.",
        "Keep the pump off and tell leadership.",
        "Run it with no basket."
      ],
      "correct": 1,
      "why": "A damaged or poorly seated basket/lid can cause problems. Do not run it until leadership resolves it."
    },
    "diagram": {
      "kind": "steps",
      "title": "Routine basket service",
      "items": [
        {
          "label": "Isolate & check",
          "description": "Confirm the safe model-specific procedure before touching the lid."
        },
        {
          "label": "Remove & empty",
          "description": "Lift only the removable basket; dispose of debris safely."
        },
        {
          "label": "Rinse & inspect",
          "description": "Check basket and lid seal for damage."
        },
        {
          "label": "Reinstall",
          "description": "Seat the basket and lid correctly. No forcing or repairs."
        }
      ]
    }
  },
  {
    "kicker": "After basket service",
    "title": "Make sure water moves again.",
    "takeaway": "The visit isn't done just because you put the basket back.",
    "photo": "/images/pump-proof-photo.png",
    "photoAlt": "Actual pool pump, filter and plumbing setup",
    "visual": "finish",
    "steps": [
      {
        "title": "Follow the trained restart",
        "text": "Only perform the required basket-service restoration steps on the known model, including water in the pot if required by the manual, safe valve positions as trained, and air release. Never improvise or repair a failed prime."
      },
      {
        "title": "Stand clear",
        "text": "Follow the approved restart and air-relief steps. Keep clear of pressure vessels. Never run a pump without water or against closed lines."
      },
      {
        "title": "Verify or stop",
        "text": "Check expected flow, lid seating, leaks, pressure and sound. If flow doesn't return during the approved normal start sequence or anything looks wrong, safely stop if authorized and tell leadership."
      }
    ],
    "check": {
      "prompt": "After the approved restart, water isn't moving as expected. What now?",
      "choices": [
        "Keep restarting until it works.",
        "Open the lid while the pump is running.",
        "Stop safely if authorized, report the failed restart and do not troubleshoot further."
      ],
      "correct": 2,
      "why": "A failed restart needs qualified help. Do not keep running dry or attempt repairs."
    }
  },
  {
    "kicker": "Spot a leak or pressure change",
    "title": "Notice the small things.",
    "takeaway": "A puddle, strange gauge reading or unusual noise can be an early warning.",
    "photo": "/images/pump-proof-photo.png",
    "photoAlt": "Real pool equipment pad and pipe connections",
    "visual": "finish",
    "steps": [
      {
        "title": "Look for leaks",
        "text": "From a safe spot, look for fresh drips at the lid, pump body, motor connection or pipes. Note if water is near electrical equipment; stay clear and contact leadership immediately."
      },
      {
        "title": "Read the gauge",
        "text": "Record the actual filter PSI and whether the pump is running. Compare with the account's normal reading at that operating speed; pressure is not flow."
      },
      {
        "title": "Don't guess or fix",
        "text": "Take a safe photo or short video of the issue, describe where it is and tell leadership. Never tighten a pressurized part, adjust unknown valves or open equipment."
      }
    ],
    "check": {
      "prompt": "You find a new puddle near the pump and water close to the wiring. What should you do?",
      "choices": [
        "Keep clear, stop affected work and immediately notify leadership.",
        "Open the electrical cover to find the leak.",
        "Tighten every fitting with the pump running."
      ],
      "correct": 0,
      "why": "Water near electrical equipment can be dangerous. Keep clear and get qualified help."
    }
  },
  {
    "kicker": "Finish the visit",
    "title": "Show that the pump is okay — or say it isn't.",
    "takeaway": "Every visit needs an honest pump check, not just a checked box.",
    "photo": "/images/proof-pool-comparison-2.png",
    "photoAlt": "Real swimming pool before-and-after comparison",
    "visual": "finish",
    "steps": [
      {
        "title": "Check actual condition",
        "text": "Verify required basket service, water movement if the pump should be on, actual filter PSI and any leaks or unusual noise. If the pump is off by schedule, report that; don't start it without permission."
      },
      {
        "title": "Document the truth",
        "text": "Record the task you did, the actual reading and observations. If you couldn't safely clean the basket or verify circulation, say why and notify leadership."
      },
      {
        "title": "Finish everything else",
        "text": "Complete required skimmer baskets, robots, manual pool work and water testing. Leave equipment and gates as instructed; do not leave a known pump problem unreported."
      }
    ],
    "check": {
      "prompt": "The pump was humming without flow, and you told leadership. What should your report say?",
      "choices": [
        "Pump operating normally.",
        "Actual symptom, what you safely checked, pump status and leadership notified.",
        "Nothing because leadership already knows."
      ],
      "correct": 1,
      "why": "Report what actually happened, not a guess. Accurate photos and notes help leadership decide what to do."
    },
    "diagram": {
      "kind": "steps",
      "title": "Before you leave",
      "items": [
        {
          "label": "Basket",
          "description": "Required service completed safely or documented exception."
        },
        {
          "label": "Flow & sound",
          "description": "Observe the expected condition; don't guess."
        },
        {
          "label": "PSI & leaks",
          "description": "Actual gauge reading, pump status and visible conditions."
        },
        {
          "label": "Report & secure",
          "description": "Explain exceptions, tell leadership, and secure the property."
        }
      ]
    }
  }
];

export const chapterEightQuestions = [
  {
    "id": "c8-demo-1",
    "text": "What is the pool pump's main job?",
    "options": [
      "Heat the water.",
      "Move the water through the system.",
      "Measure chlorine.",
      "Catch every small particle."
    ],
    "correct": "Move the water through the system.",
    "seconds": 15
  },
  {
    "id": "c8-demo-2",
    "text": "What does the motor turn inside the pump?",
    "options": [
      "An impeller.",
      "A filter gauge.",
      "A skimmer basket.",
      "A return fitting."
    ],
    "correct": "An impeller.",
    "seconds": 15
  },
  {
    "id": "c8-demo-3",
    "text": "What can a loud hum with no water flow mean?",
    "options": [
      "The pump is definitely fine.",
      "The filter pressure is perfect.",
      "A possible stalled motor or jam; stop safely if authorized and report.",
      "It needs to run longer no matter what."
    ],
    "correct": "A possible stalled motor or jam; stop safely if authorized and report.",
    "seconds": 20
  },
  {
    "id": "c8-demo-4",
    "text": "What do you do if a pump is running dry or has failed to prime?",
    "options": [
      "Open the lid immediately.",
      "Keep restarting.",
      "Add water through the open lid while running.",
      "Safely stop if authorized, keep clear and contact leadership."
    ],
    "correct": "Safely stop if authorized, keep clear and contact leadership.",
    "seconds": 20
  },
  {
    "id": "c8-demo-5",
    "text": "What is required before opening a routine pump basket lid?",
    "options": [
      "Approved power isolation, restart prevention, pressure release and a verified safe condition.",
      "The motor only needs to be quiet.",
      "Just check the time.",
      "Turn the filter valve while running."
    ],
    "correct": "Approved power isolation, restart prevention, pressure release and a verified safe condition.",
    "seconds": 20
  },
  {
    "id": "c8-demo-6",
    "text": "What do you do with a cracked basket or lid that will not seat?",
    "options": [
      "Force the lid closed.",
      "Keep the pump off and tell leadership.",
      "Run without a basket.",
      "Ignore it."
    ],
    "correct": "Keep the pump off and tell leadership.",
    "seconds": 15
  },
  {
    "id": "c8-demo-7",
    "text": "A tripped breaker is found at a customer's pool. What should you do?",
    "options": [
      "Reset it over and over.",
      "Open the electrical panel.",
      "Stay clear and tell leadership; don't reset the fault.",
      "Try every breaker."
    ],
    "correct": "Stay clear and tell leadership; don't reset the fault.",
    "seconds": 20
  },
  {
    "id": "c8-demo-8",
    "text": "What is a filter PSI reading?",
    "options": [
      "Water temperature.",
      "Chlorine concentration.",
      "Motor speed.",
      "Pressure in the filter."
    ],
    "correct": "Pressure in the filter.",
    "seconds": 15
  },
  {
    "id": "c8-demo-9",
    "text": "What should you do if water is near electrical equipment?",
    "options": [
      "Keep clear, stop affected work and notify leadership immediately.",
      "Touch the wires to check.",
      "Tighten all pipes while running.",
      "Ignore it."
    ],
    "correct": "Keep clear, stop affected work and notify leadership immediately.",
    "seconds": 20
  },
  {
    "id": "c8-demo-10",
    "text": "What should you report when circulation cannot be verified?",
    "options": [
      "Pump operating normally.",
      "Actual pump condition, readings, safe checks and leadership notified.",
      "No details.",
      "A guessed repair diagnosis."
    ],
    "correct": "Actual pump condition, readings, safe checks and leadership notified.",
    "seconds": 15
  }
];
