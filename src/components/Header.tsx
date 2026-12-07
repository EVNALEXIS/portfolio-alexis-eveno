import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";

const links = [
  { label: "About", href: "/#about" },
  { label: "How I work", href: "/#how-i-work" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-6">
        <a href="/#hero" aria-label="Alexis Eveno, home" className="flex items-center gap-3">
          <Avatar className="size-9">
            <AvatarImage src="/photo.jpg" alt="" className="object-top" />
            <AvatarFallback className="text-xs font-semibold">AE</AvatarFallback>
          </Avatar>
          <span className="hidden font-heading text-lg font-bold tracking-tight sm:inline">
            Alexis Eveno
          </span>
        </a>

        <nav aria-label="Sections" className="flex items-center gap-2 sm:gap-6">
          {/* ponytail: links hidden below md, add a menu if the page grows past a few sections */}
          <ul className="hidden items-center gap-6 md:flex">
            {links.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <Button asChild className="h-11 rounded-full px-5">
            <a href="/#contact">Get in touch</a>
          </Button>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
