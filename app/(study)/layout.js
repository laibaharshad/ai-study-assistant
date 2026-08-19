"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useState } from "react";
import {
  BookMarked,
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  FileText,
  Home,
  Layers,
  LayoutDashboard,
  Menu,
  MessagesSquare,
  X,
} from "lucide-react";
import { cn } from "@/lib/cn";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/learn", label: "Learn", icon: BookOpen },
  { href: "/tutor", label: "AI Tutor", icon: MessagesSquare },
  { href: "/quiz", label: "Quiz", icon: ClipboardCheck },
  { href: "/flashcards", label: "Flashcards", icon: Layers },
  { href: "/summarize", label: "Summarizer", icon: FileText },
  { href: "/plan", label: "Study Plan", icon: CalendarDays },
];

export function Brand({ className }) {
  return (
    <Link
      href="/"
      className={cn("group flex items-center gap-2.5", className)}
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-md bg-forest text-white">
        <BookMarked className="h-5 w-5" aria-hidden="true" />
      </span>
      <span className="font-serif text-lg font-medium tracking-tight text-ink">
        AI Study Assistant
      </span>
    </Link>
  );
}

function NavList({ onNavigate }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Study tools">
      <ul className="space-y-1">
        {navItems.map((item) => {
          const active =
            pathname === item.href || pathname.startsWith(item.href + "/");
          const Icon = item.icon;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-cream",
                  active
                    ? "bg-forest-light font-medium text-forest"
                    : "text-ink-muted hover:bg-cream hover:text-ink"
                )}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function SidebarFooter() {
  return (
    <div className="mt-auto pt-6">
      <Link
        href="/"
        className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-ink-muted transition-colors hover:bg-cream hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
      >
        <Home className="h-4 w-4 shrink-0" aria-hidden="true" />
        Back to home
      </Link>
    </div>
  );
}

function SidebarContent() {
  return (
    <div className="flex h-full flex-col px-4 py-5">
      <Brand className="px-1" />
      <p className="mt-1 px-1 text-xs text-ink-soft">
        Your study workspace
      </p>
      <div className="mt-8 flex-1">
        <NavList />
      </div>
      <SidebarFooter />
    </div>
  );
}

export default function StudyLayout({ children }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const close = () => setOpen(false);

  return (
    <div className="min-h-screen bg-cream">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-line bg-paper lg:block">
        <SidebarContent />
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-line bg-cream/95 px-4 backdrop-blur-sm lg:hidden">
          <Brand />
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-ink transition-colors hover:bg-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </header>

        <div
          key={pathname}
          className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10"
        >
          <Suspense
            fallback={
              <div className="space-y-4" aria-hidden="true">
                <div className="h-8 w-2/3 animate-pulse rounded-md bg-line" />
                <div className="h-4 w-1/2 animate-pulse rounded-md bg-line" />
                <div className="h-48 w-full animate-pulse rounded-lg bg-line/70" />
              </div>
            }
          >
            {children}
          </Suspense>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true">
          <button
            type="button"
            className="absolute inset-0 bg-ink/40"
            onClick={close}
            aria-label="Close menu"
          />
          <div className="absolute inset-y-0 left-0 w-72 max-w-[85vw] bg-paper shadow-xl">
            <button
              type="button"
              onClick={close}
              aria-label="Close menu"
              className="absolute right-3 top-4 inline-flex h-9 w-9 items-center justify-center rounded-md text-ink-muted hover:bg-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <div className="h-full">
              <SidebarContent />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}