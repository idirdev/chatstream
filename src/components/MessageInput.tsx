"use client";

import { useState, useCallback, useRef } from "react";

interface MessageInputProps {
  onSendMessage: (text: string) => void;
  onTyping: () => void;
  onStopTyping: () => void;
  disabled?: boolean;
}

export default function MessageInput({ onSendMessage, onTyping, onStopTyping, disabled }: MessageInputProps) {
  const [text, setText] = useState("");
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (!text.trim() || disabled) return;
      onSendMessage(text);
      setText("");
      onStopTyping();
    },
    [text, disabled, onSendMessage, onStopTyping]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSubmit(e);
      }
    },
    [handleSubmit]
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setText(e.target.value);

      // Emit typing event with debounce
      onTyping();
      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
      typingTimeoutRef.current = setTimeout(() => {
        onStopTyping();
      }, 2000);
    },
    [onTyping, onStopTyping]
  );

  return (
    <form onSubmit={handleSubmit} className="px-4 py-3 bg-dark-900/50 border-t border-dark-800">
      <div className="flex items-center gap-3">
        <input
          type="text"
          value={text}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder={disabled ? "Connecting to server..." : "Type a message..."}
          disabled={disabled}
          className="input-field flex-1"
          maxLength={1000}
          autoComplete="off"
          autoFocus
        />
        <button
          type="submit"
          disabled={disabled || !text.trim()}
          className="btn-primary flex items-center gap-2 px-5"
          aria-label="Send message"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
            />
          </svg>
          <span className="hidden sm:inline">Send</span>
        </button>
      </div>
      <p className="text-[10px] text-dark-600 mt-1.5 ml-1">
        Press <kbd className="px-1 py-0.5 bg-dark-800 rounded text-dark-400">Enter</kbd> to send
      </p>
    </form>
  );
}
