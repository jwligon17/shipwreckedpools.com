import type { LessonCard } from "./chapter-one-lesson";

// Employee-facing safety practice preview; formal procedures and certification require leadership approval.
export const chapterTwoCards: LessonCard[] = [
  {
    "kicker": "Safety comes first",
    "title": "If it isn't safe, stop.",
    "takeaway": "You never have to risk getting hurt to finish a pool.",
    "photo": "/images/difference-customer-service.jpg",
    "photoAlt": "Pool net skimming water",
    "visual": "promise",
    "steps": [
      {
        "title": "Dress for the job",
        "text": "Wear suitable closed-toe, slip-resistant shoes from day one. Company shoes are provided after a month. Sunglasses help with glare, not chemical splashes."
      },
      {
        "title": "Get the right gear",
        "text": "Keep splash goggles and the right gloves within reach. Put them on before chemical work. Follow the label for any extra gear. If you're missing gear, tell leadership."
      },
      {
        "title": "Speak up",
        "text": "Stop unsafe work. Tell leadership as soon as you're safe. You won't be penalized for stopping unsafe work in good faith."
      }
    ],
    "check": {
      "prompt": "You forgot your chemical splash goggles. Can you use regular sunglasses instead?",
      "choices": [
        "Yes, any glasses are good enough.",
        "No. Get the right safety gear before handling chemicals.",
        "Yes, if you are careful."
      ],
      "correct": 1,
      "why": "Sunglasses don't protect against chemical splashes. Stop and get the proper gear."
    }
  },
  {
    "kicker": "Keep chemicals apart",
    "title": "Never mix chemicals.",
    "takeaway": "Mixing pool chemicals can release dangerous gas, heat or cause a fire.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Pool water and pool floor",
    "visual": "escalate",
    "steps": [
      {
        "title": "Read the label",
        "text": "Know what the product is, how to use it and what safety gear it requires. If you aren't sure, ask leadership."
      },
      {
        "title": "One at a time",
        "text": "Open and use one product at a time. Never mix different pool chemicals, even different kinds of chlorine."
      },
      {
        "title": "Protect yourself",
        "text": "Wear the required goggles and gloves when measuring, diluting or adding chemicals. Avoid breathing dust or fumes."
      }
    ],
    "check": {
      "prompt": "Two different chlorine products are left over. Can you combine them?",
      "choices": [
        "Yes, because both are chlorine.",
        "Yes, if you add water.",
        "No. Keep chemicals separate."
      ],
      "correct": 2,
      "why": "Even different chlorine products may react dangerously. Keep every chemical separate."
    }
  },
  {
    "kicker": "Buckets and transport",
    "title": "Use the label. Close the lids.",
    "takeaway": "Only dilute a product if its label says to. Keep chemicals separate before, during and after the visit.",
    "photo": "/images/services/weekly-services-detail.png",
    "photoAlt": "Pool net working beside a pool",
    "visual": "report",
    "steps": [
      {
        "title": "Dilute only if directed",
        "text": "If the label says to pre-dilute, use a clean, dedicated, compatible bucket and approved mixing tool. Add the chemical to water; never pour water onto the chemical."
      },
      {
        "title": "Keep tools clean",
        "text": "Don't stir with your pool brush or reuse a bucket with chemical residue. Use dedicated tools as directed by the product label."
      },
      {
        "title": "Before you drive",
        "text": "Close each container correctly between stops, as directed by its label. Keep containers upright, secured and separated, following their labels."
      }
    ],
    "check": {
      "prompt": "You're ready to drive to the next pool. A chemical container is open. What now?",
      "choices": [
        "Close and secure the container before driving.",
        "Leave it open for the next pool.",
        "Put it next to an open container of a different chemical."
      ],
      "correct": 0,
      "why": "Close and secure every product before moving the truck so chemicals cannot spill or blow out."
    }
  },
  {
    "kicker": "Electricity",
    "title": "Don't touch electrical parts.",
    "takeaway": "You may only use the approved pump breaker at locations where you've been trained to do so.",
    "photo": "/images/pump-proof-photo.png",
    "photoAlt": "Pool pump and motor next to filter plumbing",
    "visual": "escalate",
    "steps": [
      {
        "title": "Approved switches only",
        "text": "Use only the specific breaker that leadership has shown you at that property. Only use an intact, dry, safe control."
      },
      {
        "title": "Never repair electrical parts",
        "text": "No wiring, opening electrical covers, resetting tripped breakers or touching live parts."
      },
      {
        "title": "Something wrong?",
        "text": "Keep clear of damaged, wet or sparking equipment. Stop and contact leadership. Never reach into a powered pump."
      }
    ],
    "check": {
      "prompt": "A pump breaker trips and you don't know why. What should you do?",
      "choices": [
        "Keep turning it on until it stays on.",
        "Stop and contact leadership. Don't reset it.",
        "Open the electrical cover and look for loose wires."
      ],
      "correct": 1,
      "why": "You can use only approved breakers for normal switching. A tripped breaker or electrical fault is for qualified help."
    }
  },
  {
    "kicker": "Pumps and filters",
    "title": "Know which jobs are yours.",
    "takeaway": "Routine pool cleaning is different from repairing equipment.",
    "photo": "/images/services/pump-proof-photo.png",
    "photoAlt": "Pool pump housing, motor and connected filter tank",
    "visual": "finish",
    "steps": [
      {
        "title": "You're allowed, once trained",
        "text": "Release trapped filter air, clean pump pod baskets, backwash and rinse sand filters, backwash DE filters and recharge DE through the skimmer."
      },
      {
        "title": "Follow the equipment procedure",
        "text": "Use the exact model's approved steps and protective gear. Before opening a pump basket, shut down, isolate power, prevent restart and confirm pressure is gone. Turn the pump off before changing filter valve positions."
      },
      {
        "title": "Not your job",
        "text": "No other pump or filter work: no impeller repairs, motor repairs, opening filter tanks or taking equipment apart. Contact leadership."
      },
      {
        "title": "Unsure or unsafe?",
        "text": "Don't guess. Stop and ask leadership. Only trained, authorized employees may do tasks requiring energy isolation."
      }
    ],
    "check": {
      "prompt": "You hear a pump humming but it isn't moving water. What should you do?",
      "choices": [
        "Reach in to get the impeller moving.",
        "Take the motor apart.",
        "Stop and report the problem to leadership."
      ],
      "correct": 2,
      "why": "Pump repair isn't a routine cleaner task. Don't touch moving or powered parts, or open equipment under pressure."
    }
  },
  {
    "kicker": "Weather",
    "title": "Know when to call it.",
    "takeaway": "Ice on the ground or lightning within 10 miles means stop cleaning.",
    "photo": "/images/proof-pool-comparison-2.png",
    "photoAlt": "Outdoor swimming pool and surrounding deck",
    "visual": "schedule",
    "steps": [
      {
        "title": "Ice or lightning",
        "text": "Stop for active ice or lightning within 10 miles. If you hear thunder or a storm threatens, get inside a safe building or enclosed hard-topped vehicle."
      },
      {
        "title": "Wait before returning",
        "text": "Tell leadership. Wait at least 30 minutes after the last thunder or lightning and until the area is safe before going back out."
      },
      {
        "title": "Keep cool",
        "text": "Take water and shade breaks in the heat. If you feel dizzy, sick or faint, stop and cool down. Confusion or collapse is an emergency: call 911."
      }
    ],
    "check": {
      "prompt": "Weather shows lightning 8 miles from your pool. It's not raining. What now?",
      "choices": [
        "Finish because the sky is clear.",
        "Stop, get to safe shelter and tell leadership.",
        "Finish just the baskets."
      ],
      "correct": 1,
      "why": "Lightning can strike even when it isn't raining. Get to safe shelter and wait for safe conditions."
    }
  },
  {
    "kicker": "Pets",
    "title": "Don't risk a dog bite.",
    "takeaway": "If a loose dog makes you feel unsafe, don't enter the yard.",
    "photo": "/images/proof-pool-comparison-2.png",
    "photoAlt": "Backyard pool with a fence",
    "visual": "secure",
    "steps": [
      {
        "title": "Stay outside",
        "text": "Don't approach an unsafe dog or go through the gate."
      },
      {
        "title": "Ask the homeowner",
        "text": "If you can safely reach the front door, kindly knock and ask the owner to secure the dog."
      },
      {
        "title": "No answer?",
        "text": "Contact leadership from a safe spot. If the pet can't be secured, leadership will decide whether to skip the visit. Record why."
      }
    ],
    "check": {
      "prompt": "A loose dog is barking at the gate and the homeowner doesn't answer. What do you do?",
      "choices": [
        "Enter quickly and hope the dog moves away.",
        "Stay outside and try to move the dog yourself.",
        "Stay safe, tell leadership and wait for the decision."
      ],
      "correct": 2,
      "why": "Don't enter an unsafe yard. Leadership can arrange to skip the stop."
    }
  },
  {
    "kicker": "Gates and fences",
    "title": "Spot damage when you arrive.",
    "takeaway": "Make sure the pool area is left as secure as it safely can be.",
    "photo": "/images/proof-pool-comparison-2.png",
    "photoAlt": "Backyard pool with fencing behind the deck",
    "visual": "secure",
    "steps": [
      {
        "title": "Check on arrival",
        "text": "Note any broken gate, fence or lock in your report as soon as you arrive. Take a clear photo if safe."
      },
      {
        "title": "Close it safely",
        "text": "Make a reasonable, safe attempt to close or secure the gate. Never force a broken lock or make an unsafe repair."
      },
      {
        "title": "Tell leadership",
        "text": "Report damage that may be new so leadership can notify the owner. If it's already known, make sure it is in the customer's profile. Tell leadership if it cannot be secured."
      }
    ],
    "check": {
      "prompt": "A gate latch is already broken when you arrive. What's the right move?",
      "choices": [
        "Note and photograph it when safe, try to secure it safely, and tell leadership.",
        "Ignore it because you didn't break it.",
        "Force the latch shut."
      ],
      "correct": 0,
      "why": "Record the original condition and protect the pool area. Leadership can check whether it is new damage."
    }
  },
  {
    "kicker": "Swimmers",
    "title": "Let people enjoy the pool safely.",
    "takeaway": "Everyone needs to be out of the water while you clean.",
    "photo": "/images/difference-trusted-neighbors.jpg",
    "photoAlt": "Family enjoying a swimming pool",
    "visual": "promise",
    "steps": [
      {
        "title": "Ask kindly",
        "text": "Let swimmers know you need everyone out of the pool while you work."
      },
      {
        "title": "Wait until it's empty",
        "text": "Don't clean or add chemicals with swimmers in the water. Follow label instructions and property rules before letting people back in."
      },
      {
        "title": "If they say no",
        "text": "Skip the cleaning stop, tell leadership and note why. Never argue or try to force anyone out."
      }
    ],
    "check": {
      "prompt": "Swimmers refuse to get out of the pool. What do you do?",
      "choices": [
        "Clean around them.",
        "Skip the stop, tell leadership and note why.",
        "Add chemicals while they swim."
      ],
      "correct": 1,
      "why": "Be polite, but don't clean or add chemicals while people are in the water. Report the skipped stop."
    }
  },
  {
    "kicker": "Chemical exposure",
    "title": "Don't wait. Rinse right away.",
    "takeaway": "If a chemical gets on you, stop work and get first aid immediately.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Outdoor blue pool water and deck",
    "visual": "escalate",
    "steps": [
      {
        "title": "Get away from the chemical",
        "text": "Move to a safe spot. If you breathed in fumes, get fresh air. For skin or eye splashes, immediately rinse with plenty of clean running water. Remove contaminated clothing if safe. Don't just wipe it off."
      },
      {
        "title": "Follow first aid directions",
        "text": "Follow the product label and safety sheet. For skin, rinse for at least 15 minutes. For eyes, rinse for at least 15–20 minutes. Follow Poison Control and product-specific directions. Don't use pool water or try to neutralize chemicals."
      },
      {
        "title": "Get quick expert advice",
        "text": "Call Poison Control at 1-800-222-1222 for advice on the product, what care you need and when it is safe to resume work. For serious symptoms, call 911. Tell leadership once safe."
      }
    ],
    "check": {
      "prompt": "Pool acid splashes on your hand. What is the first thing to do?",
      "choices": [
        "Wipe it off and finish the pool.",
        "Wait for leadership to reply.",
        "Stop work and immediately rinse with clean running water."
      ],
      "correct": 2,
      "why": "Quick first aid matters. Follow the label, get Poison Control guidance, and seek emergency help for serious symptoms."
    }
  },
  {
    "kicker": "Injuries and emergencies",
    "title": "Get the right help.",
    "takeaway": "Pause the task, get the right help and tell leadership. Not every injury means your route is over.",
    "photo": "/images/difference-customer-service.jpg",
    "photoAlt": "Pool cleaning net by the pool edge",
    "visual": "escalate",
    "steps": [
      {
        "title": "Emergency — call 911",
        "text": "Trouble breathing, collapse, seizure, severe bleeding, serious burns, confusion or a serious electrical injury: get emergency help now. Never wait for permission."
      },
      {
        "title": "Not sure or chemical exposure?",
        "text": "Pause the task and start first aid. Call Poison Control for chemical contact or a medical professional for other uncertain injuries. Follow their advice on care and when it's safe to return to work."
      },
      {
        "title": "Small cuts and scrapes",
        "text": "Use basic first aid. Tell leadership. You can continue safe work if first aid is complete and you're well enough; get medical advice if symptoms worsen, don't improve or you're unsure."
      },
      {
        "title": "Report what happened",
        "text": "When safe, tell leadership where and when, what happened, what product was involved, first aid and any medical advice. Follow safe instructions. No one is punished for reporting or seeking needed care."
      }
    ],
    "check": {
      "prompt": "A coworker is having trouble breathing after chemical fumes. What do you do?",
      "choices": [
        "Get to safety and call 911 immediately.",
        "Wait for leadership before getting help.",
        "Tell them to finish the visit."
      ],
      "correct": 0,
      "why": "Trouble breathing can be a serious emergency. Get help immediately; don't wait for company approval."
    }
  }
];

export const chapterTwoQuestions = [
  {
    "id": "c2-demo-1",
    "text": "You're about to add chemicals and only have sunglasses. What do you do?",
    "options": [
      "Stop and get the required safety gear.",
      "Use sunglasses and pour slowly.",
      "Skip the protective gear.",
      "Ask a customer to do it."
    ],
    "correct": "Stop and get the required safety gear.",
    "seconds": 15
  },
  {
    "id": "c2-demo-2",
    "text": "When should you pre-dilute a pool chemical?",
    "options": [
      "Only when its label directs it.",
      "Always, no matter the chemical.",
      "Whenever you have a pool brush.",
      "When mixing two different products."
    ],
    "correct": "Only when its label directs it.",
    "seconds": 15
  },
  {
    "id": "c2-demo-3",
    "text": "A pump is humming but won't move water. What is a cleaner allowed to do?",
    "options": [
      "Stop and report it to leadership.",
      "Reach in to free the impeller.",
      "Remove the motor.",
      "Open the wiring cover."
    ],
    "correct": "Stop and report it to leadership.",
    "seconds": 15
  },
  {
    "id": "c2-demo-4",
    "text": "Lightning is 9 miles away. What should you do?",
    "options": [
      "Stop and get to safe shelter.",
      "Clean only the shallow end.",
      "Work until rain starts.",
      "Finish the stop first."
    ],
    "correct": "Stop and get to safe shelter.",
    "seconds": 15
  },
  {
    "id": "c2-demo-5",
    "text": "A homeowner won't ask their swimmers to leave the water. What now?",
    "options": [
      "Skip the cleaning stop and report why.",
      "Clean around them.",
      "Add chemicals while they swim.",
      "Argue until they leave."
    ],
    "correct": "Skip the cleaning stop and report why.",
    "seconds": 15
  },
  {
    "id": "c2-demo-6",
    "text": "You get a chemical splash on your skin. What do you do first?",
    "options": [
      "Stop and immediately rinse with clean running water.",
      "Wipe it with a towel and finish.",
      "Wait until you get to the next stop.",
      "Wait for leadership to reply before rinsing."
    ],
    "correct": "Stop and immediately rinse with clean running water.",
    "seconds": 20
  },
  {
    "id": "c2-demo-7",
    "text": "Someone collapses after breathing chemical fumes. What should you do?",
    "options": [
      "Get to safety and call 911 now.",
      "Ask leadership for permission first.",
      "Drive them to another pool.",
      "Wait to see if they recover."
    ],
    "correct": "Get to safety and call 911 now.",
    "seconds": 15
  },
  {
    "id": "c2-demo-8",
    "text": "You find a broken gate latch on arrival. What should you do?",
    "options": [
      "Document it, safely try to secure it, and tell leadership.",
      "Ignore it because it was already broken.",
      "Force the lock.",
      "Mark the gate secure anyway."
    ],
    "correct": "Document it, safely try to secure it, and tell leadership.",
    "seconds": 20
  }
];
