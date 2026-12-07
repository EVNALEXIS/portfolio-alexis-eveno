export function Footer() {
  return (
    <footer className="mx-auto flex max-w-5xl items-center justify-between border-t px-6 py-8 text-sm text-muted-foreground">
      <p>© {new Date().getFullYear()} Alexis Eveno</p>
      <a href="#hero" className="font-medium text-foreground hover:text-highlight">
        Back to top ↑
      </a>
    </footer>
  );
}
