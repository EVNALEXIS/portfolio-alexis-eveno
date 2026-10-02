import { MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { SectionHeader } from "@/components/SectionHeader";
import { experiences } from "@/data/experience";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="mx-auto flex max-w-5xl flex-col gap-12 border-t px-6 py-8"
    >
      <SectionHeader
        id="experience-title"
        label="Where I've worked"
        title="Experience"
      />

      <ol className="flex flex-col gap-6">
        {experiences.map((exp) => (
          <li key={exp.role}>
            <Card className="grid gap-6 rounded-2xl p-6 transition hover:ring-highlight motion-safe:hover:-translate-y-0.5 sm:p-8 md:grid-cols-[220px_1fr] md:gap-12">
              <div className="flex flex-col gap-1.5">
                <span className="font-heading text-lg font-semibold">
                  {exp.company}
                </span>
                {exp.contract && (
                  <span className="text-sm font-medium">{exp.contract}</span>
                )}
                {exp.client && (
                  <span className="text-sm text-muted-foreground">
                    {exp.client}
                  </span>
                )}
                <Badge variant="secondary" className="mt-2 h-7 px-3 text-[0.8rem]">
                  {exp.start} — {exp.end ?? "Present"}
                </Badge>
                <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <MapPin className="size-3.5" aria-hidden="true" />
                  {exp.location}
                </span>
              </div>

              <div className="flex flex-col gap-4">
                <h3 className="text-xl leading-snug font-semibold">{exp.role}</h3>
                <ul className="flex list-disc flex-col gap-2 pl-5 leading-relaxed text-muted-foreground">
                  {exp.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
                <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
                  {exp.stack.map((tech) => (
                    <li key={tech}>
                      <Badge variant="outline">{tech}</Badge>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          </li>
        ))}
      </ol>
    </section>
  );
}
