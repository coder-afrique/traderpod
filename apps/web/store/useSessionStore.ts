"use client";

import { create } from "zustand";

interface SessionState {
  token: string | null;
  connected: boolean;
  setToken: (token: string) => void;
  setConnected: (connected: boolean) => void;
}

export const useSessionStore = create<SessionState>((set) => ({
  token: null,
  connected: false,
  setToken: (token) => set({ token }),
  setConnected: (connected) => set({ connected })
}));
