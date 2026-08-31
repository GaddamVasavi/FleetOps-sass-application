import { describe, it, expect } from 'vitest';
import { useAuthStore } from '../stores/authStore';

describe('Auth Store', () => {
  it('should initialize with default unauthenticated state', () => {
    const state = useAuthStore.getState();
    expect(state.isAuthenticated).toBe(false);
  });
});
