import { ArrowDown, Mail } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="mx-auto flex max-w-5xl flex-col gap-8 px-6 pt-16 pb-8 animate-in fade-in slide-in-from-bottom-4 duration-700 motion-reduce:animate-none sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-3">
          <h1
            id="hero-title"
            className="text-4xl font-semibold tracking-tight sm:text-6xl"
          >
            Alexis Eveno
          </h1>
          <Badge variant="secondary" className="w-fit">
            <span
              className="size-2 rounded-full bg-green-500"
              aria-hidden="true"
            />
            Available for freelance work
          </Badge>
        </div>

        <p className="max-w-xl text-lg text-muted-foreground sm:text-xl">
          {/* TODO: ta phrase d'offre */}I build websites and help businesses
          make the right technical choices.
        </p>

        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg">
            <a href="#contact">
              <Mail /> Get in touch
            </a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href="#projects">
              See my work <ArrowDown />
            </a>
          </Button>
        </div>
      </div>

      {/* Photo: drop it at public/photo.jpg — initials show until then */}
      <Avatar className="order-first size-32 sm:order-none sm:size-56">
        <AvatarImage src="/photo.jpg" alt="Portrait of Alexis Eveno" />
        <AvatarFallback className="text-3xl sm:text-5xl">AE</AvatarFallback>
      </Avatar>
    </section>
  );
}
