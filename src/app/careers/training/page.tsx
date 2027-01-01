import Link from "next/link";

export const metadata = {
  title: "Training Academy | Shipwrecked Pools",
  description: "Shipwrecked Pools training curriculum preview.",
  alternates: { canonical: "/careers/training" },
  robots: { index: false, follow: false },
};

// This review-only index contains chapter titles, not employee records,
// official assessment questions, answers, or internal SOP text. Those
// materials must be delivered from an authenticated, private server-side store.
const curriculum = [
  {
    "title": "Company Foundations",
    "chapters": [
      {
        "number": 1,
        "title": "The Shipwrecked Standard",
        "status": "In development"
      },
      {
        "number": 2,
        "title": "Safety and Risk Management",
        "status": "Planned"
      },
      {
        "number": 3,
        "title": "Daily Preparation and Route Management",
        "status": "Planned"
      }
    ]
  },
  {
    "title": "Physical Pool Cleaning",
    "chapters": [
      {
        "number": 4,
        "title": "The Anatomy of a Swimming Pool",
        "status": "Planned"
      },
      {
        "number": 5,
        "title": "Surface Cleaning and Skimmer Baskets",
        "status": "Planned"
      },
      {
        "number": 6,
        "title": "Brushing and Vacuuming",
        "status": "Planned"
      },
      {
        "number": 7,
        "title": "Automatic and Robotic Cleaners",
        "status": "Planned"
      }
    ]
  },
  {
    "title": "Equipment and Troubleshooting",
    "chapters": [
      {
        "number": 8,
        "title": "Pool Pumps and Circulation",
        "status": "Planned"
      },
      {
        "number": 9,
        "title": "Pool Filtration Systems",
        "status": "Planned"
      },
      {
        "number": 10,
        "title": "Pool Automation and Auxiliary Equipment",
        "status": "Planned"
      }
    ]
  },
  {
    "title": "Water Chemistry",
    "chapters": [
      {
        "number": 11,
        "title": "Water Chemistry Fundamentals",
        "status": "Planned"
      },
      {
        "number": 12,
        "title": "Water Testing and Measurement",
        "status": "Planned"
      },
      {
        "number": 13,
        "title": "Chemical Selection and Dosing",
        "status": "Planned"
      },
      {
        "number": 14,
        "title": "Diagnosing Water Quality Problems",
        "status": "Planned"
      }
    ]
  },
  {
    "title": "Specialized Services",
    "chapters": [
      {
        "number": 15,
        "title": "Hot Tubs and Spas",
        "status": "Planned"
      },
      {
        "number": 16,
        "title": "Commercial Pool Service",
        "status": "Planned"
      },
      {
        "number": 17,
        "title": "Service Types and Customer Exceptions",
        "status": "Planned"
      }
    ]
  },
  {
    "title": "Reporting and Quality Control",
    "chapters": [
      {
        "number": 18,
        "title": "Skimmer Service Reports",
        "status": "Planned"
      },
      {
        "number": 19,
        "title": "Final Inspection Before Departure",
        "status": "Planned"
      },
      {
        "number": 20,
        "title": "Customer Communication and Problem Escalation",
        "status": "Planned"
      }
    ]
  },
  {
    "title": "Employee Performance and Development",
    "chapters": [
      {
        "number": 21,
        "title": "Employee Performance Standards",
        "status": "Planned"
      },
      {
        "number": 22,
        "title": "Technician Qualifications",
        "status": "Planned"
      },
      {
        "number": 23,
        "title": "Accountability and Professional Growth",
        "status": "Planned"
      }
    ]
  }
] as const;

export default function TrainingAcademyPreview() {
  return (
    <div className="bg-[#f6f9fc] text-navy">
      <div className="container-page pb-16 pt-[calc(var(--header-stack-height)+2rem)] md:pb-24">
        <Link href="/careers" className="text-sm font-semibold underline underline-offset-4">
          Back to Careers
        </Link>
        <div className="mt-8 max-w-4xl">
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#366da9]">
            Shipwrecked Pools
          </p>
          <h1 className="mt-3 text-[clamp(2.35rem,5vw,4rem)] font-extrabold leading-tight tracking-tight">
            Training Academy
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted md:text-lg">
            A structured path from company standards to independent, qualified pool service.
          </p>
          <div className="mt-6 rounded-xl border border-[#b9d3ed] bg-white p-4 text-sm leading-relaxed">
            <strong>Curriculum preview.</strong> The chapter structure is approved. Lessons will be added
            one at a time after review. Employee access, official assessments, and individual
            progress records are not active in this preview.
          </div>
        </div>

        <div className="mt-9 grid gap-5 md:grid-cols-2">
          {curriculum.map((part, index) => (
            <section key={part.title} className="rounded-2xl border border-line bg-white p-5 shadow-sm md:p-6">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#366da9]">Part {index + 1}</p>
              <h2 className="mt-2 text-xl font-extrabold leading-snug">{part.title}</h2>
              <ol className="mt-4 divide-y divide-line">
                {part.chapters.map((chapter) => (
                  <li key={chapter.number} className="flex items-start justify-between gap-3 py-4">
                    <div className="flex min-w-0 items-start gap-3">
                      <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#eaf2fa] text-sm font-extrabold">
                        {chapter.number}
                      </span>
                      <span className="pt-1 text-sm font-semibold leading-snug">{chapter.title}</span>
                    </div>
                    <span className={`mt-0.5 shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${chapter.number === 1 ? "bg-[#fff0cf] text-[#735313]" : "bg-[#f0f3f7] text-[#53657a]"}`}>
                      {chapter.status}
                    </span>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
