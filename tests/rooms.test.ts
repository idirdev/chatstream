import { describe, it, expect } from 'vitest';
import { DEFAULT_ROOMS, SocketEvent } from '../src/lib/types';

describe('DEFAULT_ROOMS', () => {
  it('contains rooms', () => {
    expect(DEFAULT_ROOMS.length).toBeGreaterThan(0);
  });
  it('includes general', () => {
    expect(DEFAULT_ROOMS.find(r => r.id === 'general')).toBeDefined();
  });
  it('includes random', () => {
    expect(DEFAULT_ROOMS.find(r => r.id === 'random')).toBeDefined();
  });
  it('includes tech', () => {
    expect(DEFAULT_ROOMS.find(r => r.id === 'tech')).toBeDefined();
  });
  it('includes gaming', () => {
    expect(DEFAULT_ROOMS.find(r => r.id === 'gaming')).toBeDefined();
  });
  it('each room has id and name', () => {
    for (const room of DEFAULT_ROOMS) {
      expect(room.id).toBeTruthy();
      expect(room.name).toBeTruthy();
    }
  });
  it('rooms have userCount 0', () => {
    for (const room of DEFAULT_ROOMS) {
      expect(room.userCount).toBe(0);
    }
  });
  it('room ids are unique', () => {
    const ids = DEFAULT_ROOMS.map(r => r.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
  it('general room name is General', () => {
    const g = DEFAULT_ROOMS.find(r => r.id === 'general');
    expect(g!.name).toBe('General');
  });
  it('rooms have description strings', () => {
    for (const room of DEFAULT_ROOMS) {
      expect(typeof room.description).toBe('string');
    }
  });
});

describe('SocketEvent', () => {
  it('Connect is connect', () => { expect(SocketEvent.Connect).toBe('connect'); });
  it('Disconnect is disconnect', () => { expect(SocketEvent.Disconnect).toBe('disconnect'); });
  it('JoinRoom is join_room', () => { expect(SocketEvent.JoinRoom).toBe('join_room'); });
  it('LeaveRoom is leave_room', () => { expect(SocketEvent.LeaveRoom).toBe('leave_room'); });
  it('SendMessage is send_message', () => { expect(SocketEvent.SendMessage).toBe('send_message'); });
  it('NewMessage is new_message', () => { expect(SocketEvent.NewMessage).toBe('new_message'); });
  it('Typing is typing', () => { expect(SocketEvent.Typing).toBe('typing'); });
  it('StopTyping is stop_typing', () => { expect(SocketEvent.StopTyping).toBe('stop_typing'); });
  it('UserTyping is user_typing', () => { expect(SocketEvent.UserTyping).toBe('user_typing'); });
  it('UserStopTyping is user_stop_typing', () => { expect(SocketEvent.UserStopTyping).toBe('user_stop_typing'); });
  it('UserJoined is user_joined', () => { expect(SocketEvent.UserJoined).toBe('user_joined'); });
  it('UserLeft is user_left', () => { expect(SocketEvent.UserLeft).toBe('user_left'); });
  it('RoomUsers is room_users', () => { expect(SocketEvent.RoomUsers).toBe('room_users'); });
  it('RoomHistory is room_history', () => { expect(SocketEvent.RoomHistory).toBe('room_history'); });
  it('Error is error', () => { expect(SocketEvent.Error).toBe('error'); });
});
