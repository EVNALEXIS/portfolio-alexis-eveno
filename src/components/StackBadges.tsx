import { Badge } from "@/components/ui/badge";

export function StackBadges({ stack }: { stack: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
      {stack.map((tech) => (
        <li key={tech}>
          <Badge variant="outline">{tech}</Badge>
        </li>
      ))}
    </ul>
  );
}
