import type { LessonCard } from "./chapter-one-lesson";

// Public practice examples only. Official assessment bank stays private.
export const chapterEighteenCards: LessonCard[] = [
  {
    "kicker": "Start here",
    "title": "Right stop. Right report.",
    "takeaway": "Every body of water gets its own report entries.",
    "photo": "/images/services/weekly-services-detail.png",
    "photoAlt": "Pool cleaning on a real residential pool",
    "visual": "finish",
    "steps": [
      {
        "title": "Check the address",
        "text": "Open the scheduled stop and read the customer notes."
      },
      {
        "title": "Separate the water",
        "text": "Pool, spa and fountain tasks, readings and doses go on their own pages when present and assigned."
      },
      {
        "title": "Don't copy numbers",
        "text": "Test and record each body of water on its own."
      }
    ],
    "check": {
      "prompt": "A pool has an attached spa. Where do the spa readings go?",
      "choices": [
        "On the pool page",
        "On the spa's own page",
        "In a text only"
      ],
      "correct": 1,
      "why": "Even when the pool and spa are attached, each needs its own record."
    },
    "diagram": {
      "kind": "steps",
      "title": "Choose the right page",
      "items": [
        {
          "label": "Pool",
          "description": "Pool tasks and chemistry."
        },
        {
          "label": "Spa",
          "description": "Spa tasks and chemistry."
        },
        {
          "label": "Fountain",
          "description": "Fountain tasks and chemistry."
        }
      ]
    }
  },
  {
    "kicker": "Arrival",
    "title": "Show what you walked into.",
    "takeaway": "Take clear before photos before you start cleaning.",
    "photo": "/images/proof-pool-comparison-2.png",
    "photoAlt": "Real pool condition and cleaning results",
    "visual": "finish",
    "steps": [
      {
        "title": "Before you clean",
        "text": "Show the water and any visible problems."
      },
      {
        "title": "Check the notes",
        "text": "Look for special instructions, damaged gates or known equipment issues."
      },
      {
        "title": "Keep it real",
        "text": "Use photos from this visit, with the actual time."
      }
    ],
    "check": {
      "prompt": "You notice leaves and a broken gate when you arrive. What now?",
      "choices": [
        "Photo and note both; tell leadership about the gate",
        "Clean first and skip the before photo",
        "Use last week's picture"
      ],
      "correct": 0,
      "why": "The before photo and gate note show what was already there."
    },
    "diagram": {
      "kind": "steps",
      "title": "Arrival proof",
      "items": [
        {
          "label": "Read",
          "description": "Customer notes."
        },
        {
          "label": "Look",
          "description": "Water and property."
        },
        {
          "label": "Photo",
          "description": "Current condition."
        }
      ]
    }
  },
  {
    "kicker": "Service checklist",
    "title": "Only check boxes you earned.",
    "takeaway": "Mark what you actually did, not what you meant to do.",
    "photo": "/images/poolskimmer.png",
    "photoAlt": "Pool skimmer equipment",
    "visual": "finish",
    "steps": [
      {
        "title": "Clean the right items",
        "text": "Complete required skimmer baskets, pump pots and both types of robots when present and assigned."
      },
      {
        "title": "Use the right status",
        "text": "If a pump basket was checked but did not need emptying and the approved instructions allow it, say so."
      },
      {
        "title": "Explain missed tasks",
        "text": "If something was blocked, explain why and tell leadership when needed."
      }
    ],
    "check": {
      "prompt": "You checked a pump basket, but an approved note says not to empty it. What do you mark?",
      "choices": [
        "Emptied",
        "Skip reporting it",
        "Checked, not emptied, with a note and photo"
      ],
      "correct": 2,
      "why": "The report should match the real work and the customer's approved instructions."
    },
    "diagram": {
      "kind": "steps",
      "title": "Actual work",
      "items": [
        {
          "label": "Done",
          "description": "Mark completed work."
        },
        {
          "label": "Checked",
          "description": "Record actual status."
        },
        {
          "label": "Blocked",
          "description": "Explain and notify."
        }
      ]
    }
  },
  {
    "kicker": "Photos",
    "title": "Make your work easy to see.",
    "takeaway": "A checked box is not the same as proof.",
    "photo": "/images/pump-proof-photo.png",
    "photoAlt": "Pool pump and equipment pad",
    "visual": "finish",
    "steps": [
      {
        "title": "Show the task",
        "text": "Take clear current photos of the required baskets, equipment, test kit and finished water."
      },
      {
        "title": "Robots count too",
        "text": "Show required robot cleaning when present; don't forget the skimmer robot or the underwater robot."
      },
      {
        "title": "Use readable photos",
        "text": "Frame the item clearly. Don't reuse old photos or stage work you didn't do."
      }
    ],
    "check": {
      "prompt": "A skimmer basket is clean, but you forgot the required photo. What should you do?",
      "choices": [
        "Take the actual photo before leaving",
        "Use an old basket photo",
        "Mark the photo as done anyway"
      ],
      "correct": 0,
      "why": "A fresh photo makes it easy to confirm the work. Missing proof isn't automatically proof of missed work."
    },
    "diagram": {
      "kind": "steps",
      "title": "Evidence check",
      "items": [
        {
          "label": "Photo",
          "description": "Current visit."
        },
        {
          "label": "Clear",
          "description": "Item visible."
        },
        {
          "label": "Match",
          "description": "Actual task."
        }
      ]
    }
  },
  {
    "kicker": "Water test",
    "title": "Record the real numbers.",
    "takeaway": "Test first. Record what you actually added.",
    "photo": "/images/services/weekly-services-detail.png",
    "photoAlt": "Pool cleaning on a real residential pool",
    "visual": "finish",
    "steps": [
      {
        "title": "Use the correct fields",
        "text": "Free chlorine and total chlorine are different readings. Use the correct label."
      },
      {
        "title": "Record real doses",
        "text": "Enter the chemical, amount and unit actually used for that body of water."
      },
      {
        "title": "Show the test",
        "text": "Attach the required test kit photo and record required retest results. Never guess."
      }
    ],
    "check": {
      "prompt": "The test shows free chlorine. Can you enter it as total chlorine?",
      "choices": [
        "Yes, they mean the same thing",
        "No, use the correct reading field",
        "Yes, if the pool looks clean"
      ],
      "correct": 1,
      "why": "Different tests measure different things. Wrong fields can lead to wrong treatment."
    },
    "diagram": {
      "kind": "steps",
      "title": "Test and record",
      "items": [
        {
          "label": "Test",
          "description": "Actual reading."
        },
        {
          "label": "Dose",
          "description": "Actual amount and unit."
        },
        {
          "label": "Proof",
          "description": "Test kit photo."
        }
      ]
    }
  },
  {
    "kicker": "Equipment",
    "title": "Can you read the gauge?",
    "takeaway": "Record the actual filter pressure and a clear photo.",
    "photo": "/images/services/filter-cleaning.png",
    "photoAlt": "Pool filter equipment",
    "visual": "finish",
    "steps": [
      {
        "title": "Check safely",
        "text": "Read the gauge without opening pressurized equipment."
      },
      {
        "title": "Show the number",
        "text": "Take a photo that makes the actual pressure readable."
      },
      {
        "title": "Don't guess",
        "text": "If the gauge is cloudy, damaged or unreadable, record that and tell leadership."
      }
    ],
    "check": {
      "prompt": "The gauge is cloudy and you can't read the number. What do you enter?",
      "choices": [
        "The customer's normal pressure",
        "Zero",
        "Unreadable; attach a photo and notify leadership"
      ],
      "correct": 2,
      "why": "An estimated number can hide a real problem."
    },
    "diagram": {
      "kind": "steps",
      "title": "Gauge proof",
      "items": [
        {
          "label": "Look",
          "description": "Actual gauge."
        },
        {
          "label": "Read",
          "description": "Only if readable."
        },
        {
          "label": "Report",
          "description": "Unclear? Tell leadership."
        }
      ]
    }
  },
  {
    "kicker": "Commercial stops",
    "title": "The log is part of the job.",
    "takeaway": "Fill in required logs and show the completed log.",
    "photo": "/images/careers/why-join-pool-photo.png",
    "photoAlt": "Pool and surrounding deck",
    "visual": "finish",
    "steps": [
      {
        "title": "Use the right log",
        "text": "Record actual readings, time and actions for the correct pool or spa."
      },
      {
        "title": "Photo the log",
        "text": "Include the required commercial log photo."
      },
      {
        "title": "Stay accurate",
        "text": "Follow the location's instructions. Don't fill in readings for another person or another body of water."
      }
    ],
    "check": {
      "prompt": "You serviced two apartment pools. Can one set of readings cover both?",
      "choices": [
        "No, each needs its own actual readings and required records",
        "Yes, if they look alike",
        "Yes, if they share a property"
      ],
      "correct": 0,
      "why": "Separate pools can have different water conditions."
    },
    "diagram": {
      "kind": "steps",
      "title": "Commercial proof",
      "items": [
        {
          "label": "Test",
          "description": "Each body."
        },
        {
          "label": "Log",
          "description": "Actual results."
        },
        {
          "label": "Photo",
          "description": "Required log."
        }
      ]
    }
  },
  {
    "kicker": "Time and exceptions",
    "title": "A fast stop still needs proof.",
    "takeaway": "Record actual work, time and the reason for any change.",
    "photo": "/images/proof-pool-comparison-2.png",
    "photoAlt": "Real pool condition and cleaning results",
    "visual": "finish",
    "steps": [
      {
        "title": "Follow the plan",
        "text": "Check the scheduled work and customer notes."
      },
      {
        "title": "Use approved changes",
        "text": "If brushing and skimming replace vacuuming under the approved rule, show clear photos of the condition that supports it."
      },
      {
        "title": "Be honest about time",
        "text": "Use actual visit and photo times. Explain unusual differences; don't pad the visit."
      }
    ],
    "check": {
      "prompt": "The pool is clean enough for an approved brushing and skimming substitute. What goes in the report?",
      "choices": [
        "Mark vacuumed",
        "Skip the report",
        "Record the substitute and show clear photos of the pool condition"
      ],
      "correct": 2,
      "why": "A valid change needs a clear reason and real evidence."
    },
    "diagram": {
      "kind": "steps",
      "title": "Explain the stop",
      "items": [
        {
          "label": "Plan",
          "description": "Know the scope."
        },
        {
          "label": "Actual",
          "description": "Record what happened."
        },
        {
          "label": "Proof",
          "description": "Why it changed."
        }
      ]
    }
  },
  {
    "kicker": "Problems",
    "title": "Tell leadership when something is wrong.",
    "takeaway": "A note alone isn't enough for an urgent problem.",
    "photo": "/images/pump-proof-photo.png",
    "photoAlt": "Pool pump and equipment pad",
    "visual": "finish",
    "steps": [
      {
        "title": "Describe what you saw",
        "text": "Use simple facts, photos and actual readings."
      },
      {
        "title": "Don't promise a fix",
        "text": "Don't perform repairs outside your training or promise a repair or price."
      },
      {
        "title": "Get help",
        "text": "Tell leadership right away about urgent safety, equipment or access problems; follow the approved safe-stop process."
      }
    ],
    "check": {
      "prompt": "You find a serious safety concern. Is a report note enough?",
      "choices": [
        "Yes, leadership will see it later",
        "No. Make it safe within your training and contact leadership now",
        "Yes, if the customer isn't home"
      ],
      "correct": 1,
      "why": "Urgent problems need an immediate handoff, not just a later report."
    },
    "diagram": {
      "kind": "steps",
      "title": "Report a problem",
      "items": [
        {
          "label": "See",
          "description": "Facts and photo."
        },
        {
          "label": "Stop",
          "description": "Unsafe work."
        },
        {
          "label": "Tell",
          "description": "Leadership now."
        }
      ]
    }
  },
  {
    "kicker": "Submit",
    "title": "Read it once before you send it.",
    "takeaway": "Make sure the report tells the truth about the visit.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Clean pool water and visible pool floor",
    "visual": "finish",
    "steps": [
      {
        "title": "Check the pages",
        "text": "Correct body of water, actual tasks, doses, readings and required photos."
      },
      {
        "title": "Check the ending",
        "text": "Include after photos, equipment state, gate security and any unfinished work."
      },
      {
        "title": "Fix mistakes honestly",
        "text": "If already sent, tell leadership and use the approved correction process. Never hide a mistake."
      }
    ],
    "check": {
      "prompt": "After sending, you notice you marked a task that wasn't done. What now?",
      "choices": [
        "Leave it alone",
        "Delete the evidence",
        "Tell leadership and correct it through the approved process"
      ],
      "correct": 2,
      "why": "An honest correction matters. Repeated accidental errors are serious."
    },
    "diagram": {
      "kind": "steps",
      "title": "Before sending",
      "items": [
        {
          "label": "Review",
          "description": "All pages."
        },
        {
          "label": "Match",
          "description": "Work and proof."
        },
        {
          "label": "Submit",
          "description": "Honest record."
        }
      ]
    }
  }
];

export const chapterEighteenQuestions = [
  {
    "id": "c18-demo-1",
    "text": "A pool and spa share an address. Where do their doses go?",
    "options": [
      "On the pool page only",
      "On each body's own page",
      "In one combined note"
    ],
    "correct": "On each body's own page",
    "seconds": 15
  },
  {
    "id": "c18-demo-2",
    "text": "When do you take the before photo?",
    "options": [
      "After you clean",
      "On the next visit",
      "Before cleaning this visit"
    ],
    "correct": "Before cleaning this visit",
    "seconds": 15
  },
  {
    "id": "c18-demo-3",
    "text": "A task was blocked. What belongs in the report?",
    "options": [
      "The actual reason it wasn't done",
      "A completed checkmark",
      "Nothing"
    ],
    "correct": "The actual reason it wasn't done",
    "seconds": 15
  },
  {
    "id": "c18-demo-4",
    "text": "The basket photo is missing while you're still onsite. What now?",
    "options": [
      "Use a photo from yesterday",
      "Take the required current photo",
      "Mark the photo as done"
    ],
    "correct": "Take the required current photo",
    "seconds": 15
  },
  {
    "id": "c18-demo-5",
    "text": "What chemical amount should the report show?",
    "options": [
      "The planned amount",
      "The nearest estimate",
      "The amount and unit actually added"
    ],
    "correct": "The amount and unit actually added",
    "seconds": 15
  },
  {
    "id": "c18-demo-6",
    "text": "A cloudy gauge has no readable number. What do you record?",
    "options": [
      "Unreadable, photo, and notify leadership",
      "Normal pressure",
      "Last week's reading"
    ],
    "correct": "Unreadable, photo, and notify leadership",
    "seconds": 15
  },
  {
    "id": "c18-demo-7",
    "text": "What proof is required for a commercial log?",
    "options": [
      "A picture of the truck",
      "A picture of the completed required log",
      "A text saying it was completed"
    ],
    "correct": "A picture of the completed required log",
    "seconds": 15
  },
  {
    "id": "c18-demo-8",
    "text": "An approved substitute replaces vacuuming. What must be documented?",
    "options": [
      "Vacuum completed",
      "Only the time",
      "Actual work and clear photos showing why"
    ],
    "correct": "Actual work and clear photos showing why",
    "seconds": 20
  },
  {
    "id": "c18-demo-9",
    "text": "A serious safety problem is found. When do you tell leadership?",
    "options": [
      "Right away",
      "Next week",
      "After they read the report"
    ],
    "correct": "Right away",
    "seconds": 15
  },
  {
    "id": "c18-demo-10",
    "text": "You find a report mistake after sending. What do you do?",
    "options": [
      "Ignore it",
      "Tell leadership and use the approved correction process",
      "Hide the original record"
    ],
    "correct": "Tell leadership and use the approved correction process",
    "seconds": 20
  }
];
