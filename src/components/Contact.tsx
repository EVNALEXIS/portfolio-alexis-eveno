import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/SectionHeader";

export const EMAIL = "evenoalexis@gmail.com";

const socials = [
  {
    label: "LinkedIn",
    handle: "Alexis Eveno",
    href: "https://www.linkedin.com/in/alexis-eveno",
  },
  { label: "GitHub", handle: "@EVNALEXIS", href: "https://github.com/EVNALEXIS" },
];

export function Contact() {
  const [copied, setCopied] = useState(false);

  function copyEmail() {
    // Clipboard API needs HTTPS (or localhost); if it fails the mailto link still works
    navigator.clipboard
      ?.writeText(EMAIL)
      .then(() => setCopied(true))
      .catch(() => {});
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="mx-auto flex max-w-5xl flex-col gap-12 border-t px-6 py-8"
    >
      <SectionHeader id="contact-title" label="Get in touch" title="Contact" />

      <div className="grid items-start gap-10 md:grid-cols-[4fr_3fr] md:gap-16">
        <div className="flex flex-col gap-5">
          <h3 className="text-3xl leading-tight font-semibold sm:text-4xl">
            Have a project in mind?
            <br />
            Let's start with your context.
          </h3>
          <p className="text-lg text-muted-foreground">
            Tell me what you want to build. I usually reply within 48 hours.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${EMAIL}`}
              className="border-b-2 border-highlight pb-0.5 text-lg font-semibold break-all transition-colors hover:text-highlight sm:text-xl"
            >
              {EMAIL}
            </a>
            <Button
              variant="outline"
              onClick={copyEmail}
              className="h-11 rounded-full px-4"
            >
              {copied ? <Check /> : <Copy />}
              <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
            </Button>
          </div>
        </div>

        <ul className="flex flex-col gap-3">
          {socials.map(({ label, handle, href }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-2xl bg-card p-6 ring-1 ring-foreground/10 transition hover:ring-highlight motion-safe:hover:-translate-y-0.5"
              >
                <span className="flex flex-col gap-0.5">
                  <span className="font-semibold">{label}</span>
                  <span className="text-sm text-muted-foreground">
                    {handle}
                  </span>
                </span>
                <ArrowUpRight className="size-5 text-muted-foreground" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
