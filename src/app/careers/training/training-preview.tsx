"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChapterLesson } from "./chapter-one-lesson";
import { chapterTwoQuestions } from "./chapter-two-content";
import { chapterThreeQuestions } from "./chapter-three-content";
import { chapterFourQuestions } from "./chapter-four-content";
import { chapterFiveQuestions } from "./chapter-five-content";
import { chapterSixQuestions } from "./chapter-six-content";
import { chapterSevenQuestions } from "./chapter-seven-content";
import { chapterEightQuestions } from "./chapter-eight-content";
import { chapterNineQuestions } from "./chapter-nine-content";
import { chapterTenQuestions } from "./chapter-ten-content";
import { chapterElevenQuestions } from "./chapter-eleven-content";
import { chapterTwelveQuestions } from "./chapter-twelve-content";
import { chapterThirteenQuestions } from "./chapter-thirteen-content";
import { chapterFourteenQuestions } from "./chapter-fourteen-content";
import { chapterFifteenQuestions } from "./chapter-fifteen-content";
import { chapterSixteenQuestions } from "./chapter-sixteen-content";
import { chapterSeventeenQuestions } from "./chapter-seventeen-content";
import { chapterEighteenQuestions } from "./chapter-eighteen-content";
import { chapterNineteenQuestions } from "./chapter-nineteen-content";
import { chapterTwentyQuestions } from "./chapter-twenty-content";
import { chapterTwentyOneQuestions } from "./chapter-twenty-one-content";
import { chapterTwentyTwoQuestions } from "./chapter-twenty-two-content";
import { chapterTwentyThreeQuestions } from "./chapter-twenty-three-content";

const parts = [
  { title: "Company Foundations", chapters: ["The Shipwrecked Standard", "Safety and Risk Management", "Daily Preparation and Route Management"] },
  { title: "Physical Pool Cleaning", chapters: ["The Anatomy of a Swimming Pool", "Surface Cleaning and Skimmer Baskets", "Brushing and Vacuuming", "Automatic and Robotic Cleaners"] },
  { title: "Equipment and Troubleshooting", chapters: ["Pool Pumps and Circulation", "Pool Filtration Systems", "Pool Automation and Auxiliary Equipment"] },
  { title: "Water Chemistry", chapters: ["Water Chemistry Fundamentals", "Water Testing and Measurement", "Chemical Selection and Dosing", "Diagnosing Water Quality Problems"] },
  { title: "Specialized Services", chapters: ["Hot Tubs and Spas", "Commercial Pool Service", "Service Types and Customer Exceptions"] },
  { title: "Reporting and Quality Control", chapters: ["Skimmer Service Reports", "Final Inspection Before Departure", "Customer Communication and Problem Escalation"] },
  { title: "Employee Performance and Development", chapters: ["Employee Performance Standards", "Technician Qualifications", "Accountability and Professional Growth"] },
].map((part, i, all) => ({ ...part, start: 1 + all.slice(0, i).reduce((n, p) => n + p.chapters.length, 0) }));

type Question = { id: string; text: string; options: string[]; correct: string; seconds: number };
type Answer = { id: string; text: string; selection: string | null; correct: boolean; elapsed: number; limit: number };
type ChapterNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23;
const availableChapters: readonly ChapterNumber[] = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23];
const chapterNames=parts.flatMap(part=>part.chapters);
type Attempt = { chapter: ChapterNumber; kind: "Initial" | "Refresher"; date: string; score: number; answers: Answer[] };
const mockQuestions: Question[] = [
  {
    "id": "demo-1",
    "text": "Your report says you cleaned a basket, but you forgot to clean it. What do you do?",
    "options": [
      "Tell leadership and fix the report and missed work as directed.",
      "Leave the report as it is.",
      "Guess what the basket looked like.",
      "Wait for the customer to complain."
    ],
    "correct": "Tell leadership and fix the report and missed work as directed.",
    "seconds": 15
  },
  {
    "id": "demo-2",
    "text": "What should you do before you mark a pool visit done?",
    "options": [
      "Check your work and make sure the report is true.",
      "Leave as soon as the time is up.",
      "Check every box without looking at the pool.",
      "Let the customer check your work."
    ],
    "correct": "Check your work and make sure the report is true.",
    "seconds": 20
  },
  {
    "id": "demo-3",
    "text": "A customer asks for extra work you aren't allowed to approve. What do you do?",
    "options": [
      "Write down the request and tell leadership.",
      "Give them a price without asking.",
      "Promise a day you can do it.",
      "Ignore their request."
    ],
    "correct": "Write down the request and tell leadership.",
    "seconds": 15
  }
];

function shuffle<T>(items: readonly T[]) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
const dateTime = (date: string) => new Intl.DateTimeFormat("en-US", { timeZone: "America/Chicago", month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" }).format(new Date(date));
const money = (value: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);
const buttonPrimary = "inline-flex items-center justify-center rounded-lg bg-[#123654] px-4 py-3 text-sm font-bold text-white hover:bg-[#214b72] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50";
const buttonSecondary = "inline-flex items-center justify-center rounded-lg border border-[#b9cce0] bg-white px-4 py-3 text-sm font-bold text-[#123654] hover:bg-[#edf5fc] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50";
const panel = "rounded-2xl border border-[#dfe7ef] bg-white shadow-sm";
function Stat({ icon, label, value, detail, active = false }: { icon: string; label: string; value: string; detail?: string; active?: boolean }) {
  return <div className="min-w-0 text-left">
    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#52667a]"><span aria-hidden="true" className={"inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-bold " + (active ? "bg-[#e6f4eb] text-[#216943]" : "bg-[#eef3f8] text-[#52667a]")}>{icon}</span>{label}</div>
    <p className="mt-1.5 text-sm font-extrabold text-[#123654]">{value}</p>{detail && <p className="mt-0.5 text-[11px] leading-snug text-[#52667a]">{detail}</p>}
  </div>;
}
function Header({ role }: { role: "employee" | "admin" }) {
  return <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
    <Link href="/careers" className="text-sm font-semibold underline underline-offset-4">Back to Careers</Link>
    <nav aria-label="Training preview views" className="flex flex-wrap gap-2">
      <Link href="/careers/training" aria-current={role === "employee" ? "page" : undefined} className={role === "employee" ? buttonPrimary : buttonSecondary}>Employee preview</Link>
      <Link href="/careers/training/admin" aria-current={role === "admin" ? "page" : undefined} className={role === "admin" ? buttonPrimary : buttonSecondary}>Admin preview</Link>
    </nav>
  </div>;
}
function Notice({ children }: { children: React.ReactNode }) {
  return <div className="mt-4 rounded-xl border border-[#e9ca89] bg-[#fffaee] px-4 py-3 text-sm leading-relaxed text-[#735313]">{children}</div>;
}

export function EmployeePreview() {
  const [activeChapter, setActiveChapter] = useState<ChapterNumber>(1);
  const [reviewedByChapter,setReviewedByChapter] = useState<Record<ChapterNumber,boolean>>({1:false,2:false,3:false,4:false,5:false,6:false,7:false,8:false,9:false,10:false,11:false,12:false,13:false,14:false,15:false,16:false,17:false,18:false,19:false,20:false,21:false,22:false,23:false});
  const reviewed=reviewedByChapter[activeChapter];
  const setReviewedOne=useCallback((done:boolean)=>setReviewedByChapter(old=>old[1]===done?old:{...old,1:done}),[]);
  const setReviewedTwo=useCallback((done:boolean)=>setReviewedByChapter(old=>old[2]===done?old:{...old,2:done}),[]);
  const setReviewedThree=useCallback((done:boolean)=>setReviewedByChapter(old=>old[3]===done?old:{...old,3:done}),[]);
  const setReviewedFour=useCallback((done:boolean)=>setReviewedByChapter(old=>old[4]===done?old:{...old,4:done}),[]);
  const setReviewedFive=useCallback((done:boolean)=>setReviewedByChapter(old=>old[5]===done?old:{...old,5:done}),[]);
  const setReviewedSix=useCallback((done:boolean)=>setReviewedByChapter(old=>old[6]===done?old:{...old,6:done}),[]);
  const setReviewedSeven=useCallback((done:boolean)=>setReviewedByChapter(old=>old[7]===done?old:{...old,7:done}),[]);
  const setReviewedEight=useCallback((done:boolean)=>setReviewedByChapter(old=>old[8]===done?old:{...old,8:done}),[]);
  const setReviewedNine=useCallback((done:boolean)=>setReviewedByChapter(old=>old[9]===done?old:{...old,9:done}),[]);
  const setReviewedTen=useCallback((done:boolean)=>setReviewedByChapter(old=>old[10]===done?old:{...old,10:done}),[]);
  const setReviewedEleven=useCallback((done:boolean)=>setReviewedByChapter(old=>old[11]===done?old:{...old,11:done}),[]);
  const setReviewedTwelve=useCallback((done:boolean)=>setReviewedByChapter(old=>old[12]===done?old:{...old,12:done}),[]);
  const setReviewedThirteen=useCallback((done:boolean)=>setReviewedByChapter(old=>old[13]===done?old:{...old,13:done}),[]);
  const setReviewedFourteen=useCallback((done:boolean)=>setReviewedByChapter(old=>old[14]===done?old:{...old,14:done}),[]);
  const setReviewedFifteen=useCallback((done:boolean)=>setReviewedByChapter(old=>old[15]===done?old:{...old,15:done}),[]);
  const setReviewedSixteen=useCallback((done:boolean)=>setReviewedByChapter(old=>old[16]===done?old:{...old,16:done}),[]);
  const setReviewedSeventeen=useCallback((done:boolean)=>setReviewedByChapter(old=>old[17]===done?old:{...old,17:done}),[]);
  const setReviewedEighteen=useCallback((done:boolean)=>setReviewedByChapter(old=>old[18]===done?old:{...old,18:done}),[]);
  const setReviewedNineteen=useCallback((done:boolean)=>setReviewedByChapter(old=>old[19]===done?old:{...old,19:done}),[]);
  const setReviewedTwenty=useCallback((done:boolean)=>setReviewedByChapter(old=>old[20]===done?old:{...old,20:done}),[]);
  const setReviewedTwentyOne=useCallback((done:boolean)=>setReviewedByChapter(old=>old[21]===done?old:{...old,21:done}),[]);
  const setReviewedTwentyTwo=useCallback((done:boolean)=>setReviewedByChapter(old=>old[22]===done?old:{...old,22:done}),[]);
  const setReviewedTwentyThree=useCallback((done:boolean)=>setReviewedByChapter(old=>old[23]===done?old:{...old,23:done}),[]);
  const questionBank=activeChapter===1?mockQuestions:activeChapter===2?chapterTwoQuestions:activeChapter===3?chapterThreeQuestions:activeChapter===4?chapterFourQuestions:activeChapter===5?chapterFiveQuestions:activeChapter===6?chapterSixQuestions:activeChapter===7?chapterSevenQuestions:activeChapter===8?chapterEightQuestions:activeChapter===9?chapterNineQuestions:activeChapter===10?chapterTenQuestions:activeChapter===11?chapterElevenQuestions:activeChapter===12?chapterTwelveQuestions:activeChapter===13?chapterThirteenQuestions:activeChapter===14?chapterFourteenQuestions:activeChapter===15?chapterFifteenQuestions:activeChapter===16?chapterSixteenQuestions:activeChapter===17?chapterSeventeenQuestions:activeChapter===18?chapterEighteenQuestions:activeChapter===19?chapterNineteenQuestions:activeChapter===20?chapterTwentyQuestions:activeChapter===21?chapterTwentyOneQuestions:activeChapter===22?chapterTwentyTwoQuestions:chapterTwentyThreeQuestions;
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [index, setIndex] = useState(0);
  const [remaining, setRemaining] = useState(0);
  const [kind, setKind] = useState<Attempt["kind"]>("Initial");
  const [stage, setStage] = useState<"idle" | "test" | "results">("idle");
  const [historyOpen, setHistoryOpen] = useState<Record<number,boolean>>({});
  const lessonOne = useRef<HTMLElement>(null);
  const lessonTwo = useRef<HTMLElement>(null);
  const lessonThree = useRef<HTMLElement>(null);
  const lessonFour=useRef<HTMLElement>(null);
  const lessonFive=useRef<HTMLElement>(null);
  const lessonSix=useRef<HTMLElement>(null);
  const lessonSeven=useRef<HTMLElement>(null);
  const lessonEight=useRef<HTMLElement>(null);
  const lessonNine=useRef<HTMLElement>(null);
  const lessonTen=useRef<HTMLElement>(null);
  const lessonEleven=useRef<HTMLElement>(null);
  const lessonTwelve=useRef<HTMLElement>(null);
  const lessonThirteen=useRef<HTMLElement>(null);
  const lessonFourteen=useRef<HTMLElement>(null);
  const lessonFifteen=useRef<HTMLElement>(null);
  const lessonSixteen=useRef<HTMLElement>(null);
  const lessonSeventeen=useRef<HTMLElement>(null);
  const lessonEighteen=useRef<HTMLElement>(null);
  const lessonNineteen=useRef<HTMLElement>(null);
  const lessonTwenty=useRef<HTMLElement>(null);
  const lessonTwentyOne=useRef<HTMLElement>(null);
  const lessonTwentyTwo=useRef<HTMLElement>(null);
  const lessonTwentyThree=useRef<HTMLElement>(null);
  function openLesson(chapter:ChapterNumber) {
    (chapter===1?lessonOne:chapter===2?lessonTwo:chapter===3?lessonThree:chapter===4?lessonFour:chapter===5?lessonFive:chapter===6?lessonSix:chapter===7?lessonSeven:chapter===8?lessonEight:chapter===9?lessonNine:chapter===10?lessonTen:chapter===11?lessonEleven:chapter===12?lessonTwelve:chapter===13?lessonThirteen:chapter===14?lessonFourteen:chapter===15?lessonFifteen:chapter===16?lessonSixteen:chapter===17?lessonSeventeen:chapter===18?lessonEighteen:chapter===19?lessonNineteen:chapter===20?lessonTwenty:chapter===21?lessonTwentyOne:chapter===22?lessonTwentyTwo:lessonTwentyThree).current?.scrollIntoView({behavior:"smooth",block:"start"});
  }
  function chooseChapter(chapter:ChapterNumber,scroll=false) {
    if(stage==="test")return;
    setActiveChapter(chapter);
    setStage(attempts.some(a=>a.chapter===chapter)?"results":"idle");
    if(scroll)window.requestAnimationFrame(()=>openLesson(chapter));
  }
  const assessment = useRef<HTMLElement>(null);
  function openAssessment() { assessment.current?.scrollIntoView({behavior:"smooth",block:"start"}); }
  const startAt = useRef(0);
  const answered = useRef(false);
  const latest = attempts.filter(a=>a.chapter===activeChapter).at(-1);
  const refreshers = attempts.filter(a => a.kind === "Refresher");
  const question = questions[index];

  function startTest(type: Attempt["kind"]) {
    if(!reviewed)return;
    const next = shuffle(questionBank).map(q => ({ ...q, options: shuffle(q.options) }));
    setQuestions(next); setAnswers([]); setIndex(0); setKind(type); setRemaining(next[0].seconds * 1000);
    answered.current = true; setStage("test");
    window.requestAnimationFrame(openAssessment);
  }
  function answer(selection: string | null) {
    if (stage !== "test" || !question || answered.current) return;
    answered.current = true;
    const elapsed = Math.max(0, performance.now() - startAt.current);
    const expired = elapsed >= question.seconds * 1000;
    const correct = !expired && selection === question.correct;
    const result = { id: question.id, text: question.text, selection: expired ? null : selection, correct, elapsed: Math.min(elapsed, question.seconds * 1000), limit: question.seconds };
    const nextAnswers = [...answers, result]; setAnswers(nextAnswers);
    if (index + 1 === questions.length) {
      const score = Math.round(100 * nextAnswers.filter(a => a.correct).length / nextAnswers.length);
      setAttempts(old => [...old, { chapter:activeChapter, kind, date: new Date().toISOString(), score, answers: nextAnswers }]); setStage("results");
      window.requestAnimationFrame(openAssessment);
    } else {
      setIndex(index + 1); setRemaining(questions[index + 1].seconds * 1000);
    }
  }
  useEffect(() => {
    if (stage !== "test" || !question) return;
    answered.current = false;
    startAt.current = performance.now();
    const tick = () => {
      const ms = Math.max(0, question.seconds * 1000 - (performance.now() - startAt.current));
      setRemaining(ms);
      if (ms === 0) answer(null);
    };
    const interval = window.setInterval(tick, 100);
    return () => window.clearInterval(interval);
    // The current question and answers are fixed for each interval.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage, index, question]);

  return <div className="bg-[#f6f9fc] text-navy">
    <div className="container-page pb-16 pt-[calc(var(--header-stack-height)+2rem)] md:pb-24">
      <Header role="employee"/>
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#366da9]">Shipwrecked Pools</p>
      <h1 className="mt-2 text-[clamp(2.2rem,4vw,3.5rem)] font-extrabold leading-tight tracking-tight">Training Academy</h1>
      <Notice><strong>Training preview.</strong> Try the lesson and practice test. Lesson progress and review dates save on this device. Practice test scores reset when you leave this page. No employee accounts or official scores yet.</Notice>
      <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_20rem]">
        <section className={panel + " p-5 md:p-6"}>
          <h2 className="text-lg font-extrabold">Ready to learn?</h2>
          <p className="mt-2 text-sm text-[#52667a]">Choose a chapter. Learn at your own speed, then take the timed test when you’re ready.</p>
          <div className="mt-4 grid gap-2 sm:grid-cols-2" aria-label="Choose chapter">
            {availableChapters.map(chapter=><button key={chapter} type="button" disabled={stage==="test"} aria-pressed={activeChapter===chapter} onClick={()=>chooseChapter(chapter)} className={"rounded-xl border p-3 text-left transition disabled:opacity-50 "+(activeChapter===chapter?"border-[#366da9] bg-[#eaf2fa]":"border-[#dfe7ef] bg-white hover:bg-[#f5f9fc]")}><span className="block text-xs font-bold text-[#366da9]">Chapter {chapter}</span><span className="mt-1 block text-sm font-extrabold">{chapterNames[chapter-1]}</span></button>)}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" disabled={stage==="test"} className={buttonPrimary} onClick={()=>openLesson(activeChapter)}>{reviewed?"Review":"Start / continue"} Chapter {activeChapter} →</button>
            <button type="button" className={buttonSecondary} onClick={openAssessment}>Chapter {activeChapter} assessment</button>
          </div>
        </section>
        <section className={panel + " p-5"}>
          <h2 className="text-lg font-extrabold">Employee sign-in</h2>
          <p className="mt-1 text-sm text-[#52667a]">Sign in with a text code. You'll need an invite.</p>
          <label className="mt-3 block text-xs font-bold text-[#52667a]" htmlFor="demo-phone">Mobile number</label>
          <input id="demo-phone" disabled placeholder="(•••) •••-••••" className="mt-1 block w-full rounded-lg border border-[#dfe7ef] bg-[#f5f7fa] px-3 py-2 text-sm"/>
          <button disabled className={buttonPrimary + " mt-2 w-full"}>Send verification code</button>
          <p className="mt-2 text-xs text-[#52667a]">Sign-in isn't connected in this preview.</p>
        </section>
      </div>
      <section ref={lessonOne} hidden={stage==="test"||activeChapter!==1} className={panel + " mt-8 scroll-mt-36 overflow-hidden"}>
        <ChapterLesson chapter={1} onReviewedChange={setReviewedOne} onOpenAssessment={openAssessment}/>
      </section>
      <section ref={lessonTwo} hidden={stage==="test"||activeChapter!==2} className={panel + " mt-8 scroll-mt-36 overflow-hidden"}>
        <ChapterLesson chapter={2} onReviewedChange={setReviewedTwo} onOpenAssessment={openAssessment}/>
      </section>
      <section ref={lessonThree} hidden={stage==="test"||activeChapter!==3} className={panel + " mt-8 scroll-mt-36 overflow-hidden"}>
        <ChapterLesson chapter={3} onReviewedChange={setReviewedThree} onOpenAssessment={openAssessment}/>
      </section>
      <section ref={lessonFour} hidden={stage==="test"||activeChapter!==4} className={panel + " mt-8 scroll-mt-36 overflow-hidden"}>
        <ChapterLesson chapter={4} onReviewedChange={setReviewedFour} onOpenAssessment={openAssessment}/>
      </section>
      <section ref={lessonFive} hidden={stage==="test"||activeChapter!==5} className={panel + " mt-8 scroll-mt-36 overflow-hidden"}>
        <ChapterLesson chapter={5} onReviewedChange={setReviewedFive} onOpenAssessment={openAssessment}/>
      </section>
      <section ref={lessonSix} hidden={stage==="test"||activeChapter!==6} className={panel + " mt-8 scroll-mt-36 overflow-hidden"}>
        <ChapterLesson chapter={6} onReviewedChange={setReviewedSix} onOpenAssessment={openAssessment}/>
      </section>
      <section ref={lessonSeven} hidden={stage==="test"||activeChapter!==7} className={panel + " mt-8 scroll-mt-36 overflow-hidden"}>
        <ChapterLesson chapter={7} onReviewedChange={setReviewedSeven} onOpenAssessment={openAssessment}/>
      </section>
      <section ref={lessonEight} hidden={stage==="test"||activeChapter!==8} className={panel + " mt-8 scroll-mt-36 overflow-hidden"}>
        <ChapterLesson chapter={8} onReviewedChange={setReviewedEight} onOpenAssessment={openAssessment}/>
      </section>
      <section ref={lessonNine} hidden={stage==="test"||activeChapter!==9} className={panel + " mt-8 scroll-mt-36 overflow-hidden"}>
        <ChapterLesson chapter={9} onReviewedChange={setReviewedNine} onOpenAssessment={openAssessment}/>
      </section>
      <section ref={lessonTen} hidden={stage==="test"||activeChapter!==10} className={panel + " mt-8 scroll-mt-36 overflow-hidden"}>
        <ChapterLesson chapter={10} onReviewedChange={setReviewedTen} onOpenAssessment={openAssessment}/>
      </section>
      <section ref={lessonEleven} hidden={stage==="test"||activeChapter!==11} className={panel + " mt-8 scroll-mt-36 overflow-hidden"}>
        <ChapterLesson chapter={11} onReviewedChange={setReviewedEleven} onOpenAssessment={openAssessment}/>
      </section>
      <section ref={lessonTwelve} hidden={stage==="test"||activeChapter!==12} className={panel + " mt-8 scroll-mt-36 overflow-hidden"}>
        <ChapterLesson chapter={12} onReviewedChange={setReviewedTwelve} onOpenAssessment={openAssessment}/>
      </section>
      <section ref={lessonThirteen} hidden={stage==="test"||activeChapter!==13} className={panel + " mt-8 scroll-mt-36 overflow-hidden"}>
        <ChapterLesson chapter={13} onReviewedChange={setReviewedThirteen} onOpenAssessment={openAssessment}/>
      </section>
      <section ref={lessonFourteen} hidden={stage==="test"||activeChapter!==14} className={panel + " mt-8 scroll-mt-36 overflow-hidden"}>
        <ChapterLesson chapter={14} onReviewedChange={setReviewedFourteen} onOpenAssessment={openAssessment}/>
      </section>
      <section ref={lessonFifteen} hidden={stage==="test"||activeChapter!==15} className={panel + " mt-8 scroll-mt-36 overflow-hidden"}>
        <ChapterLesson chapter={15} onReviewedChange={setReviewedFifteen} onOpenAssessment={openAssessment}/>
      </section>
      <section ref={lessonSixteen} hidden={stage==="test"||activeChapter!==16} className={panel + " mt-8 scroll-mt-36 overflow-hidden"}>
        <ChapterLesson chapter={16} onReviewedChange={setReviewedSixteen} onOpenAssessment={openAssessment}/>
      </section>
      <section ref={lessonSeventeen} hidden={stage==="test"||activeChapter!==17} className={panel + " mt-8 scroll-mt-36 overflow-hidden"}>
        <ChapterLesson chapter={17} onReviewedChange={setReviewedSeventeen} onOpenAssessment={openAssessment}/>
      </section>
      <section ref={lessonEighteen} hidden={stage==="test"||activeChapter!==18} className={panel + " mt-8 scroll-mt-36 overflow-hidden"}>
        <ChapterLesson chapter={18} onReviewedChange={setReviewedEighteen} onOpenAssessment={openAssessment}/>
      </section>
      <section ref={lessonNineteen} hidden={stage==="test"||activeChapter!==19} className={panel + " mt-8 scroll-mt-36 overflow-hidden"}>
        <ChapterLesson chapter={19} onReviewedChange={setReviewedNineteen} onOpenAssessment={openAssessment}/>
      </section>
      <section ref={lessonTwenty} hidden={stage==="test"||activeChapter!==20} className={panel + " mt-8 scroll-mt-36 overflow-hidden"}>
        <ChapterLesson chapter={20} onReviewedChange={setReviewedTwenty} onOpenAssessment={openAssessment}/>
      </section>
      <section ref={lessonTwentyOne} hidden={stage==="test"||activeChapter!==21} className={panel + " mt-8 scroll-mt-36 overflow-hidden"}>
        <ChapterLesson chapter={21} onReviewedChange={setReviewedTwentyOne} onOpenAssessment={openAssessment}/>
      </section>
      <section ref={lessonTwentyTwo} hidden={stage==="test"||activeChapter!==22} className={panel + " mt-8 scroll-mt-36 overflow-hidden"}>
        <ChapterLesson chapter={22} onReviewedChange={setReviewedTwentyTwo} onOpenAssessment={openAssessment}/>
      </section>
      <section ref={lessonTwentyThree} hidden={stage==="test"||activeChapter!==23} className={panel + " mt-8 scroll-mt-36 overflow-hidden"}>
        <ChapterLesson chapter={23} onReviewedChange={setReviewedTwentyThree} onOpenAssessment={openAssessment}/>
      </section>
      <section ref={assessment} aria-labelledby="chapter-assessment" className={panel + " mt-10 scroll-mt-36 overflow-hidden border-[#b9cce0]"}>
        <div className="border-b border-[#dfe7ef] bg-[#123654] px-5 py-5 text-white md:px-7"><p className="text-xs font-bold uppercase tracking-wide text-[#c4d9ed]">Chapter {activeChapter} · Timed test</p><h2 id="chapter-assessment" className="mt-1 text-2xl font-extrabold text-white">Assessment</h2><p className="mt-1 text-sm text-[#e4eef7]">This is separate from the training activities.</p></div>
        <div className="p-5 md:p-7">
          {stage === "idle" && <><h3 className="text-lg font-extrabold">Ready to test what you know?</h3><p className="mt-1 text-sm text-[#52667a]">Answer {questionBank.length} practice questions, one at a time. Each has a timer. You’ll see your score and how long you took at the end.</p><button disabled={!reviewed} onClick={() => startTest("Initial")} className={buttonPrimary + " mt-4"}>Start practice test</button>{!reviewed && <p className="mt-2 text-xs text-[#52667a]">Finish Chapter {activeChapter} before starting the test.</p>}</>}
          {stage === "test" && question && <>
            <div className="flex items-center justify-between gap-3"><p className="text-sm font-bold">Question {index + 1} of {questions.length}</p><span aria-live="off" className={"rounded-full px-3 py-1 text-sm font-extrabold tabular-nums " + (remaining <= 5000 ? "bg-[#fff2d5] text-[#805710]" : "bg-[#eaf2fa] text-[#123654]")}>{Math.ceil(remaining / 1000)} sec</span></div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#e9eff5]"><div className="h-full rounded-full bg-[#366da9]" style={{width: String(Math.max(0, remaining / (question.seconds * 1000) * 100)) + "%"}}/></div>
            <h3 className="mt-5 text-xl font-extrabold leading-snug">{question.text}</h3>
            <div className="mt-4 grid gap-2 md:grid-cols-2">{question.options.map((choice, i) => <button key={choice} onClick={() => answer(choice)} className="flex items-center gap-3 rounded-lg border border-[#b9cce0] p-4 text-left text-sm font-semibold hover:bg-[#eaf2fa] focus-visible:outline focus-visible:outline-2"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#f0f4f8] font-extrabold">{String.fromCharCode(65+i)}</span>{choice}</button>)}</div>
          </>}
          {stage === "results" && latest && <div>
            <div className="flex flex-wrap items-center justify-between gap-3"><div><h3 className="text-xl font-extrabold">Practice test complete</h3><p className="text-sm text-[#52667a]">{latest.kind} · {dateTime(latest.date)}</p></div><span className="rounded-xl bg-[#eaf2fa] px-5 py-3 text-2xl font-extrabold">{latest.score}%</span></div>
            <div className="mt-4 divide-y divide-[#e9eff5] rounded-xl border border-[#dfe7ef]">{latest.answers.map((a,i) => <div key={a.id} className="flex flex-wrap justify-between gap-2 p-3 text-sm"><div className="min-w-0 flex-1"><p className="font-semibold">{i+1}. {a.text}</p><p className="mt-1 text-xs text-[#52667a]">{a.selection ?? "No answer — timed out"}</p></div><div className="shrink-0 text-right"><p className={a.correct ? "font-bold text-[#216943]" : "font-bold text-[#9b5420]"}>{a.correct ? "Correct" : a.selection ? "Incorrect" : "Timeout"}</p><p className="text-xs tabular-nums text-[#52667a]">{(a.elapsed / 1000).toFixed(1)}s / {a.limit}s</p></div></div>)}</div>
            {activeChapter===2&&latest.score!==100&&<p className="mt-3 rounded-lg bg-[#fff5e2] p-3 text-sm font-semibold text-[#805710]">Review any missed safety rules before trying again. This practice score is not permission to work on equipment.</p>}
            <button disabled={!reviewed} onClick={() => startTest("Refresher")} className={buttonPrimary + " mt-4"}>Take practice refresher</button><p className="mt-2 text-xs text-[#52667a]">See your refresher scores when you open Part {parts.findIndex(p=>activeChapter>=p.start&&activeChapter<p.start+p.chapters.length)+1}. These are practice scores.</p>
          </div>}
        </div>
      </section>
      <details hidden={stage === "test"} className={panel + " group/curriculum mt-8 overflow-hidden"}>
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-5 [&::-webkit-details-marker]:hidden"><div><h2 className="text-xl font-extrabold">Your curriculum</h2><p className="mt-1 text-sm text-[#52667a]">7 parts · 23 chapters</p></div><span aria-hidden="true" className="text-2xl font-bold text-[#366da9] transition group-open/curriculum:rotate-180">⌄</span></summary>
        <div className="space-y-3 border-t border-[#dfe7ef] bg-[#f6f9fc] p-3 sm:p-5">
        {parts.map((part, p) => {
          const availableInPart=availableChapters.filter(ch=>ch>=part.start&&ch<part.start+part.chapters.length);
          const reviewedCount=availableInPart.filter(ch=>reviewedByChapter[ch]).length;
          const testedCount=availableInPart.filter(ch=>attempts.some(a=>a.chapter===ch)).length;
          const partRefreshers=refreshers.filter(a=>availableInPart.includes(a.chapter));
          const open=Boolean(historyOpen[p]);
          return <details key={part.title} className={panel + " group/part overflow-hidden"}>
            <summary className="cursor-pointer list-none px-4 py-4 md:px-6 [&::-webkit-details-marker]:hidden">
              <div className="flex items-center justify-between gap-3">
                <div><p className="text-xs font-bold uppercase tracking-wide text-[#366da9]">Part {p + 1}</p><h3 className="mt-1 text-base font-extrabold">{part.title}</h3><p className="mt-1 text-xs text-[#52667a]">{part.chapters.length} chapters</p></div>
                <span aria-hidden="true" className="text-xl font-bold text-[#52667a] transition group-open/part:rotate-180">⌄</span>
              </div>
            </summary>
            <div className="border-t border-[#dfe7ef] px-4 md:px-6">
                <div className="grid grid-cols-3 gap-2.5 border-b border-[#e9eff5] py-4 md:gap-5">
                  <Stat icon="✓" label="Reviewed" value={String(reviewedCount) + " / " + part.chapters.length} active={reviewedCount>0}/>
                  <Stat icon="◎" label="Tested" value={testedCount ? testedCount+" / "+part.chapters.length : "Not tested"} detail={testedCount ? "Scores below" : "0 / " + part.chapters.length} active={testedCount>0}/>
                  <Stat icon="↻" label="Refreshers" value={String(partRefreshers.length)} detail={partRefreshers.length ? "Expand history below" : undefined} active={partRefreshers.length > 0}/>
                </div>
              {part.chapters.map((name, offset) => {
                const number = part.start + offset;
                const available=availableInPart.includes(number as ChapterNumber);
                const chapterLast=attempts.filter(a=>a.chapter===number).at(-1);
                const chapterRefresherCount=refreshers.filter(a=>a.chapter===number).length;
                return <div key={number} className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e9eff5] py-4 last:border-0">
                  <div className="flex items-center gap-3"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#eaf2fa] text-sm font-extrabold">{number}</span><div><p className="text-sm font-bold">{name}</p><p className="mt-0.5 text-xs text-[#52667a]">{available ? (reviewedByChapter[number as ChapterNumber] ? "✓ Preview reviewed" : "Interactive lesson · preview") : "Planned"}</p>{available&&<p className="mt-1 text-xs text-[#52667a]">{chapterLast? "◎ "+chapterLast.score+"% · "+dateTime(chapterLast.date):"◎ Not tested"} · ↻ {chapterRefresherCount} {chapterRefresherCount===1?"refresher":"refreshers"}</p>}</div></div>
                  {available && <button onClick={()=>chooseChapter(number as ChapterNumber,true)} className={buttonSecondary}>Open Chapter {number}</button>}
                </div>;
              })}
              {availableInPart.length>0 && <div className="mb-3 rounded-lg bg-[#f6f9fc] p-3">
                <button className="flex w-full items-center justify-between gap-3 text-sm font-bold" aria-expanded={open} onClick={() => setHistoryOpen(o => ({...o,[p]:!o[p]}))}>Refresher history ({partRefreshers.length}) <span aria-hidden="true">{open ? "−" : "+"}</span></button>
                {open && <div className="mt-3 space-y-2">{partRefreshers.length ? partRefreshers.map((attempt, i) => <div key={i} className="flex items-center justify-between rounded-md border border-[#dfe7ef] bg-white p-3 text-sm"><span>Chapter {attempt.chapter} · {dateTime(attempt.date)}</span><strong>{attempt.score}%</strong></div>) : <p className="text-sm text-[#52667a]">No demo refreshers completed.</p>}</div>}
              </div>}
            </div>
          </details>;
        })}
        </div>
      </details>


    </div>
  </div>;
}

type Cost = { label: string; amount: number };
type Event = { date: string; category: string; status: "Confirmed" | "Needs review"; source: string; cost: number; chapter: string };
const sampleEmployees = [
  { name: "Sample Technician A", role: "Route technician", reviewed: 8, score: 92, refreshers: 2, costs: [{label:"Regular service labor + employer burden",amount:820},{label:"Incremental callback labor + burden",amount:54},{label:"Customer credits",amount:60},{label:"Verified equipment-related incremental cost",amount:0}], events: [{date:"Dec 29",category:"Basket service omitted",status:"Confirmed",source:"SixthSail · sample flag A-01",cost:54,chapter:"5 — Surface Cleaning and Skimmer Baskets"},{date:"Dec 30",category:"Incomplete service",status:"Confirmed",source:"SixthSail · sample flag A-02",cost:60,chapter:"19 — Final Inspection Before Departure"},{date:"Dec 31",category:"Equipment issue",status:"Needs review",source:"SixthSail · sample flag A-03",cost:0,chapter:"8 — Pool Pumps and Circulation"}], history:[{date:"Dec 29, 2026",chapter:"5",score:95},{date:"Dec 30, 2026",chapter:"19",score:92}] },
  { name: "Sample Technician B", role: "Route technician", reviewed: 6, score: 90, refreshers: 1, costs: [{label:"Regular service labor + employer burden",amount:675},{label:"Incremental callback labor + burden",amount:36},{label:"Customer credits",amount:0},{label:"Verified equipment-related incremental cost",amount:0}], events: [{date:"Dec 30",category:"Report exception",status:"Confirmed",source:"SixthSail · sample flag B-01",cost:36,chapter:"18 — Skimmer Service Reports"}], history:[{date:"Dec 30, 2026",chapter:"18",score:90}] },
] satisfies {name:string;role:string;reviewed:number;score:number;refreshers:number;costs:Cost[];events:Event[];history:{date:string;chapter:string;score:number}[]}[];
const sum = (costs: Cost[]) => costs.reduce((n,c) => n+c.amount,0);

export function AdminPreview() {
  const [filter,setFilter] = useState("all");
  const employees = filter === "all" ? sampleEmployees : sampleEmployees.filter((_,i)=>String(i)===filter);
  const confirmed = employees.reduce((n,e)=>n+e.events.filter(x=>x.status==="Confirmed").length,0);
  const pending = employees.reduce((n,e)=>n+e.events.filter(x=>x.status==="Needs review").length,0);
  const refreshers = employees.reduce((n,e)=>n+e.refreshers,0);
  const total = employees.reduce((n,e)=>n+sum(e.costs),0);
  const extra = employees.reduce((n,e)=>n+sum(e.costs.slice(1)),0);
  return <div className="bg-[#f6f9fc] text-navy">
    <div className="container-page pb-16 pt-[calc(var(--header-stack-height)+2rem)] md:pb-24">
      <Header role="admin"/>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><p className="text-xs font-bold uppercase tracking-[0.14em] text-[#366da9]">Shipwrecked Pools · Management</p><h1 className="mt-2 text-[clamp(2.2rem,4vw,3.5rem)] font-extrabold leading-tight tracking-tight">Training &amp; Accountability</h1><p className="mt-2 text-sm text-[#52667a]">Employee competencies, verified service issues, corrective training and incremental operating cost.</p></div>
        <div className="rounded-lg border border-[#dfe7ef] bg-white px-4 py-3 text-sm font-semibold">Sample reporting period: Dec 28–31, 2026</div>
      </div>
      <Notice><strong>Admin layout preview · simulated data.</strong> This page contains fictional sample technicians and costs, not live employees or SixthSail records. Production access must enforce SMS verification and the administrator role on the server.</Notice>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3"><h2 className="font-extrabold">Team overview</h2><label className="flex items-center gap-2 text-sm font-semibold">Technician <select value={filter} onChange={e=>setFilter(e.target.value)} className="rounded-lg border border-[#b9cce0] bg-white px-3 py-2"><option value="all">All sample technicians</option>{sampleEmployees.map((e,i)=><option key={e.name} value={String(i)}>{e.name}</option>)}</select></label></div>
      <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-5">
        {[["Confirmed infractions",String(confirmed),"Reviewed evidence"],["Flags awaiting review",String(pending),"Not counted as confirmed"],["Completed refreshers",String(refreshers),"All sample attempts"],["Incremental issue cost",money(extra),"Verified sample costs"],["Total employee cost",money(total),"Regular cost + incremental"]].map(([label,value,detail])=><div key={label} className={panel+" p-4"}><p className="text-xs font-bold text-[#52667a]">{label}</p><p className="mt-2 text-2xl font-extrabold tabular-nums">{value}</p><p className="mt-1 text-xs leading-snug text-[#52667a]">{detail}</p></div>)}
      </div>
      <section className={panel+" mt-6 overflow-hidden"}>
        <div className="border-b border-[#dfe7ef] p-5"><h2 className="text-lg font-extrabold">Technician performance</h2><p className="mt-1 text-sm text-[#52667a]">Expand a technician to inspect evidence, refresher history and cost categories.</p></div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead className="bg-[#f0f5fa] text-xs font-bold text-[#52667a]"><tr>{["Technician","Reviewed","Latest test","Confirmed","Pending flags","Refreshers","Issue cost","Total cost"].map(h=><th key={h} className="whitespace-nowrap px-4 py-3">{h}</th>)}</tr></thead>
            <tbody className="divide-y divide-[#e9eff5]">{employees.map(e=><tr key={e.name}><td className="px-4 py-4 font-bold">{e.name}<p className="text-xs font-normal text-[#52667a]">{e.role}</p></td><td className="px-4 py-4">{e.reviewed}/23</td><td className="px-4 py-4 font-bold">{e.score}%</td><td className="px-4 py-4">{e.events.filter(x=>x.status==="Confirmed").length}</td><td className="px-4 py-4">{e.events.filter(x=>x.status==="Needs review").length}</td><td className="px-4 py-4">{e.refreshers}</td><td className="px-4 py-4 font-bold">{money(sum(e.costs.slice(1)))}</td><td className="px-4 py-4 font-bold">{money(sum(e.costs))}</td></tr>)}</tbody>
          </table>
        </div>
      </section>
      <div className="mt-6 space-y-3">{employees.map(e=><details key={e.name} className={panel+" group"}>
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-5 [&::-webkit-details-marker]:hidden"><div><h3 className="font-extrabold">{e.name}</h3><p className="mt-1 text-xs text-[#52667a]">Evidence · corrective training · cost details</p></div><span aria-hidden="true" className="text-xl transition group-open:rotate-180">⌄</span></summary>
        <div className="grid gap-6 border-t border-[#dfe7ef] p-5 lg:grid-cols-[1.6fr_1fr]">
          <div><h4 className="font-extrabold">SixthSail issue log</h4><div className="mt-3 divide-y divide-[#e9eff5]">{e.events.map((event,i)=><div key={i} className="py-3 first:pt-0"><div className="flex flex-wrap items-center justify-between gap-2"><p className="font-bold">{event.category}</p><span className={"rounded-full px-2.5 py-1 text-xs font-bold "+(event.status==="Confirmed"?"bg-[#e6f4eb] text-[#216943]":"bg-[#fff2d5] text-[#805710]")}>{event.status}</span></div><p className="mt-1 text-xs text-[#52667a]">{event.date} · {event.source}</p><p className="mt-2 text-sm">Training: {event.chapter}</p><p className="text-xs text-[#52667a]">{event.status==="Needs review"?"Cause/cost not attributed until reviewed":"Verified sample incremental cost: "+money(event.cost)}</p></div>)}</div>
          <h4 className="mt-6 font-extrabold">Refresher history</h4><div className="mt-2 divide-y divide-[#e9eff5]">{e.history.map((r,i)=><div key={i} className="flex items-center justify-between gap-2 py-2 text-sm"><span>Chapter {r.chapter} · {r.date}</span><strong>{r.score}%</strong></div>)}</div></div>
          <div><h4 className="font-extrabold">Employee cost breakdown</h4><div className="mt-3 space-y-3">{e.costs.map(c=><div key={c.label} className="flex items-start justify-between gap-3 text-sm"><span className="text-[#52667a]">{c.label}</span><strong className="shrink-0 tabular-nums">{money(c.amount)}</strong></div>)}<div className="flex justify-between border-t border-[#dfe7ef] pt-3 font-extrabold"><span>Total</span><span>{money(sum(e.costs))}</span></div></div><p className="mt-5 rounded-lg bg-[#f0f5fa] p-3 text-xs leading-relaxed text-[#52667a]">Operational cost is not a wage deduction or proof of employee fault. Separate previously counted payroll from genuinely additional cost; equipment failures require verified cause and supporting evidence.</p></div>
        </div>
      </details>)}</div>
    </div>
  </div>;
}
