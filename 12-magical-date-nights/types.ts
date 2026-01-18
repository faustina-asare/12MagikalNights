
export interface DateInterest {
  id: string;
  label: string;
  selected: boolean;
  custom?: boolean;
}

export interface MonthlyDate {
  month: string;
  activity: string;
  notes?: string;
}

export type AppStep = 'welcome' | 'interests' | 'planner';

export const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export interface ColorTheme {
  id: string;
  name: string;
  hex: string;
}

export const THEMES: ColorTheme[] = [
  { id: 'rose', name: 'Rose Sparkle', hex: '#FF477E' },
  { id: 'lavender', name: 'Lavender Pop', hex: '#A06CD5' },
  { id: 'matcha', name: 'Matcha Latte', hex: '#48BB78' },
  { id: 'sky', name: 'Ocean Sky', hex: '#4CC9F0' },
  { id: 'peach', name: 'Peachy Keen', hex: '#FF7675' },
];
