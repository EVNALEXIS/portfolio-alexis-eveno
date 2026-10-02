export type Experience = {
  role: string;
  company: string;
  /** Contract type, e.g. "Apprenticeship", "Freelance", "Full-time" */
  contract?: string;
  /** Shown under the company, e.g. "Client: major French energy company" */
  client?: string;
  location: string;
  /** Display format, e.g. "Sept 2023" */
  start: string;
  /** Omit for your current position → shows "Present" */
  end?: string;
  /** One achievement per bullet, 2–4 bullets */
  bullets: string[];
  stack: string[];
};

// Duplicate an entry to add an experience. Order in this array = display order (most recent first).
export const experiences: Experience[] = [
  {
    role: "Project lead & full-stack developer, internal web application",
    company: "CGI Lyon",
    contract: "Apprenticeship",
    client: "Client: major French energy company",
    location: "Lyon, France",
    start: "Sept 2024",
    end: "Sept 2026",
    bullets: [
      "Led the project from requirements to deployment: scope, planning, technical choices.",
      "Built a catalog of every automation in the information system, with search and a status dashboard.",
      "Set up CI/CD and testing.",
    ],
    stack: ["React", "TypeScript", "Python", "FastAPI", "PostgreSQL", "Docker"],
  },
  {
    role: "Automation and monitoring tools + internal automation library",
    company: "CGI Lyon",
    contract: "Apprenticeship",
    client: "Client: major French energy company",
    location: "Lyon, France",
    start: "Sept 2023",
    end: "Sept 2026",
    bullets: [
      "Built automations that monitor applications across the information system, so analysts spot issues fast.",
      "Designed an internal library to create and monitor new automations easily.",
    ],
    stack: ["Python", "PostgreSQL", "Docker", "Oracle SQL", "Shell"],
  },
];
