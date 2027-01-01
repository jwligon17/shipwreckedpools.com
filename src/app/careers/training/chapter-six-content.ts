import type { LessonCard } from "./chapter-one-lesson";

// Public practice examples only. The official question bank stays private.
export const chapterSixCards: LessonCard[] = [
  {
    "kicker": "Start with the pool",
    "title": "Look at the floor first.",
    "takeaway": "Clear blue water can still have dirt on the bottom or algae on the walls.",
    "photo": "/images/proof-pool-comparison-2.png",
    "photoAlt": "Real before and after swimming pool photos",
    "visual": "finish",
    "steps": [
      {
        "title": "Read the job notes",
        "text": "Check what the customer requires for brushing, vacuuming and the spa."
      },
      {
        "title": "Look from the deck",
        "text": "Check the shallow end, deep end, walls, steps, seats and corners. Look for dirt, leaves, algae and damage."
      },
      {
        "title": "Take before photos",
        "text": "Show the real condition of the pool and spa. If you cannot see the floor, do not assume it is clean."
      }
    ],
    "check": {
      "prompt": "The water looks blue, but dirt is visible on the floor. What do you do?",
      "choices": [
        "Treat the pool as clean.",
        "Follow the required brushing and vacuuming steps.",
        "Only skim the surface."
      ],
      "correct": 1,
      "why": "Blue water does not mean the floor is clean. Check the actual surfaces and do the required work."
    }
  },
  {
    "kicker": "Choose your tools",
    "title": "Match the tool to the pool.",
    "takeaway": "The wrong brush or vacuum head can scratch or tear a pool surface.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Real pool interior, water and surrounding deck",
    "visual": "finish",
    "steps": [
      {
        "title": "Know the surface",
        "text": "Vinyl and fiberglass need a soft, approved brush and a vacuum head made for that surface. Use the correct tool for plaster or other finishes, too."
      },
      {
        "title": "Check the tools",
        "text": "Make sure bristles, wheels, pole and attachments are in good shape. No sharp, loose or broken parts."
      },
      {
        "title": "When in doubt",
        "text": "Do not try a wire brush or rough tool on an unknown surface. Check customer notes and ask leadership."
      }
    ],
    "check": {
      "prompt": "You aren't sure if the pool has a vinyl liner. What should you do?",
      "choices": [
        "Use a wire brush to test it.",
        "Use any vacuum head.",
        "Confirm the surface and use a suitable approved tool."
      ],
      "correct": 2,
      "why": "Match the tool to the finish. Avoid damaging a pool just to finish faster."
    }
  },
  {
    "kicker": "Brushing technique",
    "title": "Brush the whole pool.",
    "takeaway": "Don't just brush the spots that are easy to reach.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Pool water and visible steps, walls and floor",
    "visual": "finish",
    "steps": [
      {
        "title": "Start at the walls",
        "text": "Use steady, overlapping strokes from high to low. Use the right amount of pressure for the surface."
      },
      {
        "title": "Hit the missed spots",
        "text": "Brush steps, benches, corners, shallow areas and the floor where required. Do not force a brush against fittings or scrape surfaces."
      },
      {
        "title": "Work safely",
        "text": "Stay on firm ground, move your feet instead of overreaching, and keep the pole away from overhead electrical lines. Never enter the pool to clean."
      }
    ],
    "check": {
      "prompt": "Which areas need brushing when required?",
      "choices": [
        "Only the middle of the floor.",
        "Walls, corners, steps, benches and the other required surfaces.",
        "Only where a customer can see from the house."
      ],
      "correct": 1,
      "why": "A complete cleaning includes places where dirt and algae collect, not just the easy areas."
    },
    "diagram": {
      "kind": "zones",
      "title": "Tap the easy-to-miss spots",
      "items": [
        {
          "label": "Steps & seats",
          "description": "Brush each step, seat and edge with a suitable tool."
        },
        {
          "label": "Walls & corners",
          "description": "Work from high to low; overlap your strokes."
        },
        {
          "label": "Shallow floor",
          "description": "Brush the required floor surface, not just the center."
        },
        {
          "label": "Deep floor",
          "description": "Reach from a safe deck position; report any unsafe or unreachable area."
        }
      ]
    }
  },
  {
    "kicker": "Vacuuming expectations",
    "title": "Get dirt out of the water.",
    "takeaway": "Brushing loosens dirt. Vacuuming collects debris from the floor.",
    "photo": "/images/acid-wash-proof-before.png",
    "photoAlt": "Real swimming pool before cleaning",
    "visual": "finish",
    "steps": [
      {
        "title": "Follow the service",
        "text": "Use the client's required vacuum method, such as the Riptide or another approved vacuum."
      },
      {
        "title": "Brush and vacuum are different",
        "text": "Brushing and skimming are not the same as vacuuming. Clean the floor to the required result, not just one spot."
      },
      {
        "title": "Robots are separate",
        "text": "Service customer robots as required. A running robot does not prove that the floor was cleaned or cancel required manual work."
      }
    ],
    "check": {
      "prompt": "You brushed the walls but leaves are still on the floor. What should you do?",
      "choices": [
        "Complete the required vacuuming with the approved tool.",
        "Check vacuuming as done.",
        "Leave the leaves for next week."
      ],
      "correct": 0,
      "why": "Remove the debris; brushing alone does not pick up leaves from the floor."
    }
  },
  {
    "kicker": "Riptide setup",
    "title": "Ready before you start.",
    "takeaway": "Check the vacuum before using it so you don't lose time or damage the equipment.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Real swimming pool floor and deck; setup steps are shown separately",
    "visual": "finish",
    "steps": [
      {
        "title": "Keep it off while setting up",
        "text": "Follow the approved Riptide model routine. Check the head, pole connection, bag, external cord and guards. Don't use damaged equipment."
      },
      {
        "title": "Secure the bag",
        "text": "Choose the right bag for the debris and make sure it locks onto the head correctly. There should be no swimmers in the pool during cleaning."
      },
      {
        "title": "Use only approved controls",
        "text": "Keep cords and cart out of walkways and use the vacuum as trained. Switch off and disconnect power by the approved method before handling the head, bag or clearing debris. Never touch internal wiring, the impeller or moving parts."
      }
    ],
    "check": {
      "prompt": "The Riptide bag is loose before you start. What's next?",
      "choices": [
        "Use it and hope it stays on.",
        "Keep the vacuum off and secure the correct bag as trained.",
        "Hold the bag against the head while it runs."
      ],
      "correct": 1,
      "why": "A loose bag can release debris. Keep equipment off until it is set up correctly."
    },
    "diagram": {
      "kind": "steps",
      "title": "Riptide pre-use check",
      "items": [
        {
          "label": "Head & pole",
          "description": "Check for damage and secure the pole connection."
        },
        {
          "label": "Bag",
          "description": "Match bag to debris and seat its locking ring."
        },
        {
          "label": "Cord & cart",
          "description": "Check for damage and safe placement; use only approved controls."
        },
        {
          "label": "Start safely",
          "description": "Follow the model's procedure, after checking there are no swimmers."
        }
      ]
    }
  },
  {
    "kicker": "Vacuum technique",
    "title": "Slow down to save time.",
    "takeaway": "One steady, overlapping pass is better than a rushed job that needs a callback.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Real clean pool floor viewed from the deck",
    "visual": "finish",
    "steps": [
      {
        "title": "Make a plan",
        "text": "Work across the floor in sections. Start with the area that makes sense for the pool shape and debris."
      },
      {
        "title": "Move steadily",
        "text": "Keep the approved vacuum head in contact with the floor as intended. Overlap each pass and check behind you. Do not push debris ahead of the vacuum."
      },
      {
        "title": "Check the edges",
        "text": "Clean the accessible corners, steps, slopes and edges with a suitable tool. Do not trap or block suction outlets. Finish with a look from another spot."
      }
    ],
    "check": {
      "prompt": "After a vacuum pass you still see a strip of dirt. What do you do?",
      "choices": [
        "Move faster.",
        "Brush it out of sight.",
        "Go back over it slowly and overlap the next pass."
      ],
      "correct": 2,
      "why": "Overlapping passes pick up the strips you missed the first time."
    },
    "diagram": {
      "kind": "lanes",
      "title": "Follow a vacuum path",
      "items": [
        {
          "label": "First pass",
          "description": "Start on one side and cover a full section."
        },
        {
          "label": "Next pass",
          "description": "Overlap the last path. Keep a steady speed."
        },
        {
          "label": "Continue across",
          "description": "Work through every reachable section, including slopes."
        },
        {
          "label": "Edges & final look",
          "description": "Check corners and any missed strips."
        }
      ]
    }
  },
  {
    "kicker": "Bag and flow",
    "title": "Is the vacuum picking up?",
    "takeaway": "A vacuum moving across the pool is not proof it's collecting dirt.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Clear pool water showing the bottom",
    "visual": "report",
    "steps": [
      {
        "title": "Match the bag",
        "text": "Coarser bags collect larger leaves and debris; finer bags capture smaller particles and can clog faster. Use an approved bag for the job."
      },
      {
        "title": "Watch the result",
        "text": "If debris is being pushed away or pickup drops, the bag may be clogged. Stop and check rather than keep making empty passes."
      },
      {
        "title": "Empty safely",
        "text": "Switch off and disconnect power as trained before handling or emptying the bag. Follow the model instructions, dispose of debris and reinstall securely. If it still doesn't work, tell leadership."
      }
    ],
    "check": {
      "prompt": "The Riptide is pushing debris away instead of collecting it. What should you do?",
      "choices": [
        "Keep going.",
        "Stop, turn it off and disconnect safely; check the bag as trained.",
        "Reach into the powered head to clear it."
      ],
      "correct": 1,
      "why": "Restricted bag flow can cause poor pickup. A safe bag check may solve it; never handle moving parts."
    },
    "diagram": {
      "kind": "steps",
      "title": "Check poor pickup",
      "items": [
        {
          "label": "Stop",
          "description": "Switch off and disconnect safely before handling."
        },
        {
          "label": "Bag",
          "description": "Look for a full or clogged bag; use the approved mesh for the debris."
        },
        {
          "label": "Resume",
          "description": "Only restart when safely reassembled and trained to do so."
        },
        {
          "label": "Still not picking up?",
          "description": "Document the problem and call leadership. Don't improvise a repair."
        }
      ]
    }
  },
  {
    "kicker": "Approved substitutions",
    "title": "Brush and skim instead?",
    "takeaway": "Only skip vacuuming when the customer allows it and clear photos prove the floor doesn't need it.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Real clear swimming pool floor",
    "visual": "judgment",
    "steps": [
      {
        "title": "Read the notes",
        "text": "If the customer requires vacuuming every visit, do it. Never use this option to get ahead on the route."
      },
      {
        "title": "Prove it before cleaning",
        "text": "Take clear photos of the pool or spa floor, including deep areas, showing why vacuuming is not needed. If you can't clearly see the floor, you cannot prove the switch is appropriate."
      },
      {
        "title": "Finish and report",
        "text": "Brush and skim, complete all other required work, take honest after photos and explain why vacuuming was not needed. Do not mark vacuuming done if you didn't vacuum."
      },
      {
        "title": "Not sure?",
        "text": "Complete required vacuuming safely, or ask leadership. Don't guess."
      }
    ],
    "check": {
      "prompt": "The floor looks clean and the notes allow the switch, but you cannot get a clear photo of the deep end. What do you do?",
      "choices": [
        "Skip vacuuming because it saves time.",
        "Complete the required vacuuming safely or check with leadership.",
        "Mark vacuuming as done."
      ],
      "correct": 1,
      "why": "The approved exception needs clear evidence and customer permission. Without proof, don't use it."
    }
  },
  {
    "kicker": "When normal cleaning isn't enough",
    "title": "Don't hide a difficult pool.",
    "takeaway": "Poor visibility, heavy algae or unsafe equipment needs a truthful response.",
    "photo": "/images/acid-wash-proof-before.png",
    "photoAlt": "Pool needing additional cleaning",
    "visual": "report",
    "steps": [
      {
        "title": "Look at the water and equipment",
        "text": "If you cannot see what you are vacuuming, equipment is unsafe, or debris is beyond normal service, stop affected work rather than work blindly."
      },
      {
        "title": "Keep people safe",
        "text": "Never work with swimmers in the pool. Ask them kindly to get out; if they refuse, skip the stop and tell leadership. If a suction cover is unsafe, keep people out and notify leadership and the owner or onsite staff immediately."
      },
      {
        "title": "Get the right help",
        "text": "Do not open a pump, change unknown valves, vacuum to waste or attempt special treatment without approved instructions and training. Take safe photos, describe the issue and ask leadership."
      }
    ],
    "check": {
      "prompt": "You cannot see the pool floor and don't know what is down there. What's the correct next step?",
      "choices": [
        "Vacuum blindly and mark complete.",
        "Take a photo and claim you vacuumed.",
        "Stop affected work, document the condition and ask leadership."
      ],
      "correct": 2,
      "why": "Poor visibility can hide hazards. Do not claim work you could not safely complete."
    }
  },
  {
    "kicker": "Before you leave",
    "title": "Check the result, not the clock.",
    "takeaway": "Look at the entire pool again. If you can still see missed dirt, go back and clean it safely.",
    "photo": "/images/proof-pool-comparison-2.png",
    "photoAlt": "Actual before and after pool cleaning photos",
    "visual": "finish",
    "steps": [
      {
        "title": "Look from multiple spots",
        "text": "Check walls, steps, benches, corners, shallow and deep floor. Correct missed debris whenever safe. Do a final surface skim."
      },
      {
        "title": "Finish every task",
        "text": "Confirm required baskets, pump pod, robots, water tests and equipment checks. Clean and store tools. Secure gates and fences as found."
      },
      {
        "title": "Send real evidence",
        "text": "Take clear after photos and enter only the work you actually completed. Note approved substitutions or unfinished work with the reason and photos; notify leadership when needed."
      }
    ],
    "check": {
      "prompt": "You see leftover visible dirt after checking the floor. What do you do?",
      "choices": [
        "Return to the missed spot safely, then check the result and report it honestly.",
        "Leave because the stop is scheduled to end.",
        "Take a photo of just the clean half."
      ],
      "correct": 0,
      "why": "A completed visit is about the actual result. Fix the missed spot when safe; report any unresolved issue."
    },
    "diagram": {
      "kind": "steps",
      "title": "Your last look",
      "items": [
        {
          "label": "Walls & steps",
          "description": "Check the required brushed surfaces."
        },
        {
          "label": "Floor & corners",
          "description": "Look for missed dirt from more than one safe position."
        },
        {
          "label": "Surface & equipment",
          "description": "Final skim, separate baskets/robots and approved equipment state."
        },
        {
          "label": "Photos & report",
          "description": "Show the actual result; record what happened."
        }
      ]
    }
  }
];

export const chapterSixQuestions = [
  {
    "id": "c6-demo-1",
    "text": "What do you check before brushing or vacuuming?",
    "options": [
      "Only the water color.",
      "The service notes and the actual pool/spa surfaces, with before photos.",
      "Only the robot.",
      "The end time."
    ],
    "correct": "The service notes and the actual pool/spa surfaces, with before photos.",
    "seconds": 15
  },
  {
    "id": "c6-demo-2",
    "text": "Which brush should be used on vinyl or fiberglass?",
    "options": [
      "A suitable soft approved brush.",
      "A metal brush on every pool.",
      "Any broom.",
      "A broken brush."
    ],
    "correct": "A suitable soft approved brush.",
    "seconds": 15
  },
  {
    "id": "c6-demo-3",
    "text": "How should you brush required surfaces?",
    "options": [
      "Only in the center.",
      "As fast as possible.",
      "Just the clean-looking wall.",
      "Steady overlapping strokes, including steps and corners."
    ],
    "correct": "Steady overlapping strokes, including steps and corners.",
    "seconds": 15
  },
  {
    "id": "c6-demo-4",
    "text": "What do you do if the Riptide bag is clogged?",
    "options": [
      "Reach into the powered vacuum.",
      "Keep working.",
      "Switch off, disconnect safely and check or empty the bag as trained.",
      "Move an unknown pool valve."
    ],
    "correct": "Switch off, disconnect safely and check or empty the bag as trained.",
    "seconds": 20
  },
  {
    "id": "c6-demo-5",
    "text": "What is the best way to vacuum the whole floor?",
    "options": [
      "Fast random passes.",
      "Slow, planned, overlapping passes; verify missed spots.",
      "Only around the outside.",
      "One pass through the middle."
    ],
    "correct": "Slow, planned, overlapping passes; verify missed spots.",
    "seconds": 15
  },
  {
    "id": "c6-demo-6",
    "text": "What must be true before choosing brush-and-skim instead of vacuuming?",
    "options": [
      "The customer allows it and clear photos prove vacuuming isn't needed.",
      "The route is running late.",
      "The robot is running.",
      "The water is blue."
    ],
    "correct": "The customer allows it and clear photos prove vacuuming isn't needed.",
    "seconds": 20
  },
  {
    "id": "c6-demo-7",
    "text": "A customer requires vacuuming every visit. The floor looks clean. What now?",
    "options": [
      "Skip it.",
      "Mark vacuuming done without doing it.",
      "Ask the robot to do everything.",
      "Vacuum as required, or report if you cannot do it safely."
    ],
    "correct": "Vacuum as required, or report if you cannot do it safely.",
    "seconds": 15
  },
  {
    "id": "c6-demo-8",
    "text": "When may you handle the Riptide bag or clear debris from the bag?",
    "options": [
      "While the head is spinning.",
      "While power is connected and the switch is on.",
      "Only after switching off and disconnecting power as trained.",
      "When you're holding it underwater."
    ],
    "correct": "Only after switching off and disconnecting power as trained.",
    "seconds": 20
  },
  {
    "id": "c6-demo-9",
    "text": "You cannot see the pool floor. What is the best response?",
    "options": [
      "Stop affected work, document the condition and contact leadership.",
      "Vacuum blindly.",
      "Say the pool is clean.",
      "Change valves until it looks better."
    ],
    "correct": "Stop affected work, document the condition and contact leadership.",
    "seconds": 20
  },
  {
    "id": "c6-demo-10",
    "text": "After vacuuming, you see a missed patch of dirt. What should you do?",
    "options": [
      "Ignore it.",
      "Clean it safely, recheck and report the actual result.",
      "Push it to the drain.",
      "Take a photo of a clean spot."
    ],
    "correct": "Clean it safely, recheck and report the actual result.",
    "seconds": 15
  }
];
