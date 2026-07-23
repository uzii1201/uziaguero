export function Footer() {
  return (
    <footer className="border-t border-border bg-surface/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-muted sm:flex-row sm:px-6">
        <span className="font-mono">Developer OS © {new Date().getFullYear()}</span>
        <span className="font-mono">built with Next.js · TypeScript · Tailwind</span>
      </div>
    </footer>
  );
}
