import type { Message } from "../types";

interface Props {
  message: Message;
}

function formatContent(text: string) {
  const lines = text.split("\n");
  return lines.map((line, lineIdx) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    const formatted = parts.map((part, partIdx) => {
      const key = `${lineIdx}-${partIdx}`;
      if (part.startsWith("**") && part.endsWith("**")) {
        return <strong key={key}>{part.slice(2, -2)}</strong>;
      }
      if (part.startsWith("- ")) {
        return (
          <span
            key={key}
            className="block pl-3 relative before:content-['•'] before:absolute before:left-0"
          >
            {part.slice(2)}
          </span>
        );
      }
      return <span key={key}>{part}</span>;
    });
    const lineKey = `ln-${lineIdx}`;
    return (
      <span
        key={lineKey}
        className={lineIdx < lines.length - 1 ? "block mb-1" : "block"}
      >
        {formatted}
      </span>
    );
  });
}

export default function MessageBubble({ message }: Props) {
  const isUser = message.role === "user";
  const time = message.timestamp.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div
      data-ocid={isUser ? "chat.user_message" : "chat.assistant_message"}
      className={`flex gap-3 ${isUser ? "flex-row-reverse" : "flex-row"} items-end`}
    >
      {!isUser && (
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
          style={{ backgroundColor: "#006C45" }}
        >
          RA
        </div>
      )}

      <div
        className={`max-w-[75%] ${isUser ? "items-end" : "items-start"} flex flex-col gap-1`}
      >
        <div
          className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
            isUser
              ? "text-white rounded-br-sm"
              : "bg-card border border-border text-foreground rounded-bl-sm"
          }`}
          style={isUser ? { backgroundColor: "#003366" } : undefined}
        >
          {isUser ? message.content : formatContent(message.content)}
        </div>
        <span className="text-xs text-muted-foreground px-1">{time}</span>
      </div>

      {isUser && (
        <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground text-xs font-bold shrink-0">
          You
        </div>
      )}
    </div>
  );
}
