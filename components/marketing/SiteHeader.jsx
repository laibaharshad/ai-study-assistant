import Link from "next/link";
import { BookMarked } from "lucide-react";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-cream/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-forest text-white">
            <BookMarked className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="font-serif text-lg font-medium tracking-tight text-ink">
            AI Study Assistant
          </span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-6 sm:flex">
          <a
            href="#features"
            className="text-sm font-medium text-ink-muted transition-colors hover:text-ink"
          >
            Features
          </a>
          <a
            href="#how-it-works"
            className="text-sm font-medium text-ink-muted transition-colors hover:text-ink"
          >
            How it works
          </a>
          <Link
            href="/dashboard"
            className="inline-flex h-9 items-center rounded-md bg-forest px-4 text-sm font-medium text-white transition-colors hover:bg-forest-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
          >
            Start studying
          </Link>
        </nav>
        <Link
          href="/dashboard"
          className="inline-flex h-9 items-center rounded-md bg-forest px-4 text-sm font-medium text-white transition-colors hover:bg-forest-dark sm:hidden"
        >
          Start
        </Link>
      </div>
    </header>
  );
}