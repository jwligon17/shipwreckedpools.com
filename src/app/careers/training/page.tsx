import Link from "next/link";

import { TrainingPracticeQuiz } from "./training-practice-quiz";

export const metadata = {
  title: "Pool Service Training Guides | Shipwrecked Pools",
  description:
    "Free introductory pool service training guides and a timed practice knowledge check from Shipwrecked Pools.",
  alternates: { canonical: "/careers/training" },
};

const modules = [
  {
    title: "1. Start every stop with the customer instructions",
    purpose: "Know what is included before starting work.",
    steps: [
      "Open the correct Skimmer customer record and read the current notes and assigned tasks before touching equipment.",
      "Identify any customer-specific rules for access, gates, pets, equipment, robots, and approved cleaning scope.",
      "Take an honest before photo and assess the pool, spa, water level, and equipment for hazards.",
      "If the assigned service cannot be completed safely or equipment is not functioning, stop that task and report the exception. Never mark unperformed work complete.",
    ],
  },
  {
    title: "2. Baskets, pumps, and automatic cleaners",
    purpose: "Remove debris without skipping or damaging equipment.",
    steps: [
      "Clean each applicable skimmer basket and inspect each assigned cleaner, including surface-skimming and underwater robots when present.",
      "Empty robot debris containers as instructed, inspect for obvious obstructions, and return cleaners to their required operating condition.",
      "Service the pump strainer basket only where authorized and allowed by the customer's equipment-specific instructions. Some sites prohibit opening particular pumps.",
      "Before opening an approved pump strainer, shut equipment down, isolate applicable energy, and relieve system pressure using the manufacturer's procedure. Never open a pressurized lid.",
      "Confirm required components are properly reassembled, the system is operating normally, and no leaks are present before leaving.",
    ],
  },
  {
    title: "3. Cleaning quality: brush, vacuum, and Riptide",
    purpose: "Finish to a visible standard, not just a completed checkbox.",
    steps: [
      "Follow the cleaning scope assigned to that stop. Brush required walls, steps, benches, and problem areas.",
      "Vacuum or Riptide where the service plan calls for it. Work methodically so debris is actually removed rather than stirred into the water.",
      "Check the entire floor, corners, stairs, and visible debris before calling the cleaning finished.",
      "If conditions prevent a satisfactory result, document the reason, capture evidence, and escalate instead of presenting the job as finished.",
    ],
  },
  {
    title: "4. Pump warning signs and safe escalation",
    purpose: "Recognize failure without improvising repairs.",
    steps: [
      "Learn the difference between normal circulation and warning signs such as abnormal humming, no water movement, loss of prime, leaks, unusual heat, or unexpected pressure.",
      "If a pump hums without moving water or appears jammed, stop it safely and notify the authorized repair lead.",
      "Never reach into, rotate, or free an impeller or other moving part while equipment is energized. Isolate and verify power off, and control stored energy before authorized service.",
      "Do not perform electrical work, disassembly, or repair beyond the authorization and practical qualification you have been given.",
    ],
  },
  {
    title: "5. Water testing and chemical handling",
    purpose: "Make chemistry decisions from verified readings.",
    steps: [
      "Use the assigned test kit correctly and record the actual numeric measurements required for that pool or spa.",
      "Compare results against the approved pool-specific treatment plan; verify unexpected measurements before treatment.",
      "Only trained and authorized personnel may calculate and add chemicals. Follow the actual product label, SDS, PPE requirements, and approved procedures.",
      "Never mix pool chemicals or combine incompatible residues. If a condition is unsafe, secure the area, escalate, and document it rather than guessing.",
      "Record quantities actually added, any restricted-use or recheck instructions, and follow-up needs. Do not invent test results or dosages.",
    ],
  },
  {
    title: "6. Service reports, customer property, and final inspection",
    purpose: "Make the report evidence that the work happened.",
    steps: [
      "Take the required before and after photos, plus photos needed by the site-specific checklist, such as baskets, test kit, or filter pressure.",
      "Record chemical readings, treatments, equipment findings, and any work not completed. A checked task must mean that task was actually done.",
      "Verify equipment was returned to its intended operating mode. Secure gates and property according to customer notes.",
      "Before closing the stop, inspect the pool visually and confirm that tasks, photos, notes, and exceptions match the real outcome.",
      "Notify the lead promptly of damage, safety concerns, missed work, or a customer complaint. Do not hide an exception.",
    ],
  },
];

export default function CareersTrainingPage() {
  return (
    <div className="bg-white text-navy">
      <div className="container-page pb-16 pt-[calc(var(--header-stack-height)+2rem)] md:pb-24">
        <Link href="/careers" className="text-sm font-semibold text-navy underline underline-offset-4">
          Back to Careers
        </Link>
        <div className="mt-8 max-w-4xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#366da9]">Shipwrecked Pools Training Academy</p>
          <h1 className="mt-3 text-[clamp(2.25rem,5vw,3.9rem)] font-extrabold leading-tight tracking-tight">
            Do the work. Protect the equipment. Prove the result.
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-ink-muted">
            These free introductory guides explain our approach to safe, complete pool service.
            They are useful for applicants, new technicians, and anyone refreshing the basics.
          </p>
          <p className="mt-4 rounded-xl border border-[#b9d3ed] bg-[#f0f7ff] p-4 text-sm leading-relaxed text-navy">
            <strong>Important:</strong> These public guides are not a substitute for supervised
            training, manufacturer instructions, commercial-facility requirements, or the actual
            customer instructions in Skimmer. Only authorized, qualified employees may perform
            chemical treatment, equipment repair, or other restricted work.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {modules.map((module) => (
            <section key={module.title} className="rounded-2xl border border-line bg-white p-6 shadow-sm">
              <h2 className="text-xl font-extrabold leading-snug">{module.title}</h2>
              <p className="mt-2 text-sm font-semibold text-[#366da9]">{module.purpose}</p>
              <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-ink-muted">
                {module.steps.map((step) => <li key={step}>{step}</li>)}
              </ol>
            </section>
          ))}
        </div>

        <section className="mt-10 rounded-2xl border border-line bg-[#f6f9fc] p-6 md:p-8">
          <h2 className="text-2xl font-extrabold">Before you leave the pool</h2>
          <p className="mt-2 text-sm text-ink-muted">
            Use the assigned Skimmer checklist for the actual work. This is a memory aid, not a replacement.
          </p>
          <ul className="mt-5 grid gap-3 text-sm font-medium md:grid-cols-2">
            {[
              "Customer notes and required tasks followed",
              "Skimmer baskets and applicable robots serviced",
              "Brush, vacuum, and debris removal completed as assigned",
              "Pump strainer handled only if authorized and required",
              "Water readings and treatments accurately recorded",
              "Pump/filter condition checked and exceptions reported",
              "Before/after and required evidence photos captured",
              "Equipment restored, gates secured, report truthful",
            ].map((item) => <li key={item} className="rounded-lg bg-white px-4 py-3">✓ {item}</li>)}
          </ul>
        </section>

        <section className="mt-12" id="practice-test">
          <TrainingPracticeQuiz />
        </section>

        <p className="mt-8 max-w-4xl text-sm leading-relaxed text-ink-muted">
          This is a public learning resource. A practice score is <strong>not</strong> a Shipwrecked
          employee certification or permission to perform restricted work. Employee qualification
          also requires private identity-verified testing and an observed, documented field sign-off.
          Mandatory employee training and testing are completed on paid time.
        </p>
      </div>
    </div>
  );
}
