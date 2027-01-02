"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { chapterTwoCards } from "./chapter-two-content";
import { chapterThreeCards } from "./chapter-three-content";
import { chapterFourCards } from "./chapter-four-content";
import { chapterFiveCards } from "./chapter-five-content";
import { chapterSixCards } from "./chapter-six-content";
import { chapterSevenCards } from "./chapter-seven-content";
import { chapterEightCards } from "./chapter-eight-content";
import { chapterNineCards } from "./chapter-nine-content";
import { chapterTenCards } from "./chapter-ten-content";
import { chapterElevenCards } from "./chapter-eleven-content";
import { chapterTwelveCards } from "./chapter-twelve-content";
import { chapterThirteenCards } from "./chapter-thirteen-content";
import { chapterFourteenCards } from "./chapter-fourteen-content";
import { chapterFifteenCards } from "./chapter-fifteen-content";
import { chapterSixteenCards } from "./chapter-sixteen-content";
import { chapterSeventeenCards } from "./chapter-seventeen-content";
import { chapterEighteenCards } from "./chapter-eighteen-content";
import { chapterNineteenCards } from "./chapter-nineteen-content";
import { chapterTwentyCards } from "./chapter-twenty-content";
import { chapterTwentyOneCards } from "./chapter-twenty-one-content";
import { chapterTwentyTwoCards } from "./chapter-twenty-two-content";
import { chapterTwentyThreeCards } from "./chapter-twenty-three-content";

type Check = { prompt: string; choices: string[]; correct: number; why: string };
export type LessonCard = {
  kicker: string; title: string; takeaway: string; photo: string; photoAlt: string;
  photoReference?: {label: string; url: string};
  visual: "promise" | "visit" | "judgment" | "schedule" | "escalate" | "report" | "secure" | "finish";
  steps: { title: string; text: string }[]; check?: Check;
  diagram?: { kind: "flow" | "pool" | "parts" | "media" | "steps" | "basket" | "zones" | "lanes"; title?: string; items: { label: string; description: string }[] };
};

// Public, fictional learning examples. The private SOP and official timed
// assessment bank are intentionally not included in this preview.
const chapterOneCards: LessonCard[] = [
  {
    "kicker": "What customers expect",
    "title": "Do the job right.",
    "takeaway": "Customers count on us to keep their pools clean and ready to enjoy.",
    "photo": "/images/difference-trusted-neighbors.jpg",
    "photoAlt": "A family enjoying a swimming pool",
    "visual": "promise",
    "steps": [
      {
        "title": "Keep the pool clean",
        "text": "Clean the pool and take care of the water every visit."
      },
      {
        "title": "Look after the equipment",
        "text": "Spot problems early. Only do work you've been trained to do."
      },
      {
        "title": "Build trust",
        "text": "Do a great job, even when nobody is watching."
      }
    ]
  },
  {
    "kicker": "Every pool visit",
    "title": "Four steps. Every time.",
    "takeaway": "A checked box doesn't mean the pool is clean.",
    "photo": "/images/services/weekly-services-detail.png",
    "photoAlt": "A pool cleaning net in the water",
    "visual": "visit",
    "steps": [
      {
        "title": "Arrive",
        "text": "Read the job and customer notes. Take before photos and check the pool."
      },
      {
        "title": "Clean & check",
        "text": "Do all required tasks: clean the pool, baskets, robots, test the water and check the equipment."
      },
      {
        "title": "Double-check",
        "text": "Look over the pool and equipment. Pick up your tools. Check gates and fences."
      },
      {
        "title": "Report",
        "text": "Take after photos. Record real readings, work done and anything you couldn't do, with the reason."
      }
    ],
    "check": {
      "prompt": "When are you ready to finish a visit?",
      "choices": [
        "When your scheduled time is up.",
        "After finishing and checking your work, reporting any problems and filling out an honest report.",
        "When every box is checked, even if you haven't checked the pool."
      ],
      "correct": 1,
      "why": "Finish the job, check your work and keep the property safe. Tell leadership about anything you can't finish. Your report must match what you did."
    }
  },
  {
    "kicker": "Smart choices, not shortcuts",
    "title": "Brush and skim instead?",
    "takeaway": "Only swap tasks when the pool is truly clean enough and the customer allows it.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Clear pool water showing the pool floor and drains",
    "visual": "judgment",
    "steps": [
      {
        "title": "Read the customer notes",
        "text": "You can brush and skim instead of vacuuming only if the customer's service allows it."
      },
      {
        "title": "Take a clear before photo",
        "text": "Show the pool or spa floor and why it doesn't need vacuuming."
      },
      {
        "title": "Show your work",
        "text": "Brush and skim. Take after photos and explain why you made the switch. Don't say you vacuumed if you didn't."
      },
      {
        "title": "Not sure?",
        "text": "Do the required task safely, or ask leadership for help. Finish all the other required tasks."
      }
    ],
    "check": {
      "prompt": "The pool floor looks clean, but the customer requires vacuuming every visit. What do you do?",
      "choices": [
        "Vacuum as required, or tell leadership if you can't do it safely.",
        "Skip vacuuming because the pool looks clean.",
        "Mark vacuuming done without doing it."
      ],
      "correct": 0,
      "why": "A clean-looking pool doesn't cancel a customer's instructions. Follow the job notes."
    }
  },
  {
    "kicker": "Running behind",
    "title": "Don't rush the job.",
    "takeaway": "Running late is no reason to skip work or say it's done when it isn't.",
    "photo": "/images/giveaway/giveaway-hero.png",
    "photoAlt": "A floating robotic pool skimmer surrounded by leaves",
    "visual": "schedule",
    "steps": [
      {
        "title": "Let us know early",
        "text": "Tell leadership if you're running behind. Tell us when you think you'll be done."
      },
      {
        "title": "Finish the right way",
        "text": "Do the required work well. Follow any changes leadership makes to your route."
      },
      {
        "title": "Don't hide missed work",
        "text": "Never skip a required task without telling leadership or mark unfinished work as done."
      }
    ],
    "check": {
      "prompt": "You're late for the next pool, but there's still a basket to clean. What do you do?",
      "choices": [
        "Mark the visit done and leave.",
        "Use a photo of a different basket.",
        "Tell leadership you're running late and clean the basket properly."
      ],
      "correct": 2,
      "why": "We can help with the schedule. We don't want customers finding missed work."
    }
  },
  {
    "kicker": "Equipment problems",
    "title": "See a problem? Speak up.",
    "takeaway": "It's okay to ask for help. Only fix things you've been trained and allowed to fix.",
    "photo": "/images/pump-proof-photo.png",
    "photoAlt": "Pool pump, motor and filter plumbing",
    "visual": "escalate",
    "steps": [
      {
        "title": "Stay safe",
        "text": "Stop unsafe work. Don't touch powered or moving parts. Keep people away from danger."
      },
      {
        "title": "Tell us what happened",
        "text": "Share what you saw or heard, what you did and clear photos when safe."
      },
      {
        "title": "Ask for help",
        "text": "Follow our safety rules. Only fix things you're trained and allowed to fix."
      }
    ],
    "check": {
      "prompt": "You find a pump problem you've never seen before. What should you tell leadership?",
      "choices": [
        "Guess what's wrong and say you fixed it.",
        "What you saw or heard, what you safely did and what still needs help.",
        "Nothing until the next visit."
      ],
      "correct": 1,
      "why": "Stop unsafe work and share the facts. Don't guess or try an unfamiliar repair."
    }
  },
  {
    "kicker": "Honest reports",
    "title": "Only report what you did.",
    "takeaway": "Your report is proof of the work. Be honest about every visit.",
    "photo": "/images/proof-pool-comparison-2.png",
    "photoAlt": "Before and after pool cleaning photos",
    "visual": "report",
    "steps": [
      {
        "title": "Use real results",
        "text": "Enter your real water readings, approved chemical amounts used, work done and photos from that visit."
      },
      {
        "title": "Made a mistake?",
        "text": "Tell leadership right away. Fix the report the right way so we can see what changed."
      },
      {
        "title": "Be honest every time",
        "text": "If reporting mistakes keep happening after we've coached you, we treat them as lying about the work."
      }
    ],
    "check": {
      "prompt": "Today's water reading looks different from last week. You're not sure it's right. What do you do?",
      "choices": [
        "Copy last week's reading.",
        "Guess a number that looks right.",
        "Check it again using our testing rules. Report the real reading or tell leadership if you're unsure."
      ],
      "correct": 2,
      "why": "Never guess or copy old results. It's okay to ask for help if a reading doesn't make sense."
    }
  },
  {
    "kicker": "Respect and safety",
    "title": "Leave the yard safe.",
    "takeaway": "We're guests on each property. Make sure the pool area is secure before you leave.",
    "photo": "/images/proof-pool-comparison-2.png",
    "photoAlt": "Backyard swimming pool with a fence visible behind it",
    "visual": "secure",
    "steps": [
      {
        "title": "Respect the property",
        "text": "Wear clean, suitable clothes. Be polite. No smoking or vaping. Don't use your phone for personal stuff that distracts you."
      },
      {
        "title": "Check the gates and fences",
        "text": "Leave gates and fences as you found them. Close and lock gates as required. Check that they actually latch."
      },
      {
        "title": "Spot a broken gate?",
        "text": "Tell leadership right away, take a photo when safe and follow our safety instructions."
      }
    ],
    "check": {
      "prompt": "You came in through a customer's gate. What should you do before leaving?",
      "choices": [
        "Check that the gate and fence are secure. Lock the gate as required.",
        "Push the gate shut and assume it latched.",
        "Leave it open to make the next visit easier."
      ],
      "correct": 0,
      "why": "Don't just assume it's shut. Check the latch and report any broken gate or fence."
    }
  },
  {
    "kicker": "Before you leave",
    "title": "Finish strong!",
    "takeaway": "Treat every pool like your own. Leave it better than you found it.",
    "photo": "/images/acid-wash-proof-after.png",
    "photoAlt": "Blue pool water and clean pool floor",
    "visual": "finish",
    "steps": [
      {
        "title": "Check your work",
        "text": "Make sure the required work is done. Write down anything you couldn't do, why, and tell leadership."
      },
      {
        "title": "Leave it safe",
        "text": "Check the pool equipment, collect your tools and secure gates and fences. Make sure your report is true."
      },
      {
        "title": "Listen to customers",
        "text": "Write down their requests. Send questions about prices, repairs, credits or dates to leadership unless you're allowed to handle them."
      },
      {
        "title": "Keep getting better",
        "text": "Spot problems before customers do. Listen to feedback and ask for help when you need it."
      }
    ],
    "check": {
      "prompt": "A customer asks you to install new equipment next Tuesday. You aren't allowed to schedule repairs. What do you say?",
      "choices": [
        "Promise next Tuesday to make them happy.",
        "Let them know you'll pass their request to leadership. Don't promise a price or a date.",
        "Ignore the request because it's not part of today's job."
      ],
      "correct": 1,
      "why": "Be helpful and let leadership handle the request. Don't make promises you're not allowed to make."
    }
  }
];

type Progress = { cursor:number; completed:number; doneAt:string | null; missed:number[]; reviewDays:number[] };
const initialProgress: Progress = {cursor:0,completed:0,doneAt:null,missed:[],reviewDays:[]};

const days = [1,3,7,30];
const dateLabel = (ms:number) => new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric",year:"numeric",timeZone:"America/Chicago"}).format(new Date(ms));
const primary = "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#123654] px-5 py-3 text-sm font-extrabold text-white transition hover:bg-[#214b72] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-40";
const secondary = "inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#b9cce0] bg-white px-4 py-2 text-sm font-bold text-[#123654] hover:bg-[#f0f7fc] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40";
const stepSymbols: Record<LessonCard["visual"], string[]> = {
  promise:["≈","⚙","✓"],visit:["◉","≈","✓","▤"],judgment:["▤","◉","✓","!"],schedule:["◷","✓","!"],escalate:["!","◉","↗"],report:["▤","✓","↻"],secure:["◇","▣","!"],finish:["✓","▣","↗","★"]
};

function readProgress(raw:string|null,cards:LessonCard[]): Progress {
  if (!raw) return initialProgress;
  try {
    const p=JSON.parse(raw) as Progress;
    if (!Number.isInteger(p.cursor) || p.cursor<0 || p.cursor>=cards.length || !Number.isInteger(p.completed) || p.completed<0 || p.completed>cards.length || (p.doneAt!==null && (typeof p.doneAt!=="string" || !Number.isFinite(Date.parse(p.doneAt)))) || !Array.isArray(p.missed) || !Array.isArray(p.reviewDays)) return initialProgress;
    if (p.completed===cards.length && !p.doneAt) return initialProgress;
    if (p.doneAt && p.completed!==cards.length) return initialProgress;
    return { ...p, cursor:Math.min(p.cursor,Math.min(p.completed,cards.length-1)), missed:p.missed.filter(n=>Number.isInteger(n)&&n>=0&&n<cards.length),reviewDays:p.reviewDays.filter(d=>days.includes(d)) };
  } catch { return initialProgress; }
}

function CheckPanel({check, selection, onSelect, onRetry}: {check:Check;selection:number|null;onSelect:(n:number)=>void;onRetry:()=>void}) {
  const answered=selection!==null;
  const right=selection===check.correct;
  return <div className="mt-5 rounded-2xl border border-[#d5e3ef] bg-[#f5f9fc] p-4 sm:p-5">
    <div className="mb-2 flex items-center gap-2"><span aria-hidden="true" className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#dceaf7] text-sm font-black text-[#123654]">?</span><p className="text-xs font-extrabold uppercase tracking-wider text-[#366da9]">Quick check · no timer</p></div>
    <h4 className="text-base font-extrabold leading-snug text-[#123654] md:text-lg">{check.prompt}</h4>
    <div className="mt-3 space-y-2">{check.choices.map((choice,i)=><button key={choice} type="button" disabled={answered} onClick={()=>onSelect(i)} className={"flex w-full items-center gap-3 rounded-xl border px-3 py-3 text-left text-sm font-semibold leading-snug transition focus-visible:outline focus-visible:outline-2 disabled:cursor-default "+(answered&&i===selection?(right?"border-[#6bb58a] bg-[#e6f4eb] text-[#216943]":"border-[#dcb576] bg-[#fff3dc] text-[#805710]"):"border-[#d5e3ef] bg-white text-[#123654] enabled:hover:border-[#366da9] enabled:hover:bg-[#edf5fc]")}>
      <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#eaf2fa] text-xs font-black">{answered&&i===selection?(right?"✓":"×"):String.fromCharCode(65+i)}</span>{choice}
    </button>)}</div>
    {answered && <div role="status" className={"sw-lesson-pop mt-3 rounded-xl p-3 text-sm leading-relaxed "+(right?"bg-[#e6f4eb] text-[#216943]":"bg-[#fff3dc] text-[#805710]")}><p className="font-extrabold">{right?"Nice work!":"Not quite. Give it another try!"}</p><p className="mt-1">{check.why}</p>{!right&&<button type="button" onClick={onRetry} className={secondary+" mt-2"}>Try again</button>}</div>}
  </div>;
}

function AnatomyDiagram({diagram}: {diagram:NonNullable<LessonCard["diagram"]>}) {
  const [selected,setSelected]=useState(0);
  const info=diagram.items[selected]??diagram.items[0];
  function part(i:number,extra="") {
    const item=diagram.items[i];
    return <button key={item.label} type="button" aria-pressed={selected===i} onClick={()=>setSelected(i)} className={"relative min-h-[44px] rounded-lg border px-2.5 py-2 text-left text-xs font-bold leading-tight transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 "+(selected===i?"border-[#123654] bg-[#123654] text-white shadow-sm":"border-[#87b1c8] bg-white text-[#123654] hover:bg-[#eaf5fa]")+" "+extra}>{(diagram.kind==="flow"||diagram.kind==="steps")&&<span className="mr-1 tabular-nums">{i+1}.</span>}{item.label}</button>;
  }
  return <div className="rounded-xl border border-[#c7dce9] bg-white p-3">
    <p className="text-sm font-extrabold text-[#123654]">{diagram.title??(diagram.kind==="flow"?"Follow the water":diagram.kind==="pool"?"Pool cross-section":diagram.kind==="parts"?"Pump and motor parts":"Filter media")}</p>
    <p className="mt-1 text-xs text-[#52667a]">{diagram.kind==="steps"?"Tap each step to see what to do.":diagram.kind==="zones"||diagram.kind==="lanes"?"Tap a section to learn the cleaning pattern. Simplified pool diagram.":"Tap a part to learn what it does. Simplified diagram."}</p>
    {diagram.kind==="pool"?<div className="relative mt-3 h-44 overflow-hidden rounded-b-[2rem] border-x-4 border-b-4 border-[#8d9dac] bg-[#f6f7f5]">
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 top-8 border-t-2 border-[#56b5d3] bg-[#d6f0fa]"/>
      <div className="absolute left-2 top-4">{part(0)}</div>
      <div className="absolute right-2 top-16">{part(2)}</div>
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2">{part(1)}</div>
    </div>:diagram.kind==="zones"?<div className="mt-3 grid grid-cols-2 gap-2 rounded-[2rem] border-4 border-[#91a7b4] bg-[#d6f0fa] p-3">
      {diagram.items.map((item,i)=><div key={item.label} className={"rounded-xl p-1.5 "+(i<2?"bg-[#addceb]":"bg-[#c1e8f5]")}>{part(i,"w-full h-full min-h-[52px] text-center")}</div>)}
    </div>:diagram.kind==="lanes"?<div className="mt-3 space-y-1 rounded-[2rem] border-4 border-[#91a7b4] bg-[#d6f0fa] p-3">
      {diagram.items.map((item,i)=><div key={item.label} className={"flex items-center gap-2 rounded-lg px-2 py-1 "+(i%2===0?"bg-[#a5d9ed]":"bg-[#c1e8f5]")}>{i%2===0&&<span className="text-xl font-black text-[#366da9]" aria-hidden="true">→</span>}{part(i,"flex-1 min-h-[44px]")}{i%2!==0&&<span className="text-xl font-black text-[#366da9]" aria-hidden="true">←</span>}</div>)}
    </div>:diagram.kind==="basket"?<div className="relative mt-3 rounded-b-[2rem] border-x-4 border-b-4 border-[#8d9dac] bg-[#d6f0fa] p-3">
      <div className="relative z-10 mx-auto max-w-56 rounded-xl border-4 border-[#64798a] bg-[#f6f7f5] p-2">{part(0,"w-full")}</div>
      <div className="mx-auto mt-1 max-w-48 rounded-b-3xl border-2 border-[#7f99a9] bg-white/60 p-2" style={{backgroundImage:"radial-gradient(#8ca7b6 1px,transparent 1px)",backgroundSize:"9px 9px"}}>{part(1,"w-full")}</div>
      <div className="mx-auto mt-2 max-w-40 rounded-lg border-2 border-dashed border-[#87652e] bg-[#fff3dc] p-1.5">{part(2,"w-full")}</div>
    </div>:diagram.kind==="flow"||diagram.kind==="steps"?<div className="mt-3 grid gap-1.5">{diagram.items.map((item,i)=><div key={item.label} className="flex items-center gap-2">{part(i,"flex-1")}{i<diagram.items.length-1&&<span aria-hidden="true" className="text-base font-black text-[#366da9]">↓</span>}{diagram.kind==="flow"&&i===diagram.items.length-1&&<span aria-hidden="true" className="text-base font-black text-[#366da9]">↻</span>}</div>)}</div>:<div className="mt-3 grid grid-cols-3 gap-1.5">{diagram.items.map((item,i)=><div key={item.label} className="min-w-0">
      {diagram.kind==="media"&&<div aria-hidden="true" className="mb-1.5 h-10 rounded border border-[#c7dce9]" style={{backgroundColor:i===0?"#f1dfbb":i===1?"#e6eff5":"#e4e9ec",backgroundImage:i===0?"radial-gradient(#a58c63 1px, transparent 2px)":i===1?"repeating-linear-gradient(90deg,#a9c2d3 0,#a9c2d3 2px,#e6eff5 2px,#e6eff5 6px)":"repeating-linear-gradient(45deg,#bac6cf 0,#bac6cf 1px,transparent 1px,transparent 5px)",backgroundSize:i===0?"6px 6px":undefined}}/>}
      {part(i,"w-full")}
    </div>)}</div>}
    <p role="status" className="mt-3 rounded-lg bg-[#eaf4fa] p-3 text-sm leading-relaxed text-[#123654]"><strong>{info.label}:</strong> {info.description}</p>
  </div>;
}

function Visual({card}: {card:LessonCard}) {
  // Use only verified pool and pool-equipment photos from the existing website.
  const position=card.visual==="secure"?"object-top":"object-center";
  return <div className="overflow-hidden rounded-2xl border border-[#d5e3ef] bg-[#f5f9fc]">
    <div className={"relative isolate aspect-[16/10] overflow-hidden bg-[#163b5a] "+(card.visual==="secure"?"sm:aspect-[16/9]":"")}>
      <Image fill src={card.photo} sizes="(min-width: 1024px) 40vw, 90vw" alt={card.photoAlt} className={"object-cover "+position}/>
    </div>
    <div className="space-y-3 p-4 sm:p-5">
      <p className="sw-lesson-enter text-base font-extrabold leading-snug text-[#123654] sm:text-lg">{card.takeaway}</p>
      {card.diagram&&<AnatomyDiagram key={card.title} diagram={card.diagram}/>}
      {card.photoReference&&<a href={card.photoReference.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center text-sm font-bold text-[#366da9] underline underline-offset-4">{card.photoReference.label} ↗</a>}
      {card.visual==="judgment"&&<div className="grid grid-cols-2 gap-2"><div className="sw-lesson-enter rounded-xl bg-[#e6f4eb] p-3 text-sm font-bold text-[#216943]">✓ Allowed switch + clear photos</div><div className="sw-lesson-enter rounded-xl bg-[#fff3dc] p-3 text-sm font-bold text-[#805710]">✕ Skipping required work</div></div>}
      {card.visual==="visit"&&<div className="grid grid-cols-4 gap-1.5">{card.steps.map((step,i)=><div key={step.title} style={{animationDelay:String(i*110)+"ms"}} className="sw-lesson-enter rounded-lg bg-[#e4eef7] px-1 py-2 text-center text-[#123654]"><span aria-hidden="true" className="text-lg font-black">{stepSymbols.visit[i]}</span><p className="mt-1 text-[11px] font-bold leading-tight">{step.title}</p></div>)}</div>}
    </div>
  </div>;
}

export function ChapterLesson({chapter,onReviewedChange,onOpenAssessment}:{chapter:1|2|3|4|5|6|7|8|9|10|11|12|13|14|15|16|17|18|19|20|21|22|23;onReviewedChange:(reviewed:boolean)=>void;onOpenAssessment:()=>void}) {
  const cards=chapter===1?chapterOneCards:chapter===2?chapterTwoCards:chapter===3?chapterThreeCards:chapter===4?chapterFourCards:chapter===5?chapterFiveCards:chapter===6?chapterSixCards:chapter===7?chapterSevenCards:chapter===8?chapterEightCards:chapter===9?chapterNineCards:chapter===10?chapterTenCards:chapter===11?chapterElevenCards:chapter===12?chapterTwelveCards:chapter===13?chapterThirteenCards:chapter===14?chapterFourteenCards:chapter===15?chapterFifteenCards:chapter===16?chapterSixteenCards:chapter===17?chapterSeventeenCards:chapter===18?chapterEighteenCards:chapter===19?chapterNineteenCards:chapter===20?chapterTwentyCards:chapter===21?chapterTwentyOneCards:chapter===22?chapterTwentyTwoCards:chapterTwentyThreeCards;
  const title=chapter===1?"The Shipwrecked Standard":chapter===2?"Safety and Risk Management":chapter===3?"Daily Preparation and Route Management":chapter===4?"The Anatomy of a Swimming Pool":chapter===5?"Surface Cleaning and Skimmer Baskets":chapter===6?"Brushing and Vacuuming":chapter===7?"Automatic and Robotic Cleaners":chapter===8?"Pool Pumps and Circulation":chapter===9?"Pool Filtration Systems":chapter===10?"Pool Automation and Auxiliary Equipment":chapter===11?"Water Chemistry Fundamentals":chapter===12?"Water Testing and Measurement":chapter===13?"Chemical Selection and Dosing":chapter===14?"Diagnosing Water Quality Problems":chapter===15?"Hot Tubs and Spas":chapter===16?"Commercial Pool Service":chapter===17?"Service Types and Customer Exceptions":chapter===18?"Skimmer Service Reports":chapter===19?"Final Inspection Before Departure":chapter===20?"Customer Communication and Problem Escalation":chapter===21?"Employee Performance Standards":chapter===22?"Technician Qualifications":"Accountability and Professional Growth";
  const storageKey=chapter===1?"shipwrecked-academy-public-preview-ch1-v2":chapter===2?"shipwrecked-academy-public-preview-ch2-v1":chapter===3?"shipwrecked-academy-public-preview-ch3-v1":chapter===4?"shipwrecked-academy-public-preview-ch4-v1":chapter===5?"shipwrecked-academy-public-preview-ch5-v1":chapter===6?"shipwrecked-academy-public-preview-ch6-v1":chapter===7?"shipwrecked-academy-public-preview-ch7-v1":chapter===8?"shipwrecked-academy-public-preview-ch8-v1":chapter===9?"shipwrecked-academy-public-preview-ch9-v1":chapter===10?"shipwrecked-academy-public-preview-ch10-v1":chapter===11?"shipwrecked-academy-public-preview-ch11-v1":chapter===12?"shipwrecked-academy-public-preview-ch12-v1":chapter===13?"shipwrecked-academy-public-preview-ch13-v1":chapter===14?"shipwrecked-academy-public-preview-ch14-v1":chapter===15?"shipwrecked-academy-public-preview-ch15-v1":chapter===16?"shipwrecked-academy-public-preview-ch16-v1":chapter===17?"shipwrecked-academy-public-preview-ch17-v1":chapter===18?"shipwrecked-academy-public-preview-ch18-v1":chapter===19?"shipwrecked-academy-public-preview-ch19-v1":chapter===20?"shipwrecked-academy-public-preview-ch20-v1":chapter===21?"shipwrecked-academy-public-preview-ch21-v1":chapter===22?"shipwrecked-academy-public-preview-ch22-v1":"shipwrecked-academy-public-preview-ch23-v1";
  const [progress,setProgress]=useState<Progress>(initialProgress);
  const [ready,setReady]=useState(false);
  const [selection,setSelection]=useState<number|null>(null);
  const [now,setNow]=useState(0);
  const [showReview,setShowReview]=useState(false);
  const [reviewSelection,setReviewSelection]=useState<number|null>(null);
  const [reviewIndex,setReviewIndex]=useState(1);
  const [reviewDay,setReviewDay]=useState<number|null>(null);
  const [reviewMessage,setReviewMessage]=useState("");
  const lessonFocus=useRef<HTMLHeadingElement>(null);
  const completionFocus=useRef<HTMLHeadingElement>(null);
  const card=cards[progress.cursor];
  const complete=progress.completed===cards.length;
  const dueDates=progress.doneAt?days.map(day=>({day,ms:Date.parse(progress.doneAt!)+day*86400000,finished:progress.reviewDays.includes(day)})):[];
  const due=dueDates.find(d=>!d.finished&&d.ms<=now);
  const nextDue=dueDates.find(d=>!d.finished);
  const checked=card.check?selection===card.check.correct:true;
  const canContinue=checked||progress.completed>progress.cursor;
  const [replay,setReplay]=useState(false);
  const showingCompletion=complete&&!replay;

  useEffect(()=>{
    try{setProgress(readProgress(window.localStorage.getItem(storageKey),cards));}catch{}
    setReady(true);setNow(Date.now());
    const tick=()=>setNow(Date.now());
    const interval=window.setInterval(tick,60000);
    window.addEventListener("focus",tick);
    return()=>{window.clearInterval(interval);window.removeEventListener("focus",tick);};
  },[cards,storageKey]);
  useEffect(()=>{
    if(!ready)return;
    try{window.localStorage.setItem(storageKey,JSON.stringify(progress));}catch{}
    onReviewedChange(complete);
  },[progress,ready,complete,onReviewedChange,storageKey]);

  function choose(n:number) {
    if(selection!==null||!card.check)return;
    setSelection(n);
    if(n!==card.check.correct)setProgress(p=>p.missed.includes(p.cursor)?p:{...p,missed:[...p.missed,p.cursor]});
  }
  function go(i:number) {
    setSelection(null);setProgress(p=>({...p,cursor:i}));setReplay(true);
    window.requestAnimationFrame(()=>lessonFocus.current?.focus({preventScroll:chapter===1}));
  }
  function next() {
    if(!canContinue)return;
    if(progress.cursor===cards.length-1){
      const stamp=progress.doneAt??new Date().toISOString();
      setProgress(p=>({...p,completed:cards.length,doneAt:stamp}));
      setNow(Date.now());setReplay(false);setSelection(null);
      window.requestAnimationFrame(()=>completionFocus.current?.focus({preventScroll:true}));
    }else{
      setProgress(p=>({...p,completed:Math.max(p.completed,p.cursor+1),cursor:p.cursor+1}));
      setSelection(null);
      window.requestAnimationFrame(()=>lessonFocus.current?.focus({preventScroll:chapter===1}));
    }
  }
  function beginReview() {
    const priority=progress.missed.filter(n=>cards[n]?.check); const fallback=chapter===1?[1,2,4,5,6,7]:cards.flatMap((c,i)=>c.check?[i]:[]); const choices=priority.length?priority:fallback; const i=choices[progress.reviewDays.length%choices.length];
    setReviewIndex(i);setReviewSelection(null);setReviewDay(due?.day??null);setReviewMessage("");setShowReview(true);
  }
  function finishReview() {
    if(reviewSelection!==cards[reviewIndex].check?.correct)return;
    if(reviewDay!==null) {
      setProgress(p=>p.reviewDays.includes(reviewDay)?p:{...p,reviewDays:[...p.reviewDays,reviewDay]});
      setReviewMessage("Nice work! Your next review is still scheduled.");
    }else setReviewMessage("Nice work! You'll still have your scheduled review.");
    setShowReview(false);setReviewSelection(null);
  }
  function reset() {
    setProgress(initialProgress);setReplay(false);setSelection(null);setShowReview(false);setReviewMessage("");
  }

  return <div className="text-[#123654]">
    <style>{`
      @keyframes sw-lesson-enter-key { from {opacity:0;transform:translateY(8px)} to {opacity:1;transform:translateY(0)} }
      @keyframes sw-lesson-pop-key {0%{opacity:0;transform:scale(.97)} 70%{opacity:1;transform:scale(1.012)} 100%{opacity:1;transform:scale(1)}}
      .sw-lesson-enter{animation:sw-lesson-enter-key .38s ease-out both}
      .sw-lesson-pop{animation:sw-lesson-pop-key .38s ease-out both}
      @media (prefers-reduced-motion:reduce){.sw-lesson-enter,.sw-lesson-pop{animation:none!important}}
    `}</style>
    <div className="border-b border-[#dfe7ef] bg-[#f5f9fc] p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div><p className="text-xs font-extrabold uppercase tracking-[0.13em] text-[#366da9]">Chapter {chapter} · Training activities</p><h2 className="mt-1 text-2xl font-extrabold leading-tight sm:text-3xl">{title}</h2></div>
        <span className="rounded-full border border-[#d5e3ef] bg-white px-3 py-2 text-sm font-extrabold tabular-nums">{progress.completed}/{cards.length} activities</span>
      </div>
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-[#dfe7ef]" role="progressbar" aria-label={`Chapter ${chapter} activities completed`} aria-valuenow={progress.completed} aria-valuemin={0} aria-valuemax={cards.length}><div className="h-full rounded-full bg-[#2d8865] motion-safe:transition-all motion-safe:duration-500" style={{width:String(progress.completed/cards.length*100)+"%"}}/></div>
      <div aria-label="Lesson activities" className={"mt-3 grid gap-1.5 sm:gap-3 "+(chapter===1?"grid-cols-8":"grid-cols-6")}>
        {cards.map((item,i)=><button type="button" key={item.title} aria-label={"Activity "+(i+1)+": "+item.kicker+(i<progress.completed?" (completed)":"")} aria-current={!showingCompletion&&i===progress.cursor?"step":undefined} disabled={i>progress.completed||!ready} onClick={()=>go(i)} title={item.kicker} className={"min-h-[36px] rounded-lg text-sm font-extrabold transition focus-visible:outline focus-visible:outline-2 "+(i<progress.completed?"bg-[#dcefe5] text-[#216943]":i===progress.cursor?"bg-[#123654] text-white":"bg-[#e5edf5] text-[#7b8ca0]")+(i===progress.cursor&&!showingCompletion?" ring-2 ring-[#7099bf] ring-offset-2":"")}>{i<progress.completed?"✓":i+1}</button>)}
      </div>
    </div>
    {!showingCompletion ? <div key={progress.cursor} className="sw-lesson-enter p-4 sm:p-6">
      <div className="mb-4">
        <p className="text-xs font-extrabold uppercase tracking-wider text-[#366da9]">Activity {progress.cursor+1} of {cards.length} · {card.kicker}</p>
        <h3 ref={lessonFocus} tabIndex={-1} className="mt-2 text-[clamp(1.65rem,3vw,2.3rem)] font-extrabold leading-tight tracking-tight focus:outline-none">{card.title}</h3>
      </div>
      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-6">
        <Visual card={card}/>
        <div className="space-y-2">
          {card.steps.map((step,i)=><div key={step.title} style={{animationDelay:String(i*90)+"ms"}} className="sw-lesson-enter flex items-start gap-3 rounded-xl border border-[#dfe7ef] bg-white p-3 sm:p-4">
            <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#eaf2fa] text-lg font-extrabold text-[#366da9]">{stepSymbols[card.visual][i]??"✓"}</span>
            <div><p className="text-sm font-extrabold">{step.title}</p><p className="mt-0.5 text-sm leading-relaxed text-[#52667a]">{step.text}</p></div>
          </div>)}
        </div>
      </div>
      {card.check&&<CheckPanel check={card.check} selection={selection} onSelect={choose} onRetry={()=>setSelection(null)}/>}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <button type="button" className={secondary} disabled={progress.cursor===0} onClick={()=>go(progress.cursor-1)}>← Back</button>
        <div className="flex items-center gap-2">
          {card.check&&!canContinue&&<span className="text-xs text-[#52667a]">Get it right to move on.</span>}
          <button type="button" disabled={!canContinue||!ready} onClick={next} className={primary}>{progress.cursor===cards.length-1?`Finish Chapter ${chapter}`:"Continue"} <span aria-hidden="true">→</span></button>
        </div>
      </div>
    </div>:<div className="p-4 sm:p-6">
      <div className="sw-lesson-pop rounded-2xl border border-[#d2e9dc] bg-gradient-to-br from-[#e7f5ed] to-white p-6 text-center">
        <div aria-hidden="true" className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border-4 border-[#accfb9] bg-[#d5eddf] text-4xl font-black text-[#216943]">★</div>
        <h3 ref={completionFocus} tabIndex={-1} className="mt-4 text-2xl font-extrabold focus:outline-none">Nice work! Chapter {chapter} is done.</h3>
        <p className="mt-2 text-sm font-semibold text-[#216943]">{chapter===1?"Shipwrecked Standard":chapter===2?"Safety Basics":chapter===3?"Route Ready":chapter===4?"Pool Parts":chapter===5?"Surface Ready":chapter===6?"Floor & Walls Ready":chapter===7?"Robot Ready":chapter===8?"Circulation Ready":chapter===9?"Filter Ready":chapter===10?"Equipment Ready":chapter===11?"Water Chemistry Basics":chapter===12?"Testing Ready":chapter===13?"Dosing Ready":chapter===14?"Water Problem Solver":chapter===15?"Spa Service Ready":chapter===16?"Commercial Service Ready":chapter===17?"Service Scope Ready":chapter===18?"Report Ready":chapter===19?"Departure Ready":chapter===20?"Communication Ready":chapter===21?"Performance Ready":chapter===22?"Qualification Basics":"Growth Ready"} badge earned</p>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#52667a]">You've finished all {chapter===1?"eight":cards.length} activities! Next, take the timed test. You'll also need to show what you can do on the job.</p>
        <div className="mt-4 flex flex-wrap justify-center gap-2"><button type="button" onClick={onOpenAssessment} className={primary}>Go to Chapter {chapter} assessment →</button><button type="button" onClick={()=>go(0)} className={secondary}>Review chapter again</button></div>
      </div>
      <section className="mt-5 rounded-2xl border border-[#dfe7ef] bg-white p-4 sm:p-5">
        <h4 className="text-lg font-extrabold">Keep it fresh</h4>
        <p className="mt-1 text-sm text-[#52667a]">We'll check in with short reviews to help you remember what you learned, especially questions you missed.</p>
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">{dueDates.map(d=><div key={d.day} className={"rounded-xl border p-3 "+(d.finished?"border-[#d2e9dc] bg-[#e7f5ed]":d.ms<=now?"border-[#dfbb7a] bg-[#fff5e2]":"border-[#dfe7ef] bg-[#f5f9fc]")}><p className="text-sm font-extrabold">Day {d.day}</p><p className="mt-1 text-xs text-[#52667a]">{dateLabel(d.ms)}</p><p className="mt-2 text-xs font-bold">{d.finished?"✓ Completed":d.ms<=now?"Due now":"Scheduled"}</p></div>)}</div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3"><p className="text-sm font-semibold">{due?"A review is due.":nextDue?"Next review: "+dateLabel(nextDue.ms):"All four reviews completed."}</p><button type="button" onClick={beginReview} className={primary}>{due?"Start due review":"Try a sample review"}</button></div>
        {reviewMessage&&<p role="status" className="mt-3 rounded-lg bg-[#e6f4eb] p-3 text-sm font-semibold text-[#216943]">{reviewMessage}</p>}
        {showReview&&cards[reviewIndex].check&&<div><CheckPanel check={cards[reviewIndex].check!} selection={reviewSelection} onSelect={setReviewSelection} onRetry={()=>setReviewSelection(null)}/><button type="button" onClick={finishReview} disabled={reviewSelection!==cards[reviewIndex].check?.correct} className={primary+" mt-3"}>Finish practice</button></div>}
        <p className="mt-3 text-xs leading-relaxed text-[#52667a]">This demo saves reviews on this device only. No texts or official scores yet. These quick reviews don't replace your refresher test.</p>
      </section>
    </div>}
    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#dfe7ef] px-4 py-3 text-xs text-[#52667a] sm:px-6"><span>Practice preview only.</span><button type="button" className="font-semibold underline underline-offset-4" onClick={reset}>Reset lesson preview</button></div>
  </div>;
}
