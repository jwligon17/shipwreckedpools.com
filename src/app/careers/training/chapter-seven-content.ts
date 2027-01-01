import type { LessonCard } from "./chapter-one-lesson";

// Public practice examples only. The official question bank stays private.
export const chapterSevenCards: LessonCard[] = [
  {
    "kicker": "Meet the robots",
    "title": "Two robots. Two different jobs.",
    "takeaway": "The floating robot gets leaves off the top. The Scuba robot cleans underwater.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Swimming pool with visible water surface, walls and floor",
    "visual": "finish",
    "steps": [
      {
        "title": "Surface robot",
        "text": "The floating skimmer robot collects leaves, bugs and other floating debris."
      },
      {
        "title": "Scuba robot",
        "text": "The underwater robot gathers dirt from the floor. Some models also climb walls."
      },
      {
        "title": "Don't mix them up",
        "text": "The built-in wall skimmer basket and pump pod basket are separate jobs. Check the notes for all equipment at this pool."
      }
    ],
    "check": {
      "prompt": "Which robot collects floating leaves?",
      "choices": [
        "The Scuba robot.",
        "The surface skimmer robot.",
        "The pump pod."
      ],
      "correct": 1,
      "why": "The surface robot works on top of the water. The underwater robot has a different job."
    },
    "diagram": {
      "kind": "pool",
      "title": "Tap the three cleaning areas",
      "items": [
        {
          "label": "Surface robot",
          "description": "Floats and collects debris from the water surface."
        },
        {
          "label": "Scuba robot",
          "description": "Moves along the bottom; some versions clean walls too."
        },
        {
          "label": "Wall skimmer",
          "description": "Built-in pool opening and basket; still empty it separately."
        }
      ]
    },
    "photoReference": {
      "label": "See a real surface robot (example model)",
      "url": "https://aiper.com/us/aiper-surfer-s1"
    }
  },
  {
    "kicker": "Know the stop",
    "title": "Find both before you start.",
    "takeaway": "A robot can look like it's working even when its basket is completely full.",
    "photo": "/images/services/weekly-services-detail.png",
    "photoAlt": "Pool surface and handheld pool cleaning net",
    "visual": "finish",
    "steps": [
      {
        "title": "Read the notes",
        "text": "Find out which robots the customer has and what to do with each one at the end of the visit."
      },
      {
        "title": "Look for each robot",
        "text": "Note where it is, its visible condition and whether it is moving, stopped, stuck or missing. Take before photos as required."
      },
      {
        "title": "Keep swimmers out",
        "text": "Kindly ask swimmers to get out. If they won't, skip the stop and tell leadership. Never enter the water to retrieve a robot."
      }
    ],
    "check": {
      "prompt": "A pool has two robots. The floating one is moving. What do you do?",
      "choices": [
        "Check only the one that's moving.",
        "Skip the robots because the water looks clean.",
        "Check and service both robots as required."
      ],
      "correct": 2,
      "why": "Working or idle, each required robot needs its own check and basket cleaning."
    }
  },
  {
    "kicker": "Safe handling",
    "title": "Get it out safely.",
    "takeaway": "Get the robot to a safe spot on the deck before opening anything.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Pool deck and clear water with visible floor",
    "visual": "finish",
    "steps": [
      {
        "title": "Use the right method",
        "text": "Follow the model's trained retrieval steps. Use the handle or approved hook; never yank a cord or hose. Stay on solid ground."
      },
      {
        "title": "Make it safe to touch",
        "text": "Switch it fully off as trained and make sure moving parts stop before opening or cleaning. A paused solar robot can restart. For corded units, isolate power using the approved dry controls and instructions before handling or retrieving."
      },
      {
        "title": "Don't reach in",
        "text": "Don't reach into moving parts or force a stuck robot. If you can't get it safely, take a photo and ask leadership."
      }
    ],
    "check": {
      "prompt": "A solar robot is sitting still but still switched on. Can you open the basket?",
      "choices": [
        "No. Fully switch it off and make sure moving parts stop first.",
        "Yes, because it is not moving right now.",
        "Yes, if the sun is behind a cloud."
      ],
      "correct": 0,
      "why": "A robot that is paused can restart. Use its proper shutdown steps before handling the basket."
    },
    "diagram": {
      "kind": "steps",
      "title": "Safe retrieval and shutdown",
      "items": [
        {
          "label": "Read model steps",
          "description": "Use the approved method for that robot; isolate a corded unit safely."
        },
        {
          "label": "Retrieve from deck",
          "description": "Use the handle or approved hook; no swimming or unsafe reaching."
        },
        {
          "label": "Power fully off",
          "description": "Confirm it is off and moving parts have stopped before opening or cleaning."
        },
        {
          "label": "Set on a safe spot",
          "description": "Put it on a stable surface out of the way."
        }
      ]
    },
    "photoReference": {
      "label": "See a real Scuba robot (example model)",
      "url": "https://aiper.com/us/aiper-scuba-s1"
    }
  },
  {
    "kicker": "Surface robot basket",
    "title": "Empty the floating robot.",
    "takeaway": "A full basket means less room for the next leaf.",
    "photo": "/images/services/weekly-services-detail.png",
    "photoAlt": "Surface cleaning with a net; the robot basket steps are shown below",
    "visual": "finish",
    "steps": [
      {
        "title": "Lift the basket",
        "text": "Once the robot is safely off, open the approved basket door and remove the basket as trained."
      },
      {
        "title": "Dump and rinse",
        "text": "Put the debris in the proper waste spot, not back into the pool or on the deck. Rinse the mesh with fresh water as directed."
      },
      {
        "title": "Put it back right",
        "text": "Look for cracks or torn mesh. Seat the basket and shut the cover properly. If something is broken or won't close, tell leadership."
      }
    ],
    "check": {
      "prompt": "The surface robot has leaves packed in its basket. What's the job?",
      "choices": [
        "Empty it, rinse the mesh and reinstall it correctly with the power off.",
        "Dump it into the pool so the skimmer can catch it.",
        "Only take a picture of the leaves."
      ],
      "correct": 0,
      "why": "Emptying and rinsing the basket makes room for more debris. The basket must be back in place before use."
    },
    "diagram": {
      "kind": "steps",
      "title": "Clean the surface robot basket",
      "items": [
        {
          "label": "Power off",
          "description": "Safely retrieve and fully shut down."
        },
        {
          "label": "Remove & empty",
          "description": "Open the user-accessible basket and dispose of debris."
        },
        {
          "label": "Rinse & inspect",
          "description": "Rinse mesh and check for damage."
        },
        {
          "label": "Seat & close",
          "description": "Put the basket back securely and close the lid."
        }
      ]
    },
    "photoReference": {
      "label": "See a real surface robot (example model)",
      "url": "https://aiper.com/us/aiper-surfer-s1"
    }
  },
  {
    "kicker": "Scuba basket",
    "title": "Clean the underwater robot.",
    "takeaway": "Fine dirt can clog the filter even when there aren't any big leaves.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Clear swimming pool with visible floor; the robot basket routine is shown below",
    "visual": "finish",
    "steps": [
      {
        "title": "Lift and drain",
        "text": "Use the model's approved retrieval method. Let water drain as directed so the robot isn't too heavy. Switch fully off before opening."
      },
      {
        "title": "Clean the filter",
        "text": "Remove the user-accessible basket and any removable fine filter as trained. Empty debris and rinse both as the model directs."
      },
      {
        "title": "Check and close",
        "text": "Look for cracks, tears or badly clogged mesh. Reinstall each piece in the correct position and close the lid. Never run it with a missing filter."
      }
    ],
    "check": {
      "prompt": "The Scuba basket has no leaves, but its mesh is covered in fine dirt. What do you do?",
      "choices": [
        "Leave it because it's not full.",
        "Rinse the basket and fine filter as trained, then reinstall them.",
        "Run the robot without the basket."
      ],
      "correct": 1,
      "why": "Fine dirt blocks water flow. Clean the mesh too, not just the leaves."
    },
    "diagram": {
      "kind": "steps",
      "title": "Clean the underwater robot filter",
      "items": [
        {
          "label": "Retrieve & drain",
          "description": "Lift with handle or hook as directed; isolate corded models."
        },
        {
          "label": "Off & open",
          "description": "Fully shut down; open only the normal basket cover."
        },
        {
          "label": "Empty & rinse",
          "description": "Rinse the basket and any trained removable filter."
        },
        {
          "label": "Reinstall",
          "description": "Check, seat and latch the filter and lid."
        }
      ]
    },
    "photoReference": {
      "label": "See a real Scuba robot (example model)",
      "url": "https://aiper.com/us/aiper-scuba-s1"
    }
  },
  {
    "kicker": "Check the parts",
    "title": "Look, don't repair.",
    "takeaway": "A few seconds of looking can catch a problem before it becomes a bigger one.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Pool deck and water near equipment",
    "visual": "finish",
    "steps": [
      {
        "title": "Look at what you can see",
        "text": "Check the case, treads or wheels, rollers, outside of guards, basket, cord or charging cover for damage."
      },
      {
        "title": "Check the easy stuff",
        "text": "A dirty basket or a stuck robot may be the reason it isn't cleaning. Do the approved basket clean and safe repositioning only."
      },
      {
        "title": "Know your limit",
        "text": "No fingers or tools in propellers or impellers. No taking apart motors, batteries, wiring or guards. Report damage or jams to leadership."
      }
    ],
    "check": {
      "prompt": "You see a twig stuck in a robot propeller guard. What should you do?",
      "choices": [
        "Push it out while the robot runs.",
        "Remove the guard and motor.",
        "Keep it off, don't reach in, and tell leadership."
      ],
      "correct": 2,
      "why": "A jammed moving part is not an approved repair. Keep hands and tools out and report it."
    }
  },
  {
    "kicker": "Leave it ready",
    "title": "Know where it belongs.",
    "takeaway": "A clean robot still needs to be left in the right place and state.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Clear swimming pool and deck with safe storage space",
    "visual": "finish",
    "steps": [
      {
        "title": "Read the customer's setup",
        "text": "Some robots stay in the pool; others come out, drain or go to a charging spot. Follow the account notes and the actual manual."
      },
      {
        "title": "Follow safe use",
        "text": "No swimmers. Follow model limits for chemical treatment, cold weather and running other cleaners. Don't run it outside water if the model is water-only."
      },
      {
        "title": "Charge only as trained",
        "text": "If charging is an assigned step, use its approved charger, dry port and dry approved charging area. Do not charge damaged or wet connectors; tell leadership."
      }
    ],
    "check": {
      "prompt": "A customer has a specific place for the Scuba to drain after service. Where do you leave it?",
      "choices": [
        "In the approved spot, in the state the notes and manual require.",
        "In any corner of the yard.",
        "In the pool even though the notes say to take it out."
      ],
      "correct": 0,
      "why": "Leaving it in the correct place protects the equipment and keeps the customer's setup consistent."
    }
  },
  {
    "kicker": "When a robot stops",
    "title": "Spot the problem early.",
    "takeaway": "A stopped robot isn't always broken. But don't mark it fine without checking.",
    "photo": "/images/acid-wash-proof-before.png",
    "photoAlt": "Swimming pool with visible cleaning needs",
    "visual": "finish",
    "steps": [
      {
        "title": "Look for clues",
        "text": "Check the basket, visible damage, charge/status light and where the robot is stuck. Some stop when a cycle ends."
      },
      {
        "title": "Do the routine checks",
        "text": "If safe, empty the basket and follow the approved reposition/start steps. Don't change customer settings or repeatedly force a restart."
      },
      {
        "title": "Report what you know",
        "text": "If it still won't work, stop using it, take a photo or short video when safe and tell leadership the model, symptom and what you checked."
      }
    ],
    "check": {
      "prompt": "After cleaning the basket, a robot still makes an unusual noise and won't move. What's next?",
      "choices": [
        "Keep forcing it to start.",
        "Stop using it, document the problem and tell leadership.",
        "Report that it is working."
      ],
      "correct": 1,
      "why": "An unusual noise or ongoing fault needs leadership. Don't try to repair it or pretend it worked."
    }
  },
  {
    "kicker": "Robots aren't the whole job",
    "title": "Still do the manual work.",
    "takeaway": "A robot is a helper, not an excuse to skip brushing or vacuuming.",
    "photo": "/images/acid-wash-proof-before.png",
    "photoAlt": "Pool surface and floor that need cleaning",
    "visual": "finish",
    "steps": [
      {
        "title": "Keep all the tasks separate",
        "text": "Empty built-in skimmer baskets and the pump pod as required. Clean every required robot. Brush, skim and vacuum as required."
      },
      {
        "title": "Don't trust the cycle alone",
        "text": "Robots miss steps, edges and other spots. Look at the pool from more than one safe spot and clean what was missed."
      },
      {
        "title": "Remember the exception",
        "text": "Use brush-and-skim instead of vacuuming only when the customer allows it and clear photos prove it's justified. Record what you actually did."
      }
    ],
    "check": {
      "prompt": "The Scuba is running, but there are leaves on the floor. What do you do?",
      "choices": [
        "Mark vacuuming complete because the robot is running.",
        "Leave the leaves for the customer.",
        "Complete the required floor cleaning as trained."
      ],
      "correct": 2,
      "why": "The robot does not prove the floor is clean or replace required manual work."
    }
  },
  {
    "kicker": "Final check",
    "title": "Both robots. Every visit.",
    "takeaway": "Before you leave, check each required robot and make sure the report tells the truth.",
    "photo": "/images/proof-pool-comparison-2.png",
    "photoAlt": "Before and after photos of a swimming pool",
    "visual": "finish",
    "steps": [
      {
        "title": "Check the result",
        "text": "Make sure required robot baskets and filters are clean and seated. Leave each robot set up as instructed."
      },
      {
        "title": "Finish the pool",
        "text": "Check the entire pool, water tests, baskets, pump pod and other tasks. Secure the gates and fences as found."
      },
      {
        "title": "Report each one",
        "text": "Record what you actually did for the surface robot and the Scuba separately, with any required photos. Report missing, stuck, damaged or uncleaned equipment and why to leadership."
      }
    ],
    "check": {
      "prompt": "You cleaned the Scuba but could not safely reach the surface robot. What goes in the report?",
      "choices": [
        "Both cleaned.",
        "Scuba cleaned; surface robot not cleaned, with the reason and leadership notified.",
        "Only the Scuba, with no mention of the other robot."
      ],
      "correct": 1,
      "why": "Never check off a task you couldn't do. Report each robot's actual status."
    },
    "diagram": {
      "kind": "steps",
      "title": "Before you go",
      "items": [
        {
          "label": "Surface robot",
          "description": "Clean basket, correct end state or documented exception."
        },
        {
          "label": "Scuba robot",
          "description": "Clean filter, correct end state or documented exception."
        },
        {
          "label": "Other tasks",
          "description": "All required manual cleaning, baskets and checks."
        },
        {
          "label": "Report & secure",
          "description": "Record actual work and secure the property."
        }
      ]
    }
  }
];

export const chapterSevenQuestions = [
  {
    "id": "c7-demo-1",
    "text": "Which robot picks up leaves floating on the water?",
    "options": [
      "Underwater Scuba robot.",
      "Surface skimmer robot.",
      "Pump pod.",
      "Pool light."
    ],
    "correct": "Surface skimmer robot.",
    "seconds": 15
  },
  {
    "id": "c7-demo-2",
    "text": "Which job is separate from cleaning both robots?",
    "options": [
      "Emptying the built-in skimmer and pump pod baskets as required.",
      "Nothing; the robots do every job.",
      "Checking only one robot.",
      "Skipping manual cleaning."
    ],
    "correct": "Emptying the built-in skimmer and pump pod baskets as required.",
    "seconds": 15
  },
  {
    "id": "c7-demo-3",
    "text": "A solar robot is paused. Before opening its basket, what do you do?",
    "options": [
      "Assume paused means safe.",
      "Reach in quickly.",
      "Fully switch it off as trained and confirm moving parts have stopped.",
      "Leave it on in the shade."
    ],
    "correct": "Fully switch it off as trained and confirm moving parts have stopped.",
    "seconds": 20
  },
  {
    "id": "c7-demo-4",
    "text": "How do you retrieve an underwater robot safely?",
    "options": [
      "Pull it by the electrical cord.",
      "Swim out to it.",
      "Drag it by a roller.",
      "Use the model's approved handle or hook from the deck and follow shutdown steps."
    ],
    "correct": "Use the model's approved handle or hook from the deck and follow shutdown steps.",
    "seconds": 20
  },
  {
    "id": "c7-demo-5",
    "text": "What should you do with a full robot basket?",
    "options": [
      "Empty and rinse it, inspect it, then reinstall it as trained with power off.",
      "Just shake it in the pool.",
      "Leave it for next time.",
      "Run the robot without it."
    ],
    "correct": "Empty and rinse it, inspect it, then reinstall it as trained with power off.",
    "seconds": 15
  },
  {
    "id": "c7-demo-6",
    "text": "Fine dirt is stuck in the Scuba filter mesh. What now?",
    "options": [
      "It's fine because there are no leaves.",
      "Rinse the filter as directed with the robot off, then seat it properly.",
      "Throw away the basket.",
      "Skip it."
    ],
    "correct": "Rinse the filter as directed with the robot off, then seat it properly.",
    "seconds": 15
  },
  {
    "id": "c7-demo-7",
    "text": "A robot has damaged wiring or a jammed propeller. What should you do?",
    "options": [
      "Open the motor.",
      "Pull on the wire.",
      "Keep it off, don't repair it, document it and tell leadership.",
      "Force it to restart."
    ],
    "correct": "Keep it off, don't repair it, document it and tell leadership.",
    "seconds": 20
  },
  {
    "id": "c7-demo-8",
    "text": "What do you check before leaving a robot in the pool or at its charging spot?",
    "options": [
      "Only the clock.",
      "Only the water color.",
      "Nothing, just wherever it lands.",
      "Customer notes and the model's safe end-state instructions."
    ],
    "correct": "Customer notes and the model's safe end-state instructions.",
    "seconds": 20
  },
  {
    "id": "c7-demo-9",
    "text": "Does a running robot replace required manual brushing or vacuuming?",
    "options": [
      "No. Complete the required manual work or a properly documented allowed exception.",
      "Yes, always.",
      "Yes, if the pool looks blue.",
      "Yes, if you're behind schedule."
    ],
    "correct": "No. Complete the required manual work or a properly documented allowed exception.",
    "seconds": 15
  },
  {
    "id": "c7-demo-10",
    "text": "You were able to clean only one of two required robots. What goes in the report?",
    "options": [
      "Both were cleaned.",
      "The actual status of each, why one was missed, and leadership notified.",
      "Nothing about the robots.",
      "Only the one you cleaned."
    ],
    "correct": "The actual status of each, why one was missed, and leadership notified.",
    "seconds": 20
  }
];
