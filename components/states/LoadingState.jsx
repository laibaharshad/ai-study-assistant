import { Loader2 } from "lucide-react";

export function LoadingState({ label = "Working on it..." }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex items-center gap-3 rounded-lg border border-line bg-paper p-5"
    >
      <Loader2 className="h-5 w-5 animate-spin text-forest" aria-hidden="true" />
      <p className="text-sm text-ink-muted">{label}</p>
    </div>
  );
}