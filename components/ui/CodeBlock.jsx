export function CodeBlock({ code, label }) {
  return (
    <div className="overflow-hidden rounded-md border border-line bg-[#faf8f2]">
      {label && (
        <div className="border-b border-line px-4 py-2 text-xs font-medium text-ink-muted">
          {label}
        </div>
      )}
      <pre className="overflow-x-auto p-4 font-mono text-sm leading-relaxed text-ink">
        <code>{code}</code>
      </pre>
    </div>
  );
}