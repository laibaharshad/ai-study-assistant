import { cn } from "@/lib/cn";

const fieldClass =
  "w-full rounded-md border border-line bg-white px-3 py-2 text-sm text-ink placeholder:text-ink-soft focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/20";

export function Field({ label, htmlFor, hint, children, className }) {
  return (
    <div className={cn("space-y-1.5", className)}>
      {label && (
        <label
          htmlFor={htmlFor}
          className="block text-sm font-medium text-ink"
        >
          {label}
        </label>
      )}
      {children}
      {hint && <p className="text-xs text-ink-muted">{hint}</p>}
    </div>
  );
}

export function TextField({ className, ...props }) {
  return <input className={cn(fieldClass, className)} {...props} />;
}

export function Textarea({ className, ...props }) {
  return <textarea className={cn(fieldClass, className)} {...props} />;
}

export function Select({ className, children, ...props }) {
  return (
    <select className={cn(fieldClass, "cursor-pointer", className)} {...props}>
      {children}
    </select>
  );
}