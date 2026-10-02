import { ArrowDown, Code, Globe, Mail, MapPin } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

const facts = [
  { icon: MapPin, text: "Based in France (CET) · Open to relocation" },
  { icon: Globe, text: "Remote worldwide · Professional English" },
  { icon: Code, text: "Project lead · React · Python" },
];

export function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="mx-auto flex max-w-5xl flex-col gap-10 px-6 pt-12 pb-8 animate-in fade-in slide-in-from-bottom-4 duration-700 motion-reduce:animate-none sm:pt-20 md:flex-row md:items-center md:justify-between md:gap-16"
    >
      <div className="flex flex-col gap-7">
        <p className="flex items-center gap-2.5 text-xs font-semibold tracking-widest text-muted-foreground uppercase">
          <span
            className="size-2 rounded-full bg-green-500 motion-safe:animate-pulse"
            aria-hidden="true"
          />
          Available for freelance &amp; full-time roles
        </p>

        <div className="flex flex-col gap-3">
          <h1
            id="hero-title"
            className="text-5xl leading-none font-bold tracking-tight sm:text-7xl"
          >
            Alexis <span className="text-highlight">Eveno</span>
          </h1>
          <p className="font-heading text-2xl font-medium sm:text-3xl">
            Tech project lead &amp; full-stack developer
          </p>
        </div>

        <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
          I help businesses decide what to build, plan it, and build it myself,
          from first analysis to launch.
        </p>

        <ul className="flex flex-col gap-2 text-sm text-muted-foreground sm:flex-row sm:flex-wrap sm:gap-6">
          {facts.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-2">
              <Icon className="size-4" aria-hidden="true" />
              {text}
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Button asChild className="h-12 rounded-full px-6">
            <a href="#contact">
              <Mail /> Get in touch
            </a>
          </Button>
          <Button asChild variant="outline" className="h-12 rounded-full px-6">
            <a href="#how-i-work">
              See how I work <ArrowDown />
            </a>
          </Button>
        </div>
      </div>

      {/* Photo: drop it at public/photo.jpg (4:5 portrait) — initials show until then */}
      <Avatar className="order-first size-28 shrink-0 md:order-none md:h-100 md:w-80 md:rounded-[28px] md:after:rounded-[28px]">
        <AvatarImage
          src="/photo.jpg"
          alt="Portrait of Alexis Eveno"
          className="md:rounded-[28px]"
        />
        <AvatarFallback className="font-heading text-4xl font-semibold text-foreground md:rounded-[28px] md:text-6xl">
          AE
        </AvatarFallback>
      </Avatar>
    </section>
  );
}
