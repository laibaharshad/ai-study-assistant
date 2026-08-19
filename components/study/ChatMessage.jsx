import { BookMarked } from "lucide-react";
import { cn } from "@/lib/cn";

export function ChatMessage({ message }) {
  const isUser = message.role === "user";

  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className="max-w-[85%] rounded-lg rounded-br-sm bg-forest px-4 py-2.5 text-sm leading-relaxed text-white sm:max-w-[75%]">
          {message.content}
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-forest-light text-forest">
        <BookMarked className="h-4 w-4" aria-hidden="true" />
      </span>
      <div className="min-w-0 max-w-[85%] rounded-lg rounded-tl-sm border border-line bg-paper px-4 py-2.5 text-sm leading-relaxed text-ink sm:max-w-[75%]">
        <p className={cn("whitespace-pre-wrap", !message.content && "text-ink-soft")}>
          {message.content || "…"}
        </p>
      </div>
    </div>
  );
}