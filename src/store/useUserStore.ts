import { create } from 'zustand';
import type { UserState } from '../types';

export const useUserStore = create<UserState>((set) => ({
  role: 'viewer',

  setRole: (role) => set({ role }),
}));