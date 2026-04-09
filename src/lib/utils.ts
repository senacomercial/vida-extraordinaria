import { STREAK_MULTIPLIERS } from './constants';

// Streak & Combo Multipliers
export function getStreakMultiplier(streakDays: number): number {
  if (streakDays >= 90) return STREAK_MULTIPLIERS.ninety_days;
  if (streakDays >= 30) return STREAK_MULTIPLIERS.thirty_days;
  if (streakDays >= 7) return STREAK_MULTIPLIERS.seven_days;
  return STREAK_MULTIPLIERS.base;
}

export function calculateCoinsEarned(baseCoins: number, streakDays: number): number {
  const multiplier = getStreakMultiplier(streakDays);
  return Math.round(baseCoins * multiplier);
}

// Date Utilities
export function getDateString(date: Date = new Date()): string {
  return date.toISOString().split('T')[0];
}

export function isToday(dateString: string): boolean {
  return dateString === getDateString();
}

export function getDayOfWeek(dateString: string): number {
  const date = new Date(dateString + 'T00:00:00');
  return date.getDay();
}

export function getWeekStart(dateString: string = getDateString()): string {
  const date = new Date(dateString + 'T00:00:00');
  const day = date.getDay();
  const diff = date.getDate() - day + (day === 0 ? -6 : 1);
  const weekStart = new Date(date.setDate(diff));
  return getDateString(weekStart);
}

export function getLast90Days(): string[] {
  const days: string[] = [];
  const today = new Date();
  for (let i = 89; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    days.push(getDateString(date));
  }
  return days;
}

// Formatting
export function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString + 'T00:00:00');
  return new Intl.DateTimeFormat('pt-BR', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  }).format(date);
}

export function formatDateFull(dateString: string): string {
  const date = new Date(dateString + 'T00:00:00');
  return new Intl.DateTimeFormat('pt-BR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

// Analytics
export function calculateCompletionRate(completions: number, days: number): number {
  if (days === 0) return 0;
  return Math.round((completions / days) * 100);
}

export function getHeatmapColor(value: number, max: number): string {
  const ratio = value / max;
  if (ratio === 0) return '#1F2937'; // gray-800
  if (ratio < 0.25) return '#7C2D12'; // orange-900
  if (ratio < 0.5) return '#EA580C'; // orange-600
  if (ratio < 0.75) return '#22D3EE'; // cyan-400
  return '#06B6D4'; // cyan-500
}

// Validation
export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function isValidPassword(password: string): boolean {
  return password.length >= 6;
}

// String Utilities
export function truncate(text: string, length: number): string {
  return text.length > length ? text.slice(0, length) + '...' : text;
}

export function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// Random Utilities
export function randomId(): string {
  return Math.random().toString(36).substring(2, 15) +
         Math.random().toString(36).substring(2, 15);
}

export function getRandomElement<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

// Streak Calculations
export function calculateCurrentStreak(
  completionDates: string[],
  today: string = getDateString()
): number {
  if (completionDates.length === 0) return 0;

  const sortedDates = [...completionDates].sort().reverse();
  let streak = 0;
  let currentDate = new Date(today + 'T00:00:00');

  for (const dateStr of sortedDates) {
    const completionDate = new Date(dateStr + 'T00:00:00');
    const expectedDate = new Date(currentDate);

    if (completionDate.getTime() === expectedDate.getTime()) {
      streak++;
      currentDate.setDate(currentDate.getDate() - 1);
    } else {
      break;
    }
  }

  return streak;
}

export function getLongestStreak(completionDates: string[]): number {
  if (completionDates.length === 0) return 0;

  const sortedDates = [...completionDates].sort();
  let longestStreak = 1;
  let currentStreak = 1;

  for (let i = 1; i < sortedDates.length; i++) {
    const prev = new Date(sortedDates[i - 1] + 'T00:00:00');
    const curr = new Date(sortedDates[i] + 'T00:00:00');

    const dayDiff = (curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24);

    if (dayDiff === 1) {
      currentStreak++;
      longestStreak = Math.max(longestStreak, currentStreak);
    } else {
      currentStreak = 1;
    }
  }

  return longestStreak;
}
