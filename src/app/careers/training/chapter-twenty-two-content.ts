import type { LessonCard } from "./chapter-one-lesson";

// Public practice examples only. Official assessment bank stays private.
export const chapterTwentyTwoCards: LessonCard[] = [
  {
    "kicker": "Getting qualified",
    "title": "Knowing it and doing it are different.",
    "takeaway": "A good test score is the first step, not permission to do every job.",
    "photo": "/images/services/weekly-services-detail.png",
    "photoAlt": "Residential swimming pool being cleaned",
    "visual": "finish",
    "steps": [
      {
        "title": "Learn it",
        "text": "Review the assigned lessons and pass the official knowledge checks."
      },
      {
        "title": "Show it",
        "text": "Practice the actual task safely with your assigned trainer."
      },
      {
        "title": "Get cleared",
        "text": "Leadership confirms which jobs you can do on your own. Stay within those limits."
      }
    ],
    "check": {
      "prompt": "You passed the equipment quiz. Can you now make any repair on your own?",
      "choices": [
        "Yes, if you get 100%",
        "No. You still need hands-on training and approval for allowed tasks",
        "Yes, if the customer asks"
      ],
      "correct": 1,
      "why": "A quiz tests what you know. Approval is based on what you can safely do."
    },
    "diagram": {
      "kind": "steps",
      "title": "How you qualify",
      "items": [
        {
          "label": "Learn",
          "description": "Understand the task."
        },
        {
          "label": "Show",
          "description": "Demonstrate safely."
        },
        {
          "label": "Clear",
          "description": "Leadership approves scope."
        }
      ]
    }
  },
  {
    "kicker": "Training in the field",
    "title": "Watch, practice, repeat.",
    "takeaway": "Learn the right steps before working alone.",
    "photo": "/images/careers/why-join-pool-photo.png",
    "photoAlt": "Residential pool and surrounding deck",
    "visual": "finish",
    "steps": [
      {
        "title": "Watch your trainer",
        "text": "Ask why each step matters and what can go wrong."
      },
      {
        "title": "Practice together",
        "text": "Have your trainer guide you through the actual approved task."
      },
      {
        "title": "Show it yourself",
        "text": "Repeat the task correctly and safely while your trainer checks the result."
      }
    ],
    "check": {
      "prompt": "Your trainer demonstrated a task once. What's the next step?",
      "choices": [
        "Do it alone tomorrow",
        "Skip the practice if it looks easy",
        "Practice with your trainer and demonstrate it correctly"
      ],
      "correct": 2,
      "why": "Watching is helpful, but your trainer needs to see you do the work safely."
    },
    "diagram": {
      "kind": "steps",
      "title": "Learn a skill",
      "items": [
        {
          "label": "Watch",
          "description": "See the steps."
        },
        {
          "label": "Practice",
          "description": "With guidance."
        },
        {
          "label": "Show",
          "description": "Repeat correctly."
        }
      ]
    }
  },
  {
    "kicker": "Safety readiness",
    "title": "Safety comes before your first solo stop.",
    "takeaway": "Prove you know when to stop and get help.",
    "photo": "/images/pump-proof-photo.png",
    "photoAlt": "Real pool pump and equipment pad",
    "visual": "finish",
    "steps": [
      {
        "title": "Know the hazards",
        "text": "Show you can spot unsafe equipment, weather, access and water conditions."
      },
      {
        "title": "Protect yourself",
        "text": "Use required protection, follow chemical labels and safety instructions, and never mix chemicals."
      },
      {
        "title": "Know who to call",
        "text": "Practice the safe-stop and urgent handoff steps from Chapter 2."
      }
    ],
    "check": {
      "prompt": "Your trainer asks you to work on live electrical parts. What should you do?",
      "choices": [
        "Stop and contact leadership; energized repairs are not allowed",
        "Try it because your trainer said so",
        "Do it quickly"
      ],
      "correct": 0,
      "why": "A task being requested does not make it safe or authorized."
    },
    "diagram": {
      "kind": "steps",
      "title": "Safety readiness",
      "items": [
        {
          "label": "Spot",
          "description": "Recognize a hazard."
        },
        {
          "label": "Stop",
          "description": "Do not risk injury."
        },
        {
          "label": "Tell",
          "description": "Get the right help."
        }
      ]
    }
  },
  {
    "kicker": "Cleaning skills",
    "title": "Show you can clean the whole pool.",
    "takeaway": "A trainer should see the result, not just a checked box.",
    "photo": "/images/poolskimmer.png",
    "photoAlt": "Swimming pool skimmer equipment",
    "visual": "finish",
    "steps": [
      {
        "title": "Surface and baskets",
        "text": "Show skimming, skimmer basket cleaning and the assigned robot checks."
      },
      {
        "title": "Floor and walls",
        "text": "Show proper brushing, vacuuming and the approved photo-supported substitute when it applies."
      },
      {
        "title": "Final check",
        "text": "Show actual results, required photos, equipment state and property security."
      }
    ],
    "check": {
      "prompt": "What demonstrates pool cleaning readiness?",
      "choices": [
        "A picture of water only",
        "Correctly doing assigned cleaning and showing the finished result",
        "Knowing the names of the tools"
      ],
      "correct": 1,
      "why": "A trainer needs to see the complete routine and result."
    },
    "diagram": {
      "kind": "steps",
      "title": "Cleaning sign-off",
      "items": [
        {
          "label": "Clean",
          "description": "All applicable work."
        },
        {
          "label": "Check",
          "description": "Inspect result."
        },
        {
          "label": "Show",
          "description": "Current evidence."
        }
      ]
    }
  },
  {
    "kicker": "Water care skills",
    "title": "Show your water-care math.",
    "takeaway": "Before dosing alone, show you can test, calculate and follow the label.",
    "photo": "/images/services/weekly-services-detail.png",
    "photoAlt": "Residential swimming pool being cleaned",
    "visual": "finish",
    "steps": [
      {
        "title": "Test",
        "text": "Use the correct kit, read results accurately and record each body of water separately."
      },
      {
        "title": "Measure",
        "text": "Verify the pool volume, approved product, strength, target and actual dose. Don't guess."
      },
      {
        "title": "Apply safely",
        "text": "Use required protection and follow label, circulation and retest steps. Trainer verifies safe practice."
      }
    ],
    "check": {
      "prompt": "You're unsure about a chemical dose during training. What should you do?",
      "choices": [
        "Try the dose you used yesterday",
        "Ask the customer",
        "Pause and ask the trainer or leadership before adding it"
      ],
      "correct": 2,
      "why": "Water care requires verified measurements and safe application."
    },
    "diagram": {
      "kind": "steps",
      "title": "Water care sign-off",
      "items": [
        {
          "label": "Test",
          "description": "Actual readings."
        },
        {
          "label": "Calculate",
          "description": "Verify the dose."
        },
        {
          "label": "Apply",
          "description": "Approved safe steps."
        }
      ]
    }
  },
  {
    "kicker": "Equipment skills",
    "title": "Know exactly what you're cleared to do.",
    "takeaway": "Cleaning and checking equipment is not the same as repairing it.",
    "photo": "/images/services/filter-cleaning.png",
    "photoAlt": "Real pool filter equipment",
    "visual": "finish",
    "steps": [
      {
        "title": "Approved routine tasks",
        "text": "After hands-on approval: safe pump pot cleaning, filter air release, sand backwash/rinse or DE backwash/recharge when authorized."
      },
      {
        "title": "Electrical limit",
        "text": "Only previously approved intact breakers for designated pumps. No wiring, motor or impeller work."
      },
      {
        "title": "Stop if unsure",
        "text": "Follow the site and manufacturer instructions. Never open energized or pressurized equipment."
      }
    ],
    "check": {
      "prompt": "You can clean pump baskets and backwash sand filters. Are you cleared to repair a motor?",
      "choices": [
        "No. Repairs are outside the cleaner's allowed scope",
        "Yes, because it's related to the pump",
        "Yes, if you saw a video"
      ],
      "correct": 0,
      "why": "Approval for routine equipment work does not expand into repairs."
    },
    "diagram": {
      "kind": "steps",
      "title": "Equipment limits",
      "items": [
        {
          "label": "Check",
          "description": "Approved tasks."
        },
        {
          "label": "Know",
          "description": "Specific equipment."
        },
        {
          "label": "Stop",
          "description": "No unauthorized repair."
        }
      ]
    }
  },
  {
    "kicker": "Specialized stops",
    "title": "Some stops need extra training.",
    "takeaway": "Residential, spa and commercial work have different requirements.",
    "photo": "/images/careers/why-join-pool-photo.png",
    "photoAlt": "Residential pool and surrounding deck",
    "visual": "finish",
    "steps": [
      {
        "title": "Spa",
        "text": "Show correct separate tests, doses and approved service steps."
      },
      {
        "title": "Commercial",
        "text": "Know the site rules, responsible operator and required log/photo. Work under the proper supervision."
      },
      {
        "title": "Special services",
        "text": "Do not accept recovery work, repairs or other extra services unless assigned and trained for the allowed task."
      }
    ],
    "check": {
      "prompt": "You are approved for residential pools. Are you automatically qualified to service a commercial pool alone?",
      "choices": [
        "Yes, all pools are the same",
        "No. Confirm site-specific training, operator direction and leadership approval",
        "Yes, if the pool looks clean"
      ],
      "correct": 1,
      "why": "Different accounts can require extra training and oversight."
    },
    "diagram": {
      "kind": "steps",
      "title": "Special service readiness",
      "items": [
        {
          "label": "Spa",
          "description": "Separate water care."
        },
        {
          "label": "Commercial",
          "description": "Site rules and operator."
        },
        {
          "label": "Special",
          "description": "Approved scope."
        }
      ]
    }
  },
  {
    "kicker": "Reports and routes",
    "title": "Show you can run a complete stop.",
    "takeaway": "Good solo work includes the route, the pool and the report.",
    "photo": "/images/proof-pool-comparison-2.png",
    "photoAlt": "Pool cleaning condition and results",
    "visual": "finish",
    "steps": [
      {
        "title": "Prepare",
        "text": "Open the right stop and customer notes; check your supplies and vehicle readiness."
      },
      {
        "title": "Do and prove",
        "text": "Complete safe assigned work; take required current photos and record actual readings and doses."
      },
      {
        "title": "Close the stop",
        "text": "Verify the pool, equipment, perimeter and report. Hand off unfinished work to leadership."
      }
    ],
    "check": {
      "prompt": "Which report shows you are ready for solo work?",
      "choices": [
        "One with all boxes checked but missing proof",
        "One with copied chemical readings",
        "One that accurately records actual work, readings, photos and exceptions"
      ],
      "correct": 2,
      "why": "Accurate evidence is part of proving you can work without someone watching."
    },
    "diagram": {
      "kind": "steps",
      "title": "Full stop sign-off",
      "items": [
        {
          "label": "Prepare",
          "description": "Right stop and tools."
        },
        {
          "label": "Complete",
          "description": "Safe approved work."
        },
        {
          "label": "Report",
          "description": "Actual results."
        }
      ]
    }
  },
  {
    "kicker": "Your clearance",
    "title": "Know your approved task list.",
    "takeaway": "Ask if you are not sure what leadership has approved for you.",
    "photo": "/images/pump-proof-photo.png",
    "photoAlt": "Real pool pump and equipment pad",
    "visual": "finish",
    "steps": [
      {
        "title": "Record the skill",
        "text": "Leadership or the approved trainer records what you demonstrated."
      },
      {
        "title": "Know the limits",
        "text": "Clearance covers the named task and any site or equipment limits, not every related job."
      },
      {
        "title": "Keep learning",
        "text": "New equipment or unfamiliar instructions may need another supervised check before you work alone."
      }
    ],
    "check": {
      "prompt": "You're asked to backwash a filter you've never seen before. What is the right move?",
      "choices": [
        "Check the instructions and confirm training or approval before the affected work",
        "Use the steps from the last filter without checking",
        "Guess which valve to turn"
      ],
      "correct": 0,
      "why": "A familiar task on unfamiliar equipment can have different safe steps."
    },
    "diagram": {
      "kind": "steps",
      "title": "Know your approval",
      "items": [
        {
          "label": "Task",
          "description": "Which skill?"
        },
        {
          "label": "Site",
          "description": "Which setup?"
        },
        {
          "label": "Clearance",
          "description": "What are the limits?"
        }
      ]
    }
  },
  {
    "kicker": "Ready for the route",
    "title": "Earn trust one skill at a time.",
    "takeaway": "You are ready for independent assigned work when leadership confirms it.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Clean pool with clearly visible floor",
    "visual": "finish",
    "steps": [
      {
        "title": "Complete learning",
        "text": "Pass the required official tests and assigned refreshers."
      },
      {
        "title": "Demonstrate skills",
        "text": "Show you can safely perform the assigned work with current proof and correct reports."
      },
      {
        "title": "Confirm approval",
        "text": "Get leadership's documented clearance before working independently. A lesson badge is not a license or repair qualification."
      }
    ],
    "check": {
      "prompt": "When can you work independently on an assigned task?",
      "choices": [
        "When you feel confident",
        "When you have met the required knowledge and field checks and leadership clears that task",
        "As soon as the website badge appears"
      ],
      "correct": 1,
      "why": "Actual approval depends on demonstrated skills, not just confidence or a badge."
    },
    "diagram": {
      "kind": "steps",
      "title": "Ready to work",
      "items": [
        {
          "label": "Know",
          "description": "Pass required tests."
        },
        {
          "label": "Show",
          "description": "Demonstrate correctly."
        },
        {
          "label": "Approved",
          "description": "Leadership clears the task."
        }
      ]
    }
  }
];

export const chapterTwentyTwoQuestions = [
  {
    "id": "c22-demo-1",
    "text": "What does a lesson badge alone allow?",
    "options": [
      "Any related repair",
      "No new task authority",
      "Independent commercial work"
    ],
    "correct": "No new task authority",
    "seconds": 15
  },
  {
    "id": "c22-demo-2",
    "text": "After watching a trainer demonstrate a task, what is next?",
    "options": [
      "Work alone",
      "Skip practice",
      "Practice under guidance and demonstrate"
    ],
    "correct": "Practice under guidance and demonstrate",
    "seconds": 15
  },
  {
    "id": "c22-demo-3",
    "text": "What comes before a solo stop?",
    "options": [
      "Required safety, skill and leadership clearance",
      "A fast route",
      "A customer request"
    ],
    "correct": "Required safety, skill and leadership clearance",
    "seconds": 15
  },
  {
    "id": "c22-demo-4",
    "text": "What proves cleaning skill?",
    "options": [
      "A checkbox only",
      "A correctly completed routine and actual proof",
      "An old photo"
    ],
    "correct": "A correctly completed routine and actual proof",
    "seconds": 15
  },
  {
    "id": "c22-demo-5",
    "text": "You are unsure about the dose. What now?",
    "options": [
      "Guess",
      "Use last week's dose",
      "Pause and ask before dosing"
    ],
    "correct": "Pause and ask before dosing",
    "seconds": 15
  },
  {
    "id": "c22-demo-6",
    "text": "Does pump basket clearance allow motor repairs?",
    "options": [
      "No, only authorized routine work",
      "Yes, if needed",
      "Yes, if the customer agrees"
    ],
    "correct": "No, only authorized routine work",
    "seconds": 15
  },
  {
    "id": "c22-demo-7",
    "text": "What is needed for a commercial stop?",
    "options": [
      "Only residential clearance",
      "Site-specific training, operator direction and leadership approval",
      "No extra knowledge"
    ],
    "correct": "Site-specific training, operator direction and leadership approval",
    "seconds": 20
  },
  {
    "id": "c22-demo-8",
    "text": "What should a trainee demonstrate on a full stop?",
    "options": [
      "Speed only",
      "Only cleaning",
      "Safe work, final checks and honest report evidence"
    ],
    "correct": "Safe work, final checks and honest report evidence",
    "seconds": 20
  },
  {
    "id": "c22-demo-9",
    "text": "What do you do when you encounter an unfamiliar filter setup?",
    "options": [
      "Check approved instructions and confirm training before working",
      "Guess",
      "Copy the last setup"
    ],
    "correct": "Check approved instructions and confirm training before working",
    "seconds": 15
  },
  {
    "id": "c22-demo-10",
    "text": "Who confirms independent task clearance?",
    "options": [
      "A customer",
      "Leadership after required checks",
      "The website badge"
    ],
    "correct": "Leadership after required checks",
    "seconds": 15
  }
];
