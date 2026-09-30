type SectionHeaderProps = {
  /** Id of the <h2>, referenced by the section's aria-labelledby */
  id: string;
  label: string;
  title: string;
};

export function SectionHeader({
  id,
  label,
  title,
}: SectionHeaderProps) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
        {label}
      </p>
      <h2
        id={id}
        className="text-3xl font-bold tracking-tight sm:text-5xl"
      >
        {title}
      </h2>
    </div>
  );
}
