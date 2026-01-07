import React from "react";
import { Message } from "@/types/chat";
import { cn } from "@/lib/utils";

interface ChatBubbleProps {
  message: Message;
  onOptionSelect?: (value: string, label: string) => void;
}

const ChatBubble: React.FC<ChatBubbleProps> = ({ message, onOptionSelect }) => {
  const isBot = message.type === "bot";
  const showOptions = isBot && message.options && message.options.length > 0;

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  return (
    <div
      className={cn(
        "flex items-start gap-3 animate-fade-up",
        !isBot && "flex-row-reverse"
      )}
    >
      {isBot && (
        <div className="flex flex-shrink-0 justify-center items-center bg-gradient-to-br from-blue to-blue-dark shadow-soft rounded-full w-10 h-10 animate-breathe">
          <img
            src="/favicon1.png"
            alt="MindPal logo"
            className="w-6 h-6 object-contain"
          />
        </div>
      )}

      <div
        className={cn(
          "flex flex-col max-w-[80%] md:max-w-[70%]",
          !isBot && "items-end"
        )}
      >
        <div
          className={cn(
            "shadow-soft px-4 py-3 rounded-2xl",
            isBot
              ? "bg-chat-bot text-slate-dark rounded-tl-md"
              : "bg-gradient-to-br from-blue to-blue-dark text-primary-foreground rounded-tr-md"
          )}
        >
          <p className="text-sm md:text-base leading-relaxed whitespace-pre-wrap">
            {message.content
              .split("**")
              .map((part, i) =>
                i % 2 === 1 ? <strong key={i}>{part}</strong> : part
              )}
          </p>
        </div>

        <span className="mt-1 px-1 text-muted-foreground text-xs">
          {formatTime(message.timestamp)}
        </span>

        {showOptions && (
          <div className="flex flex-wrap gap-2 mt-3">
            {message.options!.map((option) => (
              <button
                key={option.value}
                onClick={() => onOptionSelect?.(option.value, option.label)}
                className="bg-secondary hover:bg-blue-light hover:shadow-soft px-4 py-2 rounded-full font-medium text-secondary-foreground text-sm hover:scale-105 active:scale-95 transition-all duration-200"
              >
                {option.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatBubble;
