import type { LessonCard } from "./chapter-one-lesson";

// Public practice examples only. Official assessment bank stays private.
export const chapterTwentyCards: LessonCard[] = [
  {
    "kicker": "Customer service",
    "title": "Be friendly and easy to talk to.",
    "takeaway": "A quick, kind conversation can prevent a big misunderstanding.",
    "photo": "/images/careers/why-join-pool-photo.png",
    "photoAlt": "Residential pool and surrounding deck",
    "visual": "finish",
    "steps": [
      {
        "title": "Say hello",
        "text": "Introduce yourself as Shipwrecked Pools if you meet the customer."
      },
      {
        "title": "Listen first",
        "text": "Let them finish explaining. Repeat the main concern in your own words if needed."
      },
      {
        "title": "Be honest",
        "text": "Stick to what you know. If you're not sure, say you'll check with leadership."
      }
    ],
    "check": {
      "prompt": "A customer asks why their pool is cloudy. You don't know yet. What do you say?",
      "choices": [
        "Tell them it's definitely algae",
        "I'll check the water and equipment, then let leadership know what I find",
        "Tell them to call someone else"
      ],
      "correct": 1,
      "why": "You can be helpful without guessing or making promises."
    },
    "diagram": {
      "kind": "steps",
      "title": "A good conversation",
      "items": [
        {
          "label": "Listen",
          "description": "Hear the concern."
        },
        {
          "label": "Explain",
          "description": "Share facts."
        },
        {
          "label": "Follow up",
          "description": "Send questions to leadership."
        }
      ]
    }
  },
  {
    "kicker": "Requests",
    "title": "Know which questions are yours.",
    "takeaway": "You can explain your work. Leadership approves changes.",
    "photo": "/images/services/weekly-services-detail.png",
    "photoAlt": "Residential swimming pool being cleaned",
    "visual": "finish",
    "steps": [
      {
        "title": "Explain today's work",
        "text": "Say what you actually cleaned, checked or tested."
      },
      {
        "title": "Extra work",
        "text": "Write down the request and ask leadership before changing the agreed work."
      },
      {
        "title": "No promises",
        "text": "Do not quote prices, promise credits, repairs, a new schedule or guaranteed results."
      }
    ],
    "check": {
      "prompt": "A customer asks you to replace their pump next week. What do you do?",
      "choices": [
        "Promise a day",
        "Quote a price",
        "Record the request and send it to leadership"
      ],
      "correct": 2,
      "why": "Leadership handles repair approval, scheduling and pricing."
    },
    "diagram": {
      "kind": "steps",
      "title": "Who owns what?",
      "items": [
        {
          "label": "You",
          "description": "Explain today's work."
        },
        {
          "label": "Leadership",
          "description": "Approve extra work."
        },
        {
          "label": "Report",
          "description": "Record the request."
        }
      ]
    }
  },
  {
    "kicker": "Complaints",
    "title": "Don't get defensive.",
    "takeaway": "Treat a complaint like a chance to make things right.",
    "photo": "/images/proof-pool-comparison-2.png",
    "photoAlt": "Pool cleaning condition and results",
    "visual": "finish",
    "steps": [
      {
        "title": "Listen",
        "text": "Thank them for bringing it up. Avoid arguing or blaming anyone."
      },
      {
        "title": "Look",
        "text": "If safe, check the specific concern and take clear current photos."
      },
      {
        "title": "Act",
        "text": "Fix a missed approved task if you can safely do it. Tell leadership what happened and what remains."
      }
    ],
    "check": {
      "prompt": "A customer says you missed leaves on the bottom. What now?",
      "choices": [
        "Thank them, check the pool and fix the missed safe task if possible",
        "Tell them you already cleaned it",
        "Promise a refund"
      ],
      "correct": 0,
      "why": "A calm response and real check solve more than an argument."
    },
    "diagram": {
      "kind": "steps",
      "title": "Handle a complaint",
      "items": [
        {
          "label": "Listen",
          "description": "Thank them."
        },
        {
          "label": "Check",
          "description": "See the actual problem."
        },
        {
          "label": "Act",
          "description": "Fix or hand off."
        }
      ]
    }
  },
  {
    "kicker": "Urgent problems",
    "title": "Some things can't wait.",
    "takeaway": "If someone could get hurt, don't wait for the report review.",
    "photo": "/images/pump-proof-photo.png",
    "photoAlt": "Real pool pump and equipment pad",
    "visual": "finish",
    "steps": [
      {
        "title": "Stop unsafe work",
        "text": "Keep yourself and others away from the hazard. Follow Chapter 2 and the site's safety steps."
      },
      {
        "title": "Get help",
        "text": "For an emergency, call 911 when needed. Contact leadership right away and notify the responsible customer/operator as required."
      },
      {
        "title": "Keep the facts",
        "text": "Once safe, document what happened and the actual steps taken. Never attempt an unsafe repair."
      }
    ],
    "check": {
      "prompt": "You arrive and see a serious electrical hazard near the pool. What is first?",
      "choices": [
        "Finish cleaning and note it later",
        "Stop unsafe work, keep people away and get help now",
        "Try to fix the wires"
      ],
      "correct": 1,
      "why": "Safety comes before finishing the stop or getting a photo."
    },
    "diagram": {
      "kind": "steps",
      "title": "Urgent handoff",
      "items": [
        {
          "label": "Stop",
          "description": "Unsafe work."
        },
        {
          "label": "Get help",
          "description": "Emergency help and leadership."
        },
        {
          "label": "Record",
          "description": "Actual facts when safe."
        }
      ]
    }
  },
  {
    "kicker": "Equipment issues",
    "title": "Say what you see and hear.",
    "takeaway": "Good details help leadership decide the next step.",
    "photo": "/images/services/filter-cleaning.png",
    "photoAlt": "Real pool filter equipment",
    "visual": "finish",
    "steps": [
      {
        "title": "Describe it",
        "text": "Example: pump is humming, no visible flow, gauge is unreadable."
      },
      {
        "title": "Show the problem",
        "text": "Attach clear current photos or a short video if safe. Include actual readings if available."
      },
      {
        "title": "Stay within training",
        "text": "Do only authorized safe tasks. Do not guess a repair or restart unsafe equipment."
      }
    ],
    "check": {
      "prompt": "The pump makes an odd sound. Which message is best?",
      "choices": [
        "Pump is broken. Cost is $500",
        "Everything is fine",
        "Pump is humming with no visible flow; I stopped unsafe work and am notifying you"
      ],
      "correct": 2,
      "why": "Facts and your actual actions are more useful than a guessed diagnosis."
    },
    "diagram": {
      "kind": "steps",
      "title": "Report equipment",
      "items": [
        {
          "label": "See",
          "description": "Flow, leaks, pressure."
        },
        {
          "label": "Hear",
          "description": "Unusual sounds."
        },
        {
          "label": "Tell",
          "description": "Facts and actions."
        }
      ]
    }
  },
  {
    "kicker": "Access and swimmers",
    "title": "Be polite. Don't force the stop.",
    "takeaway": "Follow the safe access rules, even if you're behind.",
    "photo": "/images/careers/why-join-pool-photo.png",
    "photoAlt": "Residential pool and surrounding deck",
    "visual": "finish",
    "steps": [
      {
        "title": "Loose dog",
        "text": "If entry feels unsafe, try to contact the owner safely, ideally at the front door. If unavailable, tell leadership."
      },
      {
        "title": "Swimmers",
        "text": "Kindly ask swimmers to get out for cleaning. If they refuse, skip cleaning and tell leadership."
      },
      {
        "title": "Gate damage",
        "text": "Note damage on arrival, reasonably try to secure it safely, and tell leadership."
      }
    ],
    "check": {
      "prompt": "Swimmers refuse to get out of the pool. What now?",
      "choices": [
        "Skip cleaning, document it and tell leadership",
        "Clean around the swimmers",
        "Argue until they leave"
      ],
      "correct": 0,
      "why": "Never turn a disagreement into a safety risk."
    },
    "diagram": {
      "kind": "steps",
      "title": "Access decisions",
      "items": [
        {
          "label": "Ask",
          "description": "Politely and safely."
        },
        {
          "label": "Respect",
          "description": "Do not force access."
        },
        {
          "label": "Tell",
          "description": "Leadership."
        }
      ]
    }
  },
  {
    "kicker": "Route changes",
    "title": "Give a heads-up before it becomes a problem.",
    "takeaway": "Don't make a customer wait on a promise you can't keep.",
    "photo": "/images/services/weekly-services-detail.png",
    "photoAlt": "Residential swimming pool being cleaned",
    "visual": "finish",
    "steps": [
      {
        "title": "Tell leadership early",
        "text": "If you're behind, access is blocked or a stop may need to move, say so as soon as safely possible."
      },
      {
        "title": "Share the facts",
        "text": "Which stop, what happened and what work is still needed."
      },
      {
        "title": "Stay safe",
        "text": "Don't text or use the phone while driving. Stop safely before contacting anyone."
      }
    ],
    "check": {
      "prompt": "You are running late and may miss a stop. What do you do?",
      "choices": [
        "Drive faster",
        "Tell leadership early while safely stopped; let them approve any change",
        "Skip without telling anyone"
      ],
      "correct": 1,
      "why": "Early updates let leadership handle the route and the customer."
    },
    "diagram": {
      "kind": "steps",
      "title": "Route message",
      "items": [
        {
          "label": "Problem",
          "description": "What is delayed."
        },
        {
          "label": "Impact",
          "description": "Which stop is affected."
        },
        {
          "label": "Handoff",
          "description": "Leadership decides next steps."
        }
      ]
    }
  },
  {
    "kicker": "Water concerns",
    "title": "Clear water isn't a safety guarantee.",
    "takeaway": "Use real readings, not guesses or promises.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Clean pool with clearly visible floor",
    "visual": "finish",
    "steps": [
      {
        "title": "Share actual results",
        "text": "Tell leadership the readings, clarity and any issue with circulation or testing."
      },
      {
        "title": "If unsafe or uncertain",
        "text": "Warn against use, inform leadership and the responsible customer/operator promptly, and follow the site's authorized closure steps."
      },
      {
        "title": "No swim promises",
        "text": "Don't tell people when they can swim unless the applicable checks and approved process support it."
      }
    ],
    "check": {
      "prompt": "A customer asks to swim, but required water readings are not safe or verified. What do you say?",
      "choices": [
        "It looks clear, so go ahead",
        "Wait ten minutes and it will be fine",
        "Don't use it until the required checks and approved safety process are satisfied; notify leadership"
      ],
      "correct": 2,
      "why": "A pool can look good and still be unsafe."
    },
    "diagram": {
      "kind": "steps",
      "title": "Water concern",
      "items": [
        {
          "label": "Test",
          "description": "Actual results."
        },
        {
          "label": "Warn",
          "description": "If unsafe or uncertain."
        },
        {
          "label": "Handoff",
          "description": "Leadership and responsible operator."
        }
      ]
    }
  },
  {
    "kicker": "Send the right details",
    "title": "Make leadership's job easy.",
    "takeaway": "A good update answers four simple questions.",
    "photo": "/images/poolskimmer.png",
    "photoAlt": "Swimming pool skimmer equipment",
    "visual": "finish",
    "steps": [
      {
        "title": "Where and what",
        "text": "Use the correct account/stop and say what you found."
      },
      {
        "title": "Proof and action",
        "text": "Send clear current evidence as needed and explain what you did or couldn't do."
      },
      {
        "title": "Next step",
        "text": "Say what still needs a decision. Keep customer details in approved company channels."
      }
    ],
    "check": {
      "prompt": "Which message is most useful?",
      "choices": [
        "At the scheduled stop: basket damaged, photo attached, stopped affected task; please advise next step",
        "There's a problem",
        "Just a photo with no note"
      ],
      "correct": 0,
      "why": "Location, facts, proof and next step make the handoff clear."
    },
    "diagram": {
      "kind": "steps",
      "title": "Useful update",
      "items": [
        {
          "label": "Where",
          "description": "Correct account."
        },
        {
          "label": "What",
          "description": "Facts and proof."
        },
        {
          "label": "Next",
          "description": "Action or decision needed."
        }
      ]
    }
  },
  {
    "kicker": "Close the loop",
    "title": "Don't let a problem disappear.",
    "takeaway": "Make sure the right person knows what still needs attention.",
    "photo": "/images/services/one-time-cleans.png",
    "photoAlt": "Swimming pool after cleaning",
    "visual": "finish",
    "steps": [
      {
        "title": "Record it",
        "text": "Use the correct report page for actual work, skipped work, requests and proof."
      },
      {
        "title": "Hand off",
        "text": "For urgent issues, contact leadership now; for routine concerns, document and send the approved handoff."
      },
      {
        "title": "Don't mark fixed",
        "text": "Only say a problem is resolved if it actually is. Follow through on assigned next steps."
      }
    ],
    "check": {
      "prompt": "You told leadership about a damaged robot, but it isn't fixed. What do you report?",
      "choices": [
        "Problem resolved because I sent a text",
        "Problem documented and handed off; not yet fixed",
        "Delete the note until it's repaired"
      ],
      "correct": 1,
      "why": "Reporting and resolving are two different things."
    },
    "diagram": {
      "kind": "steps",
      "title": "Close the loop",
      "items": [
        {
          "label": "Record",
          "description": "Actual issue."
        },
        {
          "label": "Handoff",
          "description": "Who needs to act."
        },
        {
          "label": "Status",
          "description": "Fixed or still open."
        }
      ]
    }
  }
];

export const chapterTwentyQuestions = [
  {
    "id": "c20-demo-1",
    "text": "A customer asks a question you can't answer. What do you say?",
    "options": [
      "Guess",
      "I'll check and let leadership know",
      "Ignore it"
    ],
    "correct": "I'll check and let leadership know",
    "seconds": 15
  },
  {
    "id": "c20-demo-2",
    "text": "Who approves a customer's extra work or credit?",
    "options": [
      "The cleaner",
      "A neighbor",
      "Leadership"
    ],
    "correct": "Leadership",
    "seconds": 15
  },
  {
    "id": "c20-demo-3",
    "text": "A customer complains about missed cleaning. What is first?",
    "options": [
      "Listen and check the concern",
      "Argue",
      "Promise a refund"
    ],
    "correct": "Listen and check the concern",
    "seconds": 15
  },
  {
    "id": "c20-demo-4",
    "text": "You see a serious safety hazard. What now?",
    "options": [
      "Finish the stop",
      "Stop unsafe work, get help and notify leadership",
      "Try an unauthorized repair"
    ],
    "correct": "Stop unsafe work, get help and notify leadership",
    "seconds": 20
  },
  {
    "id": "c20-demo-5",
    "text": "What makes an equipment report useful?",
    "options": [
      "A guessed repair price",
      "A vague note",
      "Actual symptoms, safe proof and actions taken"
    ],
    "correct": "Actual symptoms, safe proof and actions taken",
    "seconds": 15
  },
  {
    "id": "c20-demo-6",
    "text": "Swimmers refuse to leave for cleaning. What do you do?",
    "options": [
      "Skip cleaning, document and tell leadership",
      "Clean around them",
      "Force them out"
    ],
    "correct": "Skip cleaning, document and tell leadership",
    "seconds": 15
  },
  {
    "id": "c20-demo-7",
    "text": "You might miss a stop due to a delay. What now?",
    "options": [
      "Drive faster",
      "Tell leadership early while safely stopped",
      "Change the schedule yourself"
    ],
    "correct": "Tell leadership early while safely stopped",
    "seconds": 15
  },
  {
    "id": "c20-demo-8",
    "text": "Required safe swimming checks cannot be verified. What now?",
    "options": [
      "Promise it is safe",
      "Guess a time",
      "Warn against use and promptly notify the responsible people"
    ],
    "correct": "Warn against use and promptly notify the responsible people",
    "seconds": 20
  },
  {
    "id": "c20-demo-9",
    "text": "Which facts help leadership make a decision?",
    "options": [
      "Correct stop, issue, proof, actions and next step",
      "Only an emoji",
      "Only a guessed cause"
    ],
    "correct": "Correct stop, issue, proof, actions and next step",
    "seconds": 15
  },
  {
    "id": "c20-demo-10",
    "text": "A problem was reported but is not fixed. Which status is honest?",
    "options": [
      "Resolved",
      "Reported and still needs action",
      "No issue"
    ],
    "correct": "Reported and still needs action",
    "seconds": 15
  }
];
