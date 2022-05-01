"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useSocket } from "./useSocket";
import { SocketEvent, DEFAULT_ROOMS } from "@/lib/types";
import type { Message, User, Room } from "@/lib/types";

interface UseChatProps {
  username: string;
}

interface UseChatReturn {
  messages: Message[];
  users: User[];
  typingUsers: string[];
  currentRoom: string;
  rooms: Room[];
  isConnected: boolean;
  isReconnecting: boolean;
  sendMessage: (text: string) => void;
  joinRoom: (roomId: string) => void;
  startTyping: () => void;
  stopTyping: () => void;
}

export function useChat({ username }: UseChatProps): UseChatReturn {
  const { socket, isConnected, isReconnecting } = useSocket();
  const [messages, setMessages] = useState<Message[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [typingUsers, setTypingUsers] = useState<string[]>([]);
  const [currentRoom, setCurrentRoom] = useState("general");
  const [rooms] = useState<Room[]>(DEFAULT_ROOMS);
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isTypingRef = useRef(false);

  // Join room when connected
  useEffect(() => {
    if (!socket || !isConnected) return;
    socket.emit(SocketEvent.JoinRoom, { username, room: currentRoom });
  }, [socket, isConnected, currentRoom, username]);

  // Listen for incoming events
  useEffect(() => {
    if (!socket) return;

    const onNewMessage = (message: Message) => {
      setMessages((prev) => [...prev, message]);
    };

    const onRoomHistory = (history: Message[]) => {
      setMessages(history);
    };

    const onRoomUsers = (roomUsers: User[]) => {
      setUsers(roomUsers);
    };

    const onUserTyping = ({ username: typingUser, room }: { username: string; room: string }) => {
      if (room !== currentRoom) return;
      setTypingUsers((prev) => {
        if (prev.includes(typingUser)) return prev;
        return [...prev, typingUser];
      });
    };

    const onUserStopTyping = ({ username: typingUser }: { username: string; room: string }) => {
      setTypingUsers((prev) => prev.filter((u) => u !== typingUser));
    };

    const onUserJoined = ({ user }: { user: User; room: string }) => {
      setUsers((prev) => {
        if (prev.find((u) => u.id === user.id)) return prev;
        return [...prev, user];
      });
    };

    const onUserLeft = ({ user }: { user: User; room: string }) => {
      setUsers((prev) => prev.filter((u) => u.id !== user.id));
      setTypingUsers((prev) => prev.filter((u) => u !== user.username));
    };

    const onError = (error: string) => {
      console.error("[useChat] Server error:", error);
    };

    socket.on(SocketEvent.NewMessage, onNewMessage);
    socket.on(SocketEvent.RoomHistory, onRoomHistory);
    socket.on(SocketEvent.RoomUsers, onRoomUsers);
    socket.on(SocketEvent.UserTyping, onUserTyping);
    socket.on(SocketEvent.UserStopTyping, onUserStopTyping);
    socket.on(SocketEvent.UserJoined, onUserJoined);
    socket.on(SocketEvent.UserLeft, onUserLeft);
    socket.on(SocketEvent.Error, onError);

    return () => {
      socket.off(SocketEvent.NewMessage, onNewMessage);
      socket.off(SocketEvent.RoomHistory, onRoomHistory);
      socket.off(SocketEvent.RoomUsers, onRoomUsers);
      socket.off(SocketEvent.UserTyping, onUserTyping);
      socket.off(SocketEvent.UserStopTyping, onUserStopTyping);
      socket.off(SocketEvent.UserJoined, onUserJoined);
      socket.off(SocketEvent.UserLeft, onUserLeft);
      socket.off(SocketEvent.Error, onError);
    };
  }, [socket, currentRoom]);

  const sendMessage = useCallback(
    (text: string) => {
      if (!socket || !text.trim()) return;
      socket.emit(SocketEvent.SendMessage, { text: text.trim(), room: currentRoom });
      stopTyping();
    },
    [socket, currentRoom]
  );

  const joinRoom = useCallback(
    (roomId: string) => {
      if (!socket || roomId === currentRoom) return;
      socket.emit(SocketEvent.LeaveRoom, { room: currentRoom });
      setMessages([]);
      setUsers([]);
      setTypingUsers([]);
      setCurrentRoom(roomId);
    },
    [socket, currentRoom]
  );

  const startTyping = useCallback(() => {
    if (!socket || isTypingRef.current) return;
    isTypingRef.current = true;
    socket.emit(SocketEvent.Typing, { room: currentRoom });

    // Auto-stop typing after 3 seconds of no keystroke
    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    typingTimeoutRef.current = setTimeout(() => {
      stopTyping();
    }, 3000);
  }, [socket, currentRoom]);

  const stopTyping = useCallback(() => {
    if (!socket || !isTypingRef.current) return;
    isTypingRef.current = false;
    socket.emit(SocketEvent.StopTyping, { room: currentRoom });
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
      typingTimeoutRef.current = null;
    }
  }, [socket, currentRoom]);

  // Cleanup typing timeout on unmount
  useEffect(() => {
    return () => {
      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    };
  }, []);

  return {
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
  };
}
