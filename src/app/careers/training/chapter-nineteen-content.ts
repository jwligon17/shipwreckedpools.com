import type { LessonCard } from "./chapter-one-lesson";

// Public practice examples only. Official assessment bank stays private.
export const chapterNineteenCards: LessonCard[] = [
  {
    "kicker": "Finish strong",
    "title": "Take one last walk.",
    "takeaway": "Don't close the stop until you've checked the result.",
    "photo": "/images/careers/why-join-pool-photo.png",
    "photoAlt": "Pool and surrounding deck",
    "visual": "finish",
    "steps": [
      {
        "title": "Water",
        "text": "Look at the surface, bottom and edges."
      },
      {
        "title": "Equipment",
        "text": "Check the equipment and actual work from a safe spot."
      },
      {
        "title": "Property",
        "text": "Check tools, photos and gate security before leaving."
      }
    ],
    "check": {
      "prompt": "You're about to leave. What's the last step before closing the report?",
      "choices": [
        "A final walk-around and report check",
        "Just check the time",
        "Drive to the next stop"
      ],
      "correct": 0,
      "why": "A final check catches small misses before they become callbacks."
    },
    "diagram": {
      "kind": "steps",
      "title": "Final walk",
      "items": [
        {
          "label": "Water",
          "description": "Look at the result."
        },
        {
          "label": "Equipment",
          "description": "Check safe state."
        },
        {
          "label": "Property",
          "description": "Leave secure."
        }
      ]
    }
  },
  {
    "kicker": "Water",
    "title": "Look at the whole pool.",
    "takeaway": "A clean surface doesn't always mean a clean pool.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Clean pool water and visible pool floor",
    "visual": "finish",
    "steps": [
      {
        "title": "Look from the deck",
        "text": "Check the surface, floor, steps, corners and edges."
      },
      {
        "title": "Fix missed cleaning",
        "text": "Complete any safe required work you missed."
      },
      {
        "title": "If you can't see",
        "text": "Report poor visibility or other unsafe conditions, notify leadership and follow site closure rules."
      }
    ],
    "check": {
      "prompt": "The surface is clear, but leaves remain on the bottom. What now?",
      "choices": [
        "Leave because the top is clean",
        "Complete the required safe cleaning before leaving",
        "Mark the pool clean and move on"
      ],
      "correct": 1,
      "why": "The customer expects the whole pool to be clean, not just the top."
    },
    "diagram": {
      "kind": "steps",
      "title": "Look twice",
      "items": [
        {
          "label": "Surface",
          "description": "Floating debris."
        },
        {
          "label": "Bottom",
          "description": "Leaves and dirt."
        },
        {
          "label": "Edges",
          "description": "Steps and corners."
        }
      ]
    }
  },
  {
    "kicker": "Baskets and robots",
    "title": "Don't forget the small stuff.",
    "takeaway": "Check required baskets and both robots before you go.",
    "photo": "/images/poolskimmer.png",
    "photoAlt": "Pool skimmer equipment",
    "visual": "finish",
    "steps": [
      {
        "title": "Skimmer baskets",
        "text": "Confirm required baskets were emptied and the photo shows the result."
      },
      {
        "title": "Pump pot",
        "text": "Confirm the assigned cleaning or approved check was done and recorded. Never reopen energized or pressurized equipment."
      },
      {
        "title": "Robots",
        "text": "Confirm both skimmer and underwater robots were cleaned when present and assigned."
      }
    ],
    "check": {
      "prompt": "The pool has a skimmer robot and a scuba robot. Which should you check?",
      "choices": [
        "Only the one you used",
        "Neither if the pool is clear",
        "Both, when present and assigned"
      ],
      "correct": 2,
      "why": "Robots and baskets can get missed even when water looks great."
    },
    "diagram": {
      "kind": "steps",
      "title": "Small items",
      "items": [
        {
          "label": "Skimmer",
          "description": "Basket and proof."
        },
        {
          "label": "Pump pot",
          "description": "Assigned work."
        },
        {
          "label": "Robots",
          "description": "Both when present."
        }
      ]
    }
  },
  {
    "kicker": "Cleaning result",
    "title": "Check the floor and walls.",
    "takeaway": "If you skipped vacuuming under the approved rule, your photos should show why.",
    "photo": "/images/proof-pool-comparison-2.png",
    "photoAlt": "Real pool condition and cleaning results",
    "visual": "finish",
    "steps": [
      {
        "title": "Check the edges",
        "text": "Look at steps, seats, corners and walls."
      },
      {
        "title": "Check the floor",
        "text": "Finish required brushing or vacuuming if needed and safe."
      },
      {
        "title": "Show a valid change",
        "text": "Record approved brushing and skimming instead of vacuuming only when the existing state supports it and photos clearly show why."
      }
    ],
    "check": {
      "prompt": "You chose brushing and skimming instead of vacuuming under the approved rule. What proof is needed?",
      "choices": [
        "Clear photos of the pool's condition and the actual work recorded",
        "A checked vacuum box",
        "No proof if it looks good"
      ],
      "correct": 0,
      "why": "Photos and notes explain a valid change without pretending you vacuumed."
    },
    "diagram": {
      "kind": "steps",
      "title": "Cleaning result",
      "items": [
        {
          "label": "Check",
          "description": "Steps and walls."
        },
        {
          "label": "Check",
          "description": "Pool floor."
        },
        {
          "label": "Photo",
          "description": "Approved substitute."
        }
      ]
    }
  },
  {
    "kicker": "Equipment",
    "title": "Look and listen.",
    "takeaway": "A pump that sounds wrong needs attention, not a quick guess.",
    "photo": "/images/pump-proof-photo.png",
    "photoAlt": "Pool pump and equipment pad",
    "visual": "finish",
    "steps": [
      {
        "title": "Watch and listen",
        "text": "Check normal flow, visible leaks, unusual sounds and the readable pressure gauge from a safe spot."
      },
      {
        "title": "Stay in your lane",
        "text": "Only do trained, approved equipment tasks. Never work on live electrical parts or reach into moving equipment."
      },
      {
        "title": "If something is wrong",
        "text": "Don't restart unsafe equipment. Follow the safe-stop process and tell leadership now."
      }
    ],
    "check": {
      "prompt": "The pump is humming but not moving water. What do you do?",
      "choices": [
        "Keep trying until it runs",
        "Stop unsafe work and contact leadership; don't reach into it",
        "Leave it running and mark normal"
      ],
      "correct": 1,
      "why": "A humming pump may have a serious issue. Don't risk yourself or the equipment."
    },
    "diagram": {
      "kind": "steps",
      "title": "Equipment check",
      "items": [
        {
          "label": "Look",
          "description": "Flow and leaks."
        },
        {
          "label": "Listen",
          "description": "Unusual noise."
        },
        {
          "label": "Tell",
          "description": "Leadership if unsafe."
        }
      ]
    }
  },
  {
    "kicker": "Water care",
    "title": "Check the last water-care step.",
    "takeaway": "Don't leave before required water checks are done.",
    "photo": "/images/services/weekly-services-detail.png",
    "photoAlt": "Pool cleaning on a real residential pool",
    "visual": "finish",
    "steps": [
      {
        "title": "Check your work",
        "text": "Follow the product label and approved water-care steps, including required circulation, waiting or retesting."
      },
      {
        "title": "Show the results",
        "text": "Record actual readings, doses and required test photos on each body of water's page."
      },
      {
        "title": "Never guess safe",
        "text": "If required checks fail or cannot be done, contact leadership and follow the site's safety rules. Don't promise when people can swim."
      }
    ],
    "check": {
      "prompt": "A required retest doesn't pass. What now?",
      "choices": [
        "Say the water looks clear enough",
        "Change the number in the report",
        "Record it, contact leadership and follow the site's safety rules"
      ],
      "correct": 2,
      "why": "Clear water alone doesn't prove safe water."
    },
    "diagram": {
      "kind": "steps",
      "title": "Water care check",
      "items": [
        {
          "label": "Follow",
          "description": "Label and instructions."
        },
        {
          "label": "Retest",
          "description": "When required."
        },
        {
          "label": "Report",
          "description": "Actual result."
        }
      ]
    }
  },
  {
    "kicker": "Equipment and tools",
    "title": "Leave it the way it belongs.",
    "takeaway": "Put everything back in its approved state.",
    "photo": "/images/services/filter-cleaning.png",
    "photoAlt": "Pool filter equipment",
    "visual": "finish",
    "steps": [
      {
        "title": "Equipment",
        "text": "Leave pumps, valves, timers and robots as the customer's approved instructions say."
      },
      {
        "title": "Tools",
        "text": "Collect hoses, poles, nets, brushes and trash; leave the deck tidy."
      },
      {
        "title": "Chemicals",
        "text": "Close and secure containers properly before moving to the next stop."
      }
    ],
    "check": {
      "prompt": "You don't know what position a valve should be left in. What now?",
      "choices": [
        "Check the approved instructions or contact leadership",
        "Guess the usual position",
        "Turn all valves off"
      ],
      "correct": 0,
      "why": "Different equipment setups need different settings. Don't guess."
    },
    "diagram": {
      "kind": "steps",
      "title": "Put things back",
      "items": [
        {
          "label": "Equipment",
          "description": "Approved state."
        },
        {
          "label": "Tools",
          "description": "All collected."
        },
        {
          "label": "Chemicals",
          "description": "Closed and secured."
        }
      ]
    }
  },
  {
    "kicker": "Property",
    "title": "Check the gate last.",
    "takeaway": "Leave gates and fences secure as found.",
    "photo": "/images/careers/why-join-pool-photo.png",
    "photoAlt": "Pool and surrounding deck",
    "visual": "finish",
    "steps": [
      {
        "title": "Latch and lock",
        "text": "Follow the customer's instructions and leave the gate or fence as you found it."
      },
      {
        "title": "Damage",
        "text": "Note broken gates, fences or locks upon arrival, make a reasonable safe attempt to secure, and notify leadership."
      },
      {
        "title": "Proof",
        "text": "Take the required security photo, and don't leave a known unsafe barrier issue without an immediate handoff."
      }
    ],
    "check": {
      "prompt": "A latch is broken and you can't secure the gate safely. What now?",
      "choices": [
        "Ignore it because it was already broken",
        "Document it and tell leadership immediately",
        "Say it was locked"
      ],
      "correct": 1,
      "why": "You need to make a reasonable safe attempt and tell leadership, not claim it is secure."
    },
    "diagram": {
      "kind": "steps",
      "title": "Gate check",
      "items": [
        {
          "label": "Close",
          "description": "As found."
        },
        {
          "label": "Photo",
          "description": "Actual state."
        },
        {
          "label": "Tell",
          "description": "If damaged or unsafe."
        }
      ]
    }
  },
  {
    "kicker": "Final photos",
    "title": "Show the finished job.",
    "takeaway": "Take after photos that clearly show the real result.",
    "photo": "/images/services/one-time-cleans.png",
    "photoAlt": "Swimming pool after cleaning",
    "visual": "finish",
    "steps": [
      {
        "title": "Get a clear view",
        "text": "Show the finished water and required task proof for each assigned body of water."
      },
      {
        "title": "Review the photos",
        "text": "Make sure they're from this visit and readable; compare with the before photos."
      },
      {
        "title": "Fix the miss",
        "text": "If an assigned task is incomplete, complete it safely or record and report the reason you couldn't."
      }
    ],
    "check": {
      "prompt": "Your after photo is blurry. What should you do?",
      "choices": [
        "Reuse last week's photo",
        "Submit it anyway",
        "Retake a clear current photo while still onsite"
      ],
      "correct": 2,
      "why": "A clear current photo shows the actual result."
    },
    "diagram": {
      "kind": "steps",
      "title": "After photos",
      "items": [
        {
          "label": "Current",
          "description": "This visit."
        },
        {
          "label": "Clear",
          "description": "Easy to see."
        },
        {
          "label": "Compare",
          "description": "Before and after."
        }
      ]
    }
  },
  {
    "kicker": "Close the stop",
    "title": "Finish before you drive.",
    "takeaway": "The last report check happens while you're still safely parked.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Clean pool water and visible pool floor",
    "visual": "finish",
    "steps": [
      {
        "title": "Review all pages",
        "text": "Make sure actual work, readings, photos and notes match each body of water."
      },
      {
        "title": "Hand off problems",
        "text": "Notify leadership about anything unsafe, unfinished or outside your scope."
      },
      {
        "title": "Leave safely",
        "text": "Close the stop with actual time and completed report, then drive. Never use your phone while driving."
      }
    ],
    "check": {
      "prompt": "You find an unfinished task while reviewing the report. What do you do?",
      "choices": [
        "Finish it safely or record why it couldn't be done and notify as needed",
        "Mark it done because you are leaving",
        "Fix the report while driving"
      ],
      "correct": 0,
      "why": "Closing a stop means the work or its exception is honestly handled."
    },
    "diagram": {
      "kind": "steps",
      "title": "Ready to leave",
      "items": [
        {
          "label": "Review",
          "description": "Report and photos."
        },
        {
          "label": "Handoff",
          "description": "Any problems."
        },
        {
          "label": "Go",
          "description": "Only when ready."
        }
      ]
    }
  }
];

export const chapterNineteenQuestions = [
  {
    "id": "c19-demo-1",
    "text": "What should happen before closing a stop?",
    "options": [
      "A last walk-around",
      "An early departure",
      "Only a time check"
    ],
    "correct": "A last walk-around",
    "seconds": 15
  },
  {
    "id": "c19-demo-2",
    "text": "The pool bottom still has debris. What now?",
    "options": [
      "Leave if the surface is clear",
      "Complete required safe cleaning",
      "Take a surface photo only"
    ],
    "correct": "Complete required safe cleaning",
    "seconds": 15
  },
  {
    "id": "c19-demo-3",
    "text": "Which robots get checked when both are assigned?",
    "options": [
      "Only the skimmer robot",
      "Only the underwater robot",
      "Both robots"
    ],
    "correct": "Both robots",
    "seconds": 15
  },
  {
    "id": "c19-demo-4",
    "text": "You used an approved brushing and skimming substitute. What do you show?",
    "options": [
      "Clear photos supporting the change and actual work",
      "A checked vacuum box",
      "Only a gate photo"
    ],
    "correct": "Clear photos supporting the change and actual work",
    "seconds": 20
  },
  {
    "id": "c19-demo-5",
    "text": "A pump hums but has no flow. What is the safe response?",
    "options": [
      "Reach inside to help it",
      "Stop unsafe work and tell leadership",
      "Leave it running"
    ],
    "correct": "Stop unsafe work and tell leadership",
    "seconds": 15
  },
  {
    "id": "c19-demo-6",
    "text": "A required final water check fails. What do you do?",
    "options": [
      "Promise swimming is safe",
      "Enter the expected result",
      "Record it and follow safety rules with leadership"
    ],
    "correct": "Record it and follow safety rules with leadership",
    "seconds": 15
  },
  {
    "id": "c19-demo-7",
    "text": "How should you leave the valves and timers?",
    "options": [
      "In the approved site settings",
      "In the same setting at every pool",
      "Turn everything off"
    ],
    "correct": "In the approved site settings",
    "seconds": 15
  },
  {
    "id": "c19-demo-8",
    "text": "You can't secure a damaged gate. What now?",
    "options": [
      "Mark it locked",
      "Document and notify leadership immediately",
      "Leave without a note"
    ],
    "correct": "Document and notify leadership immediately",
    "seconds": 15
  },
  {
    "id": "c19-demo-9",
    "text": "The after picture is blurry. What should you do?",
    "options": [
      "Submit last week's photo",
      "Ignore it",
      "Retake a readable current photo"
    ],
    "correct": "Retake a readable current photo",
    "seconds": 15
  },
  {
    "id": "c19-demo-10",
    "text": "When should you review and finish the report?",
    "options": [
      "While safely parked, before driving away",
      "While driving",
      "At the end of the week"
    ],
    "correct": "While safely parked, before driving away",
    "seconds": 15
  }
];
