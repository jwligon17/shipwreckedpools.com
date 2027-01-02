import type { LessonCard } from "./chapter-one-lesson";

// Public practice examples only. Official assessment bank stays private.
export const chapterThirteenCards: LessonCard[] = [
  {
    "kicker": "Start with the readings",
    "title": "Test first. Dose second.",
    "takeaway": "Every pool needs its own plan. Never guess what it needs.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Real Shipwrecked pool after service",
    "visual": "finish",
    "steps": [
      {
        "title": "Check the account",
        "text": "Confirm which pool or spa you're treating, its approved water volume, target ranges and sanitizer type."
      },
      {
        "title": "Read today's tests",
        "text": "Use the real readings from Chapter 12. Check the water and circulation. If the readings are unclear, retest."
      },
      {
        "title": "Know your limits",
        "text": "Only use a product and dose you're trained and signed off to use. If the plan is missing or the result is unusual, contact leadership before adding anything."
      }
    ],
    "check": {
      "prompt": "You know the chlorine is low, but the pool volume is missing. What now?",
      "choices": [
        "Use the same dose as your last stop.",
        "Confirm the volume and approved instructions before dosing.",
        "Estimate by the pool's shape."
      ],
      "correct": 1,
      "why": "Dose depends on the amount of water and the exact product. A guess can make the pool unsafe."
    },
    "diagram": {
      "kind": "steps",
      "title": "Four things before you dose",
      "items": [
        {
          "label": "Test",
          "description": "Today's verified readings."
        },
        {
          "label": "Volume",
          "description": "Verified gallons for this pool or spa."
        },
        {
          "label": "Product",
          "description": "Exact approved product and strength."
        },
        {
          "label": "Plan",
          "description": "Approved target, dose and directions."
        }
      ]
    }
  },
  {
    "kicker": "Choose the sanitizer",
    "title": "Not all chlorine is the same.",
    "takeaway": "The wrong sanitizer can change more than the chlorine level.",
    "photo": "/images/proof-pool-comparison-2.png",
    "photoAlt": "Real pool water condition comparison",
    "visual": "finish",
    "steps": [
      {
        "title": "Liquid chlorine",
        "text": "Raises chlorine without adding stabilizer (CYA) or calcium. Use the approved strength and label; strengths differ."
      },
      {
        "title": "Cal-hypo and tabs",
        "text": "Calcium hypochlorite (cal-hypo) also adds calcium. Trichlor and dichlor products add stabilizer. Tabs are not a quick fix for every low reading."
      },
      {
        "title": "Match the system",
        "text": "Check whether the account uses chlorine, bromine or a salt system. Never swap sanitizer types, refill unfamiliar feeders, or add products to a skimmer or feeder unless specifically approved and allowed by its instructions."
      }
    ],
    "check": {
      "prompt": "The pool already has high stabilizer. Which type also adds stabilizer?",
      "choices": [
        "Liquid chlorine.",
        "Calcium hypochlorite.",
        "Trichlor tablets."
      ],
      "correct": 2,
      "why": "Trichlor and dichlor add CYA. Choose only the approved product for that pool and its actual readings."
    },
    "diagram": {
      "kind": "parts",
      "title": "Tap the chlorine types",
      "items": [
        {
          "label": "Liquid",
          "description": "Adds chlorine; no CYA or calcium."
        },
        {
          "label": "Cal-hypo",
          "description": "Adds chlorine and calcium."
        },
        {
          "label": "Trichlor / dichlor",
          "description": "Adds chlorine and stabilizer."
        }
      ]
    }
  },
  {
    "kicker": "pH and alkalinity",
    "title": "Pick the right balancing chemical.",
    "takeaway": "pH and alkalinity are different, but they affect each other.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Real Shipwrecked pool after service",
    "visual": "finish",
    "steps": [
      {
        "title": "Lower pH",
        "text": "Approved acid products, such as muriatic acid, lower pH and also lower alkalinity. Check both readings and the account plan."
      },
      {
        "title": "Raise pH or alkalinity",
        "text": "Soda ash raises pH and alkalinity; sodium bicarbonate (baking soda) mainly raises alkalinity. Don't swap them just because both are powders."
      },
      {
        "title": "Never chase the number",
        "text": "Follow the approved calculator/chart for both readings. pH isn't a linear dose calculation. If the adjustment is outside the plan, ask leadership."
      }
    ],
    "check": {
      "prompt": "Which product mainly raises total alkalinity?",
      "choices": [
        "Baking soda (sodium bicarbonate).",
        "Muriatic acid.",
        "Trichlor tablets."
      ],
      "correct": 0,
      "why": "Baking soda mainly raises alkalinity. Acid lowers it; soda ash raises pH and alkalinity."
    },
    "diagram": {
      "kind": "parts",
      "title": "Match the chemical to the job",
      "items": [
        {
          "label": "Acid",
          "description": "Lowers pH and alkalinity."
        },
        {
          "label": "Soda ash",
          "description": "Raises pH and alkalinity."
        },
        {
          "label": "Baking soda",
          "description": "Mainly raises alkalinity."
        }
      ]
    }
  },
  {
    "kicker": "Calcium, CYA and salt",
    "title": "Balance isn't the same as sanitize.",
    "takeaway": "Don't add a balancing chemical just because a pool looks cloudy.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Real Shipwrecked pool after service",
    "visual": "finish",
    "steps": [
      {
        "title": "Calcium hardness",
        "text": "An approved calcium hardness increaser raises calcium. Don't add it automatically, especially if calcium is already high."
      },
      {
        "title": "Stabilizer (CYA)",
        "text": "CYA protects chlorine in outdoor pools but high levels can affect how well chlorine works. Do not add to a spa or high-CYA pool without the applicable approved plan."
      },
      {
        "title": "Salt systems",
        "text": "Use only approved pool salt for a verified low salt reading and the cell's required range. Salt itself isn't a quick chlorine dose. High salt, calcium or CYA needs leadership's plan; don't improvise draining or specialty treatments."
      }
    ],
    "check": {
      "prompt": "The pool is cloudy and its calcium is already high. Should you add calcium?",
      "choices": [
        "Yes, cloudy pools always need calcium.",
        "No. Check the cause and follow the approved plan.",
        "Add extra calcium and salt together."
      ],
      "correct": 1,
      "why": "Cloudiness has many causes. Adding a chemical without a verified need can make it worse."
    },
    "diagram": {
      "kind": "parts",
      "title": "Three balance products",
      "items": [
        {
          "label": "Calcium increaser",
          "description": "Raises calcium hardness."
        },
        {
          "label": "Stabilizer",
          "description": "Raises CYA."
        },
        {
          "label": "Pool salt",
          "description": "Raises salt for an approved salt system."
        }
      ]
    }
  },
  {
    "kicker": "Read the dose instructions",
    "title": "Same pool? Different strength? Different dose.",
    "takeaway": "Read the label every time, even if the container looks familiar.",
    "photo": "/images/services/weekly-services-detail.png",
    "photoAlt": "Pool cleaning net in real pool water",
    "visual": "finish",
    "steps": [
      {
        "title": "Find the exact product",
        "text": "Confirm the name, active ingredient, strength, expiration where applicable and approved account use. Don't use unlabeled or unapproved chemicals."
      },
      {
        "title": "Find the right dose source",
        "text": "Use leadership's approved chart/calculator with verified gallons, current reading, target, chemical strength and correct unit. Follow the label's limits, application and timing."
      },
      {
        "title": "Pause when they disagree",
        "text": "If a calculator, label or account instruction disagrees, don't choose a number yourself. Stop and get clarification. Never reuse a dose for a different product strength."
      }
    ],
    "check": {
      "prompt": "A new bottle has a different chlorine strength. What should you do?",
      "choices": [
        "Use your usual amount.",
        "Round the dose up.",
        "Use the approved instructions for that exact strength."
      ],
      "correct": 2,
      "why": "Different strengths deliver different amounts of active chemical. Verify the exact product, not just its name."
    },
    "diagram": {
      "kind": "steps",
      "title": "Check the dose before measuring",
      "items": [
        {
          "label": "Label",
          "description": "Exact product and strength."
        },
        {
          "label": "Gallons",
          "description": "Correct account volume."
        },
        {
          "label": "Target",
          "description": "Verified reading and approved result."
        },
        {
          "label": "Dose",
          "description": "Approved output, unit and label limit."
        }
      ]
    },
    "photoReference": {
      "label": "CDC pool chemical safety guide",
      "url": "https://www.cdc.gov/healthy-swimming/media/pdfs/Pool-Chemical-Safety-USE-poster-p.pdf"
    }
  },
  {
    "kicker": "Dose math and units",
    "title": "Measure it. Don't eyeball it.",
    "takeaway": "A small unit mistake can turn into a big chemical mistake.",
    "photo": "/images/services/weekly-services-detail.png",
    "photoAlt": "Pool cleaning net in real pool water",
    "visual": "finish",
    "steps": [
      {
        "title": "Use the right units",
        "text": "Liquid volume (fl oz, quarts, gallons) isn't dry weight (oz, lb). Use the tool made for the approved product. Scoop size is not a weight unless verified."
      },
      {
        "title": "Practice scaling",
        "text": "Training math only: a fictional worksheet calls for 4 units per 10,000 gallons. At the same specified change, 20,000 gallons needs 8 units. Real doses must come from the approved product chart; don't scale pH or other nonlinear treatments yourself."
      },
      {
        "title": "Double-check the output",
        "text": "Check gallons, strength, units and limits before measuring. A huge or unexpected dose means stop and verify. Never round up blindly."
      }
    ],
    "check": {
      "prompt": "Practice only: 4 units per 10,000 gallons, same specified change. For 20,000 gallons?",
      "choices": [
        "4 units.",
        "8 units.",
        "20 units."
      ],
      "correct": 1,
      "why": "20,000 is twice 10,000, so the fictional worksheet amount doubles. This isn't a real product dose."
    },
    "diagram": {
      "kind": "parts",
      "title": "Practice volume scaling",
      "items": [
        {
          "label": "10,000 gal",
          "description": "4 fictional units."
        },
        {
          "label": "20,000 gal",
          "description": "8 fictional units."
        },
        {
          "label": "Real dose",
          "description": "Use the approved exact product instructions."
        }
      ]
    }
  },
  {
    "kicker": "Apply safely",
    "title": "One chemical at a time.",
    "takeaway": "Never let different chemicals touch each other in a bucket, scoop or container.",
    "photo": "/images/services/weekly-services-detail.png",
    "photoAlt": "Pool cleaning net in real pool water",
    "visual": "finish",
    "steps": [
      {
        "title": "Set up safely",
        "text": "Remove swimmers; if they won't exit, skip the stop and tell leadership. Wear label-required splash goggles, chemical-resistant gloves and any other required protection. Sunglasses aren't splash goggles."
      },
      {
        "title": "Use the label method",
        "text": "Only pre-dissolve when the product specifically directs it. Use a clean, dedicated compatible bucket/tool; add chemical to water, never water onto chemical. Don't use a shared pool brush or scoop to stir different chemicals."
      },
      {
        "title": "Keep chemicals apart",
        "text": "Open one container at a time, close it before the next, and follow each label/site's application, separation and wait instructions. Never mix chlorine with acid or other chlorine types. Keep circulation as directed; don't dose when required flow is unavailable."
      }
    ],
    "check": {
      "prompt": "You have a bucket with leftover chlorine. Can you use it to dilute acid?",
      "choices": [
        "No. Keep the chemicals and tools separate.",
        "Yes, if you stir quickly.",
        "Yes, if the bucket is nearly empty."
      ],
      "correct": 0,
      "why": "Acid and chlorine can release toxic gas. Different chemicals must not contact one another or contaminated tools."
    },
    "diagram": {
      "kind": "steps",
      "title": "Safe chemical setup",
      "items": [
        {
          "label": "PPE",
          "description": "Wear protection required by the product."
        },
        {
          "label": "Clean dedicated tools",
          "description": "Separate compatible containers and tools."
        },
        {
          "label": "One at a time",
          "description": "Follow each exact label and keep products apart."
        }
      ]
    },
    "photoReference": {
      "label": "CDC pool chemical safety guide",
      "url": "https://www.cdc.gov/healthy-swimming/media/pdfs/Pool-Chemical-Safety-USE-poster-p.pdf"
    }
  },
  {
    "kicker": "Know when to stop",
    "title": "Some problems need leadership.",
    "takeaway": "A big adjustment or a broken system is not a routine dose.",
    "photo": "/images/pump-proof-photo.png",
    "photoAlt": "Real pool circulation equipment",
    "visual": "finish",
    "steps": [
      {
        "title": "Circulation and uncertainty",
        "text": "Don't hand-dose if required flow is off, the test is uncertain, or important inputs are missing. Report the problem instead of guessing."
      },
      {
        "title": "Specialty treatments",
        "text": "Green-to-clean, flocculant, phosphate treatments, stain/scale treatments, major corrections and chemical feeder repairs need leadership approval and the correct training. Don't promise the customer extra treatment."
      },
      {
        "title": "Safety first",
        "text": "If the water is unsafe or cannot be verified, warn against use, follow the authorized closure steps and promptly notify leadership and the responsible operator/customer. Do not declare it safe."
      }
    ],
    "check": {
      "prompt": "The pump is not circulating and the product requires circulation. What now?",
      "choices": [
        "Add twice the chemical.",
        "Pour it into the skimmer.",
        "Do not dose; report the circulation issue."
      ],
      "correct": 2,
      "why": "If the label requires flow, don't add the chemical without it. Unsafe water needs follow-up, not guesswork."
    },
    "diagram": {
      "kind": "parts",
      "title": "Routine or stop?",
      "items": [
        {
          "label": "Routine",
          "description": "Verified readings and approved small adjustment."
        },
        {
          "label": "Stop",
          "description": "Missing inputs, required flow unavailable or unsafe water."
        },
        {
          "label": "Leadership",
          "description": "Special treatment, major correction or unfamiliar setup."
        }
      ]
    },
    "photoReference": {
      "label": "Texas public pool and spa requirements",
      "url": "https://www.dshs.texas.gov/sites/default/files/CP-PoolSpa/docs/25-tac-chp-265-subchapter-l.pdf"
    }
  },
  {
    "kicker": "Retest and swimming",
    "title": "Adding chemicals isn't the same as fixing the water.",
    "takeaway": "Give the treatment time to work and verify when required.",
    "photo": "/images/proof-pool-comparison-2.png",
    "photoAlt": "Real pool water condition comparison",
    "visual": "finish",
    "steps": [
      {
        "title": "Follow the wait instructions",
        "text": "Use the label and site rules for circulation, swimmer exclusion, mixing, retesting and safe re-entry. Don't invent a universal wait time."
      },
      {
        "title": "Do not stack doses",
        "text": "Don't add more just because the reading hasn't changed yet. Retest at the required time and follow the approved next step."
      },
      {
        "title": "Plan the follow-up",
        "text": "If you can't safely verify before leaving, document what happened, notify leadership/operator and ensure the required follow-up is arranged. Never tell swimmers to return until applicable conditions are verified."
      }
    ],
    "check": {
      "prompt": "The dose was just added. The label requires more mixing time before retesting. What do you do?",
      "choices": [
        "Follow the specified wait and retest plan.",
        "Add another dose immediately.",
        "Tell the customer they can swim now."
      ],
      "correct": 0,
      "why": "Some products take time to distribute. An early reading can mislead you; safe re-entry depends on the actual requirements."
    },
    "diagram": {
      "kind": "steps",
      "title": "After you dose",
      "items": [
        {
          "label": "Circulate",
          "description": "As directed by the label and site."
        },
        {
          "label": "Retest",
          "description": "At the required time; don't rush or redose."
        },
        {
          "label": "Reopen",
          "description": "Only when authorized requirements are verified."
        }
      ]
    },
    "photoReference": {
      "label": "Texas public pool and spa requirements",
      "url": "https://www.dshs.texas.gov/sites/default/files/CP-PoolSpa/docs/25-tac-chp-265-subchapter-l.pdf"
    }
  },
  {
    "kicker": "Record the work",
    "title": "If you added it, write it down.",
    "takeaway": "Leadership needs the actual result, not a perfect-looking report.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Real Shipwrecked pool after service",
    "visual": "finish",
    "steps": [
      {
        "title": "Before and after",
        "text": "Capture the required genuine test-kit photo and actual readings. Record retest results if performed; identify which reading is before or after treatment."
      },
      {
        "title": "Actual dose",
        "text": "In Skimmer, list the actual product and amount with correct units. Record the proper pool/spa. If no chemical was added, record no dose and the reason if needed."
      },
      {
        "title": "Exceptions and logs",
        "text": "Document skipped or incomplete work, unusual readings, whom you told and required follow-up. Complete the applicable commercial log and photo. Secure chemical lids before driving."
      }
    ],
    "check": {
      "prompt": "You planned to add 16 fl oz but actually added 12 fl oz. What does your report show?",
      "choices": [
        "16 fl oz because that was the plan.",
        "12 fl oz, plus any required notes.",
        "Skip the amount."
      ],
      "correct": 1,
      "why": "Record the actual chemical and quantity. Leadership needs true information to plan the next visit."
    },
    "diagram": {
      "kind": "steps",
      "title": "Final report check",
      "items": [
        {
          "label": "Reading",
          "description": "Actual before test and retest if done."
        },
        {
          "label": "Dose",
          "description": "Actual product, amount and units."
        },
        {
          "label": "Proof",
          "description": "Genuine test photo and applicable log photo."
        },
        {
          "label": "Follow-up",
          "description": "Exceptions, notification, retest or closure plan."
        }
      ]
    }
  }
];

export const chapterThirteenQuestions = [
  {
    "id": "c13-demo-1",
    "text": "Why confirm the pool's gallons before choosing a dose?",
    "options": [
      "The amount depends on water volume",
      "It changes the route order",
      "It tells you the gate code",
      "It replaces the water test"
    ],
    "correct": "The amount depends on water volume",
    "seconds": 15
  },
  {
    "id": "c13-demo-2",
    "text": "Which sanitizer also adds calcium?",
    "options": [
      "Liquid chlorine",
      "Calcium hypochlorite",
      "Muriatic acid",
      "Pool salt"
    ],
    "correct": "Calcium hypochlorite",
    "seconds": 15
  },
  {
    "id": "c13-demo-3",
    "text": "Which product lowers pH and alkalinity?",
    "options": [
      "Baking soda",
      "Soda ash",
      "Muriatic acid",
      "Stabilizer"
    ],
    "correct": "Muriatic acid",
    "seconds": 15
  },
  {
    "id": "c13-demo-4",
    "text": "The CYA reading is high. Which product would add more CYA?",
    "options": [
      "Liquid chlorine",
      "Trichlor tablets",
      "Calcium hardness increaser",
      "Sodium bicarbonate"
    ],
    "correct": "Trichlor tablets",
    "seconds": 15
  },
  {
    "id": "c13-demo-5",
    "text": "A liquid chlorine bottle has a different strength. What must you verify?",
    "options": [
      "Only its cap color",
      "The previous pool's dose",
      "The approved dose for that exact strength",
      "The route average"
    ],
    "correct": "The approved dose for that exact strength",
    "seconds": 15
  },
  {
    "id": "c13-demo-6",
    "text": "A fictional worksheet says 3 units per 10,000 gallons for the same change. What is the amount for 30,000 gallons?",
    "options": [
      "3 units",
      "6 units",
      "9 units",
      "30 units"
    ],
    "correct": "9 units",
    "seconds": 20
  },
  {
    "id": "c13-demo-7",
    "text": "When may you pre-dissolve a chemical?",
    "options": [
      "Always, using any bucket",
      "Only when its label directs it",
      "Only when another chemical is already in the bucket",
      "Whenever customers ask"
    ],
    "correct": "Only when its label directs it",
    "seconds": 15
  },
  {
    "id": "c13-demo-8",
    "text": "You have an unapproved flocculant. What do you do?",
    "options": [
      "Use a small amount",
      "Mix it with chlorine",
      "Ask leadership before using it",
      "Add it to every cloudy pool"
    ],
    "correct": "Ask leadership before using it",
    "seconds": 15
  },
  {
    "id": "c13-demo-9",
    "text": "You cannot confirm safe re-entry conditions. What now?",
    "options": [
      "Say swimming is fine",
      "Guess a wait time",
      "Ignore the result",
      "Warn against swimming and arrange required follow-up with leadership/operator"
    ],
    "correct": "Warn against swimming and arrange required follow-up with leadership/operator",
    "seconds": 20
  },
  {
    "id": "c13-demo-10",
    "text": "What goes in Skimmer after a chemical addition?",
    "options": [
      "The planned quantity only",
      "A rounded weekly average",
      "The actual product, quantity and units",
      "Only the chemical category"
    ],
    "correct": "The actual product, quantity and units",
    "seconds": 15
  }
];
