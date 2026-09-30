export type Experience = {
  role: string;
  company: string;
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
    role: "Project management and development of an internal web application",
    company: "CGI Lyon",
    client: "Client: major French energy company",
    location: "Lyon, France",
    start: "Sept 2024",
    end: "Sept 2026",
    bullets: [
      "Managed the full lifecycle of the application, from requirements gathering to deployment.",
      "Built a catalog of every automation in the information system, with search and a status dashboard.",
      "Set up CI/CD pipelines and testing to keep code quality high.",
    ],
    stack: ["React", "TypeScript", "Python", "FastAPI", "PostgreSQL", "Docker"],
  },
  {
    role: "Automation and monitoring tools + internal automation library",
    company: "CGI Lyon",
    client: "Client: major French energy company",
    location: "Lyon, France",
    start: "Sept 2023",
    end: "Sept 2026",
    bullets: [
      "Developed automations that monitor applications across the information system.",
      "Helped analysts track application health and spot issues quickly.",
      "Built an internal library that makes new automations easy to create and monitor.",
    ],
    stack: ["Python", "PostgreSQL", "Docker", "Oracle SQL", "Shell"],
  },
];
