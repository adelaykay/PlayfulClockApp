import { create } from 'zustand';

interface TimerStore {
  duration: number; // seconds
  remaining: number; // seconds
  isRunning: boolean;
  setDuration: (seconds: number) => void;
  start: () => void;
  pause: () => void;
  reset: () => void;
  tick: () => void;
}

export const useTimerStore = create<TimerStore>((set) => ({
  duration: 60,
  remaining: 60,
  isRunning: false,
  setDuration: (seconds) => set({ duration: seconds, remaining: seconds }),
  start: () => set({ isRunning: true }),
  pause: () => set({ isRunning: false }),
  reset: () => set((state) => ({ remaining: state.duration, isRunning: false })),
  tick: () =>
    set((state) => {
      if (!state.isRunning || state.remaining <= 0) return state;
      return { remaining: state.remaining - 1 };
    }),
}));