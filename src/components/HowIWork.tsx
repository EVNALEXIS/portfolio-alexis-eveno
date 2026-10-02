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

      <ol className="grid gap-6 sm:grid-cols-2 md:grid-cols-4">
        {steps.map(({ title, text }, i) => (
          <li
            key={title}
            className="flex flex-col gap-4 rounded-2xl bg-card p-6 ring-1 ring-foreground/10"
          >
            <span
              className="font-heading text-3xl font-semibold text-highlight"
              aria-hidden="true"
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="text-xl font-semibold">{title}</h3>
            <p className="leading-relaxed text-muted-foreground">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
