import type { LessonCard } from "./chapter-one-lesson";

// Public learning examples only. The official question bank remains private.
export const chapterFourCards: LessonCard[] = [
  {
    "kicker": "Follow the water",
    "title": "The pool takes a lap.",
    "takeaway": "The pump keeps water moving. The filter catches dirt. The returns send water back.",
    "photo": "/images/services/pump-proof-photo.png",
    "photoAlt": "Actual pool pump, plumbing and filter tank",
    "visual": "finish",
    "steps": [
      {
        "title": "Water leaves the pool",
        "text": "Water is pulled through the skimmer and, in many pools, floor drains or other suction outlets."
      },
      {
        "title": "Water gets cleaned",
        "text": "The pump moves water through the filter. Some pools also have a heater or treatment equipment."
      },
      {
        "title": "Water comes back",
        "text": "Return jets push the water back into the pool. The cycle repeats."
      }
    ],
    "check": {
      "prompt": "What normally moves pool water through the filter?",
      "choices": [
        "The filter by itself.",
        "The circulation pump.",
        "The pool light."
      ],
      "correct": 1,
      "why": "The pump moves the water. The filter catches debris."
    },
    "diagram": {
      "kind": "flow",
      "items": [
        {
          "label": "Pool intakes",
          "description": "Skimmers and other suction outlets draw water from the pool."
        },
        {
          "label": "Pump",
          "description": "The pump pulls water in and pushes it along."
        },
        {
          "label": "Filter",
          "description": "The filter traps dirt as water passes through."
        },
        {
          "label": "Other equipment",
          "description": "If installed, equipment may heat or treat the water."
        },
        {
          "label": "Return jets",
          "description": "Water flows back into the pool. The cycle repeats."
        }
      ]
    }
  },
  {
    "kicker": "Pool surfaces",
    "title": "Know your way around.",
    "takeaway": "Different pool surfaces need the right cleaning tools.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Swimming pool interior and deck",
    "visual": "promise",
    "steps": [
      {
        "title": "Look around",
        "text": "The deck is the area around the pool. Coping is the top edge. Waterline tile sits where the water meets the wall."
      },
      {
        "title": "Look down",
        "text": "Notice steps, benches, walls and floor. Some pools have plaster, fiberglass or vinyl surfaces."
      },
      {
        "title": "Know before you brush",
        "text": "Use the right tools for that surface. If you aren't sure what it is, ask leadership."
      }
    ],
    "check": {
      "prompt": "Where is the waterline tile?",
      "choices": [
        "Around the top of the pump.",
        "Inside the filter.",
        "At the water level along the pool wall."
      ],
      "correct": 2,
      "why": "Waterline tile sits where water meets the pool wall."
    }
  },
  {
    "kicker": "Skimmers",
    "title": "The leaf catcher.",
    "takeaway": "A built-in skimmer pulls surface water in. Its basket catches larger debris.",
    "photo": "/images/proof-pool-comparison-2.png",
    "photoAlt": "Before-and-after photographs of a swimming pool",
    "visual": "finish",
    "steps": [
      {
        "title": "Find the opening",
        "text": "Look along the pool wall at the waterline. A built-in skimmer often has a round or square lid in the deck above it."
      },
      {
        "title": "Know the parts",
        "text": "The little swinging flap is called a weir. The removable basket catches leaves before they reach the pump."
      },
      {
        "title": "Know the difference",
        "text": "The built-in skimmer isn't your handheld net or a floating skimmer robot. Report low water, broken parts or a missing basket."
      }
    ],
    "check": {
      "prompt": "What does a built-in skimmer basket catch?",
      "choices": [
        "Leaves and other larger debris before the pump.",
        "Chlorine that is too strong.",
        "Water coming out of return jets."
      ],
      "correct": 0,
      "why": "The basket catches larger debris. The pump pulls water through the skimmer."
    },
    "diagram": {
      "kind": "pool",
      "items": [
        {
          "label": "Skimmer",
          "description": "Takes in surface water at the side of the pool."
        },
        {
          "label": "Main drain",
          "description": "A covered floor suction outlet, if present."
        },
        {
          "label": "Returns",
          "description": "Send water back from the equipment."
        }
      ]
    }
  },
  {
    "kicker": "Main drains and returns",
    "title": "In or out?",
    "takeaway": "A suction outlet draws water in. A return jet pushes water back out.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Swimming pool interior and floor",
    "visual": "secure",
    "steps": [
      {
        "title": "Main drains",
        "text": "Some pools have covered suction outlets on the floor. Never touch, remove or block a drain cover or enter the pool to inspect it."
      },
      {
        "title": "Return jets",
        "text": "These openings are usually on the wall. They send water back into the pool. Watch for water movement from the deck."
      },
      {
        "title": "See a damaged drain cover?",
        "text": "Stop affected work, keep people out of the water, and immediately tell leadership and onsite staff or the owner. Do not attempt repairs."
      }
    ],
    "check": {
      "prompt": "You spot a loose or missing drain cover. What's right?",
      "choices": [
        "Reach down and put it back.",
        "Leave it because the pump is running.",
        "Keep people out of the water, stop affected work and alert leadership and onsite staff or owner."
      ],
      "correct": 2,
      "why": "A faulty suction cover is a serious hazard. Keep people out and get qualified help."
    },
    "diagram": {
      "kind": "pool",
      "items": [
        {
          "label": "Skimmer",
          "description": "Surface water leaves the pool here."
        },
        {
          "label": "Main drain",
          "description": "Covered suction outlet. A damaged or missing cover means the pool must not be used."
        },
        {
          "label": "Returns",
          "description": "Water enters the pool again through return fittings."
        }
      ]
    }
  },
  {
    "kicker": "Pump and pump pod",
    "title": "Meet the equipment pad.",
    "takeaway": "The pump is what moves water. The pump pod basket protects it from larger debris.",
    "photo": "/images/services/pump-proof-photo.png",
    "photoAlt": "Pool pump housing with clear basket lid, motor and filter plumbing",
    "visual": "finish",
    "steps": [
      {
        "title": "Pump pod / basket",
        "text": "The front housing with a lid often holds the pump basket, sometimes called the strainer basket."
      },
      {
        "title": "Motor and pump",
        "text": "The motor drives the pump. The pump pulls water from the pool and sends it onward."
      },
      {
        "title": "Watch and listen",
        "text": "No flow, a hum with no water movement, air or a leak? Report what you see and hear. Never reach into powered or pressurized equipment."
      }
    ],
    "check": {
      "prompt": "Which part catches debris before it can reach the pump mechanism?",
      "choices": [
        "The heater.",
        "The pump pod basket.",
        "The return jet."
      ],
      "correct": 1,
      "why": "The basket in the pump housing collects debris before it reaches the moving pump parts."
    },
    "diagram": {
      "kind": "parts",
      "items": [
        {
          "label": "Clear lid",
          "description": "The removable lid over the pump basket on many models."
        },
        {
          "label": "Pump basket",
          "description": "Traps larger debris in the pump housing."
        },
        {
          "label": "Motor",
          "description": "Powers the pump to move water."
        }
      ]
    }
  },
  {
    "kicker": "Filters",
    "title": "Three common kinds.",
    "takeaway": "Filters trap small dirt. The pump moves water through them.",
    "photo": "/images/pump-proof-photo.png",
    "photoAlt": "Pool equipment pad with pump and filter",
    "visual": "report",
    "steps": [
      {
        "title": "Sand filter",
        "text": "Water passes through a bed of filter sand or approved media."
      },
      {
        "title": "Cartridge filter",
        "text": "Water passes through pleated filter material."
      },
      {
        "title": "DE filter",
        "text": "A fine powder called diatomaceous earth coats filter grids or elements and catches small particles. Cleaners do not open filter tanks. Only use trained and approved filter controls."
      }
    ],
    "check": {
      "prompt": "Which kind uses pleated filter material?",
      "choices": [
        "Cartridge.",
        "Sand.",
        "DE powder alone."
      ],
      "correct": 0,
      "why": "Cartridge filters use pleated material to trap debris."
    },
    "diagram": {
      "kind": "media",
      "items": [
        {
          "label": "Sand",
          "description": "A bed of granular filter media."
        },
        {
          "label": "Cartridge",
          "description": "Pleated material catches particles."
        },
        {
          "label": "DE",
          "description": "Powder coats grids or elements to catch fine dirt."
        }
      ]
    }
  },
  {
    "kicker": "Pipes, valves and PSI",
    "title": "Know what the numbers mean.",
    "takeaway": "Pipes carry water. Valves direct it. A pressure gauge measures pressure.",
    "photo": "/images/services/pump-proof-photo.png",
    "photoAlt": "Real pool equipment with PVC plumbing and filter housing",
    "visual": "schedule",
    "steps": [
      {
        "title": "Plumbing",
        "text": "White PVC pipes carry water between the pool and equipment. The suction side brings water to the pump; the return side sends it back."
      },
      {
        "title": "Valves",
        "text": "Valves change where water travels. Normal positions depend on the property. Don't guess or adjust an unapproved valve."
      },
      {
        "title": "PSI gauge",
        "text": "The filter gauge shows pressure, not how fast the water moves. Compare with the account's normal reading or instructions. Record the actual PSI and report unusual readings."
      }
    ],
    "check": {
      "prompt": "What does the filter gauge tell you?",
      "choices": [
        "How much chlorine is in the pool.",
        "How many gallons the pool holds.",
        "The pressure in the filter."
      ],
      "correct": 2,
      "why": "PSI is a pressure reading. Record the actual number and report unusual changes."
    }
  },
  {
    "kicker": "Optional equipment",
    "title": "Not every pool has the same setup.",
    "takeaway": "Recognize extra equipment so you know what you're looking at.",
    "photo": "/images/services/pump-proof-photo.png",
    "photoAlt": "Pool pump, filter and plumbing example",
    "visual": "promise",
    "steps": [
      {
        "title": "Heater",
        "text": "A heater or heat pump warms the water. Don't change settings unless authorized."
      },
      {
        "title": "Chlorine equipment",
        "text": "A feeder or salt chlorine generator helps add chlorine. Saltwater pools still use chlorine. Don't open chemical feeders or work on electrical parts."
      },
      {
        "title": "Automation and spas",
        "text": "A controller may run schedules, pumps, lights and spa features. A spa may share pool equipment or have its own. Ask if unfamiliar."
      }
    ],
    "check": {
      "prompt": "What does a salt chlorine generator do?",
      "choices": [
        "Replace the pool pump.",
        "Uses salt and electricity to help produce chlorine.",
        "Removes leaves from the pool floor."
      ],
      "correct": 1,
      "why": "A salt system makes chlorine from salt in the water. It does not replace filtration."
    }
  },
  {
    "kicker": "Cleaners and vacuums",
    "title": "Know which cleaner does what.",
    "takeaway": "Cleaning tools help remove debris the circulation system can't catch by itself.",
    "photo": "/images/services/weekly-services-detail.png",
    "photoAlt": "Pool-cleaning net and surface water",
    "visual": "finish",
    "steps": [
      {
        "title": "Skimmer robot",
        "text": "A floating skimmer robot collects debris from the water surface."
      },
      {
        "title": "Scuba robot",
        "text": "A floor-cleaning robot picks up debris from the bottom; some models climb walls."
      },
      {
        "title": "Hand tools and Riptide",
        "text": "Nets, brushes and vacuum tools remove debris manually. Some automatic cleaners connect to pool plumbing. Know the model and follow the approved service process."
      }
    ],
    "check": {
      "prompt": "Which device normally collects leaves from the surface while floating?",
      "choices": [
        "The skimmer robot.",
        "The pump motor.",
        "The filter gauge."
      ],
      "correct": 0,
      "why": "The floating skimmer robot cleans the surface. A floor robot cleans below the surface."
    }
  },
  {
    "kicker": "Spot issues early",
    "title": "Notice it. Report it.",
    "takeaway": "You don't need to know the repair to spot a problem.",
    "photo": "/images/proof-pool-comparison-2.png",
    "photoAlt": "Real before-and-after pool photographs",
    "visual": "escalate",
    "steps": [
      {
        "title": "Check the pool",
        "text": "Look for low water, unusual debris, poor water movement or damaged parts without entering the water."
      },
      {
        "title": "Check the equipment",
        "text": "Look and listen for leaks, unusual sounds, air, or an unexpected PSI reading. Only do the tasks you've been trained and cleared to do."
      },
      {
        "title": "Give useful details",
        "text": "Take a safe photo, describe which part and what you noticed, and tell leadership when needed. Don't guess at a diagnosis."
      }
    ],
    "check": {
      "prompt": "Your filter pressure reading is unusual for the account. What do you report?",
      "choices": [
        "A made-up normal number.",
        "That the filter is definitely broken.",
        "The actual reading and what you observed."
      ],
      "correct": 2,
      "why": "The actual reading gives leadership useful information. Don't guess about the cause."
    }
  }
];

export const chapterFourQuestions = [
  {
    "id": "c4-demo-1",
    "text": "What is the job of a pool pump?",
    "options": [
      "Move water through the circulation system.",
      "Catch dirt with pleated material.",
      "Heat water on every pool.",
      "Measure the water pressure."
    ],
    "correct": "Move water through the circulation system.",
    "seconds": 15
  },
  {
    "id": "c4-demo-2",
    "text": "Which pool part normally draws water from the surface into the circulation system?",
    "options": [
      "Built-in skimmer.",
      "Return jet.",
      "Pool light.",
      "Deck drain."
    ],
    "correct": "Built-in skimmer.",
    "seconds": 15
  },
  {
    "id": "c4-demo-3",
    "text": "What do pool return jets do?",
    "options": [
      "Send water back into the pool.",
      "Draw all water out through the floor.",
      "Store leaves in a basket.",
      "Measure chlorine."
    ],
    "correct": "Send water back into the pool.",
    "seconds": 15
  },
  {
    "id": "c4-demo-4",
    "text": "What should you do if a drain cover is missing or unsafe?",
    "options": [
      "Stop affected work, keep people out and alert leadership and onsite staff or owner.",
      "Reach in and replace it.",
      "Ignore it if the water is clear.",
      "Let swimmers keep using the pool."
    ],
    "correct": "Stop affected work, keep people out and alert leadership and onsite staff or owner.",
    "seconds": 25
  },
  {
    "id": "c4-demo-5",
    "text": "Where is the pump pod basket located?",
    "options": [
      "In the pump housing, often beneath a lid.",
      "Inside the heater.",
      "Behind a pool light.",
      "At the return jet."
    ],
    "correct": "In the pump housing, often beneath a lid.",
    "seconds": 15
  },
  {
    "id": "c4-demo-6",
    "text": "Which filter uses pleated material?",
    "options": [
      "Cartridge.",
      "Sand.",
      "DE powder alone.",
      "A pump basket."
    ],
    "correct": "Cartridge.",
    "seconds": 15
  },
  {
    "id": "c4-demo-7",
    "text": "What does a PSI gauge measure?",
    "options": [
      "Pressure.",
      "Chlorine.",
      "Pool volume.",
      "Water temperature."
    ],
    "correct": "Pressure.",
    "seconds": 15
  },
  {
    "id": "c4-demo-8",
    "text": "What does a salt chlorine generator produce?",
    "options": [
      "Chlorine.",
      "Filter sand.",
      "Pool heat.",
      "Water movement."
    ],
    "correct": "Chlorine.",
    "seconds": 15
  },
  {
    "id": "c4-demo-9",
    "text": "Which cleaner usually collects debris from the pool bottom?",
    "options": [
      "Scuba or floor-cleaning robot.",
      "Floating skimmer robot.",
      "Filter pressure gauge.",
      "Heater."
    ],
    "correct": "Scuba or floor-cleaning robot.",
    "seconds": 15
  },
  {
    "id": "c4-demo-10",
    "text": "You see water leaking near a pump. What should you do?",
    "options": [
      "Document the location and tell leadership; don't attempt work beyond your training.",
      "Open the motor while powered.",
      "Say the leak is normal.",
      "Change valve positions until it stops."
    ],
    "correct": "Document the location and tell leadership; don't attempt work beyond your training.",
    "seconds": 20
  }
];
