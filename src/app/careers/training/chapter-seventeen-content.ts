import type { LessonCard } from "./chapter-one-lesson";

// Public practice examples only. Official assessment bank stays private.
export const chapterSeventeenCards: LessonCard[] = [
  {
    "kicker": "Know your stop",
    "title": "Not every customer has the same plan.",
    "takeaway": "Check the job before you grab your tools.",
    "photo": "/images/services/weekly-services-detail.png",
    "photoAlt": "Real routine pool cleaning equipment and service",
    "visual": "finish",
    "steps": [
      {
        "title": "Open the right stop",
        "text": "Confirm the customer, address, pool or spa, service type and notes in Skimmer."
      },
      {
        "title": "Know the schedule",
        "text": "New recurring residential customers normally start weekly. Existing biweekly and any other approved schedules follow their own agreement. Commercial and spa visits can differ."
      },
      {
        "title": "Don't change the plan",
        "text": "If the notes are missing or conflict with a request, ask leadership before changing the work or schedule."
      }
    ],
    "check": {
      "prompt": "An existing customer is scheduled every other week. Should you move them to weekly yourself?",
      "choices": [
        "Yes, everyone must be weekly.",
        "No. Follow their approved schedule and send changes to leadership.",
        "Yes, if the route has time."
      ],
      "correct": 1,
      "why": "New service rules don't cancel an existing customer's agreement."
    },
    "diagram": {
      "kind": "steps",
      "title": "Check the account",
      "items": [
        {
          "label": "Location",
          "description": "Correct pool or spa."
        },
        {
          "label": "Plan",
          "description": "Recurring, one-time or special."
        },
        {
          "label": "Notes",
          "description": "Approved tasks and schedule."
        }
      ]
    }
  },
  {
    "kicker": "Routine service",
    "title": "Weekly care keeps a pool on track.",
    "takeaway": "Maintenance is the same good habits, every visit.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Real pool after service",
    "visual": "finish",
    "steps": [
      {
        "title": "Do the included work",
        "text": "Clean surfaces, remove debris, empty applicable baskets and robots, test water, dose as authorized and observe equipment. Follow your full checklist."
      },
      {
        "title": "Know what's separate",
        "text": "Routine chemicals for new weekly accounts are billed separately. Some accounts differ. Initial cleanup, deep filter service, repairs and special recovery are separate unless specifically included."
      },
      {
        "title": "Keep the proof",
        "text": "Take actual before/after pictures and test-kit photo. Record actual work, readings, doses, PSI and exceptions."
      }
    ],
    "check": {
      "prompt": "A weekly customer asks for a pump replacement during a normal cleaning stop. What should you do?",
      "choices": [
        "Replace the pump now.",
        "Skip their cleaning and start a repair.",
        "Continue safe authorized service and send the repair request to leadership."
      ],
      "correct": 2,
      "why": "Routine cleaning isn't a repair visit. Leadership handles approval and scheduling."
    },
    "diagram": {
      "kind": "steps",
      "title": "Routine visit",
      "items": [
        {
          "label": "Clean",
          "description": "All applicable tasks."
        },
        {
          "label": "Test",
          "description": "Actual results and approved dose."
        },
        {
          "label": "Observe",
          "description": "Flow and obvious equipment concerns."
        },
        {
          "label": "Report",
          "description": "Proof and exceptions."
        }
      ]
    }
  },
  {
    "kicker": "One-time and first visits",
    "title": "A catch-up clean is its own job.",
    "takeaway": "A first visit isn't always a normal weekly stop.",
    "photo": "/images/services/one-time-cleans.png",
    "photoAlt": "Pool cleanup service example",
    "visual": "finish",
    "steps": [
      {
        "title": "Check the job scope",
        "text": "One-time or initial cleaning may cover agreed ordinary debris removal, surface cleaning, testing and balancing. Check what was actually approved."
      },
      {
        "title": "Look at the starting condition",
        "text": "Take before pictures. Heavy debris, storm or construction cleanup, algae or equipment failure may need more work or a different plan."
      },
      {
        "title": "Ask before expanding",
        "text": "Don't promise a full recovery or add extra visits. Do safe approved work, report the condition and let leadership decide next steps."
      }
    ],
    "check": {
      "prompt": "You arrive at an approved one-time clean and see severe algae and heavy debris. What now?",
      "choices": [
        "Document the condition and ask leadership about the correct scope before expanding it.",
        "Promise a full recovery today.",
        "Use all chemicals in the truck."
      ],
      "correct": 0,
      "why": "A catch-up clean and a major recovery have different scope, time and costs."
    },
    "diagram": {
      "kind": "steps",
      "title": "Before starting",
      "items": [
        {
          "label": "Agreed job",
          "description": "One-time or initial?"
        },
        {
          "label": "Starting condition",
          "description": "Photos and actual checks."
        },
        {
          "label": "Decision",
          "description": "Routine scope or leadership review."
        }
      ]
    }
  },
  {
    "kicker": "Recovery jobs",
    "title": "Green-to-Clean is a separate service.",
    "takeaway": "A green pool isn't automatically a normal cleaning job.",
    "photo": "/images/services/algae-removal.png",
    "photoAlt": "Real pool algae and recovery service example",
    "visual": "finish",
    "steps": [
      {
        "title": "Look, test, check flow",
        "text": "Use Chapter 14: observe actual clarity, water tests, debris and circulation safely. Color alone doesn't tell you the cause."
      },
      {
        "title": "Do not improvise",
        "text": "Leadership approves the recovery plan and any extra visits or treatments. Do only the safe assigned steps you are trained to perform."
      },
      {
        "title": "Keep people safe",
        "text": "If visibility, sanitizer or pH is unsafe or uncertain, warn against use, follow authorized closure steps and promptly tell leadership and the responsible operator/customer."
      }
    ],
    "check": {
      "prompt": "The pool is green and you can't see the bottom. What comes first?",
      "choices": [
        "Add a random shock dose.",
        "Warn against use, follow closure steps and notify leadership/operator.",
        "Tell the customer it'll be clear today."
      ],
      "correct": 1,
      "why": "Unsafe water comes before the schedule, quote or cosmetic result."
    },
    "diagram": {
      "kind": "steps",
      "title": "Recovery path",
      "items": [
        {
          "label": "Observe",
          "description": "Actual appearance, clarity, flow."
        },
        {
          "label": "Test",
          "description": "Verified readings."
        },
        {
          "label": "Escalate",
          "description": "Safety and approved plan."
        },
        {
          "label": "Record",
          "description": "Actual work and follow-up."
        }
      ]
    }
  },
  {
    "kicker": "Specialty work",
    "title": "A company service isn't your permission to repair.",
    "takeaway": "Know when a task belongs to a trained specialist.",
    "photo": "/images/services/filter-cleaning.png",
    "photoAlt": "Real pool filter service equipment",
    "visual": "finish",
    "steps": [
      {
        "title": "Know routine limits",
        "text": "Approved basket cleaning, air release, sand backwash and rinse, and DE backwash/recharge only where safely authorized by the site, model and earlier chapters."
      },
      {
        "title": "Know the separate jobs",
        "text": "Deep filter cleaning, sand replacement, pump repairs, drain/refill, acid wash, tile restoration and other specialty work need leadership's approval and properly qualified staff."
      },
      {
        "title": "Don't open or fix it",
        "text": "Never open a filter housing or motor, work on wiring or make unauthorized changes. A customer's request or included contract task doesn't expand your role."
      }
    ],
    "check": {
      "prompt": "A customer's plan includes a deep filter clean. They ask you to open the filter housing. What do you do?",
      "choices": [
        "Open it while running.",
        "Open it if the customer is watching.",
        "Tell leadership so approved trained staff can handle it."
      ],
      "correct": 2,
      "why": "A promised company task is not permission for every cleaner to perform it."
    },
    "diagram": {
      "kind": "parts",
      "title": "Scope check",
      "items": [
        {
          "label": "Routine",
          "description": "Approved trained tasks."
        },
        {
          "label": "Specialty",
          "description": "Separate authorized work."
        },
        {
          "label": "Repair",
          "description": "Leadership assigns qualified staff."
        }
      ]
    }
  },
  {
    "kicker": "Customer notes",
    "title": "Special instructions matter.",
    "takeaway": "Read them before you work, not after the callback.",
    "photo": "/images/careers/why-join-pool-photo.png",
    "photoAlt": "Pool and surrounding deck",
    "visual": "finish",
    "steps": [
      {
        "title": "Check the notes",
        "text": "Look for access, gates, pets, covered pool/spa, equipment instructions, approved chemical or service differences and customer preferences."
      },
      {
        "title": "Follow safe approved instructions",
        "text": "Leave property security as required, respect restrictions and use the right equipment. Do not share access codes or ignore a safety requirement."
      },
      {
        "title": "If something changed",
        "text": "Document the new instruction or concern and tell leadership. Do not turn an informal request into a permanent account rule yourself."
      }
    ],
    "check": {
      "prompt": "A customer tells you to ignore a task that the account still requires. What now?",
      "choices": [
        "Clarify with leadership, document the request and follow the safe approved scope.",
        "Remove it from all future reports.",
        "Mark it completed anyway."
      ],
      "correct": 0,
      "why": "A customer request may be reasonable, but a change needs to be recorded and approved."
    },
    "diagram": {
      "kind": "steps",
      "title": "Read → confirm → follow",
      "items": [
        {
          "label": "Read",
          "description": "Existing account notes."
        },
        {
          "label": "Confirm",
          "description": "New or unclear instruction."
        },
        {
          "label": "Follow",
          "description": "Safe approved plan."
        }
      ]
    }
  },
  {
    "kicker": "Smart exceptions",
    "title": "Don't skip work without a clear reason.",
    "takeaway": "A clean pool can support a different cleaning approach.",
    "photo": "/images/proof-pool-comparison-2.png",
    "photoAlt": "Real pool before and after condition comparison",
    "visual": "finish",
    "steps": [
      {
        "title": "Use the approved exception",
        "text": "Brushing and skimming may replace vacuuming only when the existing pool or spa condition clearly supports it."
      },
      {
        "title": "Show the difference",
        "text": "Take clear photos of the actual floor and relevant surfaces before the work. Show why vacuuming was not needed, and record what you actually did."
      },
      {
        "title": "Everything else still counts",
        "text": "This is not permission to skip water testing, baskets, robot cleaning or another required task. If conditions don't support the exception, do the required work or report why it couldn't be done."
      }
    ],
    "check": {
      "prompt": "The pool floor is clean. You want to brush and skim instead of vacuum. What do you need?",
      "choices": [
        "Nothing, if you're running late.",
        "Clear current photos and a truthful explanation of the existing condition and work done.",
        "A picture from last week."
      ],
      "correct": 1,
      "why": "The approved substitute depends on evidence, not your time or a checked box."
    },
    "diagram": {
      "kind": "steps",
      "title": "Exception evidence",
      "items": [
        {
          "label": "Before",
          "description": "Actual existing floor/condition."
        },
        {
          "label": "Work",
          "description": "Brush and skim as approved."
        },
        {
          "label": "Report",
          "description": "True reason and work done."
        },
        {
          "label": "After",
          "description": "Show the real result."
        }
      ]
    }
  },
  {
    "kicker": "Blocked or unsafe work",
    "title": "Don't force a stop to happen.",
    "takeaway": "If you can't safely do the job, tell leadership.",
    "photo": "/images/pump-proof-photo.png",
    "photoAlt": "Real pool circulation equipment",
    "visual": "finish",
    "steps": [
      {
        "title": "Access and swimmers",
        "text": "Follow Chapter 2: unsafe loose dog, broken gate, locked access or swimmers refusing to exit. Contact the owner or authorized site contact when appropriate, then leadership. Never force access."
      },
      {
        "title": "Equipment or weather",
        "text": "Active ice on the ground or lightning within ten miles stops cleaning. Unsafe water level, failed flow or equipment hazards can limit tasks. Don't operate unsafe equipment or dose when required circulation is missing."
      },
      {
        "title": "Report the truth",
        "text": "Complete only safe authorized tasks. Record what stopped you, before/after evidence as applicable and who was told. Follow safety steps immediately and let leadership coordinate route changes."
      }
    ],
    "check": {
      "prompt": "A pump has stopped and the planned chemical needs circulation. What now?",
      "choices": [
        "Add chemicals anyway.",
        "Try to free the motor while powered.",
        "Hold that dose, report the issue and do only safe authorized work."
      ],
      "correct": 2,
      "why": "Skipping an unsafe task with an honest report is the right decision; guessing is not."
    },
    "diagram": {
      "kind": "steps",
      "title": "Blocked visit",
      "items": [
        {
          "label": "Stop",
          "description": "Avoid the unsafe task."
        },
        {
          "label": "Document",
          "description": "Actual condition and missing work."
        },
        {
          "label": "Notify",
          "description": "Leadership and operator if applicable."
        },
        {
          "label": "Follow plan",
          "description": "Safe work or approved skip."
        }
      ]
    }
  },
  {
    "kicker": "Extra requests",
    "title": "You can be helpful without making promises.",
    "takeaway": "Hear the customer out, then route the request.",
    "photo": "/images/services/weekly-services-detail.png",
    "photoAlt": "Real routine pool cleaning equipment and service",
    "visual": "finish",
    "steps": [
      {
        "title": "Listen and capture",
        "text": "If someone asks for an extra vacuum, extra visit, repair, price, credit or schedule change, note what they actually want and take relevant photos."
      },
      {
        "title": "Know who decides",
        "text": "Leadership confirms scope, price, schedule, credits or special work. Don't promise it is free, approved, included or happening today."
      },
      {
        "title": "Keep it friendly",
        "text": "Say: 'I'll send that to leadership so we can confirm the right next step.' Complete the safe approved work already scheduled."
      }
    ],
    "check": {
      "prompt": "A customer wants you to promise a free extra visit this weekend. What should you say?",
      "choices": [
        "I'll get that request to leadership so they can confirm what we can do.",
        "Sure, I'll add you.",
        "No, that's not my problem."
      ],
      "correct": 0,
      "why": "Friendly communication doesn't require promising a service or a price."
    },
    "diagram": {
      "kind": "steps",
      "title": "Customer request",
      "items": [
        {
          "label": "Listen",
          "description": "What do they need?"
        },
        {
          "label": "Document",
          "description": "Exact request."
        },
        {
          "label": "Send",
          "description": "Leadership to confirm."
        },
        {
          "label": "Finish",
          "description": "Current approved work."
        }
      ]
    }
  },
  {
    "kicker": "Finish the stop",
    "title": "A clear exception beats a fake checkmark.",
    "takeaway": "Leadership should be able to tell what happened without calling you.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Real pool after service",
    "visual": "finish",
    "steps": [
      {
        "title": "Record the actual result",
        "text": "Use real before/after and test-kit photos, actual readings/doses, required log/photo where applicable, tasks, time and reasons for anything skipped."
      },
      {
        "title": "Separate fact from guess",
        "text": "Write what you saw, what you did, and what you couldn't do. If an error happened, report and correct it through the approved process; don't backfill or invent data."
      },
      {
        "title": "Hand off anything unresolved",
        "text": "Secure the property, report new or safety issues promptly and note the requested follow-up. Don't promise resolution or move on without a clear record."
      }
    ],
    "check": {
      "prompt": "Your report says a skimmer basket was cleaned even though you couldn't reach it. What now?",
      "choices": [
        "Leave the checkmark.",
        "Tell leadership and correct the report honestly, including the actual reason.",
        "Use an old basket picture."
      ],
      "correct": 1,
      "why": "A mistake can be corrected. A fake record damages trust and creates callbacks."
    },
    "diagram": {
      "kind": "steps",
      "title": "Final exception record",
      "items": [
        {
          "label": "Observed",
          "description": "What happened?"
        },
        {
          "label": "Completed",
          "description": "What was actually done?"
        },
        {
          "label": "Skipped",
          "description": "What and why?"
        },
        {
          "label": "Handoff",
          "description": "Who was told, and follow-up."
        }
      ]
    }
  }
];

export const chapterSeventeenQuestions = [
  {
    "id": "c17-demo-1",
    "text": "An existing account has biweekly service. What do you do?",
    "options": [
      "Change it to weekly",
      "Follow its approved schedule",
      "Add extra stops",
      "Use the newest customer's plan"
    ],
    "correct": "Follow its approved schedule",
    "seconds": 15
  },
  {
    "id": "c17-demo-2",
    "text": "A normal weekly visit includes which responsibility?",
    "options": [
      "Repair every broken pump",
      "Promise free chemicals",
      "Complete applicable agreed cleaning, tests, checks and report",
      "Drain the pool automatically"
    ],
    "correct": "Complete applicable agreed cleaning, tests, checks and report",
    "seconds": 15
  },
  {
    "id": "c17-demo-3",
    "text": "A new customer's approved one-time clean looks like major recovery. What now?",
    "options": [
      "Document and ask leadership before expanding the job",
      "Promise a full recovery",
      "Guess a treatment",
      "Cancel without reporting"
    ],
    "correct": "Document and ask leadership before expanding the job",
    "seconds": 20
  },
  {
    "id": "c17-demo-4",
    "text": "A green pool has unsafe visibility. What's first?",
    "options": [
      "Quote a price",
      "Add clarifier",
      "Vacuum blindly",
      "Warn against use, follow closure steps and notify"
    ],
    "correct": "Warn against use, follow closure steps and notify",
    "seconds": 20
  },
  {
    "id": "c17-demo-5",
    "text": "A customer asks you to open a filter housing. What do you do?",
    "options": [
      "Open if the contract includes cleaning",
      "Route it to approved trained staff through leadership",
      "Ask them to loosen it",
      "Open if you are late"
    ],
    "correct": "Route it to approved trained staff through leadership",
    "seconds": 15
  },
  {
    "id": "c17-demo-6",
    "text": "A customer requests a permanent service change in person. What now?",
    "options": [
      "Change their profile yourself",
      "Promise the change",
      "Document and refer to leadership for approval",
      "Ignore the request"
    ],
    "correct": "Document and refer to leadership for approval",
    "seconds": 15
  },
  {
    "id": "c17-demo-7",
    "text": "What justifies brushing and skimming instead of vacuuming?",
    "options": [
      "Clear current photos showing why that service is enough, plus truthful documentation",
      "Being behind on the route",
      "A prior visit photo",
      "A clean-looking surface alone"
    ],
    "correct": "Clear current photos showing why that service is enough, plus truthful documentation",
    "seconds": 15
  },
  {
    "id": "c17-demo-8",
    "text": "Required circulation is missing before dosing. What now?",
    "options": [
      "Pour into skimmer",
      "Guess a smaller dose",
      "Open motor",
      "Hold dose and report; do only safe authorized work"
    ],
    "correct": "Hold dose and report; do only safe authorized work",
    "seconds": 20
  },
  {
    "id": "c17-demo-9",
    "text": "Who approves customer credits and extra service promises?",
    "options": [
      "The cleaner",
      "Leadership",
      "A neighbor",
      "Any swimmer"
    ],
    "correct": "Leadership",
    "seconds": 15
  },
  {
    "id": "c17-demo-10",
    "text": "What should a report say if work was skipped?",
    "options": [
      "All tasks complete",
      "Same as last week",
      "Actual skipped work, reason, proof and notification",
      "Nothing"
    ],
    "correct": "Actual skipped work, reason, proof and notification",
    "seconds": 15
  }
];
