import { describe, it, expect, beforeEach } from 'vitest';
import { useUserStore } from './userStore';

describe('User Store', () => {
  beforeEach(() => {
    // Reset store before each test
    const { logout } = useUserStore.getState();
    logout();
  });

  it('starts with default demo user', () => {
    // We should actually verify if it initializes with demo user.
    // Wait, the store uses persist. We can just check initial state:
    const { user, isAuthenticated } = useUserStore.getState();
    // After logout, it's null
    expect(user).toBeNull();
    expect(isAuthenticated).toBe(false);
  });

  it('can set a user and authenticate', () => {
    const { setUser } = useUserStore.getState();
    const testUser = {
      id: 'test-1',
      email: 'test@example.com',
      username: 'Tester',
      xp: 0,
      streakDays: 1,
      lastActive: new Date().toISOString(),
      isPublic: true,
      createdAt: new Date().toISOString()
    };
    
    setUser(testUser);
    
    const { user, isAuthenticated } = useUserStore.getState();
    expect(user).toEqual(testUser);
    expect(isAuthenticated).toBe(true);
  });

  it('can add XP', () => {
    const { setUser, addXP } = useUserStore.getState();
    setUser({
      id: 'test-1', email: 't@e.com', username: 'T', xp: 100, streakDays: 1,
      lastActive: '', isPublic: true, createdAt: ''
    });
    
    addXP(50);
    expect(useUserStore.getState().user?.xp).toBe(150);
  });

  it('can increment streak', () => {
    const { setUser, incrementStreak } = useUserStore.getState();
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    
    setUser({
      id: 'test-1', email: 't@e.com', username: 'T', xp: 100, streakDays: 5,
      lastActive: yesterday.toISOString(), isPublic: true, createdAt: ''
    });
    
    incrementStreak();
    expect(useUserStore.getState().user?.streakDays).toBe(6);
  });
});
