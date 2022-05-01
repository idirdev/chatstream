"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { Socket } from "socket.io-client";
import { getSocket, connectSocket, disconnectSocket } from "@/lib/socket";
import type { ServerToClientEvents, ClientToServerEvents } from "@/lib/types";

type TypedSocket = Socket<ServerToClientEvents, ClientToServerEvents>;

interface UseSocketReturn {
  socket: TypedSocket | null;
  isConnected: boolean;
  isReconnecting: boolean;
}

export function useSocket(): UseSocketReturn {
  const [isConnected, setIsConnected] = useState(false);
  const [isReconnecting, setIsReconnecting] = useState(false);
  const socketRef = useRef<TypedSocket | null>(null);

  useEffect(() => {
    const socket = getSocket();
    socketRef.current = socket;

    const onConnect = () => {
      console.log("[useSocket] Connected:", socket.id);
      setIsConnected(true);
      setIsReconnecting(false);
    };

    const onDisconnect = (reason: string) => {
      console.log("[useSocket] Disconnected:", reason);
      setIsConnected(false);
    };

    const onReconnectAttempt = (attempt: number) => {
      console.log("[useSocket] Reconnecting, attempt:", attempt);
      setIsReconnecting(true);
    };

    const onReconnectFailed = () => {
      console.log("[useSocket] Reconnection failed");
      setIsReconnecting(false);
    };

    const onConnectError = (err: Error) => {
      console.error("[useSocket] Connection error:", err.message);
    };

    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);
    socket.io.on("reconnect_attempt", onReconnectAttempt);
    socket.io.on("reconnect_failed", onReconnectFailed);
    socket.on("connect_error", onConnectError);

    connectSocket();

    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
      socket.io.off("reconnect_attempt", onReconnectAttempt);
      socket.io.off("reconnect_failed", onReconnectFailed);
      socket.off("connect_error", onConnectError);
      disconnectSocket();
    };
  }, []);

  return {
    socket: socketRef.current,
    isConnected,
    isReconnecting,
  };
}
