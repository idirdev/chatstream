"use client";

import type { User } from "@/lib/types";

interface UserListProps {
  users: User[];
  currentUsername: string;
}

export default function UserList({ users, currentUsername }: UserListProps) {
  const sortedUsers = [...users].sort((a, b) => {
    // Current user first, then alphabetical
    if (a.username === currentUsername) return -1;
    if (b.username === currentUsername) return 1;
    return a.username.localeCompare(b.username);
  });

  return (
    <aside className="hidden md:flex w-60 flex-col bg-dark-900/60 border-l border-dark-800">
      {/* Header */}
      <div className="px-4 py-3 border-b border-dark-800">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-dark-300 uppercase tracking-wider">
            Online
          </h2>
          <span className="text-xs bg-dark-800 text-dark-400 px-2 py-0.5 rounded-full font-medium">
            {users.length}
          </span>
        </div>
      </div>

      {/* User list */}
      <div className="flex-1 overflow-y-auto py-2 px-2 space-y-0.5">
        {sortedUsers.length === 0 ? (
          <div className="text-center text-dark-500 text-sm py-8">
            <p>No users online</p>
          </div>
        ) : (
          sortedUsers.map((user) => (
            <div
              key={user.id}
              className={`user-badge ${
                user.username === currentUsername
                  ? "bg-primary-600/10 text-primary-300"
                  : "text-dark-300 hover:bg-dark-800"
              } rounded-lg transition-colors`}
            >
              {/* Online indicator */}
              <div className="relative flex-shrink-0">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
                  style={{ backgroundColor: user.color }}
                >
                  {user.username.charAt(0).toUpperCase()}
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 online-dot border-2 border-dark-900" />
              </div>

              {/* Username */}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">
                  {user.username}
                  {user.username === currentUsername && (
                    <span className="text-[10px] text-dark-500 ml-1">(you)</span>
                  )}
                </p>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-dark-800">
        <p className="text-[10px] text-dark-600 text-center">
          Users in this room
        </p>
      </div>
    </aside>
  );
}
