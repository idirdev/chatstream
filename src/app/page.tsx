"use client";

import { useState, useCallback } from "react";
import ChatRoom from "@/components/ChatRoom";

export default function Home() {
  const [username, setUsername] = useState("");
  const [isJoined, setIsJoined] = useState(false);
  const [error, setError] = useState("");

  const handleJoin = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const trimmed = username.trim();
      if (trimmed.length < 2) {
        setError("Username must be at least 2 characters");
        return;
      }
      if (trimmed.length > 24) {
        setError("Username must be 24 characters or less");
        return;
      }
      if (!/^[a-zA-Z0-9_\-]+$/.test(trimmed)) {
        setError("Only letters, numbers, underscores and hyphens allowed");
        return;
      }
      setError("");
      setIsJoined(true);
    },
    [username]
  );

  if (isJoined) {
    return <ChatRoom username={username.trim()} />;
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo and title */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-600/20 rounded-2xl mb-4">
            <svg className="w-8 h-8 text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">ChatStream</h1>
          <p className="text-dark-400">Real-time messaging, powered by WebSockets</p>
        </div>

        {/* Join form */}
        <form onSubmit={handleJoin} className="bg-dark-900/80 backdrop-blur-sm border border-dark-700 rounded-2xl p-6 space-y-4">
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-dark-300 mb-2">
              Choose a username
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                setError("");
              }}
              placeholder="Enter your username..."
              className="input-field"
              maxLength={24}
              autoFocus
              autoComplete="off"
            />
            {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
          </div>

          <button type="submit" className="btn-primary w-full" disabled={!username.trim()}>
            Join Chat
          </button>

          <div className="flex items-center gap-4 pt-2 text-xs text-dark-500">
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 bg-green-500 rounded-full" />
              <span>Real-time</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span>#</span>
              <span>4 rooms</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span>~</span>
              <span>Typing indicators</span>
            </div>
          </div>
        </form>

        {/* Footer */}
        <p className="text-center text-dark-600 text-xs mt-6">
          Built with Next.js, Socket.io, and TypeScript
        </p>
      </div>
    </main>
  );
}
