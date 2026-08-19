import { TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function ErrorState({ title = "Something went wrong", message, onRetry }) {
  return (
    <div
      role="alert"
      className="rounded-lg border border-danger/30 bg-danger-soft p-6"
    >
      <div className="flex items-start gap-3">
        <TriangleAlert
          className="mt-0.5 h-5 w-5 shrink-0 text-danger"
          aria-hidden="true"
        />
        <div>
          <h3 className="font-semibold text-danger">{title}</h3>
          {message && (
            <p className="mt-1 text-sm text-ink">{message}</p>
          )}
          {onRetry && (
            <Button
              variant="danger"
              size="sm"
              className="mt-4"
              onClick={onRetry}
            >
              Try Again
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}