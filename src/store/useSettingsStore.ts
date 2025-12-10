import { create } from 'zustand';

export type ClockMode = 'analog' | 'digital' | 'both';

interface SettingsStore {
  theme: string;
  clockMode: ClockMode;
  crankEnabled: boolean;
  soundEnabled: boolean;
  hapticsEnabled: boolean;
  setTheme: (theme: string) => void;
  setClockMode: (mode: ClockMode) => void;
  toggleCrank: () => void;
  toggleSound: () => void;
  toggleHaptics: () => void;
}

export const useSettingsStore = create<SettingsStore>((set) => ({
  theme: 'solarMelt',
  clockMode: 'both',
  crankEnabled: true,
  soundEnabled: true,
  hapticsEnabled: true,
  setTheme: (theme) => set({ theme }),
  setClockMode: (mode) => set({ clockMode: mode }),
  toggleCrank: () => set((state) => ({ crankEnabled: !state.crankEnabled })),
  toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),
  toggleHaptics: () => set((state) => ({ hapticsEnabled: !state.hapticsEnabled })),
}));