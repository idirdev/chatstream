"use client";

import { useChat } from "@/hooks/useChat";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";
import UserList from "./UserList";
import RoomSelector from "./RoomSelector";
import TypingIndicator from "./TypingIndicator";

interface ChatRoomProps {
  username: string;
}

export default function ChatRoom({ username }: ChatRoomProps) {
  const {
    messages,
    users,
    typingUsers,
    currentRoom,
    rooms,
    isConnected,
    isReconnecting,
    sendMessage,
    joinRoom,
    startTyping,
    stopTyping,
  } = useChat({ username });

  return (
    <div className="h-screen flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-3 bg-dark-900/90 border-b border-dark-700 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <svg className="w-6 h-6 text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              />
            </svg>
            <h1 className="text-lg font-semibold text-white">ChatStream</h1>
          </div>
          <span className="text-dark-500">|</span>
          <span className="text-sm text-dark-400">
            #{rooms.find((r) => r.id === currentRoom)?.name || currentRoom}
          </span>
        </div>

        <div className="flex items-center gap-4">
          {/* Connection status */}
          <div className="flex items-center gap-2 text-sm">
            {isReconnecting ? (
              <>
                <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse" />
                <span className="text-yellow-400">Reconnecting...</span>
              </>
            ) : isConnected ? (
              <>
                <div className="online-dot" />
                <span className="text-green-400">Connected</span>
              </>
            ) : (
              <>
                <div className="w-2 h-2 bg-red-500 rounded-full" />
                <span className="text-red-400">Disconnected</span>
              </>
            )}
          </div>

          {/* User info */}
          <div className="flex items-center gap-2 bg-dark-800 px-3 py-1.5 rounded-lg">
            <div className="w-2 h-2 bg-primary-400 rounded-full" />
            <span className="text-sm text-dark-200 font-medium">{username}</span>
          </div>
        </div>
      </header>

      {/* Room tabs */}
      <RoomSelector rooms={rooms} currentRoom={currentRoom} onJoinRoom={joinRoom} />

      {/* Main content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Messages area */}
        <div className="flex-1 flex flex-col">
          <MessageList messages={messages} currentUsername={username} />
          <TypingIndicator typingUsers={typingUsers} />
          <MessageInput
            onSendMessage={sendMessage}
            onTyping={startTyping}
            onStopTyping={stopTyping}
            disabled={!isConnected}
          />
        </div>

        {/* User sidebar */}
        <UserList users={users} currentUsername={username} />
      </div>
    </div>
  );
}
