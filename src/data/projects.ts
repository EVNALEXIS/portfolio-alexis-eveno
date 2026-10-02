export type Project = {
  title: string;
  description: string;
  stack: string[];
  url?: string;
  repo?: string;
};

// Duplicate an entry to add a project. Order in this array = display order.
export const projects: Project[] = [
  {
    title: "This portfolio",
    description:
      "Planned and built solo: requirements, stack choice, development and CI/CD deployment.",
    stack: ["React", "TypeScript", "Tailwind", "shadcn/ui", "Vite"],
    repo: "https://github.com/EVNALEXIS/portfolio-alexis-eveno",
  },
];
