import { create } from 'zustand';

export interface Alarm {
  id: string;
  time: Date;
  label: string;
  repeatDays: number[]; // 0-6 (Sunday-Saturday)
  enabled: boolean;
  soundKey: string;
}

interface AlarmStore {
  alarms: Alarm[];
  addAlarm: (alarm: Omit<Alarm, 'id'>) => void;
  updateAlarm: (id: string, alarm: Partial<Alarm>) => void;
  deleteAlarm: (id: string) => void;
  toggleAlarm: (id: string) => void;
}

export const useAlarmStore = create<AlarmStore>((set) => ({
  alarms: [],
  addAlarm: (alarm) =>
    set((state) => ({
      alarms: [...state.alarms, { ...alarm, id: Date.now().toString() }],
    })),
  updateAlarm: (id, updates) =>
    set((state) => ({
      alarms: state.alarms.map((a) => (a.id === id ? { ...a, ...updates } : a)),
    })),
  deleteAlarm: (id) =>
    set((state) => ({
      alarms: state.alarms.filter((a) => a.id !== id),
    })),
  toggleAlarm: (id) =>
    set((state) => ({
      alarms: state.alarms.map((a) =>
        a.id === id ? { ...a, enabled: !a.enabled } : a
      ),
    })),
}));