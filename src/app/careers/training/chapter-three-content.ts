import type { LessonCard } from "./chapter-one-lesson";

// Public practice examples; official randomized certification bank is kept private.
export const chapterThreeCards: LessonCard[] = [
  {
    "kicker": "Start the day ready",
    "title": "Show up ready to work.",
    "takeaway": "A great route starts before the first pool.",
    "photo": "/images/careers/why-join-pool-photo.png",
    "photoAlt": "Outdoor swimming pool",
    "visual": "promise",
    "steps": [
      {
        "title": "Ready on time",
        "text": "Arrive at your assigned start time, dressed for work. Have water, your phone, and required safety gear."
      },
      {
        "title": "Check in",
        "text": "Make sure you can open Skimmer and see your assigned route. Record work and training time as instructed."
      },
      {
        "title": "Know your role",
        "text": "If you're new, work with your assigned trainer. Only do tasks you've been cleared to do."
      }
    ],
    "check": {
      "prompt": "Your route app won't open before you leave. What do you do?",
      "choices": [
        "Drive to the first pool and guess the instructions.",
        "Tell leadership and get access sorted out before the route.",
        "Use another employee's account."
      ],
      "correct": 1,
      "why": "You need your own access and the correct route notes before you start."
    }
  },
  {
    "kicker": "Check the truck",
    "title": "Take two minutes to check.",
    "takeaway": "Catch a problem before it costs you half a day.",
    "photo": "/images/services/pump-proof-photo.png",
    "photoAlt": "Pool pump and related equipment",
    "visual": "finish",
    "steps": [
      {
        "title": "Walk around",
        "text": "Check tires, mirrors, windshield, damage and warning lights. Check fuel, mileage, keys and fuel card."
      },
      {
        "title": "Approved driver only",
        "text": "Only drive if leadership has approved you and confirmed insurance requirements. Keep receipts for authorized fuel purchases."
      },
      {
        "title": "If anything is wrong",
        "text": "Tell leadership about damage or warning lights. Don't drive an unsafe vehicle."
      }
    ],
    "check": {
      "prompt": "You find a new warning light before leaving. What is your next move?",
      "choices": [
        "Ignore it until the truck stops.",
        "Drive faster so you can get back sooner.",
        "Report the warning to leadership and don't drive if the truck is unsafe."
      ],
      "correct": 2,
      "why": "A vehicle problem is much easier to handle before leaving. Tell leadership and only drive when it's safe and authorized."
    }
  },
  {
    "kicker": "Load once, work smarter",
    "title": "Give everything a home.",
    "takeaway": "Time spent digging through the truck adds up at every stop.",
    "photo": "/images/services/weekly-services-detail.png",
    "photoAlt": "Pool cleaning net in the water",
    "visual": "report",
    "steps": [
      {
        "title": "Check your tools",
        "text": "Make sure you have the needed net, brush, vacuum/Riptide, test kit and supplies for today's stops."
      },
      {
        "title": "Keep gear easy to reach",
        "text": "Put equipment in its assigned spot. Keep protective gear and first aid supplies ready. Check that you have access to product safety instructions."
      },
      {
        "title": "Check your chemicals",
        "text": "Have the right approved products for the route. Keep them labeled, correctly closed, upright, separated and secured. Never use an unknown product."
      }
    ],
    "check": {
      "prompt": "You can't find the test kit before leaving. What's the right move?",
      "choices": [
        "Tell leadership and get the required kit before servicing pools.",
        "Use last week's readings.",
        "Leave it out of every report."
      ],
      "correct": 0,
      "why": "Having the correct tools before leaving prevents incomplete work and callbacks."
    }
  },
  {
    "kicker": "Look ahead",
    "title": "Know today's route.",
    "takeaway": "Read the notes before you drive, not while you're at the gate.",
    "photo": "/images/proof-pool-comparison-2.png",
    "photoAlt": "Residential pool and deck",
    "visual": "schedule",
    "steps": [
      {
        "title": "Review the stops",
        "text": "Check the assigned order, service types, customer notes and any special tasks or access instructions."
      },
      {
        "title": "Plan for exceptions",
        "text": "Look for weather, gate, pet or equipment notes. Ask leadership about unclear work or missing instructions."
      },
      {
        "title": "Stick to the plan",
        "text": "Follow your assigned route. Don't reorder, skip, add or promise visits without leadership approval."
      }
    ],
    "check": {
      "prompt": "A stop has a note you don't understand. When should you ask?",
      "choices": [
        "After you've guessed at the task.",
        "Before doing the work, preferably before leaving for the route.",
        "Only if the customer complains."
      ],
      "correct": 1,
      "why": "Reading the notes and asking early prevents wasted trips and wrong service."
    }
  },
  {
    "kicker": "Between stops",
    "title": "Drive safely. Arrive prepared.",
    "takeaway": "The next pool starts with a safe trip and the right account.",
    "photo": "/images/difference-trusted-neighbors.jpg",
    "photoAlt": "Residential swimming pool",
    "visual": "secure",
    "steps": [
      {
        "title": "Close and secure",
        "text": "Check lids and put tools back in place before moving the truck. Nothing should be loose or leaking."
      },
      {
        "title": "Drive only",
        "text": "Don't text, enter reports or change route settings while driving. Pull over somewhere safe first."
      },
      {
        "title": "Open the right stop",
        "text": "Park safely, confirm the address and customer in Skimmer, read the access notes, and check the property before entering."
      }
    ],
    "check": {
      "prompt": "A message from leadership comes in while you're driving. What should you do?",
      "choices": [
        "Read and reply while driving.",
        "Hold your phone low so nobody sees it.",
        "Wait until you're safely parked before reading or replying."
      ],
      "correct": 2,
      "why": "Driving is the only task to do while the truck is moving."
    }
  },
  {
    "kicker": "Keep the same rhythm",
    "title": "One pool at a time.",
    "takeaway": "Finish the actual work and proof at this pool before moving on.",
    "photo": "/images/poolskimmer.png",
    "photoAlt": "Pool-skimming equipment",
    "visual": "visit",
    "steps": [
      {
        "title": "Arrive",
        "text": "Start the correct Skimmer stop, read notes and take your required before photos."
      },
      {
        "title": "Clean & check",
        "text": "Do each applicable task within your training: pool, baskets, robots, water test, chemical care and equipment checks."
      },
      {
        "title": "Double-check",
        "text": "Look over the finished pool, equipment, tools and perimeter."
      },
      {
        "title": "Report",
        "text": "Take required after photos and record actual work, readings, doses and any exceptions."
      }
    ],
    "check": {
      "prompt": "You're ready to drive, but the current report is missing a required photo. What now?",
      "choices": [
        "Get the missing proof if safe before leaving, or document and report the exception to leadership.",
        "Use a photo from a different pool.",
        "Leave and mark the task done."
      ],
      "correct": 0,
      "why": "Close each stop with real evidence. Don't let incomplete work follow you to the next property."
    }
  },
  {
    "kicker": "When plans change",
    "title": "Speak up before you're late.",
    "takeaway": "A busy route is never a reason to take shortcuts.",
    "photo": "/images/proof-pool-comparison-2.png",
    "photoAlt": "Before-and-after photos of a swimming pool",
    "visual": "escalate",
    "steps": [
      {
        "title": "Running behind?",
        "text": "Tell leadership early which stop you're on, what's causing the delay and your best estimate of the remaining time."
      },
      {
        "title": "Blocked or unsafe?",
        "text": "Follow Chapter 2. Don't force access, improvise unsafe repairs or mark unfinished work complete."
      },
      {
        "title": "Wait for the plan",
        "text": "Leadership may change the route or approve a skipped stop. Record what actually happened and why."
      }
    ],
    "check": {
      "prompt": "You are behind because a pool took longer than planned. Which action is right?",
      "choices": [
        "Tell leadership early and keep doing safe, complete work.",
        "Skip baskets to save time.",
        "Choose a stop to skip without telling anyone."
      ],
      "correct": 0,
      "why": "Leadership can adjust the schedule. You are responsible for safe, complete, honest work."
    }
  },
  {
    "kicker": "Before you pull away",
    "title": "Look back before you leave.",
    "takeaway": "One final look can prevent a return trip.",
    "photo": "/images/services/weekly-services-detail.png",
    "photoAlt": "Pool cleaning net and water",
    "visual": "finish",
    "steps": [
      {
        "title": "Check the pool",
        "text": "Make sure your required cleaning, basket, robot and water-care tasks are completed or correctly reported as exceptions."
      },
      {
        "title": "Check the property",
        "text": "Restore equipment to its authorized state, gather tools and secure gates/fences as required."
      },
      {
        "title": "Check the report",
        "text": "Use same-angle before/after photos when possible. Confirm the final pool photo, test proof, required readings and task photos. Don't guess."
      }
    ],
    "check": {
      "prompt": "Your route shows the visit is done, but the gate isn't secured. What should you do?",
      "choices": [
        "Leave because Skimmer says done.",
        "Try to secure it safely; document and tell leadership if it cannot be secured.",
        "Mark it closed without checking."
      ],
      "correct": 1,
      "why": "The visit isn't done just because the app says so. Make sure the property is safe and report any exception."
    }
  },
  {
    "kicker": "Finish the day right",
    "title": "Leave the truck ready.",
    "takeaway": "Set up tomorrow's route before you clock out.",
    "photo": "/images/services/weekly-services-detail.png",
    "photoAlt": "Pool cleaning equipment in water",
    "visual": "report",
    "steps": [
      {
        "title": "Put everything back",
        "text": "Return tools to their assigned places. Remove trash, check for missing or damaged equipment and secure chemicals."
      },
      {
        "title": "Report the handoff",
        "text": "Record ending mileage and fuel, new damage, warning lights, leaks, missing supplies and unresolved stops as instructed."
      },
      {
        "title": "Finish your time",
        "text": "Tell leadership what needs attention tomorrow. Complete required notes and time records before clocking out."
      }
    ],
    "check": {
      "prompt": "You're done with your last pool and notice a missing tool. What's next?",
      "choices": [
        "Leave without mentioning it.",
        "Wait until the next technician needs it.",
        "Tell leadership and document the missing item during the end-of-day handoff."
      ],
      "correct": 2,
      "why": "A clean, stocked truck and a clear handoff help the next route start on time."
    }
  }
];

export const chapterThreeQuestions = [
  {
    "id": "c3-demo-1",
    "text": "Before you drive, you find the truck has a damaged tire. What's right?",
    "options": [
      "Tell leadership and don't drive if unsafe.",
      "Drive slowly on it without telling anyone.",
      "Move to the next stop.",
      "Wait until the route ends."
    ],
    "correct": "Tell leadership and don't drive if unsafe.",
    "seconds": 15
  },
  {
    "id": "c3-demo-2",
    "text": "You forgot your test kit. What do you do?",
    "options": [
      "Get the required kit before servicing pools.",
      "Copy last week's test numbers.",
      "Estimate from water color.",
      "Skip the chemical test."
    ],
    "correct": "Get the required kit before servicing pools.",
    "seconds": 15
  },
  {
    "id": "c3-demo-3",
    "text": "What should you check before entering a property?",
    "options": [
      "The correct Skimmer stop and access notes.",
      "Just the pool's size.",
      "Only the time on your phone.",
      "Whether your next stop is nearby."
    ],
    "correct": "The correct Skimmer stop and access notes.",
    "seconds": 15
  },
  {
    "id": "c3-demo-4",
    "text": "You get a text while driving. What do you do?",
    "options": [
      "Wait until safely parked to read or reply.",
      "Answer it while moving.",
      "Ask a customer to reply.",
      "Read it at a stop sign."
    ],
    "correct": "Wait until safely parked to read or reply.",
    "seconds": 15
  },
  {
    "id": "c3-demo-5",
    "text": "A stop takes longer than expected. What should you do?",
    "options": [
      "Tell leadership early and keep work safe and complete.",
      "Skip the pump basket.",
      "Falsely mark tasks done.",
      "Skip another stop without approval."
    ],
    "correct": "Tell leadership early and keep work safe and complete.",
    "seconds": 15
  },
  {
    "id": "c3-demo-6",
    "text": "You missed a required photo and haven't left the property. What now?",
    "options": [
      "Get the actual proof safely or report the exception.",
      "Upload another customer's photo.",
      "Check the box with no proof.",
      "Guess what the photo would show."
    ],
    "correct": "Get the actual proof safely or report the exception.",
    "seconds": 20
  },
  {
    "id": "c3-demo-7",
    "text": "A chemical container isn't secured before you leave. What's right?",
    "options": [
      "Correctly close and secure it before driving.",
      "Leave it open so it's faster next time.",
      "Put it loose in the cab.",
      "Ignore it."
    ],
    "correct": "Correctly close and secure it before driving.",
    "seconds": 15
  },
  {
    "id": "c3-demo-8",
    "text": "At the end of the route, you spot a broken cleaning tool. What do you do?",
    "options": [
      "Report it and finish the truck handoff.",
      "Hide it under the other tools.",
      "Leave it for tomorrow with no note.",
      "Mark all equipment ready."
    ],
    "correct": "Report it and finish the truck handoff.",
    "seconds": 15
  }
];
