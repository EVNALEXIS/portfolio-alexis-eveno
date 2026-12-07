import { ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionHeader } from "@/components/SectionHeader";
import { StackBadges } from "@/components/StackBadges";
import { projects, type Project } from "@/data/projects";

function ProjectCard({ project }: { project: Project }) {
  return (
    <Card className="grid gap-6 rounded-2xl p-6 transition hover:ring-highlight motion-safe:hover:-translate-y-0.5 sm:p-8 md:grid-cols-[1fr_auto] md:items-center md:gap-12">
      <div className="flex flex-col gap-4">
        <h3 className="text-2xl font-semibold">{project.title}</h3>
        <p className="leading-relaxed text-muted-foreground">
          {project.description}
        </p>
        <StackBadges stack={project.stack} />
      </div>

      {(project.url || project.page || project.repo) && (
        <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
          {project.page && (
            <Button asChild className="h-12 rounded-full px-6">
              <a href={project.page}>
                How it works <ArrowRight />
              </a>
            </Button>
          )}
          {project.url && (
            <Button asChild variant="outline" className="h-12 rounded-full px-6">
              <a href={project.url} target="_blank" rel="noreferrer">
                <ExternalLink /> {project.urlLabel ?? "Visit"}
              </a>
            </Button>
          )}
          {project.repo && (
            <Button asChild variant="outline" className="h-12 rounded-full px-6">
              <a href={project.repo} target="_blank" rel="noreferrer">
                View code <ArrowUpRight />
              </a>
            </Button>
          )}
        </div>
      )}
    </Card>
  );
}

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="mx-auto flex max-w-5xl flex-col gap-12 border-t px-6 py-8"
    >
      <SectionHeader
        id="projects-title"
        label="Side projects"
        title="Projects"
      />

      <div className="flex flex-col gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}
