import { Badge } from "@/components/ui/badge";
import { SectionHeader } from "@/components/SectionHeader";

const skillGroups = [
  {
    title: "Tech",
    variant: "secondary",
    items: ["React", "TypeScript", "Python", "FastAPI", "PostgreSQL", "Docker"],
  },
  {
    title: "How I work",
    variant: "outline",
    items: [
      "Requirements gathering",
      "Risk management",
      "Process automation",
      "Planning & prioritization",
      "Communication",
      "Problem-solving & decision-making",
      "Adaptability",
    ],
  },
] as const;

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="mx-auto flex max-w-5xl flex-col gap-12 border-t px-6 py-8"
    >
      <SectionHeader id="about-title" label="Who I am" title="About me" />

      <div className="grid items-start gap-10 md:grid-cols-[3fr_2fr] md:gap-16">
        <div className="flex flex-col gap-5 text-lg leading-relaxed text-muted-foreground">
          <p>
            I'm a full-stack developer: I design and automate applications,
            from development to production. I take on freelance projects from
            design to delivery, and I'm open to international opportunities,
            with professional-level English.
          </p>
          <p>
            I work directly with my clients, from the first conversation about
            their needs to going live, and they end up with a working,
            documented application that's easy to evolve.
          </p>
        </div>

        <div className="flex flex-col divide-y rounded-2xl bg-card p-6 ring-1 ring-foreground/10 sm:p-8">
          {skillGroups.map(({ title, variant, items }) => (
            <div key={title} className="flex flex-col gap-4 py-6 first:pt-0 last:pb-0">
              <h3 className="text-xl font-semibold">{title}</h3>
              <ul className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <li key={skill}>
                    <Badge variant={variant} className="h-7 px-3 text-[0.8rem]">
                      {skill}
                    </Badge>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
