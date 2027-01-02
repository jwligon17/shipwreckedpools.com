import type { LessonCard } from "./chapter-one-lesson";

// Public practice examples only. Official assessment bank stays private.
export const chapterFourteenCards: LessonCard[] = [
  {
    "kicker": "Start with safety",
    "title": "Look before you treat.",
    "takeaway": "The way a pool looks is a clue, not a diagnosis.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Real Shipwrecked pool after service",
    "visual": "finish",
    "steps": [
      {
        "title": "Look at the whole pool",
        "text": "From a safe spot on the deck, check the color, clarity, floor, walls and main drain or suction outlets. Take before photos."
      },
      {
        "title": "Check today's water",
        "text": "Test with the approved kit, check customer notes, previous readings and recent events. Look for changes in water level, flow and filter pressure."
      },
      {
        "title": "Stop for unsafe water",
        "text": "If the bottom or submerged suction outlets aren't clearly visible, or sanitizer or pH is unsafe or cannot be verified, warn against swimming. Follow the site's authorized closure process and notify leadership and the responsible operator/customer promptly. Don't clear it for use."
      }
    ],
    "check": {
      "prompt": "You can't clearly see the pool bottom. What comes first?",
      "choices": [
        "Add clarifier and leave.",
        "Warn against swimming, follow closure steps and notify leadership/operator.",
        "Vacuum without checking the water."
      ],
      "correct": 1,
      "why": "Poor visibility is a safety problem, even if the water looks blue. Stop use and get the responsible people involved."
    },
    "diagram": {
      "kind": "steps",
      "title": "First look, then decide",
      "items": [
        {
          "label": "See it",
          "description": "Clarity, floor, outlets, walls."
        },
        {
          "label": "Test it",
          "description": "Verify today's readings."
        },
        {
          "label": "Check flow",
          "description": "Check equipment from a safe spot."
        },
        {
          "label": "Decide",
          "description": "Routine approved work or safety escalation."
        }
      ]
    },
    "photoReference": {
      "label": "Texas public pool water quality rules",
      "url": "https://www.dshs.texas.gov/sites/default/files/CP-PoolSpa/docs/25-tac-chp-265-subchapter-l.pdf"
    }
  },
  {
    "kicker": "Cloudy or milky water",
    "title": "Cloudy water has more than one cause.",
    "takeaway": "Don't automatically reach for clarifier.",
    "photo": "/images/proof-pool-comparison-2.png",
    "photoAlt": "Real pool water condition comparison",
    "visual": "finish",
    "steps": [
      {
        "title": "Check the basics",
        "text": "Cloudiness may be fine debris, poor filtering or circulation, algae, or minerals coming out of the water. Test sanitizer, pH and required balance readings."
      },
      {
        "title": "Check circulation",
        "text": "Compare filter PSI to its normal clean reading under similar pump speed. Check return flow, baskets and water level safely. Don't open or repair equipment beyond your training."
      },
      {
        "title": "Decide what you can do",
        "text": "Perform authorized cleaning and routine corrections only when inputs and instructions are verified. Clarifier, flocculant and major balance corrections need leadership. Unsafe visibility means stop swimming and escalate."
      }
    ],
    "check": {
      "prompt": "A pool is cloudy. The filter pressure is much higher than its normal clean reading. What should you do?",
      "choices": [
        "Add flocculant right away.",
        "Ignore the equipment and add chlorine.",
        "Check flow and filter condition; perform only authorized service and report."
      ],
      "correct": 2,
      "why": "Cloudiness may involve filtration as well as water chemistry. Check the cause instead of throwing chemicals at it."
    },
    "diagram": {
      "kind": "parts",
      "title": "Cloudy water clues",
      "items": [
        {
          "label": "Water test",
          "description": "Sanitizer, pH and balance."
        },
        {
          "label": "Filter / flow",
          "description": "Compare to normal."
        },
        {
          "label": "Visible debris",
          "description": "Clean as authorized; don't guess a chemical."
        }
      ]
    },
    "photoReference": {
      "label": "Pentair filter and circulation guidance",
      "url": "https://www.pentair.com/en-us/education-support/water-education-center/pool-and-spa-education/opening-your-pool.html"
    }
  },
  {
    "kicker": "Green water",
    "title": "Green doesn't always mean algae.",
    "takeaway": "Look at the water and surfaces, then test.",
    "photo": "/images/services/algae-removal.png",
    "photoAlt": "Real pool with algae concerns",
    "visual": "finish",
    "steps": [
      {
        "title": "Look for growth",
        "text": "Cloudy green water or slippery green growth on walls and steps can suggest algae. Take photos before cleaning; note the location and whether approved brushing loosens the growth."
      },
      {
        "title": "Consider metals too",
        "text": "Clear green, blue-green or brown-tinted water, especially after filling or treatment, may involve metals such as copper or iron. Color alone does not prove the cause."
      },
      {
        "title": "Test before treating",
        "text": "Verify sanitizer, pH and approved balance readings. Report color, recent changes and evidence to leadership if the cause or correction is uncertain. Don't automatically shock, add metal treatments or promise a green-to-clean."
      }
    ],
    "check": {
      "prompt": "The water is green but clear, and the walls don't show obvious growth. What should you do?",
      "choices": [
        "Assume it's algae and add a large shock dose.",
        "Test and document it; consider metals or algae and contact leadership if uncertain.",
        "Add dye to make the water blue."
      ],
      "correct": 1,
      "why": "Green water has more than one possible cause. A verified reading and observations are better than a guess."
    },
    "diagram": {
      "kind": "parts",
      "title": "Compare the clues",
      "items": [
        {
          "label": "Cloudy green",
          "description": "Possible suspended algae or other particles."
        },
        {
          "label": "Clear tint",
          "description": "Possible dissolved metals or other cause."
        },
        {
          "label": "Surface growth",
          "description": "Photograph, test and report."
        }
      ]
    },
    "photoReference": {
      "label": "Taylor pool water testing guidance",
      "url": "https://taylortechnologies.com/blogs/news/myths-and-misconceptions-about-pool-and-spa-water-maintenance"
    }
  },
  {
    "kicker": "Algae and surface growth",
    "title": "Know what you're looking at.",
    "takeaway": "Where the growth is and how it responds to brushing can help leadership.",
    "photo": "/images/services/algae-removal.png",
    "photoAlt": "Real pool with algae concerns",
    "visual": "finish",
    "steps": [
      {
        "title": "Green or yellow growth",
        "text": "Green growth may coat surfaces or cloud water. Yellow-brown growth often shows in shaded areas; it can also be dirt or pollen. Don't diagnose by color alone."
      },
      {
        "title": "Dark spots",
        "text": "Dark or black spots that stay attached may be algae or a stain. Take close and wide photos. Do not use aggressive tools or spot chemicals on an unknown pool surface."
      },
      {
        "title": "Routine vs specialty",
        "text": "Use the approved brush for that surface and normal cleaning scope; don't promise removal or use a specialty treatment. Repeat or stubborn growth, widespread algae or loss of clarity needs leadership."
      }
    ],
    "check": {
      "prompt": "A dark spot stays attached after normal approved brushing. What should you do?",
      "choices": [
        "Scrape it hard with a metal tool.",
        "Add a tablet directly on the spot.",
        "Take photos, note the location and report; don't guess at treatment."
      ],
      "correct": 2,
      "why": "It may be growth or a stain. Aggressive tools or spot chemicals can damage the surface."
    },
    "diagram": {
      "kind": "parts",
      "title": "Surface growth clues",
      "items": [
        {
          "label": "Green",
          "description": "Film or growth; check water and surfaces."
        },
        {
          "label": "Yellow-brown",
          "description": "Could be growth, dirt or pollen."
        },
        {
          "label": "Dark spots",
          "description": "Photograph; protect the surface."
        }
      ]
    }
  },
  {
    "kicker": "Chlorine drops fast",
    "title": "Find out why, not just how much.",
    "takeaway": "A low reading again and again means something may be wrong.",
    "photo": "/images/proof-pool-comparison-2.png",
    "photoAlt": "Real pool water condition comparison",
    "visual": "finish",
    "steps": [
      {
        "title": "Retest if needed",
        "text": "Check today's free chlorine or correct sanitizer, test method and kit. Some tests can read falsely low at very high chlorine. If the result is uncertain, verify it before any dose."
      },
      {
        "title": "Look for demand",
        "text": "Sun, swimmers, dirt and algae can use up chlorine. Check CYA, previous readings and actual prior doses. Check whether the approved sanitizer system is working without opening or repairing it."
      },
      {
        "title": "Don't keep stacking doses",
        "text": "Use the approved account plan only. Repeated low sanitizer, a large unexpected correction or missing flow needs leadership and a follow-up plan. If unsafe or unverified, warn against use and follow closure steps."
      }
    ],
    "check": {
      "prompt": "Yesterday's report showed a routine dose. Today the chlorine is unexpectedly very low again. What now?",
      "choices": [
        "Automatically double the dose.",
        "Verify the reading, check the recent history and flow, and report the recurring issue.",
        "Copy yesterday's reading."
      ],
      "correct": 1,
      "why": "Repeated sanitizer loss has multiple causes. Do not keep adding more without a verified plan."
    },
    "diagram": {
      "kind": "parts",
      "title": "What could use up chlorine?",
      "items": [
        {
          "label": "Demand",
          "description": "Swimmers, sun and debris."
        },
        {
          "label": "Growth",
          "description": "Algae and contamination."
        },
        {
          "label": "System / test",
          "description": "Check verified readings and circulation."
        }
      ]
    },
    "photoReference": {
      "label": "Taylor testing errors and interference",
      "url": "https://taylortechnologies.com/pages/technical-faqs"
    }
  },
  {
    "kicker": "Strong smell or irritation",
    "title": "A strong smell isn't a chlorine test.",
    "takeaway": "Odor and red eyes can be a warning, not proof of too much chlorine.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Real Shipwrecked pool after service",
    "visual": "finish",
    "steps": [
      {
        "title": "Notice without exposing yourself",
        "text": "Chloramines (combined chlorine compounds) can cause a strong pool smell and irritation. Other chemical or air problems are possible too. Don't sniff tanks or chemical containers."
      },
      {
        "title": "Verify safely",
        "text": "If it is safe to test, record actual free and total/combined chlorine as applicable, pH and any reported irritation. Indoor air or ventilation problems are for the operator/qualified staff."
      },
      {
        "title": "Protect people first",
        "text": "If there are strong fumes, breathing trouble or a suspected chemical spill, leave to fresh air, alert others, follow Chapter 2 emergency procedure and get emergency help when needed. Report unsafe water and do not authorize swimming or add chemicals on a guess."
      }
    ],
    "check": {
      "prompt": "A customer complains of burning eyes and a strong pool smell. What should you do?",
      "choices": [
        "Assume chlorine is high and add neutralizer.",
        "Say the smell proves the pool is clean.",
        "Check safety, verify readings if safe, and report the symptoms to leadership/operator."
      ],
      "correct": 2,
      "why": "A smell alone cannot determine sanitizer level or cause. Don't expose yourself just to test."
    },
    "diagram": {
      "kind": "parts",
      "title": "What to check safely",
      "items": [
        {
          "label": "Air / safety",
          "description": "Leave if fumes or breathing symptoms make it unsafe."
        },
        {
          "label": "Water tests",
          "description": "Verify FC, CC/TC and pH as applicable."
        },
        {
          "label": "Report",
          "description": "Symptoms and actual results; no guessed treatment."
        }
      ]
    },
    "photoReference": {
      "label": "CDC: chemical odors and irritation",
      "url": "https://www.cdc.gov/healthy-swimming/toolkit/chloramines-and-pool-operation.html"
    }
  },
  {
    "kicker": "Stains, scale and rough spots",
    "title": "Don't damage the surface chasing a mark.",
    "takeaway": "Not every dark mark is algae, and not every white mark is dirt.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Real Shipwrecked pool after service",
    "visual": "finish",
    "steps": [
      {
        "title": "Look at the pattern",
        "text": "White crust near the waterline or rough pale deposits may be mineral scale; colored spots may be metals, organic material, algae or surface damage. The appearance is not a confirmed cause."
      },
      {
        "title": "Check recent changes",
        "text": "Photograph the mark and pool surface type. Check pH, calcium, alkalinity and other required readings. Review recent fills, treatments and prior photos."
      },
      {
        "title": "Protect the finish",
        "text": "Only use the approved cleaning tools for that surface. No acids, abrasive tools, stain removers, draining or special treatment unless authorized and trained. Ask leadership if it remains."
      }
    ],
    "check": {
      "prompt": "You see a white crust along the waterline. What's a safe first step?",
      "choices": [
        "Use acid on the mark without asking.",
        "Take photos, check balance readings and report suspected scale.",
        "Scrub with a metal brush on every surface."
      ],
      "correct": 1,
      "why": "A mark can be scale or something else; surface and water chemistry determine safe treatment."
    },
    "diagram": {
      "kind": "parts",
      "title": "Compare surface signs",
      "items": [
        {
          "label": "White crust",
          "description": "Possible scale or mineral deposits."
        },
        {
          "label": "Colored marks",
          "description": "Possible stain, growth or damage."
        },
        {
          "label": "Rough surface",
          "description": "Document; avoid aggressive treatment."
        }
      ]
    },
    "photoReference": {
      "label": "Taylor pool water testing guidance",
      "url": "https://taylortechnologies.com/blogs/news/myths-and-misconceptions-about-pool-and-spa-water-maintenance"
    }
  },
  {
    "kicker": "Water level and circulation",
    "title": "Water quality depends on moving water.",
    "takeaway": "A chemical dose won't fix a pump that isn't circulating.",
    "photo": "/images/pump-proof-photo.png",
    "photoAlt": "Real pool circulation equipment",
    "visual": "finish",
    "steps": [
      {
        "title": "Observe flow",
        "text": "Check water level, visible return flow, baskets, filter gauge and unusual pump sounds. Compare with the account's normal readings and pump speed."
      },
      {
        "title": "Do only trained work",
        "text": "Use Chapter 8/9 approved tasks, including safe basket care, air release, and authorized sand/DE backwash/rinse or recharge as applicable. Follow shutdown, pressure-release and manufacturer procedures. Never reach into running equipment or work on electrical components."
      },
      {
        "title": "Report the problem",
        "text": "If required circulation is missing, don't dose a product that requires flow or clear unsafe water for swimming. Document readings, photos and symptoms, then contact leadership."
      }
    ],
    "check": {
      "prompt": "The pump sounds abnormal and no water is returning to the pool. What should you do?",
      "choices": [
        "Reach into the motor to free it.",
        "Add extra chemicals to make up for no flow.",
        "Report the equipment issue; don't dose when required flow is unavailable."
      ],
      "correct": 2,
      "why": "Stop unsafe work and report. No-flow problems need the correct equipment response, not an improvised treatment."
    },
    "diagram": {
      "kind": "parts",
      "title": "Look for circulation clues",
      "items": [
        {
          "label": "Water level",
          "description": "Check the level and skimmer."
        },
        {
          "label": "Filter PSI",
          "description": "Compare with normal at the same speed."
        },
        {
          "label": "Return flow",
          "description": "Observe flow and pump sound safely."
        }
      ]
    },
    "photoReference": {
      "label": "Pentair filter and circulation guidance",
      "url": "https://www.pentair.com/en-us/education-support/water-education-center/pool-and-spa-education/opening-your-pool.html"
    }
  },
  {
    "kicker": "Contamination",
    "title": "Some problems aren't a normal cleaning stop.",
    "takeaway": "Poop, vomit, dead animals or an unknown spill may need a special response.",
    "photo": "/images/services/weekly-services-detail.png",
    "photoAlt": "Real pool cleaning service",
    "visual": "finish",
    "steps": [
      {
        "title": "Don't treat it like dirt",
        "text": "Warn against swimming and follow authorized closure or emergency procedures. Promptly notify leadership and the responsible operator/customer; report what was found and when."
      },
      {
        "title": "Don't improvise",
        "text": "Never vacuum fecal material through the equipment. Follow the site-specific contamination response with trained staff, required PPE and correct disinfection/verification. Don't enter contaminated water, handle unknown material or mix chemicals."
      },
      {
        "title": "Wait for clearance",
        "text": "The proper response depends on the material, pool/spa and site requirements. Routine chlorine readings alone don't prove it is safe after contamination. Record facts and follow-up; don't reopen yourself unless authorized and criteria are verified."
      }
    ],
    "check": {
      "prompt": "You arrive and see what appears to be human waste in the pool. What is first?",
      "choices": [
        "Vacuum it into the filter and move on.",
        "Warn against swimming, follow closure steps, and immediately notify leadership/operator.",
        "Add a normal chlorine dose and reopen."
      ],
      "correct": 1,
      "why": "Contamination requires a specific response and clearance. Do not vacuum fecal material into equipment."
    },
    "diagram": {
      "kind": "steps",
      "title": "Contamination response",
      "items": [
        {
          "label": "Stop use",
          "description": "Follow the authorized closure procedure."
        },
        {
          "label": "Notify",
          "description": "Leadership and responsible operator/customer."
        },
        {
          "label": "Trained response",
          "description": "Correct site protocol; no improvised treatment."
        },
        {
          "label": "Verify",
          "description": "Required clearance before reopening."
        }
      ]
    },
    "photoReference": {
      "label": "CDC: responding to poop in a pool",
      "url": "https://www.cdc.gov/healthy-swimming/response/what-to-do-when-there-is-poop-in-the-pool.html"
    }
  },
  {
    "kicker": "Make a useful report",
    "title": "Tell leadership what you saw, not what you guessed.",
    "takeaway": "A good report makes the next decision easier.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Real Shipwrecked pool after service",
    "visual": "finish",
    "steps": [
      {
        "title": "Capture the evidence",
        "text": "Take wide and close photos of the problem, genuine required test-kit photo, actual readings and any applicable commercial log/photo. Record PSI, flow, water level and unusual sounds if relevant."
      },
      {
        "title": "Separate facts from guesses",
        "text": "Say 'green patches on steps that loosened when brushed' instead of declaring a cause without evidence. Record actual work and chemical amounts, skipped steps and why."
      },
      {
        "title": "Make the next step clear",
        "text": "Report what changed, what you did, current swimming restrictions and who was notified. If unresolved, make sure leadership/operator knows what follow-up or retest is needed. Leave property secure and don't claim a fix you didn't verify."
      }
    ],
    "check": {
      "prompt": "Which report helps leadership most?",
      "choices": [
        "Pool is bad. Fixed it.",
        "Cloudy pool; copied last week's chemical readings.",
        "Cloudy water, actual test results, filter PSI and flow, work done, photos and follow-up needed."
      ],
      "correct": 2,
      "why": "Specific evidence and truthful records help leadership choose the right response."
    },
    "diagram": {
      "kind": "steps",
      "title": "Report in four parts",
      "items": [
        {
          "label": "Observe",
          "description": "Color, location, clarity, evidence."
        },
        {
          "label": "Measure",
          "description": "Actual readings, PSI and flow."
        },
        {
          "label": "Act",
          "description": "Actual tasks and dose, or why skipped."
        },
        {
          "label": "Follow up",
          "description": "Safety status and who was told."
        }
      ]
    }
  }
];

export const chapterFourteenQuestions = [
  {
    "id": "c14-demo-1",
    "text": "What comes first if the deepest bottom can't be seen?",
    "options": [
      "Add clarifier first",
      "Warn against use, follow closure procedure and notify leadership/operator",
      "Vacuum quickly",
      "Wait until next visit"
    ],
    "correct": "Warn against use, follow closure procedure and notify leadership/operator",
    "seconds": 20
  },
  {
    "id": "c14-demo-2",
    "text": "Cloudy water has weak return flow. What should you check?",
    "options": [
      "Only the water color",
      "Safe circulation and filtration checks plus verified water tests",
      "Add extra stabilizer",
      "Add dye"
    ],
    "correct": "Safe circulation and filtration checks plus verified water tests",
    "seconds": 15
  },
  {
    "id": "c14-demo-3",
    "text": "Clear green-tinted water after a refill could suggest what?",
    "options": [
      "Only algae",
      "Perfect sanitizer",
      "Metals or another cause; test and document",
      "Always low calcium"
    ],
    "correct": "Metals or another cause; test and document",
    "seconds": 15
  },
  {
    "id": "c14-demo-4",
    "text": "Yellow-brown patches are in a shaded area. What's a useful next step?",
    "options": [
      "Immediately use an unapproved algaecide",
      "Call it mustard algae from color alone",
      "Photograph, observe approved brushing response and verify readings",
      "Scrape the surface with metal"
    ],
    "correct": "Photograph, observe approved brushing response and verify readings",
    "seconds": 15
  },
  {
    "id": "c14-demo-5",
    "text": "A chlorine test result looks unexpectedly low. What is the safe first step?",
    "options": [
      "Double the chlorine dose",
      "Assume the test must be correct",
      "Verify the reading by the approved method",
      "Copy the last report"
    ],
    "correct": "Verify the reading by the approved method",
    "seconds": 15
  },
  {
    "id": "c14-demo-6",
    "text": "What does a strong pool odor tell you about chlorine?",
    "options": [
      "Free chlorine must be high",
      "Free chlorine must be zero",
      "An odor alone cannot tell you the chlorine level",
      "It's always safe to swim"
    ],
    "correct": "An odor alone cannot tell you the chlorine level",
    "seconds": 15
  },
  {
    "id": "c14-demo-7",
    "text": "What should you do with a rough mark on an unknown surface?",
    "options": [
      "Acid wash the spot",
      "Scrape it with metal",
      "Document and use only approved surface-safe steps",
      "Apply a tablet directly"
    ],
    "correct": "Document and use only approved surface-safe steps",
    "seconds": 15
  },
  {
    "id": "c14-demo-8",
    "text": "No return flow and the treatment requires circulation. What should you do?",
    "options": [
      "Double the amount",
      "Pour it into the skimmer",
      "Do not dose; report the circulation issue",
      "Open the motor"
    ],
    "correct": "Do not dose; report the circulation issue",
    "seconds": 15
  },
  {
    "id": "c14-demo-9",
    "text": "Can you vacuum fecal material through the pool filter?",
    "options": [
      "Yes, if the vacuum is strong",
      "No; follow the contamination response and notify leadership/operator",
      "Yes, if chlorine is normal",
      "Yes, if no one is watching"
    ],
    "correct": "No; follow the contamination response and notify leadership/operator",
    "seconds": 20
  },
  {
    "id": "c14-demo-10",
    "text": "Which report is most useful when the cause is uncertain?",
    "options": [
      "A guessed diagnosis only",
      "Actual observations, readings, photos, actions and follow-up",
      "Only 'fixed it'",
      "A picture from last week"
    ],
    "correct": "Actual observations, readings, photos, actions and follow-up",
    "seconds": 15
  }
];
