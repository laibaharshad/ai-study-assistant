"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { BookMarked, Send, Trash2 } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { ErrorState } from "@/components/states/ErrorState";
import { ChatMessage } from "@/components/study/ChatMessage";
import { streamChat } from "@/lib/client";
import { makeId } from "@/lib/id";

export default function TutorPage() {
  const searchParams = useSearchParams();
  const initialTopic = searchParams?.get("topic") || "";
  const initialAsk = searchParams?.get("ask") || "";
  const [topic, setTopic] = useState(initialTopic);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [streamingText, setStreamingText] = useState("");
  const [error, setError] = useState("");
  const [failedMessage, setFailedMessage] = useState(null);
  const startedRef = useRef(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (initialAsk && !startedRef.current) {
      startedRef.current = true;
      sendMessage(initialAsk, initialTopic);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: "end" });
  }, [messages, streamingText]);

  async function sendMessage(text, topicOverride) {
    const userText = (text || "").trim();
    if (!userText || streaming) return;
    const activeTopic = topicOverride !== undefined ? topicOverride : topic;

    setInput("");
    setError("");
    setFailedMessage(null);

    const userMessage = { id: makeId(), role: "user", content: userText };
    const history = [...messages, userMessage];
    setMessages(history);
    setStreaming(true);
    setStreamingText("");

    try {
      const full = await streamChat(
        "/api/tutor",
        { messages: history, topic: activeTopic },
        (partial) => setStreamingText(partial)
      );
      setMessages([
        ...history,
        { id: makeId(), role: "assistant", content: full },
      ]);
    } catch (err) {
      setError(err.message);
      setFailedMessage(userMessage);
    } finally {
      setStreaming(false);
      setStreamingText("");
      inputRef.current?.focus();
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    sendMessage(input);
  }

  function clearConversation() {
    setMessages([]);
    setError("");
    setFailedMessage(null);
    setStreamingText("");
    inputRef.current?.focus();
  }

  const suggestedPrompts = topic
    ? [
        "Explain it more simply",
        "Give me another example",
        "Test my understanding",
        "What's the difference between this and scope?",
      ]
    : [
        "Explain it more simply",
        "Give me another example",
        "Test my understanding",
      ];

  const showGreeting = messages.length === 0 && !streaming && topic;

  return (
    <>
      <PageHeader
        eyebrow="AI Tutor"
        title="Your study tutor"
        description="Ask questions and get explanations. When you come here from a topic, the tutor stays focused on what you're learning."
      />

      <div className="overflow-hidden rounded-lg border border-line bg-paper">
        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-forest-light text-forest">
              <BookMarked className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold text-ink">Tutor</p>
              {topic && (
                <p className="text-xs text-ink-muted">Studying: {topic}</p>
              )}
            </div>
          </div>
          {messages.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearConversation}
              disabled={streaming}
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              Clear
            </Button>
          )}
        </div>

        <div
          className="max-h-[420px] space-y-4 overflow-y-auto px-4 py-5 sm:max-h-[480px]"
          aria-live="polite"
        >
          {messages.length === 0 && !streaming && (
            <div className="rounded-lg border border-dashed border-line-strong bg-cream/50 p-6 text-center">
              {topic ? (
                <p className="text-sm text-ink-muted">
                  I&apos;m ready to help you with{" "}
                  <span className="font-medium text-ink">{topic}</span>. Ask me
                  anything, or try one of the prompts below.
                </p>
              ) : (
                <p className="text-sm text-ink-muted">
                  Ask me about anything you&apos;re studying. I&apos;ll explain it in
                  plain language.
                </p>
              )}
            </div>
          )}

          {messages.map((message) => (
            <ChatMessage key={message.id} message={message} />
          ))}

          {streaming && (
            <ChatMessage
              message={{ role: "assistant", content: streamingText }}
            />
          )}

          {error && (
            <ErrorState
              title="Something went wrong while talking to your tutor."
              message={error}
              onRetry={
                failedMessage
                  ? () => sendMessage(failedMessage.content)
                  : undefined
              }
            />
          )}

          <div ref={bottomRef} />
        </div>

        <div className="border-t border-line px-4 py-3">
          <p className="mb-2 text-xs font-medium uppercase tracking-wider text-ink-soft">
            Suggested
          </p>
          <div className="mb-3 flex flex-wrap gap-2">
            {suggestedPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => sendMessage(prompt)}
                disabled={streaming}
                className="rounded-full border border-line bg-cream px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-line-strong hover:bg-paper disabled:opacity-50"
              >
                {prompt}
              </button>
            ))}
          </div>
          <form onSubmit={handleSubmit} className="flex items-end gap-2">
            <label htmlFor="tutor-input" className="sr-only">
              Your question
            </label>
            <textarea
              id="tutor-input"
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage(input);
                }
              }}
              placeholder="Ask your tutor a question…"
              rows={2}
              className="max-h-40 min-h-[2.5rem] flex-1 resize-y rounded-md border border-line bg-white px-3 py-2 text-sm text-ink placeholder:text-ink-soft focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/20"
            />
            <Button
              type="submit"
              disabled={!input.trim() || streaming}
              aria-label="Send message"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Send</span>
            </Button>
          </form>
        </div>
      </div>
    </>
  );
}