export function PageHeader({ eyebrow, title, description }) {
  return (
    <header className="mb-8">
      {eyebrow && (
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-forest">
          {eyebrow}
        </p>
      )}
      <h1 className="font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
        {title}
      </h1>
      {description && (
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">
          {description}
        </p>
      )}
    </header>
  );
}