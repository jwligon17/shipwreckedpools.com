import type { LessonCard } from "./chapter-one-lesson";

// Public practice examples only. The official question bank stays private.
export const chapterTwelveCards: LessonCard[] = [
  {
    "kicker": "Get ready",
    "title": "Check your test kit first.",
    "takeaway": "A bad kit can give a bad answer, even when you test correctly.",
    "photo": "/images/services/weekly-services-detail.png",
    "photoAlt": "Real pool cleaning service photo",
    "visual": "finish",
    "steps": [
      {
        "title": "Use the right kit",
        "text": "Use the company-issued manual reagent kit and instructions for the account's sanitizer and required tests. Different kits use different amounts and steps."
      },
      {
        "title": "Check your supplies",
        "text": "Clean tubes, readable markings, correct bottles, enough reagent and valid expiration dates. Keep the kit closed, cool and protected from sun, extreme temperatures and other chemicals as directed."
      },
      {
        "title": "Protect yourself",
        "text": "Follow the reagents' labels and safety sheets, including required eye and hand protection. If the kit is missing, expired or damaged, get working supplies and tell leadership."
      }
    ],
    "check": {
      "prompt": "Your test reagent is past its best-by date. What should you do?",
      "choices": [
        "Use it anyway.",
        "Replace it with the correct fresh reagent before using it.",
        "Use a different random bottle."
      ],
      "correct": 1,
      "why": "Expired or incorrect reagents can give unreliable readings."
    },
    "diagram": {
      "kind": "parts",
      "title": "Check your kit",
      "items": [
        {
          "label": "Tubes",
          "description": "Clean and easy to read."
        },
        {
          "label": "Reagents",
          "description": "Correct bottles, valid dates."
        },
        {
          "label": "Instructions",
          "description": "Actual kit-specific method."
        }
      ]
    },
    "photoReference": {
      "label": "See an actual manual reagent test kit (example)",
      "url": "https://taylortechnologies.com/products/complete%E2%84%A2-kit-for-chlorine-ph-alkalinity-hardness-cya-salt-fas-dpd-high-range-75-oz-bottles"
    }
  },
  {
    "kicker": "Collect a sample",
    "title": "Test water from the right spot.",
    "takeaway": "A sample should represent the whole pool, not one jet.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Real Shipwrecked pool after service",
    "visual": "finish",
    "steps": [
      {
        "title": "Test before treatment",
        "text": "Use a clean plastic sample container; take a fresh sample before adding chemicals. Don't collect directly near a return, skimmer, step, corner or recent chemical addition."
      },
      {
        "title": "Go below the surface",
        "text": "For a typical pool sample, use a safe deck location about elbow-deep (around 18 inches), or as directed by the kit/site. Don't enter the pool or lean unsafely to reach it."
      },
      {
        "title": "Use it right away",
        "text": "Test promptly. For spas, sample as directed when jets/bubbles are settled; don't change unauthorized controls. If a representative sample is unsafe or unavailable, report the exception."
      }
    ],
    "check": {
      "prompt": "Where should you collect a typical pool sample?",
      "choices": [
        "Below the surface, away from returns and stagnant spots.",
        "Right inside a chemical feeder.",
        "From the surface next to a return jet."
      ],
      "correct": 0,
      "why": "Fresh water away from returns and dead spots is more representative."
    },
    "diagram": {
      "kind": "pool",
      "title": "Tap the sample locations",
      "items": [
        {
          "label": "Return jet",
          "description": "Avoid nearby water; it may be different."
        },
        {
          "label": "Safe representative spot",
          "description": "Sample below the surface per the kit/site."
        },
        {
          "label": "Steps and corners",
          "description": "Avoid low-circulation spots."
        }
      ]
    },
    "photoReference": {
      "label": "See manufacturer's sampling guide",
      "url": "https://taylortechnologies.com/blogs/news/how-to-collect-pool-water-sample-accurate-testing"
    }
  },
  {
    "kicker": "Fill and measure",
    "title": "Small errors make big differences.",
    "takeaway": "Use the exact amount of water and reagent your kit calls for.",
    "photo": "/images/services/weekly-services-detail.png",
    "photoAlt": "Real pool cleaning service photo",
    "visual": "finish",
    "steps": [
      {
        "title": "Rinse and fill",
        "text": "Rinse the test cell as directed. Fill to the correct mark, hold at eye level, and line up the bottom of the curved water surface when the tube calls for that."
      },
      {
        "title": "Add the right reagent",
        "text": "Match the label or number to the test directions. Hold dropper bottles straight up-and-down, use full drops, and count carefully."
      },
      {
        "title": "Mix and read",
        "text": "Follow the kit's order, mixing steps, timing and final color. Don't swap caps, touch dropper tips to water, or reuse an already-treated sample unless the instructions say to."
      }
    ],
    "check": {
      "prompt": "What happens if you fill above the correct mark?",
      "choices": [
        "Nothing changes.",
        "It makes the reading more accurate.",
        "The result can be inaccurate."
      ],
      "correct": 2,
      "why": "Test chemistry and drop calculations depend on an exact sample volume."
    },
    "diagram": {
      "kind": "steps",
      "title": "Repeat this process",
      "items": [
        {
          "label": "Rinse",
          "description": "Clean test cell as directed."
        },
        {
          "label": "Fill",
          "description": "Exact sample volume."
        },
        {
          "label": "Add and mix",
          "description": "Correct reagent, full drops, correct order."
        },
        {
          "label": "Read",
          "description": "At the specified time and endpoint."
        }
      ]
    },
    "photoReference": {
      "label": "Manufacturer tips for common test mistakes",
      "url": "https://taylortechnologies.com/blogs/news/pool-spa-water-testing-errors-solutions"
    }
  },
  {
    "kicker": "Chlorine and bromine",
    "title": "Read the right sanitizer.",
    "takeaway": "Different test kits work differently; don't mix their instructions.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Real Shipwrecked pool after service",
    "visual": "finish",
    "steps": [
      {
        "title": "Color-matching DPD",
        "text": "Add the directed reagent, mix and match the color at the specified time. If the kit measures FC and TC, record each accurately."
      },
      {
        "title": "Drop-count FAS-DPD",
        "text": "Some kits use a color-change endpoint and a counted number of drops. Multiply by the kit's factor for that sample size. Example only: if 1 drop = 0.5 ppm, 6 drops = 3 ppm."
      },
      {
        "title": "Choose the correct test",
        "text": "Use the approved chlorine or bromine method and scale. A photo of the final clear drop-test sample cannot tell you the number of drops; write the count and result."
      }
    ],
    "check": {
      "prompt": "The kit says one drop equals 0.5 ppm. Six drops reach the endpoint. What is the result?",
      "choices": [
        "6 ppm.",
        "3 ppm.",
        "0.5 ppm."
      ],
      "correct": 1,
      "why": "6 × 0.5 = 3 ppm for that specific example. The multiplier depends on the actual kit/sample size."
    },
    "diagram": {
      "kind": "parts",
      "title": "Compare the two methods",
      "items": [
        {
          "label": "DPD color match",
          "description": "Read the proper scale and timing."
        },
        {
          "label": "FAS-DPD drops",
          "description": "Count the drops and multiply by the correct factor."
        },
        {
          "label": "Bromine",
          "description": "Use the appropriate approved sanitizer test/scale."
        }
      ]
    },
    "photoReference": {
      "label": "See how Taylor color and drop-count kits differ",
      "url": "https://taylortechnologies.com/pages/technical-faqs"
    }
  },
  {
    "kicker": "pH",
    "title": "Read the color in good light.",
    "takeaway": "pH is a number on its own scale, not ppm.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Real Shipwrecked pool after service",
    "visual": "finish",
    "steps": [
      {
        "title": "Use a fresh sample",
        "text": "Fill the correct pH cell, add the specified pH reagent and mix as directed."
      },
      {
        "title": "Match carefully",
        "text": "Use good natural light without glare or colored shadows. Hold the comparator at eye level and follow the kit's viewing directions."
      },
      {
        "title": "Don't guess",
        "text": "If color exceeds the scale or is unclear, report the range/uncertainty and use the approved retest method. Do not dilute pH with tap water to try to get a number. High sanitizer can interfere with some pH tests."
      }
    ],
    "check": {
      "prompt": "The pH color is darker than the highest color on your kit. What do you do?",
      "choices": [
        "Record an exact number you guessed.",
        "Add tap water to the sample.",
        "Report it as above the range and follow the approved retest or leadership procedure."
      ],
      "correct": 2,
      "why": "The kit cannot show a precise value beyond its scale. Diluting pH can change the reading."
    },
    "diagram": {
      "kind": "steps",
      "title": "Read the pH test",
      "items": [
        {
          "label": "Prepare",
          "description": "Fresh sample and right reagent."
        },
        {
          "label": "Compare",
          "description": "Good light, correct viewing angle."
        },
        {
          "label": "Record",
          "description": "Actual value or range limit; no invented precision."
        }
      ]
    },
    "photoReference": {
      "label": "Manufacturer guidance on color tests and limits",
      "url": "https://taylortechnologies.com/blogs/news/how-and-when-to-use-dilutions-pool-spa-water-testing"
    }
  },
  {
    "kicker": "Alkalinity and calcium",
    "title": "Count the drops, not the color guess.",
    "takeaway": "TA and CH are often measured by counting drops to a final color change.",
    "photo": "/images/proof-pool-comparison-2.png",
    "photoAlt": "Real pool service comparison photo",
    "visual": "finish",
    "steps": [
      {
        "title": "Total alkalinity",
        "text": "Follow the kit's reagent order, sample amount and final color; count the drops specified for the calculation."
      },
      {
        "title": "Calcium hardness",
        "text": "Use a separate fresh sample and the correct CH reagents. Follow the kit's own color endpoint; it may be different from alkalinity."
      },
      {
        "title": "Do the math",
        "text": "Multiply by the factor for the exact kit and sample volume. Example only: 9 counted drops × 10 ppm = 90 ppm when the instructions specify 10 ppm per drop. Unsure of the endpoint? Retest."
      }
    ],
    "check": {
      "prompt": "Your kit says 10 ppm per drop. You count 9 drops to the endpoint. What do you record?",
      "choices": [
        "90 ppm.",
        "9 ppm.",
        "10 ppm."
      ],
      "correct": 0,
      "why": "Use the correct multiplier: 9 × 10 = 90 ppm in this example."
    },
    "diagram": {
      "kind": "steps",
      "title": "Drop-count routine",
      "items": [
        {
          "label": "Read",
          "description": "Correct test instructions."
        },
        {
          "label": "Count",
          "description": "Mix as directed, follow the endpoint."
        },
        {
          "label": "Multiply",
          "description": "Use the factor printed for that sample size."
        },
        {
          "label": "Record",
          "description": "Count and actual calculated result."
        }
      ]
    },
    "photoReference": {
      "label": "See a complete kit and its test methods",
      "url": "https://taylortechnologies.com/products/complete%E2%84%A2-kit-for-chlorine-ph-alkalinity-hardness-cya-salt-fas-dpd-high-range-75-oz-bottles"
    }
  },
  {
    "kicker": "Stabilizer, salt and temperature",
    "title": "Use the test that's meant for the number.",
    "takeaway": "Not every reading comes from the same tube.",
    "photo": "/images/pump-proof-photo.png",
    "photoAlt": "Real pool equipment and plumbing",
    "visual": "finish",
    "steps": [
      {
        "title": "CYA",
        "text": "Some manual kits use a cloudy-water black-dot test. Follow the exact mix/wait/view directions, then read the correct marked level when the dot disappears. Don't invent an off-scale value."
      },
      {
        "title": "Salt",
        "text": "Use the approved salt test method, scale and units if required. The salt cell display is useful evidence, but it isn't a replacement for required water testing."
      },
      {
        "title": "Water temperature",
        "text": "Take the actual water temperature with the approved tool as required. Cold samples can affect some reagent tests. Follow the kit's temperature guidance and ask leadership if a reliable reading is unavailable."
      }
    ],
    "check": {
      "prompt": "The CYA level appears higher than your tube can measure. What do you record?",
      "choices": [
        "Exactly 150 ppm without testing.",
        "Above the kit's range; use the approved method to verify or tell leadership.",
        "A normal CYA value."
      ],
      "correct": 1,
      "why": "Off-scale results must be reported honestly, not invented. Only use approved test-specific range extensions."
    },
    "diagram": {
      "kind": "parts",
      "title": "Different tests, different methods",
      "items": [
        {
          "label": "CYA",
          "description": "Cloudiness/black-dot or the approved kit method."
        },
        {
          "label": "Salt",
          "description": "Approved manual method and correct units."
        },
        {
          "label": "Temperature",
          "description": "Actual measured temperature."
        }
      ]
    },
    "photoReference": {
      "label": "Manufacturer's CYA and testing-range guidance",
      "url": "https://taylortechnologies.com/blogs/news/how-and-when-to-use-dilutions-pool-spa-water-testing"
    }
  },
  {
    "kicker": "Unexpected results",
    "title": "A strange reading deserves a second look.",
    "takeaway": "Don't add chemicals based on a number you can't trust.",
    "photo": "/images/services/algae-removal.png",
    "photoAlt": "Pool algae removal service photo",
    "visual": "finish",
    "steps": [
      {
        "title": "Check your work",
        "text": "Use a fresh sample, correct kit, fresh reagent, exact volume and proper timing. Check whether the result is inside the test's range."
      },
      {
        "title": "Watch for bleach-out",
        "text": "Some DPD color tests can look falsely low or clear at very high chlorine. If the color flashes and disappears or results seem wrong, treat them as uncertain; follow the approved high-range test or contact leadership."
      },
      {
        "title": "Unsafe or uncertain water",
        "text": "Warn against swimming and follow the closure/notification procedure. Notify leadership and the responsible operator promptly. Don't guess a dose, clear use or mark the pool safe."
      }
    ],
    "check": {
      "prompt": "The DPD test turns pink briefly, then goes clear. What now?",
      "choices": [
        "Assume zero chlorine and immediately add a large dose.",
        "Record a normal number.",
        "Treat it as uncertain; use the approved retest and tell leadership if unsafe or unverified."
      ],
      "correct": 2,
      "why": "Very high chlorine can bleach some DPD tests. A clear result is not always zero."
    },
    "diagram": {
      "kind": "steps",
      "title": "When a reading looks wrong",
      "items": [
        {
          "label": "Pause",
          "description": "Don't guess a treatment."
        },
        {
          "label": "Retest",
          "description": "Fresh sample and correct method/range."
        },
        {
          "label": "Protect and report",
          "description": "Unsafe or uncertain water: warn, notify, follow closure procedure."
        }
      ]
    },
    "photoReference": {
      "label": "CDC explains false-low DPD results",
      "url": "https://www.cdc.gov/healthy-swimming/about/home-pool-and-hot-tub-water-treatment-and-testing.html"
    }
  },
  {
    "kicker": "Test kit photo",
    "title": "Take a photo that actually shows the test.",
    "takeaway": "A test-kit picture is required at every service visit.",
    "photo": "/images/services/weekly-services-detail.png",
    "photoAlt": "Real pool cleaning service photo",
    "visual": "finish",
    "steps": [
      {
        "title": "Capture today's result",
        "text": "Take the photo at the time of the actual test, before discarding the test samples. Include the matching comparator/scale or test tube and clear result, as the test allows."
      },
      {
        "title": "Make it readable",
        "text": "Use good light, no glare or filters, focus on markings and colors, and check the image before moving on. Pool and spa samples must not get mixed up."
      },
      {
        "title": "Know the limit",
        "text": "A drop-count endpoint image does not prove the counted drops or calculated ppm. Record counts/results separately. Never substitute an old photo, edit a reading or stage evidence."
      }
    ],
    "check": {
      "prompt": "Your test photo is blurry and the result cannot be read. What should you do?",
      "choices": [
        "Take a clear photo of the genuine test result while it is still valid, or repeat the actual test if needed.",
        "Use last week's photo.",
        "Adjust the image color to make the result look right."
      ],
      "correct": 0,
      "why": "Evidence must be from today's actual test and readable. Do not fabricate a result or reuse photos."
    },
    "diagram": {
      "kind": "steps",
      "title": "Check your photo",
      "items": [
        {
          "label": "Today",
          "description": "Actual current test."
        },
        {
          "label": "Clear",
          "description": "Readable scale or tube, good light."
        },
        {
          "label": "Correct account",
          "description": "Keep pool and spa separately identified."
        }
      ]
    }
  },
  {
    "kicker": "Report and finish",
    "title": "If you tested it, write it down.",
    "takeaway": "The Skimmer report should match what really happened.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Real Shipwrecked pool after service",
    "visual": "finish",
    "steps": [
      {
        "title": "Enter readings",
        "text": "Record actual measured values in the right fields and units for the correct pool or spa. Label before/after readings when required; note out-of-range or unverified readings instead of guessing."
      },
      {
        "title": "Enter treatments and proof",
        "text": "Record the actual product and amount used, test photo, and any follow-up readings or exceptions. Complete the required on-site commercial log and photograph it when required; include date/time and actual readings."
      },
      {
        "title": "Review before leaving",
        "text": "Check numbers, photos, pool/spa identity and notes. Report unsafe or missing readings promptly to leadership. Rinse and store kit as directed; never return test solutions to the pool."
      }
    ],
    "check": {
      "prompt": "You couldn't verify a required reading before leaving. What goes in Skimmer?",
      "choices": [
        "Copy last week's result.",
        "Record the actual observed result, explain the exception and who you notified.",
        "Enter a safe-looking number."
      ],
      "correct": 1,
      "why": "A truthful exception is better than a made-up measurement. Don't mark the visit's chemical test complete if it wasn't verified."
    },
    "diagram": {
      "kind": "steps",
      "title": "Final report check",
      "items": [
        {
          "label": "Readings",
          "description": "Correct pool/spa, value and unit."
        },
        {
          "label": "Treatments",
          "description": "Actual product and amount."
        },
        {
          "label": "Evidence",
          "description": "Current test photo and required log photo."
        },
        {
          "label": "Exceptions",
          "description": "Report uncertainty, missing work and notification."
        }
      ]
    }
  }
];

export const chapterTwelveQuestions = [
  {
    "id": "c12-demo-1",
    "text": "What do you check on a reagent bottle before use?",
    "options": [
      "Truck mileage",
      "Correct reagent and expiration date",
      "Pool gate color",
      "Only its cap color"
    ],
    "correct": "Correct reagent and expiration date",
    "seconds": 15
  },
  {
    "id": "c12-demo-2",
    "text": "Which location gives a better typical pool sample?",
    "options": [
      "Below the surface away from return jets",
      "Right at the return jet",
      "Only the surface",
      "Inside the skimmer basket"
    ],
    "correct": "Below the surface away from return jets",
    "seconds": 15
  },
  {
    "id": "c12-demo-3",
    "text": "What does the exact fill line help ensure?",
    "options": [
      "The pool depth",
      "The pump speed",
      "Correct sample volume",
      "The route order"
    ],
    "correct": "Correct sample volume",
    "seconds": 15
  },
  {
    "id": "c12-demo-4",
    "text": "A kit specifies 0.5 ppm per drop. Eight drops equal what?",
    "options": [
      "8 ppm",
      "0.5 ppm",
      "16 ppm",
      "4 ppm"
    ],
    "correct": "4 ppm",
    "seconds": 15
  },
  {
    "id": "c12-demo-5",
    "text": "How should you read a color comparator?",
    "options": [
      "At eye level in suitable natural light, per the kit directions",
      "In a tinted shadow",
      "With a photo filter",
      "After it sits all day"
    ],
    "correct": "At eye level in suitable natural light, per the kit directions",
    "seconds": 15
  },
  {
    "id": "c12-demo-6",
    "text": "A drop test specifies 10 ppm per drop. Twelve drops equal what?",
    "options": [
      "12 ppm",
      "120 ppm",
      "22 ppm",
      "10 ppm"
    ],
    "correct": "120 ppm",
    "seconds": 15
  },
  {
    "id": "c12-demo-7",
    "text": "A CYA test exceeds its marked range. What should you do?",
    "options": [
      "Guess an exact value",
      "Round to normal",
      "Record the limit and use the approved verification method",
      "Copy a previous result"
    ],
    "correct": "Record the limit and use the approved verification method",
    "seconds": 15
  },
  {
    "id": "c12-demo-8",
    "text": "A DPD color test appears briefly pink, then clear. What is the safest next action?",
    "options": [
      "Assume no sanitizer and dose immediately",
      "Mark it safe",
      "Skip the report",
      "Treat the reading as uncertain, verify by approved method and notify if unresolved"
    ],
    "correct": "Treat the reading as uncertain, verify by approved method and notify if unresolved",
    "seconds": 20
  },
  {
    "id": "c12-demo-9",
    "text": "What makes a test-kit photo acceptable?",
    "options": [
      "Today's genuine readable test; correct pool or spa",
      "An old picture with a good color",
      "A photo of the calendar",
      "An edited result"
    ],
    "correct": "Today's genuine readable test; correct pool or spa",
    "seconds": 15
  },
  {
    "id": "c12-demo-10",
    "text": "What should you do if an important sanitizer reading cannot be verified?",
    "options": [
      "Record last week's number",
      "Warn against use, follow closure procedure and notify leadership/operator",
      "Guess the dose",
      "Clear the pool for swimming"
    ],
    "correct": "Warn against use, follow closure procedure and notify leadership/operator",
    "seconds": 20
  }
];
