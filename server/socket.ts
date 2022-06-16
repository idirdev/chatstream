import { Server, Socket } from "socket.io";
import { randomUUID as generateId } from "crypto";
import type { User, Message } from "../src/lib/types";

const USER_COLORS = [
  "#ef4444", "#f97316", "#f59e0b", "#84cc16", "#22c55e",
  "#06b6d4", "#3b82f6", "#6366f1", "#a855f7", "#ec4899",
];

interface RoomState {
  users: Map<string, User>;
  messages: Message[];
}

const rooms = new Map<string, RoomState>();
const socketUserMap = new Map<string, User>();

function getRoom(roomId: string): RoomState {
  if (!rooms.has(roomId)) {
    rooms.set(roomId, { users: new Map(), messages: [] });
  }
  return rooms.get(roomId)!;
}

function createSystemMessage(text: string, room: string): Message {
  return {
    id: randomId(),
    text,
    sender: { id: "system", username: "System", color: "#64748b", joinedAt: Date.now(), currentRoom: room },
    room,
    timestamp: Date.now(),
    type: "system",
  };
}

function randomId(): string {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
}

function pickColor(index: number): string {
  return USER_COLORS[index % USER_COLORS.length];
}

export function registerSocketHandlers(io: Server): void {
  let userCounter = 0;

  io.on("connection", (socket: Socket) => {
    console.log(`[Socket] Client connected: ${socket.id}`);

    socket.on("join_room", ({ username, room }: { username: string; room: string }) => {
      if (!username || !room) {
        socket.emit("error", "Username and room are required");
        return;
      }

      // Leave any previous room
      const existingUser = socketUserMap.get(socket.id);
      if (existingUser) {
        const prevRoom = existingUser.currentRoom;
        socket.leave(prevRoom);
        const prevState = getRoom(prevRoom);
        prevState.users.delete(socket.id);
        const leaveMsg = createSystemMessage(`${existingUser.username} left the room`, prevRoom);
        prevState.messages.push(leaveMsg);
        io.to(prevRoom).emit("new_message", leaveMsg);
        io.to(prevRoom).emit("user_left", { user: existingUser, room: prevRoom });
        io.to(prevRoom).emit("room_users", Array.from(prevState.users.values()));
      }

      // Create user and join new room
      const user: User = {
        id: socket.id,
        username: username.trim().substring(0, 24),
        color: pickColor(userCounter++),
        joinedAt: Date.now(),
        currentRoom: room,
      };

      socketUserMap.set(socket.id, user);
      socket.join(room);

      const roomState = getRoom(room);
      roomState.users.set(socket.id, user);

      // Send last 50 messages as history
      const history = roomState.messages.slice(-50);
      socket.emit("room_history", history);

      // Notify room
      const joinMsg = createSystemMessage(`${user.username} joined the room`, room);
      roomState.messages.push(joinMsg);
      io.to(room).emit("new_message", joinMsg);
      io.to(room).emit("user_joined", { user, room });
      io.to(room).emit("room_users", Array.from(roomState.users.values()));

      console.log(`[Socket] ${user.username} joined room: ${room} (${roomState.users.size} users)`);
    });

    socket.on("leave_room", ({ room }: { room: string }) => {
      const user = socketUserMap.get(socket.id);
      if (!user) return;

      socket.leave(room);
      const roomState = getRoom(room);
      roomState.users.delete(socket.id);

      const leaveMsg = createSystemMessage(`${user.username} left the room`, room);
      roomState.messages.push(leaveMsg);
      io.to(room).emit("new_message", leaveMsg);
      io.to(room).emit("user_left", { user, room });
      io.to(room).emit("room_users", Array.from(roomState.users.values()));

      console.log(`[Socket] ${user.username} left room: ${room}`);
    });

    socket.on("send_message", ({ text, room }: { text: string; room: string }) => {
      const user = socketUserMap.get(socket.id);
      if (!user || !text.trim()) return;

      const message: Message = {
        id: randomId(),
        text: text.trim().substring(0, 1000),
        sender: user,
        room,
        timestamp: Date.now(),
        type: "message",
      };

      const roomState = getRoom(room);
      roomState.messages.push(message);

      // Cap stored messages at 200 per room
      if (roomState.messages.length > 200) {
        roomState.messages = roomState.messages.slice(-200);
      }

      io.to(room).emit("new_message", message);
      // Stop typing indicator when message is sent
      socket.to(room).emit("user_stop_typing", { username: user.username, room });
    });

    socket.on("typing", ({ room }: { room: string }) => {
      const user = socketUserMap.get(socket.id);
      if (!user) return;
      socket.to(room).emit("user_typing", { username: user.username, room });
    });

    socket.on("stop_typing", ({ room }: { room: string }) => {
      const user = socketUserMap.get(socket.id);
      if (!user) return;
      socket.to(room).emit("user_stop_typing", { username: user.username, room });
    });

    socket.on("disconnect", () => {
      const user = socketUserMap.get(socket.id);
      if (!user) return;

      const room = user.currentRoom;
      const roomState = getRoom(room);
      roomState.users.delete(socket.id);
      socketUserMap.delete(socket.id);

      const leaveMsg = createSystemMessage(`${user.username} disconnected`, room);
      roomState.messages.push(leaveMsg);
      io.to(room).emit("new_message", leaveMsg);
      io.to(room).emit("user_left", { user, room });
      io.to(room).emit("room_users", Array.from(roomState.users.values()));

      console.log(`[Socket] ${user.username} disconnected from room: ${room}`);
    });
  });
}
