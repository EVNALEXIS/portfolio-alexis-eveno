import { Code, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { projects, type Project } from "@/data/projects";

const groups = [
  { kind: "professional", title: "Professional work" },
  { kind: "personal", title: "Personal projects" },
] as const;

function ProjectCard({ project }: { project: Project }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h3>{project.title}</h3>
        </CardTitle>
        {project.company && (
          <CardDescription>{project.company}</CardDescription>
        )}
      </CardHeader>
      <CardContent className="flex flex-col gap-4 whitespace-pre-line">
        <p className="text-muted-foreground">{project.description}</p>
        <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
          {project.stack.map((tech) => (
            <li key={tech}>
              <Badge variant="outline">{tech}</Badge>
            </li>
          ))}
        </ul>
      </CardContent>
      {(project.url || project.repo) && (
        <CardFooter className="mt-auto gap-2">
          {project.url && (
            <Button asChild size="sm">
              <a href={project.url} target="_blank" rel="noreferrer">
                <ExternalLink /> Visit
              </a>
            </Button>
          )}
          {project.repo && (
            <Button asChild size="sm" variant="outline">
              <a href={project.repo} target="_blank" rel="noreferrer">
                <Code /> Code
              </a>
            </Button>
          )}
        </CardFooter>
      )}
    </Card>
  );
}

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="mx-auto flex max-w-5xl flex-col gap-12 px-6 py-8"
    >
      <h2
        id="projects-title"
        className="text-3xl font-semibold tracking-tight sm:text-4xl"
      >
        Projects
      </h2>

      {groups.map(({ kind, title }) => {
        const items = projects.filter((p) => p.kind === kind);
        if (items.length === 0) return null;
        return (
          <div key={kind} className="flex flex-col gap-6">
            <h3 className="text-xl font-medium">{title}</h3>
            <div className="grid gap-6 sm:grid-cols-2">
              {items.map((project) => (
                <ProjectCard key={project.title} project={project} />
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}
