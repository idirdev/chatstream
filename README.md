# ChatStream

![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)
![Socket.io](https://img.shields.io/badge/Socket.io-4.7-white?logo=socket.io)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?logo=tailwindcss)

A real-time chat application built with Next.js, Socket.io, TypeScript, and Tailwind CSS.

## Features

- **Real-time messaging** - Instant message delivery via WebSockets
- **Multiple rooms** - General, Random, Tech, and Gaming channels
- **Typing indicators** - See when others are typing with animated dots
- **User presence** - Live online user list with status indicators
- **Responsive design** - Works on desktop and mobile
- **Auto-reconnection** - Automatic reconnection with visual feedback
- **Message history** - Room message history on join (last 50 messages)
- **System notifications** - Join/leave/disconnect events

## Tech Stack

| Layer     | Technology                   |
|-----------|------------------------------|
| Frontend  | Next.js 14, React 18        |
| Styling   | Tailwind CSS 3.4             |
| Realtime  | Socket.io 4.7                |
| Server    | Express + Socket.io Server   |
| Language  | TypeScript 5.3               |

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
git clone https://github.com/idirdev/chatstream.git
cd chatstream
npm install
```

### Running the App

Start both the Socket.io server and Next.js dev server:

```bash
# Option 1: Run both together
npm run dev:all

# Option 2: Run separately (two terminals)
npm run server    # Socket.io server on :3001
npm run dev       # Next.js client on :3000
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables

| Variable                  | Default                 | Description             |
|---------------------------|-------------------------|-------------------------|
| `NEXT_PUBLIC_SOCKET_URL`  | `http://localhost:3001` | Socket.io server URL    |
| `SOCKET_PORT`             | `3001`                  | Socket server port      |
| `CLIENT_URL`              | `http://localhost:3000` | Allowed CORS origin     |

## Architecture

```
chatstream/
├── server/
│   ├── index.ts            # Express + Socket.io server setup
│   └── socket.ts           # Socket event handlers (rooms, messages, typing)
├── src/
│   ├── app/
│   │   ├── globals.css     # Tailwind + custom styles
│   │   ├── layout.tsx      # Root layout with metadata
│   │   └── page.tsx        # Landing page with username input
│   ├── components/
│   │   ├── ChatRoom.tsx    # Main chat container
│   │   ├── MessageList.tsx # Scrollable messages with auto-scroll
│   │   ├── MessageInput.tsx# Input with send + typing events
│   │   ├── UserList.tsx    # Online users sidebar
│   │   ├── RoomSelector.tsx# Room tabs navigation
│   │   └── TypingIndicator.tsx # "User is typing..." animation
│   ├── hooks/
│   │   ├── useSocket.ts    # Socket connection management
│   │   └── useChat.ts      # Chat state (messages, users, typing)
│   └── lib/
│       ├── types.ts        # TypeScript interfaces and enums
│       └── socket.ts       # Socket.io client singleton
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.ts
```

### Data Flow

```
Client (React) ──emit──▶ Socket.io Server ──broadcast──▶ All Clients
     │                        │
  useChat hook          Room state (Map)
  useSocket hook        User tracking
     │                  Message history
  Components               │
  (MessageList,        Express /health
   UserList, etc.)      endpoint
```

## License

MIT

---

## 🇫🇷 Français

Application de chat en temps réel construite avec Next.js, Socket.io, TypeScript et Tailwind CSS.

### Fonctionnalités

- **Messagerie en temps réel** — Livraison instantanée des messages via WebSockets
- **Plusieurs salles** — Canaux General, Random, Tech et Gaming
- **Indicateurs de frappe** — Voir qui est en train d'écrire avec des points animés
- **Présence des utilisateurs** — Liste des utilisateurs en ligne avec indicateurs de statut
- **Design responsive** — Fonctionne sur ordinateur et mobile
- **Reconnexion automatique** — Reconnexion automatique avec retour visuel
- **Historique des messages** — Historique des messages de la salle à la connexion (50 derniers)
- **Notifications système** — Événements de connexion/déconnexion

### Démarrage rapide

```bash
npm install
npm run dev:all
```
