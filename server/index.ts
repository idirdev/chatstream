import express from "express";
import http from "http";
import { Server } from "socket.io";
import { registerSocketHandlers } from "./socket";

const PORT = process.env.SOCKET_PORT || 3001;
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:3000";

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: [CLIENT_URL, "http://localhost:3000"],
    methods: ["GET", "POST"],
    credentials: true,
  },
  pingTimeout: 60000,
  pingInterval: 25000,
  transports: ["websocket", "polling"],
});

// Health check endpoint
app.get("/health", (_req, res) => {
  const roomCount = io.sockets.adapter.rooms.size;
  const clientCount = io.sockets.sockets.size;
  res.json({
    status: "ok",
    uptime: process.uptime(),
    rooms: roomCount,
    clients: clientCount,
    timestamp: new Date().toISOString(),
  });
});

// CORS headers for express routes
app.use((_req, res, next) => {
  res.header("Access-Control-Allow-Origin", CLIENT_URL);
  res.header("Access-Control-Allow-Methods", "GET, POST");
  res.header("Access-Control-Allow-Headers", "Content-Type");
  next();
});

// Register all socket event handlers
registerSocketHandlers(io);

// Connection metrics logging
setInterval(() => {
  const clientCount = io.sockets.sockets.size;
  if (clientCount > 0) {
    console.log(`[Server] Active connections: ${clientCount}`);
  }
}, 30000);

server.listen(PORT, () => {
  console.log(`\n  ChatStream Socket Server`);
  console.log(`  -----------------------`);
  console.log(`  Port:   ${PORT}`);
  console.log(`  Client: ${CLIENT_URL}`);
  console.log(`  Health: http://localhost:${PORT}/health\n`);
});

// Graceful shutdown
process.on("SIGTERM", () => {
  console.log("[Server] SIGTERM received, shutting down...");
  io.close();
  server.close(() => {
    console.log("[Server] Server closed");
    process.exit(0);
  });
});

process.on("SIGINT", () => {
  console.log("[Server] SIGINT received, shutting down...");
  io.close();
  server.close(() => {
    console.log("[Server] Server closed");
    process.exit(0);
  });
});
