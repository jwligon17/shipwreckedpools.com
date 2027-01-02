import type { LessonCard } from "./chapter-one-lesson";

// Public practice examples only. Official assessment bank stays private.
export const chapterTwentyOneCards: LessonCard[] = [
  {
    "kicker": "What good looks like",
    "title": "A good stop is more than a clean-looking pool.",
    "takeaway": "Quality, safety, honesty and time all matter.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Clean pool with clearly visible floor",
    "visual": "finish",
    "steps": [
      {
        "title": "Quality",
        "text": "Complete the agreed work, including baskets, robots, water care and required checks."
      },
      {
        "title": "Safety",
        "text": "Follow the approved limits and speak up when something is wrong."
      },
      {
        "title": "Proof",
        "text": "Finish the walk-around and write an honest report with required photos."
      }
    ],
    "check": {
      "prompt": "A pool looks clean but the required robot basket was never emptied. Is the stop complete?",
      "choices": [
        "Yes, if the water looks good",
        "No, the required work still needs to be done or honestly reported as blocked",
        "Yes, if the customer didn't notice"
      ],
      "correct": 1,
      "why": "A good-looking pool doesn't replace the assigned tasks."
    },
    "diagram": {
      "kind": "steps",
      "title": "Good work",
      "items": [
        {
          "label": "Quality",
          "description": "Do the whole job."
        },
        {
          "label": "Safety",
          "description": "Work within training."
        },
        {
          "label": "Proof",
          "description": "Show what happened."
        }
      ]
    }
  },
  {
    "kicker": "Be dependable",
    "title": "Show up ready.",
    "takeaway": "Reliable people make the whole route run better.",
    "photo": "/images/careers/why-join-pool-photo.png",
    "photoAlt": "Residential pool and surrounding deck",
    "visual": "finish",
    "steps": [
      {
        "title": "On time",
        "text": "Be ready at the assigned start time with your route, gear and supplies."
      },
      {
        "title": "Communicate",
        "text": "If you may be late or can't work, tell leadership as early as you can."
      },
      {
        "title": "Be prepared",
        "text": "Check truck, tools, chemicals, test kit and required protection before leaving."
      }
    ],
    "check": {
      "prompt": "Your test kit is missing when your route starts. What should you do?",
      "choices": [
        "Drive out and guess readings",
        "Use someone else's login",
        "Tell leadership and get the required kit before servicing"
      ],
      "correct": 2,
      "why": "Being ready means having the tools to do the job safely and correctly."
    },
    "diagram": {
      "kind": "steps",
      "title": "Start strong",
      "items": [
        {
          "label": "Time",
          "description": "Be ready."
        },
        {
          "label": "Tools",
          "description": "Check supplies."
        },
        {
          "label": "Route",
          "description": "Know the stops."
        }
      ]
    }
  },
  {
    "kicker": "Time matters",
    "title": "Work smart, not rushed.",
    "takeaway": "A faster route is only a win when the work is still right.",
    "photo": "/images/services/weekly-services-detail.png",
    "photoAlt": "Residential swimming pool being cleaned",
    "visual": "finish",
    "steps": [
      {
        "title": "Use a routine",
        "text": "Follow the visit steps from arrival to the final check."
      },
      {
        "title": "Avoid backtracking",
        "text": "Keep tools organized and finish the service before closing the report."
      },
      {
        "title": "Report actual time",
        "text": "If you're behind or a stop takes longer, tell leadership. Never rush a safety step or change the clock."
      }
    ],
    "check": {
      "prompt": "You are behind schedule. Which is the best move?",
      "choices": [
        "Keep quality and safety; tell leadership you may be delayed",
        "Skip baskets to catch up",
        "Enter a longer time so the visit looks normal"
      ],
      "correct": 0,
      "why": "The goal is a good route, not a fake or rushed report."
    },
    "diagram": {
      "kind": "steps",
      "title": "Efficient route",
      "items": [
        {
          "label": "Plan",
          "description": "Know the steps."
        },
        {
          "label": "Complete",
          "description": "No hidden shortcuts."
        },
        {
          "label": "Communicate",
          "description": "When delayed."
        }
      ]
    }
  },
  {
    "kicker": "Evidence",
    "title": "Prove the work you've done.",
    "takeaway": "The report should let leadership understand the visit without guessing.",
    "photo": "/images/poolskimmer.png",
    "photoAlt": "Swimming pool skimmer equipment",
    "visual": "finish",
    "steps": [
      {
        "title": "Take clear photos",
        "text": "Use current required before/after, baskets, equipment, tests, security and logs where applicable."
      },
      {
        "title": "Record actual numbers",
        "text": "Use correct body-of-water pages and actual readings, chemicals, quantities and times."
      },
      {
        "title": "Check before sending",
        "text": "If something is missing, fix it if you can safely do so. Explain what couldn't be completed."
      }
    ],
    "check": {
      "prompt": "You cleaned the basket but forgot the required photo and are still at the stop. What now?",
      "choices": [
        "Use a picture from another pool",
        "Take the required current photo",
        "Check the box and leave"
      ],
      "correct": 1,
      "why": "Clear current evidence makes the real work easy to confirm."
    },
    "diagram": {
      "kind": "steps",
      "title": "Proof before departure",
      "items": [
        {
          "label": "Current",
          "description": "This visit."
        },
        {
          "label": "Clear",
          "description": "Readable."
        },
        {
          "label": "Accurate",
          "description": "Matches the work."
        }
      ]
    }
  },
  {
    "kicker": "Safety first",
    "title": "Know when to stop and ask.",
    "takeaway": "Doing work outside your training is not a performance win.",
    "photo": "/images/pump-proof-photo.png",
    "photoAlt": "Real pool pump and equipment pad",
    "visual": "finish",
    "steps": [
      {
        "title": "Know your limits",
        "text": "Do only trained, approved tasks. Don't work on live equipment, wiring or moving parts."
      },
      {
        "title": "Use protection",
        "text": "Follow approved product and safety directions. Never mix chemicals."
      },
      {
        "title": "Ask early",
        "text": "If you're unsure about a dose, equipment or a hazard, pause the affected work and contact leadership."
      }
    ],
    "check": {
      "prompt": "You haven't been trained to repair an impeller. The customer asks you to fix it. What now?",
      "choices": [
        "Try it to prove you can",
        "Watch a video and repair it",
        "Don't repair it; notify leadership"
      ],
      "correct": 2,
      "why": "Being dependable includes knowing when to stop and ask."
    },
    "diagram": {
      "kind": "steps",
      "title": "Work within training",
      "items": [
        {
          "label": "Know",
          "description": "Approved tasks."
        },
        {
          "label": "Stop",
          "description": "Unsafe or unfamiliar work."
        },
        {
          "label": "Ask",
          "description": "Leadership."
        }
      ]
    }
  },
  {
    "kicker": "Callbacks",
    "title": "Do it right the first time.",
    "takeaway": "A return visit can cost time and take you away from another customer.",
    "photo": "/images/proof-pool-comparison-2.png",
    "photoAlt": "Pool cleaning condition and results",
    "visual": "finish",
    "steps": [
      {
        "title": "What is a callback?",
        "text": "A customer concern or issue that needs a return or follow-up after a visit."
      },
      {
        "title": "Find the cause",
        "text": "A callback can be missed work, new equipment trouble, weather or something outside your control. Leadership reviews the facts."
      },
      {
        "title": "Prevent repeats",
        "text": "Check your work before leaving. Tell leadership quickly and help with the assigned fix."
      }
    ],
    "check": {
      "prompt": "A customer calls about debris after a visit. Does that alone prove someone skipped the job?",
      "choices": [
        "No, leadership needs to review the report, photos and facts",
        "Yes, every callback is the cleaner's fault",
        "Yes, if the visit was short"
      ],
      "correct": 0,
      "why": "A callback is a reason to review, not automatic proof of fault."
    },
    "diagram": {
      "kind": "steps",
      "title": "Callback review",
      "items": [
        {
          "label": "Concern",
          "description": "What happened?"
        },
        {
          "label": "Evidence",
          "description": "What does proof show?"
        },
        {
          "label": "Fix",
          "description": "What needs to change?"
        }
      ]
    }
  },
  {
    "kicker": "Honesty",
    "title": "Own a mistake early.",
    "takeaway": "We can fix a problem faster when we know what actually happened.",
    "photo": "/images/services/filter-cleaning.png",
    "photoAlt": "Real pool filter equipment",
    "visual": "finish",
    "steps": [
      {
        "title": "Speak up",
        "text": "If a task was missed or entered incorrectly, tell leadership quickly."
      },
      {
        "title": "Correct the record",
        "text": "Use the approved correction process and actual evidence. Never reuse photos or enter fake work."
      },
      {
        "title": "Take repeated errors seriously",
        "text": "Repeated supposed accidental reporting errors are treated as intentional falsification under Shipwrecked policy. Leadership reviews the facts."
      }
    ],
    "check": {
      "prompt": "You realize you marked a task done that wasn't completed. What should you do?",
      "choices": [
        "Wait to see if anyone notices",
        "Tell leadership and correct it honestly",
        "Change the photo to hide the miss"
      ],
      "correct": 1,
      "why": "An honest correction protects customers and the team. Hiding a mistake makes it worse."
    },
    "diagram": {
      "kind": "steps",
      "title": "Own the mistake",
      "items": [
        {
          "label": "Notice",
          "description": "Identify the error."
        },
        {
          "label": "Tell",
          "description": "Leadership."
        },
        {
          "label": "Correct",
          "description": "Actual facts."
        }
      ]
    }
  },
  {
    "kicker": "Feedback",
    "title": "A refresher is a chance to get better.",
    "takeaway": "When a mistake is confirmed, learn the right step and show you can do it.",
    "photo": "/images/services/one-time-cleans.png",
    "photoAlt": "Swimming pool after cleaning",
    "visual": "finish",
    "steps": [
      {
        "title": "Listen",
        "text": "Ask which step needs improvement and review the evidence."
      },
      {
        "title": "Practice",
        "text": "Complete the assigned refresher and ask questions about anything unclear."
      },
      {
        "title": "Show the skill",
        "text": "Demonstrate the correct work to leadership or your assigned trainer when required."
      }
    ],
    "check": {
      "prompt": "Leadership assigns a basket refresher after a confirmed miss. What should you do?",
      "choices": [
        "Ignore it because you know pools",
        "Argue every time",
        "Review the training, take the refresher and demonstrate correct work"
      ],
      "correct": 2,
      "why": "Feedback helps turn a repeat problem into a reliable habit."
    },
    "diagram": {
      "kind": "steps",
      "title": "Improve a skill",
      "items": [
        {
          "label": "Review",
          "description": "Know what went wrong."
        },
        {
          "label": "Practice",
          "description": "Correct step."
        },
        {
          "label": "Show",
          "description": "Do it right."
        }
      ]
    }
  },
  {
    "kicker": "Accountability",
    "title": "Your results tell a story.",
    "takeaway": "Leadership looks at actual quality, evidence and improvement, not just speed.",
    "photo": "/images/pump-proof-photo.png",
    "photoAlt": "Real pool pump and equipment pad",
    "visual": "finish",
    "steps": [
      {
        "title": "Know what matters",
        "text": "Completed assigned work, safety, reliable attendance, honest reports and helpful communication."
      },
      {
        "title": "Review fairly",
        "text": "Missing evidence, short visits, customer requests and new damage need context. Don't guess or blame."
      },
      {
        "title": "Learn from verified errors",
        "text": "Leadership tracks confirmed issues, refreshers and actual callback or equipment costs when verified."
      }
    ],
    "check": {
      "prompt": "A gauge is broken when you arrive. What helps leadership review it fairly?",
      "choices": [
        "Current arrival proof and an honest note",
        "Hide it so it doesn't count",
        "Claim you fixed it"
      ],
      "correct": 0,
      "why": "Real evidence separates pre-existing problems from work-related issues."
    },
    "diagram": {
      "kind": "steps",
      "title": "Fair review",
      "items": [
        {
          "label": "Facts",
          "description": "What happened."
        },
        {
          "label": "Proof",
          "description": "What confirms it."
        },
        {
          "label": "Review",
          "description": "Leadership decides."
        }
      ]
    }
  },
  {
    "kicker": "Build trust",
    "title": "Be the person customers can count on.",
    "takeaway": "Do the right work, even when nobody is watching.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Clean pool with clearly visible floor",
    "visual": "finish",
    "steps": [
      {
        "title": "Before you leave",
        "text": "Walk the pool, check equipment and property, review photos and report."
      },
      {
        "title": "After a problem",
        "text": "Own the fix within your role, report what still needs help, follow assigned training."
      },
      {
        "title": "Keep improving",
        "text": "Ask when unsure, use the SOP and show that you can repeat the right work on every stop."
      }
    ],
    "check": {
      "prompt": "Which person is doing the job best?",
      "choices": [
        "The one who finishes the most stops by skipping steps",
        "The one who completes safe assigned work, records it honestly and improves after feedback",
        "The one who never reports problems"
      ],
      "correct": 1,
      "why": "Trust comes from quality, safety, honesty and consistency."
    },
    "diagram": {
      "kind": "steps",
      "title": "Reliable technician",
      "items": [
        {
          "label": "Do",
          "description": "The approved work."
        },
        {
          "label": "Show",
          "description": "Accurate proof."
        },
        {
          "label": "Improve",
          "description": "Learn every time."
        }
      ]
    }
  }
];

export const chapterTwentyOneQuestions = [
  {
    "id": "c21-demo-1",
    "text": "What makes a stop complete?",
    "options": [
      "Safe assigned work, honest report and required proof",
      "Only clear water",
      "Only fast service"
    ],
    "correct": "Safe assigned work, honest report and required proof",
    "seconds": 15
  },
  {
    "id": "c21-demo-2",
    "text": "What do you do if required equipment is missing before the route?",
    "options": [
      "Guess readings",
      "Tell leadership and get the needed equipment",
      "Skip reporting"
    ],
    "correct": "Tell leadership and get the needed equipment",
    "seconds": 15
  },
  {
    "id": "c21-demo-3",
    "text": "What should you do if you are running behind?",
    "options": [
      "Rush chemical steps",
      "Skip cleaning",
      "Keep quality and tell leadership"
    ],
    "correct": "Keep quality and tell leadership",
    "seconds": 15
  },
  {
    "id": "c21-demo-4",
    "text": "A required photo is missing and you're onsite. What now?",
    "options": [
      "Take a clear current photo",
      "Use an old photo",
      "Ignore it"
    ],
    "correct": "Take a clear current photo",
    "seconds": 15
  },
  {
    "id": "c21-demo-5",
    "text": "A customer asks for an unapproved repair. What now?",
    "options": [
      "Try it",
      "Stay within training and tell leadership",
      "Have the customer help"
    ],
    "correct": "Stay within training and tell leadership",
    "seconds": 15
  },
  {
    "id": "c21-demo-6",
    "text": "Does every callback prove technician fault?",
    "options": [
      "Yes",
      "Yes if expensive",
      "No, review the facts and evidence"
    ],
    "correct": "No, review the facts and evidence",
    "seconds": 15
  },
  {
    "id": "c21-demo-7",
    "text": "You discover a real report error. What's next?",
    "options": [
      "Tell leadership and correct it honestly",
      "Hide it",
      "Wait for a complaint"
    ],
    "correct": "Tell leadership and correct it honestly",
    "seconds": 15
  },
  {
    "id": "c21-demo-8",
    "text": "Leadership assigns a refresher. What is the goal?",
    "options": [
      "Get it over with",
      "Learn and demonstrate the correct skill",
      "Avoid asking questions"
    ],
    "correct": "Learn and demonstrate the correct skill",
    "seconds": 15
  },
  {
    "id": "c21-demo-9",
    "text": "Damage was present when you arrived. What matters?",
    "options": [
      "Blaming the last cleaner",
      "Guessing who caused it",
      "Current arrival proof and accurate notes"
    ],
    "correct": "Current arrival proof and accurate notes",
    "seconds": 15
  },
  {
    "id": "c21-demo-10",
    "text": "Which performance matters most?",
    "options": [
      "Consistent safe work, honest proof and improvement",
      "Only number of stops",
      "Never reporting problems"
    ],
    "correct": "Consistent safe work, honest proof and improvement",
    "seconds": 15
  }
];
