"use client";

interface TypingIndicatorProps {
  typingUsers: string[];
}

function BouncingDots() {
  return (
    <span className="inline-flex items-center gap-0.5 ml-1">
      <span
        className="w-1.5 h-1.5 bg-dark-400 rounded-full animate-bounce-dot"
        style={{ animationDelay: "0ms" }}
      />
      <span
        className="w-1.5 h-1.5 bg-dark-400 rounded-full animate-bounce-dot"
        style={{ animationDelay: "160ms" }}
      />
      <span
        className="w-1.5 h-1.5 bg-dark-400 rounded-full animate-bounce-dot"
        style={{ animationDelay: "320ms" }}
      />
    </span>
  );
}

function formatTypingText(users: string[]): string {
  if (users.length === 0) return "";
  if (users.length === 1) return `${users[0]} is typing`;
  if (users.length === 2) return `${users[0]} and ${users[1]} are typing`;
  if (users.length === 3) return `${users[0]}, ${users[1]}, and ${users[2]} are typing`;
  return `${users[0]}, ${users[1]}, and ${users.length - 2} others are typing`;
}

export default function TypingIndicator({ typingUsers }: TypingIndicatorProps) {
  if (typingUsers.length === 0) return null;

  return (
    <div className="px-5 py-1.5 text-xs text-dark-400 flex items-center min-h-[28px]">
      <span>{formatTypingText(typingUsers)}</span>
      <BouncingDots />
    </div>
  );
}
