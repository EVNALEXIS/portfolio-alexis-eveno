export function NumberedSteps({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <ol className="grid gap-6 sm:grid-cols-2 md:grid-cols-4">
      {steps.map(({ title, text }, i) => (
        <li
          key={title}
          className="flex flex-col gap-4 rounded-2xl bg-card p-6 ring-1 ring-foreground/10"
        >
          <span
            className="font-heading text-3xl font-semibold text-highlight"
            aria-hidden="true"
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="text-xl font-semibold">{title}</h3>
          <p className="leading-relaxed text-muted-foreground">{text}</p>
        </li>
      ))}
    </ol>
  );
}
