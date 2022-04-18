export interface User {
  id: string;
  username: string;
  color: string;
  joinedAt: number;
  currentRoom: string;
}

export interface Message {
  id: string;
  text: string;
  sender: User;
  room: string;
  timestamp: number;
  type: "message" | "system";
}

export interface Room {
  id: string;
  name: string;
  description: string;
  icon: string;
  userCount: number;
}

export const DEFAULT_ROOMS: Room[] = [
  { id: "general", name: "General", description: "General discussion", icon: "#", userCount: 0 },
  { id: "random", name: "Random", description: "Off-topic conversations", icon: "~", userCount: 0 },
  { id: "tech", name: "Tech", description: "Technology and programming", icon: ">", userCount: 0 },
  { id: "gaming", name: "Gaming", description: "Gaming talk and LFG", icon: "!", userCount: 0 },
];

export enum SocketEvent {
  Connect = "connect",
  Disconnect = "disconnect",
  JoinRoom = "join_room",
  LeaveRoom = "leave_room",
  SendMessage = "send_message",
  NewMessage = "new_message",
  Typing = "typing",
  StopTyping = "stop_typing",
  UserTyping = "user_typing",
  UserStopTyping = "user_stop_typing",
  UserJoined = "user_joined",
  UserLeft = "user_left",
  RoomUsers = "room_users",
  RoomHistory = "room_history",
  Error = "error",
}

export interface ServerToClientEvents {
  [SocketEvent.NewMessage]: (message: Message) => void;
  [SocketEvent.UserTyping]: (data: { username: string; room: string }) => void;
  [SocketEvent.UserStopTyping]: (data: { username: string; room: string }) => void;
  [SocketEvent.UserJoined]: (data: { user: User; room: string }) => void;
  [SocketEvent.UserLeft]: (data: { user: User; room: string }) => void;
  [SocketEvent.RoomUsers]: (users: User[]) => void;
  [SocketEvent.RoomHistory]: (messages: Message[]) => void;
  [SocketEvent.Error]: (error: string) => void;
}

export interface ClientToServerEvents {
  [SocketEvent.JoinRoom]: (data: { username: string; room: string }) => void;
  [SocketEvent.LeaveRoom]: (data: { room: string }) => void;
  [SocketEvent.SendMessage]: (data: { text: string; room: string }) => void;
  [SocketEvent.Typing]: (data: { room: string }) => void;
  [SocketEvent.StopTyping]: (data: { room: string }) => void;
}
