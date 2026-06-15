'use client';

import { create } from 'zustand';

interface SessionState {
  token?: string;
  userName: string;
  tenantName: string;
  setToken: (token?: string) => void;
  setUserName: (name: string) => void;
}

export const useSessionStore = create<SessionState>((set) => ({
  token: undefined,
  userName: 'DMS Super Admin',
  tenantName: 'Acme Consumer Products',
  setToken: (token) => set({ token }),
  setUserName: (userName) => set({ userName })
}));
