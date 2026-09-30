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
      "Fast, accessible single-page site built with a modern React stack and deployed with CI/CD.",
    stack: ["React", "TypeScript", "Tailwind", "shadcn/ui", "Vite"],
    repo: "https://github.com/EVNALEXIS/portfolio-alexis-eveno",
  },
];
