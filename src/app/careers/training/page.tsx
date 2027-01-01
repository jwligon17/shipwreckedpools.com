import { EmployeePreview } from "./training-preview";

export const metadata = {
  title: "Training Academy | Shipwrecked Pools",
  description: "Shipwrecked Pools training curriculum preview.",
  alternates: { canonical: "/careers/training" },
  robots: { index: false, follow: false },
};

// The public repository contains only demonstration UI, fictional data,
// and practice mechanics; official content and records must remain private.
export default function TrainingAcademyPreview() {
  return <EmployeePreview />;
}
