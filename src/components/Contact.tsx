import { ArrowUpRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const EMAIL = "evenoalexis@gmail.com";

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/TODO" },
  { label: "GitHub", href: "https://github.com/EVNALEXIS" },
];

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="mx-auto flex max-w-5xl flex-col gap-6 px-6 pt-8 pb-24"
    >
      <h2
        id="contact-title"
        className="text-3xl font-semibold tracking-tight sm:text-4xl"
      >
        Contact
      </h2>

      <p className="max-w-xl text-lg text-muted-foreground">
        Have a project in mind or a question? Send me an email, I usually reply
        within 48 hours.
      </p>

      <div className="flex flex-wrap gap-3">
        <Button asChild size="lg">
          <a href={`mailto:${EMAIL}`}>
            <Mail /> {EMAIL}
          </a>
        </Button>
        {socials.map(({ label, href }) => (
          <Button key={label} asChild size="lg" variant="outline">
            <a href={href} target="_blank" rel="noreferrer">
              {label} <ArrowUpRight />
            </a>
          </Button>
        ))}
      </div>
    </section>
  );
}
