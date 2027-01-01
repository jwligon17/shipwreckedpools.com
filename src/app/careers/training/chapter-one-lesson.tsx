"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Check = { prompt: string; choices: string[]; correct: number; why: string };
type LessonCard = {
  kicker: string; title: string; takeaway: string; photo: string; photoAlt: string;
  visual: "promise" | "visit" | "judgment" | "schedule" | "escalate" | "report" | "secure" | "finish";
  steps: { title: string; text: string }[]; check?: Check;
};

// Public, fictional learning examples. The private SOP and official timed
// assessment bank are intentionally not included in this preview.
const cards: LessonCard[] = [
  {
    kicker: "The customer promise", title: "Own the result.", takeaway: "A customer pays for a pool they can trust, not a checked box.",
    photo: "/images/careers/why-join-pool-photo.png", photoAlt: "Pool care imagery from Shipwrecked Pools",
    visual: "promise",
    steps: [
      {title:"Clean water", text:"Consistent cleaning and responsible water care."},
      {title:"Protected equipment", text:"Notice concerns early; work within your training."},
      {title:"Peace of mind", text:"Communicate clearly and do the job right without supervision."}
    ]
  },
  {
    kicker: "From arrival to departure", title: "A service visit has a finish line.", takeaway: "A completed report is not the same as a completed service.",
    photo: "/images/services/weekly-services.png", photoAlt: "Pool maintenance service photo from Shipwrecked Pools",
    visual: "visit",
    steps: [
      {title:"Arrive",text:"Read the scope and customer notes. Take required before photos and assess conditions."},
      {title:"Service",text:"Do each applicable cleaning, basket, robot, water-care and equipment-check task."},
      {title:"Verify",text:"Inspect the result, equipment state, tools and perimeter."},
      {title:"Report",text:"Take completion photos. Record actual work, readings and documented exceptions."}
    ],
    check: {prompt:"Which visit is ready to close?",choices:["The schedule says the visit is finished.","The work is complete or properly escalated, the result inspected and the report truthful.","The report has every box checked, but the result was not inspected."],correct:1,why:"The finished result, security, and truthful evidence matter—not simply finishing the report."}
  },
  {
    kicker: "Professional judgment", title: "A smart substitution is not a skipped task.", takeaway: "A cleaning exception must be justified by the actual condition, the customer scope and clear evidence.",
    photo: "/images/proof-pool-comparison-2.png", photoAlt: "Shipwrecked Pools service-result comparison",
    visual: "judgment",
    steps: [
      {title:"Check the scope",text:"If brushing and skimming can replace vacuuming, confirm customer instructions permit it."},
      {title:"Show the condition",text:"Take clear before photos of the floor or area that supports the decision."},
      {title:"Show the result",text:"Record your reason and actual alternative work. Take after photos; never claim you vacuumed if you did not."},
      {title:"When in doubt",text:"Perform the applicable task or escalate. Other required tasks still apply."}
    ],
    check: {prompt:"The floor looks clear, but this customer's instructions require vacuuming each visit. What now?",choices:["Follow the scope and vacuum, or escalate if it cannot safely be done.","Skip it because the surface looks clean.","Select vacuumed in the report without performing it."],correct:0,why:"A photo can support an allowed substitution; it cannot override an applicable customer requirement."}
  },
  {
    kicker: "Schedule pressure", title: "Late is better than falsely finished.", takeaway: "A busy route never authorizes an unfinished or dishonest visit.",
    photo: "/images/difference-communication.jpg", photoAlt: "Shipwrecked Pools communication-themed image",
    visual: "schedule",
    steps: [
      {title:"Speak up early",text:"Tell management when a route is delayed; give an honest estimate."},
      {title:"Keep the standard",text:"Perform applicable work properly and follow authorized scheduling directions."},
      {title:"Never hide a shortcut",text:"Do not silently skip a required task or mark incomplete work as finished."}
    ],
    check: {prompt:"Your next stop is waiting and you still have an applicable basket-cleaning task. What should happen?",choices:["Close the report and hope nobody notices.","Rush the report, then take a photo of an unrelated basket.","Communicate the delay and complete the applicable task properly."],correct:2,why:"Management can adjust scheduling. A customer should not have to discover an omitted task."}
  },
  {
    kicker: "Mistakes and equipment concerns", title: "Report it. Don't improvise.", takeaway: "Good technicians report concerns promptly, before a small issue becomes a larger one.",
    photo: "/images/pump-proof-photo.png", photoAlt: "Pool equipment photo from Shipwrecked Pools",
    visual: "escalate",
    steps: [
      {title:"Stop affected unsafe work",text:"Avoid moving or energized components; keep people away from the hazard."},
      {title:"Document what you know",text:"Report observations, what happened, what you actually did and any appropriate photos."},
      {title:"Escalate",text:"Follow the safety procedure. Only correct what you are qualified and authorized to correct."}
    ],
    check: {prompt:"You discover an unfamiliar equipment problem during a visit. Which information should management receive?",choices:["An unsupported diagnosis and a promise that you fixed it.","Observed condition, suitable evidence, what you safely did and what needs attention.","Nothing until the next visit."],correct:1,why:"Give management the evidence, not guesses. Stop any unsafe work and avoid unfamiliar repairs."}
  },
  {
    kicker: "Report integrity", title: "The report must match reality.", takeaway: "Documentation is proof of the work—not a way to make unfinished work look complete.",
    photo: "/images/difference-customer-service.jpg", photoAlt: "Shipwrecked Pools professional service imagery",
    visual: "report",
    steps: [
      {title:"Record real results",text:"Actual readings, approved chemical amounts, completed tasks and relevant photos."},
      {title:"Correct honestly",text:"Disclose errors promptly; correct through the approved process with an audit trail."},
      {title:"Own repeated concerns",text:"Recurring documentation errors after coaching require management review under the approved accountability policy."}
    ],
    check: {prompt:"Today's reading differs from the previous visit, and you are uncertain about it. Which report is honest?",choices:["Reuse the last result so the report looks consistent.","Enter a plausible reading from memory.","Verify through the authorized procedure, then report the actual result or unresolved issue."],correct:2,why:"Do not guess or copy old values. Truthful evidence and prompt disclosure protect customers and the company."}
  },
  {
    kicker: "Professionalism and perimeter security", title: "Leave the property protected.", takeaway: "We are guests at customer properties. Security is part of a finished visit.",
    photo: "/images/difference-trusted-neighbors.jpg", photoAlt: "Shipwrecked Pools customer-property imagery",
    visual: "secure",
    steps: [
      {title:"Respect the space",text:"Clean appropriate attire, respectful behavior, no smoking or vaping on the property, and no distracting personal phone use."},
      {title:"Preserve the perimeter",text:"Restore barriers, close and lock gates as required, and verify actual closure."},
      {title:"Don't ignore a hazard",text:"Document a compromised gate or fence and promptly follow management's safety direction."}
    ],
    check: {prompt:"You used a gate to bring in your equipment. What is the last step before departing?",choices:["Verify the gate and perimeter are secured according to the property's authorized instructions.","Assume it closed when you pushed it.","Leave it open for a future visit if that is more convenient."],correct:0,why:"Verify the actual closure. Any compromised barrier must be reported and handled safely."}
  },
  {
    kicker: "The final standard", title: "Finish strong.", takeaway: "Treat every customer's pool as if it were your own, and take pride in leaving it better than you found it.",
    photo: "/images/services/weekly-services-detail.png", photoAlt: "Shipwrecked Pools pool care imagery",
    visual: "finish",
    steps: [
      {title:"Finish the applicable work",text:"Inspect the result and ensure any legitimate exception is documented and escalated."},
      {title:"Protect the property",text:"Check equipment state, tools and the perimeter. Verify the report truthfully matches the visit."},
      {title:"Communicate",text:"Record customer requests and refer unauthorized pricing, repairs, credits or dates to management."},
      {title:"Improve",text:"Notice problems before customers do. Accept coaching, ask for help and work within your qualification."}
    ],
    check: {prompt:"Your customer asks whether a new piece of equipment can be installed next Tuesday. You are not authorized to schedule it. How do you respond?",choices:["Promise next Tuesday so they are satisfied.","Listen, document the request and send it to management without promising a date or price.","Ignore the request because it is outside the report."],correct:1,why:"Be helpful without making an unauthorized commitment. Finish the visit, report it accurately, and communicate what's needed."}
  }
];

type Progress = { cursor:number; completed:number; doneAt:string | null; missed:number[]; reviewDays:number[] };
const initialProgress: Progress = {cursor:0,completed:0,doneAt:null,missed:[],reviewDays:[]};
const storageKey = "shipwrecked-academy-public-preview-ch1-v2";
const days = [1,3,7,30];
const dateLabel = (ms:number) => new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric",year:"numeric",timeZone:"America/Chicago"}).format(new Date(ms));
const primary = "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#123654] px-5 py-3 text-sm font-extrabold text-white transition hover:bg-[#214b72] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-40";
const secondary = "inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#b9cce0] bg-white px-4 py-2 text-sm font-bold text-[#123654] hover:bg-[#f0f7fc] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40";
const symbols = ["◈","✓","◎","↗","!","✓","▣","★"];
const stepSymbols: Record<LessonCard["visual"], string[]> = {
  promise:["≈","⚙","✓"],visit:["◉","≈","✓","▤"],judgment:["▤","◉","✓","!"],schedule:["◷","✓","!"],escalate:["!","◉","↗"],report:["▤","✓","↻"],secure:["◇","▣","!"],finish:["✓","▣","↗","★"]
};

function readProgress(raw:string|null): Progress {
  if (!raw) return initialProgress;
  try {
    const p=JSON.parse(raw) as Progress;
    if (!Number.isInteger(p.cursor) || p.cursor<0 || p.cursor>=cards.length || !Number.isInteger(p.completed) || p.completed<0 || p.completed>cards.length || (p.doneAt!==null && (typeof p.doneAt!=="string" || !Number.isFinite(Date.parse(p.doneAt)))) || !Array.isArray(p.missed) || !Array.isArray(p.reviewDays)) return initialProgress;
    if (p.completed===cards.length && !p.doneAt) return initialProgress;
    if (p.doneAt && p.completed!==cards.length) return initialProgress;
    return { ...p, cursor:Math.min(p.cursor,Math.min(p.completed,cards.length-1)), missed:p.missed.filter(n=>Number.isInteger(n)&&n>0&&n<cards.length),reviewDays:p.reviewDays.filter(d=>days.includes(d)) };
  } catch { return initialProgress; }
}

function CheckPanel({check, selection, onSelect, onRetry}: {check:Check;selection:number|null;onSelect:(n:number)=>void;onRetry:()=>void}) {
  const answered=selection!==null;
  const right=selection===check.correct;
  return <div className="mt-5 rounded-2xl border border-[#d5e3ef] bg-[#f5f9fc] p-4 sm:p-5">
    <div className="mb-2 flex items-center gap-2"><span aria-hidden="true" className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#dceaf7] text-sm font-black text-[#123654]">?</span><p className="text-xs font-extrabold uppercase tracking-wider text-[#366da9]">Knowledge check · untimed</p></div>
    <h4 className="text-base font-extrabold leading-snug text-[#123654] md:text-lg">{check.prompt}</h4>
    <div className="mt-3 space-y-2">{check.choices.map((choice,i)=><button key={choice} type="button" disabled={answered} onClick={()=>onSelect(i)} className={"flex w-full items-center gap-3 rounded-xl border px-3 py-3 text-left text-sm font-semibold leading-snug transition focus-visible:outline focus-visible:outline-2 disabled:cursor-default "+(answered&&i===selection?(right?"border-[#6bb58a] bg-[#e6f4eb] text-[#216943]":"border-[#dcb576] bg-[#fff3dc] text-[#805710]"):"border-[#d5e3ef] bg-white text-[#123654] enabled:hover:border-[#366da9] enabled:hover:bg-[#edf5fc]")}>
      <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#eaf2fa] text-xs font-black">{answered&&i===selection?(right?"✓":"×"):String.fromCharCode(65+i)}</span>{choice}
    </button>)}</div>
    {answered && <div role="status" className={"sw-lesson-pop mt-3 rounded-xl p-3 text-sm leading-relaxed "+(right?"bg-[#e6f4eb] text-[#216943]":"bg-[#fff3dc] text-[#805710]")}><p className="font-extrabold">{right?"Correct — keep going!":"Not quite — try again."}</p><p className="mt-1">{check.why}</p>{!right&&<button type="button" onClick={onRetry} className={secondary+" mt-2"}>Try again</button>}</div>}
  </div>;
}

function Visual({card,index}: {card:LessonCard;index:number}) {
  // Existing website imagery is used as context, not as a literal report or proof.
  return <div className="relative isolate min-h-[225px] overflow-hidden rounded-2xl bg-[#163b5a] sm:min-h-[270px]">
    <Image fill src={card.photo} sizes="(min-width: 1024px) 40vw, 90vw" alt={card.photoAlt} className="object-cover"/>
    <div className="absolute inset-0 bg-gradient-to-t from-[#09213eea] via-[#09213e45] to-[#09213e0a]"/>
    <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-5">
      {card.visual==="judgment"?<div className="grid grid-cols-2 gap-2">
        <div className="sw-lesson-enter rounded-xl border border-white/30 bg-[#143654d9] p-3"><p className="text-xs font-bold text-[#adf3cb]">✓ Evidence supports</p><p className="mt-1 text-sm font-extrabold">Documented alternative</p></div>
        <div className="sw-lesson-enter rounded-xl border border-white/30 bg-[#143654d9] p-3"><p className="text-xs font-bold text-[#ffd7a2]">! Unsupported</p><p className="mt-1 text-sm font-extrabold">Skipped requirement</p></div>
      </div>:card.visual==="visit"?<div className="grid grid-cols-4 gap-1.5">{card.steps.map((step,i)=><div key={step.title} style={{animationDelay:String(i*110)+"ms"}} className="sw-lesson-enter rounded-lg bg-[#143654d9] p-2 text-center"><span className="text-xl font-black">{stepSymbols.visit[i]}</span><p className="mt-1 text-xs font-bold">{step.title}</p></div>)}</div>
      :<div className="sw-lesson-enter flex items-center gap-3"><div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/45 bg-white/20 text-2xl font-extrabold backdrop-blur-sm" aria-hidden="true">{symbols[index]}</div><p className="text-lg font-extrabold leading-tight sm:text-xl">{card.takeaway}</p></div>}
    </div>
  </div>;
}

export function ChapterOneLesson({onReviewedChange}:{onReviewedChange:(reviewed:boolean)=>void}) {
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
    try{setProgress(readProgress(window.localStorage.getItem(storageKey)));}catch{}
    setReady(true);setNow(Date.now());
    const tick=()=>setNow(Date.now());
    const interval=window.setInterval(tick,60000);
    window.addEventListener("focus",tick);
    return()=>{window.clearInterval(interval);window.removeEventListener("focus",tick);};
  },[]);
  useEffect(()=>{
    if(!ready)return;
    try{window.localStorage.setItem(storageKey,JSON.stringify(progress));}catch{}
    onReviewedChange(complete);
  },[progress,ready,complete,onReviewedChange]);

  function choose(n:number) {
    if(selection!==null||!card.check)return;
    setSelection(n);
    if(n!==card.check.correct)setProgress(p=>p.missed.includes(p.cursor)?p:{...p,missed:[...p.missed,p.cursor]});
  }
  function go(i:number) {
    setSelection(null);setProgress(p=>({...p,cursor:i}));setReplay(true);
    window.requestAnimationFrame(()=>lessonFocus.current?.focus({preventScroll:true}));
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
      window.requestAnimationFrame(()=>lessonFocus.current?.focus({preventScroll:true}));
    }
  }
  function beginReview() {
    const priority=progress.missed.filter(n=>cards[n]?.check); const i=priority.length?priority[progress.reviewDays.length%priority.length]:[1,2,4,5,6,7][progress.reviewDays.length%6];
    setReviewIndex(i);setReviewSelection(null);setReviewDay(due?.day??null);setReviewMessage("");setShowReview(true);
  }
  function finishReview() {
    if(reviewSelection!==cards[reviewIndex].check?.correct)return;
    if(reviewDay!==null) {
      setProgress(p=>p.reviewDays.includes(reviewDay)?p:{...p,reviewDays:[...p.reviewDays,reviewDay]});
      setReviewMessage("Scheduled practice completed. Your next review remains on the calendar.");
    }else setReviewMessage("Practice completed. The scheduled review has not been cleared early.");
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
        <div><p className="text-xs font-extrabold uppercase tracking-[0.13em] text-[#366da9]">Chapter 1 · Interactive lesson preview</p><h2 className="mt-1 text-2xl font-extrabold leading-tight sm:text-3xl">The Shipwrecked Standard</h2></div>
        <span className="rounded-full border border-[#d5e3ef] bg-white px-3 py-2 text-sm font-extrabold tabular-nums">{progress.completed}/{cards.length} activities</span>
      </div>
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-[#dfe7ef]" role="progressbar" aria-label="Chapter 1 activities completed" aria-valuenow={progress.completed} aria-valuemin={0} aria-valuemax={cards.length}><div className="h-full rounded-full bg-[#2d8865] motion-safe:transition-all motion-safe:duration-500" style={{width:String(progress.completed/cards.length*100)+"%"}}/></div>
      <div aria-label="Lesson activities" className="mt-3 grid grid-cols-8 gap-1.5 sm:gap-3">
        {cards.map((item,i)=><button type="button" key={item.title} aria-label={"Activity "+(i+1)+": "+item.kicker+(i<progress.completed?" (completed)":"")} aria-current={!showingCompletion&&i===progress.cursor?"step":undefined} disabled={i>progress.completed||!ready} onClick={()=>go(i)} title={item.kicker} className={"min-h-[36px] rounded-lg text-sm font-extrabold transition focus-visible:outline focus-visible:outline-2 "+(i<progress.completed?"bg-[#dcefe5] text-[#216943]":i===progress.cursor?"bg-[#123654] text-white":"bg-[#e5edf5] text-[#7b8ca0]")+(i===progress.cursor&&!showingCompletion?" ring-2 ring-[#7099bf] ring-offset-2":"")}>{i<progress.completed?"✓":i+1}</button>)}
      </div>
    </div>
    {!showingCompletion ? <div key={progress.cursor} className="sw-lesson-enter p-4 sm:p-6">
      <div className="mb-4">
        <p className="text-xs font-extrabold uppercase tracking-wider text-[#366da9]">Activity {progress.cursor+1} of {cards.length} · {card.kicker}</p>
        <h3 ref={lessonFocus} tabIndex={-1} className="mt-2 text-[clamp(1.65rem,3vw,2.3rem)] font-extrabold leading-tight tracking-tight focus:outline-none">{card.title}</h3>
      </div>
      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-6">
        <Visual card={card} index={progress.cursor}/>
        <div className="space-y-2">
          {card.steps.map((step,i)=><div key={step.title} style={{animationDelay:String(i*90)+"ms"}} className="sw-lesson-enter flex items-start gap-3 rounded-xl border border-[#dfe7ef] bg-white p-3 sm:p-4">
            <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#eaf2fa] text-lg font-extrabold text-[#366da9]">{stepSymbols[card.visual][i]}</span>
            <div><p className="text-sm font-extrabold">{step.title}</p><p className="mt-0.5 text-sm leading-relaxed text-[#52667a]">{step.text}</p></div>
          </div>)}
        </div>
      </div>
      {card.check&&<CheckPanel check={card.check} selection={selection} onSelect={choose} onRetry={()=>setSelection(null)}/>}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <button type="button" className={secondary} disabled={progress.cursor===0} onClick={()=>go(progress.cursor-1)}>← Back</button>
        <div className="flex items-center gap-2">
          {card.check&&!canContinue&&<span className="text-xs text-[#52667a]">Answer correctly to continue.</span>}
          <button type="button" disabled={!canContinue||!ready} onClick={next} className={primary}>{progress.cursor===cards.length-1?"Complete chapter preview":"Continue"} <span aria-hidden="true">→</span></button>
        </div>
      </div>
    </div>:<div className="p-4 sm:p-6">
      <div className="sw-lesson-pop rounded-2xl border border-[#d2e9dc] bg-gradient-to-br from-[#e7f5ed] to-white p-6 text-center">
        <div aria-hidden="true" className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border-4 border-[#accfb9] bg-[#d5eddf] text-4xl font-black text-[#216943]">★</div>
        <h3 ref={completionFocus} tabIndex={-1} className="mt-4 text-2xl font-extrabold focus:outline-none">Chapter reviewed!</h3>
        <p className="mt-2 text-sm font-semibold text-[#216943]">Shipwrecked Standard · Preview milestone earned</p>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#52667a]">You've completed all eight interactive activities. This milestone is not a certification; the separate timed assessment and field verification are still required.</p>
        <button type="button" onClick={()=>go(0)} className={secondary+" mt-4"}>Review chapter again</button>
      </div>
      <section className="mt-5 rounded-2xl border border-[#dfe7ef] bg-white p-4 sm:p-5">
        <h4 className="text-lg font-extrabold">Keep it fresh</h4>
        <p className="mt-1 text-sm text-[#52667a]">Your automatic practice schedule prioritizes concepts you missed during the lesson.</p>
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">{dueDates.map(d=><div key={d.day} className={"rounded-xl border p-3 "+(d.finished?"border-[#d2e9dc] bg-[#e7f5ed]":d.ms<=now?"border-[#dfbb7a] bg-[#fff5e2]":"border-[#dfe7ef] bg-[#f5f9fc]")}><p className="text-sm font-extrabold">Day {d.day}</p><p className="mt-1 text-xs text-[#52667a]">{dateLabel(d.ms)}</p><p className="mt-2 text-xs font-bold">{d.finished?"✓ Completed":d.ms<=now?"Due now":"Scheduled"}</p></div>)}</div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3"><p className="text-sm font-semibold">{due?"A review is due.":nextDue?"Next review: "+dateLabel(nextDue.ms):"All four reviews completed."}</p><button type="button" onClick={beginReview} className={primary}>{due?"Start due review":"Try a sample review"}</button></div>
        {reviewMessage&&<p role="status" className="mt-3 rounded-lg bg-[#e6f4eb] p-3 text-sm font-semibold text-[#216943]">{reviewMessage}</p>}
        {showReview&&cards[reviewIndex].check&&<div><CheckPanel check={cards[reviewIndex].check!} selection={reviewSelection} onSelect={setReviewSelection} onRetry={()=>setReviewSelection(null)}/><button type="button" onClick={finishReview} disabled={reviewSelection!==cards[reviewIndex].check?.correct} className={primary+" mt-3"}>Finish practice</button></div>}
        <p className="mt-3 text-xs leading-relaxed text-[#52667a]">Preview schedule is stored on this browser only; no SMS reminders, official scores or employee data are collected. It does not replace the formal refresher assessment.</p>
      </section>
    </div>}
    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#dfe7ef] px-4 py-3 text-xs text-[#52667a] sm:px-6"><span>Condensed learning preview · official SOP and question bank remain private.</span><button type="button" className="font-semibold underline underline-offset-4" onClick={reset}>Reset lesson preview</button></div>
  </div>;
}
