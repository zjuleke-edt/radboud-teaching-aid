import { Button } from "@/components/ui/button";
import { Send, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { PROMPT_STARTERS, getSimulatedResponse } from "../data/responses";
import type { Message } from "../types";
import MessageBubble from "./MessageBubble";

let msgCounter = 0;
function makeId() {
  msgCounter += 1;
  return `msg-${msgCounter}`;
}

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Scroll to bottom whenever new messages appear or typing indicator changes
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  });

  function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    const userMsg: Message = {
      id: makeId(),
      role: "user",
      content: trimmed,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    setTimeout(
      () => {
        const response = getSimulatedResponse(trimmed);
        const assistantMsg: Message = {
          id: makeId(),
          role: "assistant",
          content: response,
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, assistantMsg]);
        setIsTyping(false);
      },
      800 + Math.random() * 600,
    );
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    sendMessage(input);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  }

  function handlePromptStarter(prompt: string) {
    sendMessage(prompt);
  }

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Chat messages area */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-5">
        {messages.length === 0 ? (
          <div
            data-ocid="chat.empty_state"
            className="flex flex-col items-center justify-center h-full min-h-[400px] gap-6 px-4"
          >
            <div className="text-center max-w-md">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 text-white"
                style={{ backgroundColor: "#006C45" }}
              >
                <Sparkles className="w-8 h-8" />
              </div>
              <h2 className="text-xl font-semibold text-foreground mb-2">
                Welcome to the Radboud Teaching Assistant
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Ask me about teaching tools officially in use at Radboud
                University. I can help you find the right tool for any teaching
                challenge.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full max-w-2xl">
              {PROMPT_STARTERS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  data-ocid="chat.prompt_starter"
                  onClick={() => handlePromptStarter(prompt)}
                  className="text-left text-sm px-4 py-3 rounded-xl border border-border bg-card text-foreground hover:border-primary hover:bg-primary/5 transition-smooth leading-snug"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            {messages.map((msg) => (
              <MessageBubble key={msg.id} message={msg} />
            ))}
            {isTyping && (
              <div
                data-ocid="chat.loading_state"
                className="flex gap-3 items-end"
              >
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
                  style={{ backgroundColor: "#006C45" }}
                >
                  RA
                </div>
                <div className="bg-card border border-border px-4 py-3 rounded-2xl rounded-bl-sm">
                  <div className="flex gap-1 items-center h-4">
                    <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce [animation-delay:0ms]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce [animation-delay:150ms]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce [animation-delay:300ms]" />
                  </div>
                </div>
              </div>
            )}
          </>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input area */}
      <div className="border-t border-border bg-card px-4 py-3">
        <form
          data-ocid="chat.input_form"
          onSubmit={handleSubmit}
          className="flex gap-2 items-end max-w-3xl mx-auto"
        >
          <textarea
            ref={inputRef}
            data-ocid="chat.input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about teaching tools at Radboud…"
            rows={1}
            className="flex-1 resize-none text-sm px-3 py-2.5 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring min-h-[42px] max-h-32 overflow-y-auto"
            style={{ lineHeight: "1.5" }}
          />
          <Button
            type="submit"
            data-ocid="chat.submit_button"
            disabled={!input.trim() || isTyping}
            size="sm"
            className="h-[42px] px-3 text-white shrink-0"
            style={{ backgroundColor: "#006C45" }}
          >
            <Send className="w-4 h-4" />
            <span className="sr-only">Send</span>
          </Button>
        </form>
        <p className="text-xs text-muted-foreground text-center mt-2 max-w-3xl mx-auto">
          Responses are based on tools officially in use at Radboud University.
          For other needs, contact the{" "}
          <a
            href="https://www.ru.nl/en/education/teachers/teaching-information-point-tip"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-foreground transition-colors"
          >
            Teaching Information Point (TIP)
          </a>
          .
        </p>
      </div>
    </div>
  );
}
