import { describe, it, expect } from 'vitest';
import type { User, Message } from '../src/lib/types';

const makeUser = (id: string, username: string, room: string): User => ({
  id,
  username,
  color: '#ff0000',
  joinedAt: 1000,
  currentRoom: room,
});

describe('Message construction', () => {
  it('creates a message message type', () => {
    const msg: Message = {
      id: 'm1',
      text: 'Hello',
      sender: makeUser('u1', 'alice', 'general'),
      room: 'general',
      timestamp: 1000,
      type: 'message',
    };
    expect(msg.type).toBe('message');
    expect(msg.text).toBe('Hello');
  });

  it('creates a system message type', () => {
    const msg: Message = {
      id: 's1',
      text: 'alice joined',
      sender: makeUser('sys', 'System', 'general'),
      room: 'general',
      timestamp: 2000,
      type: 'system',
    };
    expect(msg.type).toBe('system');
  });
});

describe('chat room list logic', () => {
  const msgs: Message[] = [
    { id: '1', text: 'A', sender: makeUser('u1', 'alice', 'general'), room: 'general', timestamp: 100, type: 'message' },
    { id: '2', text: 'B', sender: makeUser('u2', 'bob', 'tech'), room: 'tech', timestamp: 200, type: 'message' },
    { id: '3', text: 'C', sender: makeUser('u1', 'alice', 'general'), room: 'general', timestamp: 300, type: 'message' },
  ];

  it('filters by room', () => {
    expect(msgs.filter(m => m.room === 'general').length).toBe(2);
    expect(msgs.filter(m => m.room === 'tech').length).toBe(1);
  });

  it('sorts by timestamp', () => {
    const sorted = [...msgs].sort((a, b) => a.timestamp - b.timestamp);
    expect(sorted[0].id).toBe('1');
    expect(sorted[2].id).toBe('3');
  });

  it('removes typing user', () => {
    let typing = ['alice', 'bob'];
    typing = typing.filter(u => u !== 'alice');
    expect(typing).toEqual(['bob']);
  });

  it('adds typing user without duplicate', () => {
    let typing = ['alice'];
    if (!typing.includes('alice')) typing = [...typing, 'alice'];
    expect(typing.length).toBe(1);
  });

  it('deduplicates user list on join', () => {
    const users: User[] = [makeUser('u1', 'alice', 'general')];
    const newUser = makeUser('u1', 'alice', 'general');
    const updated = users.find(u => u.id === newUser.id) ? users : [...users, newUser];
    expect(updated.length).toBe(1);
  });

  it('removes user on leave', () => {
    let users: User[] = [makeUser('u1', 'alice', 'general'), makeUser('u2', 'bob', 'general')];
    users = users.filter(u => u.id !== 'u1');
    expect(users.length).toBe(1);
    expect(users[0].username).toBe('bob');
  });

  it('socket null returns not connected', () => {
    const connected = (s: { connected: boolean } | null) => s?.connected ?? false;
    expect(connected(null)).toBe(false);
  });

  it('socket with connected true returns true', () => {
    const connected = (s: { connected: boolean } | null) => s?.connected ?? false;
    expect(connected({ connected: true })).toBe(true);
  });

  it('socket with connected false returns false', () => {
    const connected = (s: { connected: boolean } | null) => s?.connected ?? false;
    expect(connected({ connected: false })).toBe(false);
  });
});
