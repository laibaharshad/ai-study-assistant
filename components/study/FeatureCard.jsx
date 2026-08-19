import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function FeatureCard({ icon: Icon, title, description, href }) {
  return (
    <Link
      href={href}
      className="group rounded-lg border border-line bg-paper p-5 transition-colors hover:border-line-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
    >
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-forest-light text-forest">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <h3 className="mt-4 flex items-center gap-1.5 font-semibold text-ink">
        {title}
        <ArrowRight
          className="h-4 w-4 text-ink-soft transition-transform group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
        {description}
      </p>
    </Link>
  );
}