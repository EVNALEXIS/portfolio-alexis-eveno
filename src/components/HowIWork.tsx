import { NumberedSteps } from "@/components/NumberedSteps";
import { SectionHeader } from "@/components/SectionHeader";

const steps = [
  {
    title: "Understand",
    text: "Your context, users, market and competitors.",
  },
  {
    title: "Decide",
    text: "What to build first, what to drop, which tech fits the budget.",
  },
  {
    title: "Plan",
    text: "Scope, milestones and risks, set before any code.",
  },
  {
    title: "Build and launch",
    text: "Developed, deployed and handed over with documentation.",
  },
];

export function HowIWork() {
  return (
    <section
      id="how-i-work"
      aria-labelledby="how-i-work-title"
      className="mx-auto flex max-w-5xl flex-col gap-12 border-t px-6 py-8"
    >
      <SectionHeader
        id="how-i-work-title"
        label="My approach"
        title="How I work"
      />

      <NumberedSteps steps={steps} />
    </section>
  );
}
