import type { LessonCard } from "./chapter-one-lesson";

// Public learning examples only. The official question bank remains private.
export const chapterFiveCards: LessonCard[] = [
  {
    "kicker": "Start with your eyes",
    "title": "Look before you clean.",
    "takeaway": "Look at the whole pool. The surface tells you where to start.",
    "photo": "/images/services/weekly-services-detail.png",
    "photoAlt": "Pool cleaning net in the water",
    "visual": "promise",
    "steps": [
      {
        "title": "Read the customer notes",
        "text": "Know which pool or spa you are cleaning and any special instructions."
      },
      {
        "title": "Walk around the pool",
        "text": "From the deck, look for leaves, bugs, floating grass, corners full of debris, low water and hazards."
      },
      {
        "title": "Take before photos",
        "text": "Show the condition of the water before you start. If anything is damaged or unsafe, report it."
      }
    ],
    "check": {
      "prompt": "The pool looks clean from the gate. What do you do?",
      "choices": [
        "Check the entire surface and take before photos.",
        "Skip the surface check.",
        "Take an after photo right away."
      ],
      "correct": 0,
      "why": "A quick look from the gate doesn't tell you what is in the corners or baskets."
    }
  },
  {
    "kicker": "Use the right tool",
    "title": "Grab a net that works.",
    "takeaway": "Use a net for floating debris. Don't leave dirt just because your net misses it.",
    "photo": "/images/services/weekly-services-detail.png",
    "photoAlt": "A net used to scoop debris from pool water",
    "visual": "finish",
    "steps": [
      {
        "title": "Use the right net",
        "text": "Use a surface net for floating debris. A deeper leaf net can help when there are lots of leaves."
      },
      {
        "title": "Check the tool",
        "text": "Make sure the net is intact and the pole is locked in place. Change tools if the net is torn."
      },
      {
        "title": "Work safely from the deck",
        "text": "Keep both feet on solid ground. Move around the pool instead of leaning too far. Stay clear of overhead electrical lines."
      }
    ],
    "check": {
      "prompt": "You see leaves just out of reach. What should you do?",
      "choices": [
        "Lean over as far as possible.",
        "Move to a safe spot and use the right length pole.",
        "Get in the pool."
      ],
      "correct": 1,
      "why": "Move your feet, not your balance. Never put yourself at risk trying to reach debris."
    }
  },
  {
    "kicker": "Skimming technique",
    "title": "Work your way around.",
    "takeaway": "Slow, smooth passes pick up debris without scattering it.",
    "photo": "/images/services/weekly-services-detail.png",
    "photoAlt": "Pool surface and handheld cleaning net",
    "visual": "finish",
    "steps": [
      {
        "title": "Start where debris collects",
        "text": "Check corners, steps, the waterline and the downwind side first."
      },
      {
        "title": "Sweep in sections",
        "text": "Make overlapping passes from safe spots on the deck. Scoop floating leaves rather than push them under."
      },
      {
        "title": "Empty your net as you go",
        "text": "Don't let a full net spill back into the pool. Discard debris in the approved spot."
      }
    ],
    "check": {
      "prompt": "Your net is full. What's next?",
      "choices": [
        "Keep going until debris falls out.",
        "Dump debris beside the pool.",
        "Empty it in the approved spot, then keep skimming."
      ],
      "correct": 2,
      "why": "Emptying the net keeps the leaves you collected from going right back in."
    },
    "diagram": {
      "kind": "steps",
      "title": "A simple skimming pattern",
      "items": [
        {
          "label": "Check edges",
          "description": "Walk the deck and notice where debris collects."
        },
        {
          "label": "Sweep sections",
          "description": "Overlap your passes. Check the middle, too."
        },
        {
          "label": "Empty the net",
          "description": "Dispose of debris away from the water."
        },
        {
          "label": "Check again",
          "description": "Look at the entire surface before leaving."
        }
      ]
    }
  },
  {
    "kicker": "Every basket counts",
    "title": "Find them all.",
    "takeaway": "A clear pool does not mean its skimmer baskets are empty.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "A real swimming pool with deck and water surface",
    "visual": "finish",
    "steps": [
      {
        "title": "Find every built-in skimmer",
        "text": "Look around the pool and spa for skimmer lids. Check customer notes if the setup is unfamiliar."
      },
      {
        "title": "Check every basket every visit",
        "text": "Inspect and empty every applicable skimmer basket, even when the surface looks clean."
      },
      {
        "title": "Know the difference",
        "text": "A pool skimmer basket is not the pump pod basket or the floating skimmer robot. Each has its own required service task."
      }
    ],
    "check": {
      "prompt": "A pool has three built-in skimmers. One looks clean. How many baskets are checked?",
      "choices": [
        "Only the dirty-looking one.",
        "All three.",
        "Only the one closest to the pump."
      ],
      "correct": 1,
      "why": "Every basket must be checked. A clean-looking surface can hide full baskets."
    },
    "diagram": {
      "kind": "basket",
      "title": "What's under the skimmer lid?",
      "items": [
        {
          "label": "Deck lid",
          "description": "The cover must sit securely and safely in place."
        },
        {
          "label": "Removable basket",
          "description": "The basket catches leaves and debris before they reach the pump."
        },
        {
          "label": "Suction opening",
          "description": "Never reach into or block a suction opening."
        }
      ]
    }
  },
  {
    "kicker": "Safe basket cleaning",
    "title": "Lift, empty, replace.",
    "takeaway": "Clean the basket safely. Never fight against suction.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Real swimming pool and surrounding deck",
    "visual": "finish",
    "steps": [
      {
        "title": "Stop suction first",
        "text": "Use the approved site procedure to stop the relevant pump and prevent automatic restart. If you can't do that safely, stop and tell leadership."
      },
      {
        "title": "Lift and empty",
        "text": "Use the basket handle if present. Check for sharp debris, insects or animals. Empty the basket safely and rinse if needed. Don't reach blindly into the skimmer."
      },
      {
        "title": "Put everything back",
        "text": "Seat the basket correctly, leave float parts and valves alone, and secure the lid. Restore the equipment only as trained for that site."
      }
    ],
    "check": {
      "prompt": "The basket won't lift easily and there may be suction. What do you do?",
      "choices": [
        "Pull harder.",
        "Reach below it and pry.",
        "Stop, confirm the approved safe shutdown, and ask leadership if unsure."
      ],
      "correct": 2,
      "why": "Never fight suction or force stuck parts. Secure the area and get help."
    },
    "diagram": {
      "kind": "steps",
      "title": "The safe basket routine",
      "items": [
        {
          "label": "Stop suction",
          "description": "Follow the property’s approved shutdown and restart-prevention procedure."
        },
        {
          "label": "Lift safely",
          "description": "Check for sharp objects or animals before handling."
        },
        {
          "label": "Empty & inspect",
          "description": "Remove debris without damaging the basket."
        },
        {
          "label": "Seat & secure",
          "description": "Replace the basket and lid correctly; restore as trained."
        }
      ]
    }
  },
  {
    "kicker": "Inspect while you clean",
    "title": "A basket can be clean and broken.",
    "takeaway": "A cracked basket or unsafe lid needs attention, not a checked box.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Pool and surrounding deck",
    "visual": "secure",
    "steps": [
      {
        "title": "Check the basket",
        "text": "Look for cracks, missing pieces, or a basket that will not sit flat. Don't use a damaged basket as though it's fine."
      },
      {
        "title": "Check the lid and flap",
        "text": "Look for a broken or loose lid, or a stuck or damaged weir flap. Don't force repairs."
      },
      {
        "title": "Make the area safe",
        "text": "Keep people away from unsafe skimmer lids or openings. Take a photo and tell leadership immediately; notify the owner or onsite staff if there's a hazard."
      }
    ],
    "check": {
      "prompt": "A deck skimmer lid is cracked and could break under someone's foot. What now?",
      "choices": [
        "Ignore it because you emptied the basket.",
        "Keep people away, document it and alert leadership and onsite staff or owner.",
        "Cover it with a towel and leave."
      ],
      "correct": 1,
      "why": "An unsafe lid is a trip or fall hazard. Warn others and report it immediately."
    }
  },
  {
    "kicker": "Water level and flow",
    "title": "Don't guess at low water.",
    "takeaway": "Low water or unusual flow can mean something is wrong.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Pool waterline and pool wall",
    "visual": "report",
    "steps": [
      {
        "title": "Check the opening",
        "text": "Compare the water level with the skimmer's normal mark or site instructions. Low water can pull air into the system."
      },
      {
        "title": "Listen and look",
        "text": "Gurgling, heavy air, or weak flow deserve attention. Report what you see and hear rather than guessing why."
      },
      {
        "title": "No unapproved adjustments",
        "text": "Don't run a pump that may be drawing air or running dry. Follow the approved site safety procedure, then tell leadership. Don't move unfamiliar valves or promise a repair."
      }
    ],
    "check": {
      "prompt": "Water is below the skimmer opening and the pump may be pulling air. What do you do?",
      "choices": [
        "Let it run and say nothing.",
        "Follow the approved safe stop procedure and tell leadership.",
        "Move valves until water comes back."
      ],
      "correct": 1,
      "why": "Protect the pump and report the actual condition. Work only within your training."
    }
  },
  {
    "kicker": "Wind and heavy debris",
    "title": "Wind isn't a free pass.",
    "takeaway": "Do the work you can safely complete. Show leadership what is happening.",
    "photo": "/images/acid-wash-proof-before.png",
    "photoAlt": "A swimming pool needing cleaning",
    "visual": "report",
    "steps": [
      {
        "title": "Start where it keeps collecting",
        "text": "Work the downwind edge and corners. Empty the net more often when leaves are heavy."
      },
      {
        "title": "Don't hide the issue",
        "text": "If debris keeps blowing back in, make a reasonable final pass. Take clear after photos showing the true condition."
      },
      {
        "title": "Tell leadership when needed",
        "text": "If you can't finish the required cleaning, document the reason and tell leadership. Never mark skipped work as done."
      }
    ],
    "check": {
      "prompt": "Leaves keep blowing into the pool after you skim. What's the best choice?",
      "choices": [
        "Mark the pool perfectly clean and leave.",
        "Stop without a report.",
        "Make a reasonable final pass, take honest photos and report the remaining issue."
      ],
      "correct": 2,
      "why": "Weather can affect the result, but it does not excuse an inaccurate report."
    }
  },
  {
    "kicker": "Cleaners are separate",
    "title": "A robot doesn't replace your job.",
    "takeaway": "A running robot is not proof that the surface or baskets are clean.",
    "photo": "/images/services/weekly-services-detail.png",
    "photoAlt": "Manual net collecting debris from real pool water",
    "visual": "finish",
    "steps": [
      {
        "title": "Surface skimmer robot",
        "text": "If the property has one, inspect and clean it according to the approved service steps. Chapter 7 covers robot details."
      },
      {
        "title": "Built-in baskets",
        "text": "Still check and empty all applicable built-in skimmer baskets. The pump pod is a separate required task."
      },
      {
        "title": "Do the full required visit",
        "text": "Skim the surface and follow customer-specific service notes. A robot or clean-looking floor isn't a reason to skip required work."
      }
    ],
    "check": {
      "prompt": "The floating skimmer robot is working. Can you skip the built-in skimmer baskets?",
      "choices": [
        "No. Check and empty them, and service the robot as required.",
        "Yes, the robot handles everything.",
        "Only if the pool looks blue."
      ],
      "correct": 0,
      "why": "These are separate tasks; one device doesn't replace the other."
    }
  },
  {
    "kicker": "Before you leave",
    "title": "Check it, then report it.",
    "takeaway": "The customer should see the result, not just a completed checklist.",
    "photo": "/images/proof-pool-comparison-2.png",
    "photoAlt": "Before and after pool cleaning photos",
    "visual": "report",
    "steps": [
      {
        "title": "Look over the surface again",
        "text": "Do a final pass if you see floating debris. Make sure all applicable baskets are empty, seated correctly, and lids are secure."
      },
      {
        "title": "Restore and tidy up",
        "text": "Confirm equipment is in its approved operating state, collect your tools and debris, and leave gates and fences as found."
      },
      {
        "title": "Send the real report",
        "text": "Take required after photos and enter only what you actually completed in Skimmer. If something was unsafe, unfinished or damaged, record why, add a safe photo and notify leadership."
      }
    ],
    "check": {
      "prompt": "You realize one basket was missed before you leave. What should you do?",
      "choices": [
        "Check the box anyway.",
        "Go back and safely complete it, then report the truth. If you can't, tell leadership.",
        "Wait for a callback."
      ],
      "correct": 1,
      "why": "Correct missed work before leaving whenever safe. Honest reporting and a clean pool are the standard."
    },
    "diagram": {
      "kind": "steps",
      "title": "Your final 30-second look",
      "items": [
        {
          "label": "Surface",
          "description": "Look from multiple safe spots. Make one more pass if needed."
        },
        {
          "label": "Baskets & lids",
          "description": "Confirm every basket was checked and lids are safe."
        },
        {
          "label": "Restore",
          "description": "Confirm approved equipment state and secure property as found."
        },
        {
          "label": "Report",
          "description": "After photos and real work completed; report exceptions."
        }
      ]
    }
  }
];

export const chapterFiveQuestions = [
  {
    "id": "c5-demo-1",
    "text": "What do you do before starting surface cleaning?",
    "options": [
      "Take before photos and check the entire pool.",
      "Check the box.",
      "Take the after photo.",
      "Ignore customer notes."
    ],
    "correct": "Take before photos and check the entire pool.",
    "seconds": 15
  },
  {
    "id": "c5-demo-2",
    "text": "Leaves are just outside your safe reach. What should you do?",
    "options": [
      "Get into the pool.",
      "Lean farther.",
      "Move to a safe spot and adjust the pole safely.",
      "Leave the leaves."
    ],
    "correct": "Move to a safe spot and adjust the pole safely.",
    "seconds": 15
  },
  {
    "id": "c5-demo-3",
    "text": "Why should you empty a full cleaning net?",
    "options": [
      "To protect the filter gauge.",
      "So debris won't fall back into the pool.",
      "To avoid taking photos.",
      "To reduce chlorine."
    ],
    "correct": "So debris won't fall back into the pool.",
    "seconds": 15
  },
  {
    "id": "c5-demo-4",
    "text": "How many applicable built-in skimmer baskets do you check on a service visit?",
    "options": [
      "Only one.",
      "Only the dirty ones.",
      "None when the water is clear.",
      "Every one."
    ],
    "correct": "Every one.",
    "seconds": 15
  },
  {
    "id": "c5-demo-5",
    "text": "What should happen before lifting a skimmer basket?",
    "options": [
      "Use the approved pump-stop and restart-prevention procedure.",
      "Pull the basket hard.",
      "Open the motor.",
      "Move unfamiliar valves."
    ],
    "correct": "Use the approved pump-stop and restart-prevention procedure.",
    "seconds": 20
  },
  {
    "id": "c5-demo-6",
    "text": "What if a skimmer lid is cracked and unsafe to step on?",
    "options": [
      "Leave it and mark complete.",
      "Keep people away, document it and notify leadership and the owner or onsite staff.",
      "Stand on it to test it.",
      "Hide it under a mat."
    ],
    "correct": "Keep people away, document it and notify leadership and the owner or onsite staff.",
    "seconds": 20
  },
  {
    "id": "c5-demo-7",
    "text": "The skimmer appears to be pulling air due to low water. What should you do?",
    "options": [
      "Let it run dry.",
      "Raise pump speed.",
      "Follow the site's approved safe stop procedure and report it.",
      "Move a random valve."
    ],
    "correct": "Follow the site's approved safe stop procedure and report it.",
    "seconds": 20
  },
  {
    "id": "c5-demo-8",
    "text": "Wind keeps blowing leaves in. What should your report show?",
    "options": [
      "An honest final photo and remaining conditions.",
      "A photo from last week.",
      "That there are no leaves, regardless.",
      "No information about it."
    ],
    "correct": "An honest final photo and remaining conditions.",
    "seconds": 15
  },
  {
    "id": "c5-demo-9",
    "text": "Does a running surface robot replace built-in basket service?",
    "options": [
      "Yes, if the robot is new.",
      "Yes, when water is clear.",
      "Yes, when you're in a hurry.",
      "No, service each required item."
    ],
    "correct": "No, service each required item.",
    "seconds": 15
  },
  {
    "id": "c5-demo-10",
    "text": "What must you check before closing the stop?",
    "options": [
      "Only the clock.",
      "Actual surface result, baskets and lids, equipment, property and truthful report.",
      "Only the robot.",
      "Only the water color."
    ],
    "correct": "Actual surface result, baskets and lids, equipment, property and truthful report.",
    "seconds": 20
  }
];
