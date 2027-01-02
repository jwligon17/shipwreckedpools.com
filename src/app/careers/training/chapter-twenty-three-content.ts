import type { LessonCard } from "./chapter-one-lesson";

// Public practice examples only. Official assessment bank stays private.
export const chapterTwentyThreeCards: LessonCard[] = [
  {
    "kicker": "Accountability",
    "title": "Own the work, not just the checklist.",
    "takeaway": "If something goes wrong, help make it right.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Clean pool with clearly visible floor",
    "visual": "finish",
    "steps": [
      {
        "title": "Own your visit",
        "text": "Do the assigned safe work and check the result."
      },
      {
        "title": "Be truthful",
        "text": "Record actual work, including anything missed or blocked."
      },
      {
        "title": "Speak up",
        "text": "Tell leadership when a problem needs help. Don't hide it because you're worried about a mistake."
      }
    ],
    "check": {
      "prompt": "You find a mistake you made during the visit. What is best?",
      "choices": [
        "Hide it",
        "Tell leadership, correct it safely and document what happened",
        "Blame the last cleaner"
      ],
      "correct": 1,
      "why": "Problems are easier to fix when everyone knows the truth."
    },
    "diagram": {
      "kind": "steps",
      "title": "Own the visit",
      "items": [
        {
          "label": "Do",
          "description": "The real work."
        },
        {
          "label": "Tell",
          "description": "The real story."
        },
        {
          "label": "Fix",
          "description": "Within your training."
        }
      ]
    }
  },
  {
    "kicker": "Fair review",
    "title": "A concern is not the same as a confirmed miss.",
    "takeaway": "Leadership looks at what really happened before deciding.",
    "photo": "/images/proof-pool-comparison-2.png",
    "photoAlt": "Pool cleaning condition and results",
    "visual": "finish",
    "steps": [
      {
        "title": "Start with facts",
        "text": "Customer complaints, short visits and missing photos are reasons to check."
      },
      {
        "title": "Add context",
        "text": "Show your actual report, current proof, account notes and any approved exception."
      },
      {
        "title": "Review together",
        "text": "Leadership determines whether an issue is confirmed and what next step is needed."
      }
    ],
    "check": {
      "prompt": "A photo is missing from a report. Does that alone prove you skipped the task?",
      "choices": [
        "Yes, every time",
        "Yes, if the stop was short",
        "No. It's a proof gap that needs review of the actual work"
      ],
      "correct": 2,
      "why": "Missing proof matters, but it is not the same as confirmed missed work."
    },
    "diagram": {
      "kind": "steps",
      "title": "Review an issue",
      "items": [
        {
          "label": "Concern",
          "description": "What was reported?"
        },
        {
          "label": "Evidence",
          "description": "What is known?"
        },
        {
          "label": "Decision",
          "description": "Leadership reviews."
        }
      ]
    }
  },
  {
    "kicker": "Honesty",
    "title": "Correct an error before it grows.",
    "takeaway": "A truthful correction beats a perfect-looking false report.",
    "photo": "/images/poolskimmer.png",
    "photoAlt": "Swimming pool skimmer equipment",
    "visual": "finish",
    "steps": [
      {
        "title": "Tell leadership",
        "text": "If a task or reading was recorded incorrectly, report the mistake promptly."
      },
      {
        "title": "Correct it honestly",
        "text": "Use the approved correction process, actual evidence and safe follow-up."
      },
      {
        "title": "Don't repeat it",
        "text": "Repeated supposed accidental reporting errors are treated as intentional falsification. Leadership reviews the facts."
      }
    ],
    "check": {
      "prompt": "You marked a basket cleaned but did not clean it. What now?",
      "choices": [
        "Disclose it, correct the report and finish safely as directed",
        "Reuse a photo",
        "Wait to see if a customer notices"
      ],
      "correct": 0,
      "why": "The customer and leadership need the actual record, not a cover-up."
    },
    "diagram": {
      "kind": "steps",
      "title": "Correct a mistake",
      "items": [
        {
          "label": "Notice",
          "description": "Identify what was wrong."
        },
        {
          "label": "Tell",
          "description": "Notify leadership."
        },
        {
          "label": "Correct",
          "description": "Keep the facts true."
        }
      ]
    }
  },
  {
    "kicker": "Callbacks",
    "title": "Learn what caused the return visit.",
    "takeaway": "The goal is fewer preventable problems, not hiding callbacks.",
    "photo": "/images/services/weekly-services-detail.png",
    "photoAlt": "Residential swimming pool being cleaned",
    "visual": "finish",
    "steps": [
      {
        "title": "Find out why",
        "text": "Was work missed? Did equipment fail later? Was there an approved exception?"
      },
      {
        "title": "Do your part",
        "text": "Share facts and proof; complete only the safe follow-up assigned to you."
      },
      {
        "title": "Prevent repeats",
        "text": "Review the correct SOP and show that you can apply it on future visits."
      }
    ],
    "check": {
      "prompt": "A pool pump fails after your completed visit. What should happen?",
      "choices": [
        "Assume you caused it",
        "Review the report, equipment condition and actual cause with leadership",
        "Hide the report"
      ],
      "correct": 1,
      "why": "A callback or repair bill is not automatic proof that a technician caused the damage."
    },
    "diagram": {
      "kind": "steps",
      "title": "Callback follow-up",
      "items": [
        {
          "label": "Cause",
          "description": "Review facts."
        },
        {
          "label": "Action",
          "description": "Assigned safe fix."
        },
        {
          "label": "Learn",
          "description": "Prevent repeat issues."
        }
      ]
    }
  },
  {
    "kicker": "Feedback",
    "title": "Coaching is a chance to get better.",
    "takeaway": "Listen to the specific step that needs work.",
    "photo": "/images/services/one-time-cleans.png",
    "photoAlt": "Swimming pool after cleaning",
    "visual": "finish",
    "steps": [
      {
        "title": "Hear the concern",
        "text": "Ask what happened and what the correct result should look like."
      },
      {
        "title": "Use the SOP",
        "text": "Review the matching learning card or guide; ask a clear question if unsure."
      },
      {
        "title": "Practice the skill",
        "text": "Show the correct way with your approved trainer if required."
      }
    ],
    "check": {
      "prompt": "Leadership shows you a confirmed missed cleaning step. What is the best response?",
      "choices": [
        "Argue with the customer",
        "Say it won't happen again but change nothing",
        "Review the step and practice it correctly"
      ],
      "correct": 2,
      "why": "Improvement means doing the task correctly next time."
    },
    "diagram": {
      "kind": "steps",
      "title": "Use feedback",
      "items": [
        {
          "label": "Listen",
          "description": "Understand what was missed."
        },
        {
          "label": "Practice",
          "description": "Correct the step."
        },
        {
          "label": "Show",
          "description": "Prove improvement."
        }
      ]
    }
  },
  {
    "kicker": "Refreshers",
    "title": "Keep the important steps fresh.",
    "takeaway": "Short practice over time helps you remember what to do at the pool.",
    "photo": "/images/services/filter-cleaning.png",
    "photoAlt": "Real pool filter equipment",
    "visual": "finish",
    "steps": [
      {
        "title": "Review on schedule",
        "text": "Complete assigned quick reviews and refresher tests by the stated due dates."
      },
      {
        "title": "Focus on misses",
        "text": "If a chapter is assigned after a verified issue, review the specific skill and question you missed."
      },
      {
        "title": "Learn, don't guess",
        "text": "Take the test honestly. If you don't know, review and demonstrate the skill again."
      }
    ],
    "check": {
      "prompt": "You have a refresher due after a missed basket step. What should you do?",
      "choices": [
        "Review the basket lesson, take the refresher honestly and follow any field check",
        "Have a friend take it",
        "Skip because you passed once"
      ],
      "correct": 0,
      "why": "Refreshers are meant to turn learning into reliable habits."
    },
    "diagram": {
      "kind": "steps",
      "title": "Refresh a skill",
      "items": [
        {
          "label": "Review",
          "description": "Remember the SOP."
        },
        {
          "label": "Test",
          "description": "Recall honestly."
        },
        {
          "label": "Use",
          "description": "Do it in the field."
        }
      ]
    }
  },
  {
    "kicker": "Ask for help",
    "title": "A good question can save a whole callback.",
    "takeaway": "Being independent doesn't mean you never need help.",
    "photo": "/images/pump-proof-photo.png",
    "photoAlt": "Real pool pump and equipment pad",
    "visual": "finish",
    "steps": [
      {
        "title": "Use the SOP first",
        "text": "Check the approved instructions for routine questions when safe."
      },
      {
        "title": "Know when to stop",
        "text": "If unsure about chemicals, equipment or safety, pause the affected work and contact leadership."
      },
      {
        "title": "Ask clearly",
        "text": "Share the correct stop, actual symptoms or readings, safe proof and what decision you need."
      }
    ],
    "check": {
      "prompt": "The pump sound is unusual and you aren't sure it is working. What should you do?",
      "choices": [
        "Try to free the impeller while powered",
        "Pause unsafe work and send a clear update to leadership",
        "Ignore it to avoid asking"
      ],
      "correct": 1,
      "why": "Asking early protects people and equipment. Never attempt energized repairs."
    },
    "diagram": {
      "kind": "steps",
      "title": "Ask the right way",
      "items": [
        {
          "label": "Check",
          "description": "Approved SOP."
        },
        {
          "label": "Stop",
          "description": "If unsafe or uncertain."
        },
        {
          "label": "Tell",
          "description": "Facts and next step."
        }
      ]
    }
  },
  {
    "kicker": "Your progress",
    "title": "Look for patterns in your own work.",
    "takeaway": "Scores and confirmed issues show where to get stronger.",
    "photo": "/images/proof-pool-comparison-2.png",
    "photoAlt": "Pool cleaning condition and results",
    "visual": "finish",
    "steps": [
      {
        "title": "Review learning",
        "text": "Check your completed chapters and test/refresher history."
      },
      {
        "title": "Spot the pattern",
        "text": "One missed question might need review; repeated verified errors need more focused practice and leadership follow-up."
      },
      {
        "title": "Use real goals",
        "text": "Work on the specific task or habit. Demonstrate improvement instead of chasing a number alone."
      }
    ],
    "check": {
      "prompt": "You keep missing filter-pressure documentation. What's a useful goal?",
      "choices": [
        "Finish the route faster",
        "Stop taking photos so there are fewer issues",
        "Take readable current gauge evidence and record actual pressure at every applicable stop"
      ],
      "correct": 2,
      "why": "A specific, repeatable habit is easier to improve than a vague goal."
    },
    "diagram": {
      "kind": "steps",
      "title": "See your progress",
      "items": [
        {
          "label": "Review",
          "description": "Scores and facts."
        },
        {
          "label": "Focus",
          "description": "One skill to improve."
        },
        {
          "label": "Repeat",
          "description": "Show consistent work."
        }
      ]
    }
  },
  {
    "kicker": "Professional growth",
    "title": "New skills earn new chances.",
    "takeaway": "Build your ability by showing leadership what you can safely do.",
    "photo": "/images/careers/why-join-pool-photo.png",
    "photoAlt": "Residential pool and surrounding deck",
    "visual": "finish",
    "steps": [
      {
        "title": "Be consistent",
        "text": "Do reliable work, follow safety rules and keep honest records."
      },
      {
        "title": "Learn the next skill",
        "text": "Ask your trainer or leadership about the next approved skill to practice."
      },
      {
        "title": "Earn clearance",
        "text": "Use the qualification process before independent work; no badge alone expands authority."
      }
    ],
    "check": {
      "prompt": "You want to learn a new filter task. What is the right next step?",
      "choices": [
        "Ask leadership for approved training, then demonstrate the skill",
        "Teach yourself and do it alone at a customer pool",
        "Try repairs because you have good scores"
      ],
      "correct": 0,
      "why": "Growth is earned through training and safe demonstration, not unauthorized experiments."
    },
    "diagram": {
      "kind": "steps",
      "title": "Grow your skills",
      "items": [
        {
          "label": "Build",
          "description": "Reliable habits."
        },
        {
          "label": "Learn",
          "description": "Approved training."
        },
        {
          "label": "Show",
          "description": "Get clearance."
        }
      ]
    }
  },
  {
    "kicker": "The Shipwrecked standard",
    "title": "Do the right thing, every stop.",
    "takeaway": "The academy is the start. The real test is how you work in the field.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Clean pool with clearly visible floor",
    "visual": "finish",
    "steps": [
      {
        "title": "Prepare",
        "text": "Know your assigned stop, scope, tools and safety instructions."
      },
      {
        "title": "Deliver",
        "text": "Complete safe work; check the water, equipment and property before leaving."
      },
      {
        "title": "Own and improve",
        "text": "Record actual work, speak up about issues, follow through and keep learning."
      }
    ],
    "check": {
      "prompt": "Which technician best represents Shipwrecked?",
      "choices": [
        "The person who avoids all complaints by hiding problems",
        "The person who does safe, complete work, reports honestly and improves after feedback",
        "The person who takes the most jobs, even outside their training"
      ],
      "correct": 1,
      "why": "Customers trust people who are reliable, honest, safe and willing to improve."
    },
    "diagram": {
      "kind": "steps",
      "title": "Every stop",
      "items": [
        {
          "label": "Prepare",
          "description": "Ready for the work."
        },
        {
          "label": "Deliver",
          "description": "Complete and verify."
        },
        {
          "label": "Improve",
          "description": "Own the result."
        }
      ]
    }
  }
];

export const chapterTwentyThreeQuestions = [
  {
    "id": "c23-demo-1",
    "text": "You notice a mistake you made. What now?",
    "options": [
      "Disclose and correct it honestly",
      "Hide it",
      "Wait for a complaint"
    ],
    "correct": "Disclose and correct it honestly",
    "seconds": 15
  },
  {
    "id": "c23-demo-2",
    "text": "Does missing evidence prove a missed task?",
    "options": [
      "Always",
      "No, investigate the facts",
      "Yes if the stop was short"
    ],
    "correct": "No, investigate the facts",
    "seconds": 15
  },
  {
    "id": "c23-demo-3",
    "text": "A report shows work you didn't do. What next?",
    "options": [
      "Delete evidence",
      "Leave it alone",
      "Tell leadership and correct the actual record"
    ],
    "correct": "Tell leadership and correct the actual record",
    "seconds": 15
  },
  {
    "id": "c23-demo-4",
    "text": "How should a callback be reviewed?",
    "options": [
      "Check facts, cause and evidence",
      "Assume worker fault",
      "Hide it"
    ],
    "correct": "Check facts, cause and evidence",
    "seconds": 15
  },
  {
    "id": "c23-demo-5",
    "text": "What is the goal of coaching?",
    "options": [
      "Avoid review",
      "Learn and demonstrate the correct step",
      "Promise improvement without practice"
    ],
    "correct": "Learn and demonstrate the correct step",
    "seconds": 15
  },
  {
    "id": "c23-demo-6",
    "text": "How should a refresher be completed?",
    "options": [
      "Have someone answer for you",
      "Skip it if busy",
      "Review the skill and take it honestly"
    ],
    "correct": "Review the skill and take it honestly",
    "seconds": 15
  },
  {
    "id": "c23-demo-7",
    "text": "Unsure about unsafe equipment? What is the right move?",
    "options": [
      "Pause affected work and contact leadership",
      "Try an energized repair",
      "Ignore it"
    ],
    "correct": "Pause affected work and contact leadership",
    "seconds": 15
  },
  {
    "id": "c23-demo-8",
    "text": "How should you improve a repeated verified mistake?",
    "options": [
      "Only chase a faster time",
      "Focus on the specific skill and show consistent improvement",
      "Stop reporting issues"
    ],
    "correct": "Focus on the specific skill and show consistent improvement",
    "seconds": 15
  },
  {
    "id": "c23-demo-9",
    "text": "How do you take on a new approved skill?",
    "options": [
      "Do it without asking",
      "Use a badge alone",
      "Get training, demonstrate it and receive clearance"
    ],
    "correct": "Get training, demonstrate it and receive clearance",
    "seconds": 15
  },
  {
    "id": "c23-demo-10",
    "text": "What is the Shipwrecked standard?",
    "options": [
      "Safe, complete, honest work and ongoing improvement",
      "Fast work regardless of quality",
      "Never reporting mistakes"
    ],
    "correct": "Safe, complete, honest work and ongoing improvement",
    "seconds": 15
  }
];
