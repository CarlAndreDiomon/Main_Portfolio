"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { useAction } from "convex/react";
import { Bot, MessageCircle, Send, X } from "lucide-react";
import { api } from "../../convex/_generated/api";

type ChatMessage = {
  id: number;
  role: "assistant" | "user";
  text: string;
};

const SUGGESTIONS = [
  "What projects has Carl built?",
  "What technologies does Carl use?",
  "How can I contact Carl?",
];

export default function PortfolioChatbot() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-[60]">
      {isOpen && <ChatPanel onClose={() => setIsOpen(false)} />}
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? "Close portfolio chat" : "Open portfolio chat"}
        aria-expanded={isOpen}
        className="ml-auto flex size-14 items-center justify-center rounded-full bg-sky-600 text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-sky-700 focus-visible:outline-offset-4"
      >
        {isOpen ? (
          <X aria-hidden="true" className="size-6" />
        ) : (
          <MessageCircle aria-hidden="true" className="size-6" />
        )}
      </button>
    </div>
  );
}

function ChatPanel({ onClose }: { onClose: () => void }) {
  const askGemini = useAction(api.chat.ask);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 0,
      role: "assistant",
      text: "Hi! Ask me about Carl's projects, skills, experience, or contact details.",
    },
  ]);
  const nextId = useRef(1);
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const submitQuestion = async (rawQuestion: string) => {
    const question = rawQuestion.trim();
    if (!question || isLoading) return;

    setInput("");
    setMessages((current) => [
      ...current,
      { id: nextId.current++, role: "user", text: question },
    ]);
    setIsLoading(true);

    try {
      const { answer } = await askGemini({ question });
      setMessages((current) => [
        ...current,
        { id: nextId.current++, role: "assistant", text: answer },
      ]);
    } catch (error) {
      console.error("Portfolio chatbot request failed", error);
      setMessages((current) => [
        ...current,
        {
          id: nextId.current++,
          role: "assistant",
          text: "Sorry, the chatbot is temporarily unavailable. Please try again later or use the contact form.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void submitQuestion(input);
  };

  return (
    <section
      aria-label="Portfolio chat"
      className="mb-4 flex h-[min(34rem,calc(100dvh-7rem))] w-[min(22rem,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-2xl border border-(--border) bg-(--bg-card) shadow-2xl"
    >
      <header className="flex items-center justify-between border-b border-(--border) bg-(--bg-secondary) px-4 py-3">
        <div className="flex items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-full bg-sky-500/10 text-sky-600">
            <Bot aria-hidden="true" className="size-5" />
          </span>
          <div>
            <h2 className="text-sm font-semibold text-(--text-primary)">Portfolio Q&amp;A</h2>
            <p className="text-xs text-(--text-muted)">Powered by Gemini</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close chat"
          className="flex size-9 items-center justify-center rounded-lg text-(--text-secondary) transition hover:bg-(--bg-card-hover) hover:text-(--text-primary)"
        >
          <X aria-hidden="true" className="size-4" />
        </button>
      </header>

      <div
        role="log"
        aria-live="polite"
        aria-relevant="additions"
        className="flex-1 space-y-3 overflow-y-auto p-4"
      >
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <p
              className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                message.role === "user"
                  ? "rounded-br-md bg-sky-600 text-white"
                  : "rounded-bl-md bg-(--bg-secondary) text-(--text-primary)"
              }`}
            >
              {message.text}
            </p>
          </div>
        ))}
        {isLoading && (
          <p role="status" className="text-xs text-(--text-muted)">
            Thinking…
          </p>
        )}
        {messages.length === 1 && !isLoading && (
          <div className="flex flex-wrap gap-2 pt-1">
            {SUGGESTIONS.map((question) => (
              <button
                key={question}
                type="button"
                onClick={() => void submitQuestion(question)}
                className="rounded-full border border-(--border) px-3 py-1.5 text-left text-xs text-(--text-secondary) transition hover:border-sky-500/40 hover:text-(--text-primary)"
              >
                {question}
              </button>
            ))}
          </div>
        )}
        <div ref={endOfMessagesRef} />
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2 border-t border-(--border) p-3">
        <label className="sr-only" htmlFor="portfolio-chat-message">
          Ask a question
        </label>
        <input
          id="portfolio-chat-message"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Ask about the portfolio…"
          maxLength={500}
          disabled={isLoading}
          className="min-w-0 flex-1 rounded-xl border border-(--border) bg-(--bg-primary) px-3.5 py-2.5 text-sm text-(--text-primary) placeholder:text-(--text-muted) focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          aria-label="Send message"
          className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-sky-600 text-white transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Send aria-hidden="true" className="size-4" />
        </button>
      </form>
    </section>
  );
}
