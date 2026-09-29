export type Project = {
  kind: "professional" | "personal";
  title: string;
  company?: string;
  description: string;
  stack: string[];
  url?: string;
  repo?: string;
};

// Duplicate an entry to add a project. Order in this array = display order.
export const projects: Project[] = [
  {
    kind: "professional",
    title: "Project management and development of an internal web application",
    company: "CGI Lyon - Client: ENEDIS",
    description: `Managed the full lifecycle of an internal web application for ENEDIS, from requirements gathering to deployment.
    Implemented CI/CD pipelines and ensured code quality through rigorous testing.
    The application is a list of every automation in SI, with a search engine and a dashboard to monitor the status of each automation.
    It allows us to have clear visibility on the state of our automations and to quickly identify any issues.`,
    stack: ["React", "TypeScript", "Python", "FastAPI", "PostgreSQL", "Docker"],
  }, {
    kind: "professional",
    title: "Build automations and monitoring tool for ENEDIS + Internal library of automations",
    company: "CGI Lyon - Client: ENEDIS",
    description: `Developped automations to monitor applications in ENEDIS SI, the goal was to help analysts to monitor the state of their applications and to quickly identify any issues.
    The library is a set of tools to build automations, it allows to easily create new automations and to monitor them.`,
    stack: ["Python","PostgreSQL", "Docker"],
  },
  
  {
    kind: "personal",
    title: "This portfolio",
    description:
      "Fast, accessible single-page site built with a modern React stack and deployed with CI/CD.",
    stack: ["React", "TypeScript", "Tailwind", "shadcn/ui", "Vite"],
    repo: "https://github.com/EVNALEXIS/portfolio-alexis-eveno",
  },
];
