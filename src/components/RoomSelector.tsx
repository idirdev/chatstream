"use client";

import type { Room } from "@/lib/types";

interface RoomSelectorProps {
  rooms: Room[];
  currentRoom: string;
  onJoinRoom: (roomId: string) => void;
}

export default function RoomSelector({ rooms, currentRoom, onJoinRoom }: RoomSelectorProps) {
  return (
    <nav className="flex items-center gap-1.5 px-4 py-2 bg-dark-900/40 border-b border-dark-800 overflow-x-auto">
      {rooms.map((room) => {
        const isActive = room.id === currentRoom;
        return (
          <button
            key={room.id}
            onClick={() => onJoinRoom(room.id)}
            className={`room-tab whitespace-nowrap ${
              isActive ? "room-tab-active" : "room-tab-inactive"
            }`}
            title={room.description}
            aria-current={isActive ? "page" : undefined}
          >
            <span
              className={`text-base font-mono ${
                isActive ? "text-primary-400" : "text-dark-500"
              }`}
            >
              {room.icon}
            </span>
            <span>{room.name}</span>
          </button>
        );
      })}

      {/* Room description */}
      <div className="ml-auto hidden sm:flex items-center text-xs text-dark-500">
        <span className="px-2 py-1 bg-dark-800/50 rounded-md">
          {rooms.find((r) => r.id === currentRoom)?.description}
        </span>
      </div>
    </nav>
  );
}
