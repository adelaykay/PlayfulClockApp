export interface Theme {
  name: string;
  background: readonly [string, string, ...string[]];
  clockFace: readonly [string, string, ...string[]];
  hourHand: string;
  minuteHand: string;
  secondHand: string;
  digitalBg: readonly [string, string, ...string[]];
  digitalText: string;
  cardBg: readonly [string, string, ...string[]];
  buttonBg: readonly [string, string, ...string[]];
  buttonText: string;
  accentColor: string;
  textPrimary: string;
  textSecondary: string;
  shadowColor: string;
}

export const themes: Record<string, Theme> = {
  solarMelt: {
    name: 'Solar Melt',
    background: ['#FF6B6B', '#FFE66D', '#FF9F1C'] as const,
    clockFace: ['#FFE66D', '#FFB347', '#FF6B6B'] as const,
    hourHand: '#FF4757',
    minuteHand: '#FF6348',
    secondHand: '#FFA502',
    digitalBg: ['#FF9F1C', '#FFE66D'] as const,
    digitalText: '#FFFFFF',
    cardBg: ['#FFF5E6', '#FFE4CC'] as const,
    buttonBg: ['#FF9F1C', '#FF6B6B'] as const,
    buttonText: '#FFFFFF',
    accentColor: '#FF6B6B',
    textPrimary: '#2C3E50',
    textSecondary: '#7F8C8D',
    shadowColor: 'rgba(255, 107, 107, 0.3)',
  },

  nebulaDream: {
    name: 'Nebula Dream',
    background: ['#667EEA', '#764BA2', '#F093FB'] as const,
    clockFace: ['#A8C0FF', '#667EEA', '#764BA2'] as const,
    hourHand: '#5F27CD',
    minuteHand: '#764BA2',
    secondHand: '#A8C0FF',
    digitalBg: ['#667EEA', '#764BA2'] as const,
    digitalText: '#FFFFFF',
    cardBg: ['#F4F0FF', '#E8DFFF'] as const,
    buttonBg: ['#667EEA', '#764BA2'] as const,
    buttonText: '#FFFFFF',
    accentColor: '#667EEA',
    textPrimary: '#2C3E50',
    textSecondary: '#7F8C8D',
    shadowColor: 'rgba(102, 126, 234, 0.3)',
  },

  jellyPop: {
    name: 'Jelly Pop',
    background: ['#00D2FF', '#3A7BD5', '#FF00FF'] as const,
    clockFace: ['#00F5FF', '#00D2FF', '#FF00FF'] as const,
    hourHand: '#FF00A8',
    minuteHand: '#00D2FF',
    secondHand: '#00F5FF',
    digitalBg: ['#00D2FF', '#FF00FF'] as const,
    digitalText: '#FFFFFF',
    cardBg: ['#E6F9FF', '#FFE6F9'] as const,
    buttonBg: ['#00D2FF', '#FF00FF'] as const,
    buttonText: '#FFFFFF',
    accentColor: '#00D2FF',
    textPrimary: '#2C3E50',
    textSecondary: '#7F8C8D',
    shadowColor: 'rgba(0, 210, 255, 0.3)',
  },

  nightGarden: {
    name: 'Night Garden',
    background: ['#134E5E', '#71B280', '#2C5F2D'] as const,
    clockFace: ['#71B280', '#4A8B57', '#2C5F2D'] as const,
    hourHand: '#134E5E',
    minuteHand: '#2C5F2D',
    secondHand: '#71B280',
    digitalBg: ['#2C5F2D', '#134E5E'] as const,
    digitalText: '#FFFFFF',
    cardBg: ['#E8F5E9', '#C8E6C9'] as const,
    buttonBg: ['#2C5F2D', '#71B280'] as const,
    buttonText: '#FFFFFF',
    accentColor: '#71B280',
    textPrimary: '#2C3E50',
    textSecondary: '#7F8C8D',
    shadowColor: 'rgba(44, 95, 45, 0.3)',
  },
};
