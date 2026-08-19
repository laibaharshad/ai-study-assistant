import { Button } from "@/components/ui/Button";

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
  href,
  icon,
}) {
  return (
    <div className="rounded-lg border border-dashed border-line-strong bg-cream/50 p-10 text-center">
      {icon && (
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-forest-light text-forest">
          {icon}
        </div>
      )}
      <h3 className="text-lg font-semibold text-ink">{title}</h3>
      {description && (
        <p className="mx-auto mt-1 max-w-sm text-sm text-ink-muted">
          {description}
        </p>
      )}
      {actionLabel && (
        <Button href={href} onClick={onAction} className="mt-5">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}