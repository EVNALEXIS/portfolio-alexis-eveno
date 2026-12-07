export type Project = {
  title: string;
  description: string;
  stack: string[];
  url?: string;
  urlLabel?: string; // button text for url, defaults to "Visit"
  repo?: string;
  page?: string; // path of a detail page on this site
};

// Duplicate an entry to add a project. Order in this array = display order.
export const projects: Project[] = [
  {
    title: "Photographer website",
    description:
      "A portfolio and online shop for photographers, who sell their photos as downloads and run the site themselves from an admin area.",
    stack: ["Next.js", "Stripe", "Cloudflare R2"],
    url: "https://lesevasionsdeve.fr",
    urlLabel: "See an example",
    page: "/projects/photographer-website/",
  },
  {
    title: "This portfolio",
    description:
      "Planned and built solo: requirements, stack choice, development and CI/CD deployment.",
    stack: ["React", "TypeScript", "Tailwind", "shadcn/ui", "Vite"],
    repo: "https://github.com/EVNALEXIS/portfolio-alexis-eveno",
  },
];
