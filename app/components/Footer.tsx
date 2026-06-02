export function Footer() {
  return (
    <footer className="border-t border-white/5 px-4 py-12 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold">
            Nexus<span className="text-gradient">AI</span>
          </span>
          <span className="text-zinc-600">·</span>
          <span className="text-sm text-zinc-500">
            © 2026 All rights reserved
          </span>
        </div>
        <div className="flex flex-wrap justify-center gap-6 text-sm text-zinc-500">
          <a href="#" className="transition-colors hover:text-white">
            Privacy
          </a>
          <a href="#" className="transition-colors hover:text-white">
            Terms
          </a>
          <a href="#" className="transition-colors hover:text-white">
            Status
          </a>
          <a href="#" className="transition-colors hover:text-white">
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
