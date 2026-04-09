// User & Identity
export interface User {
  id: string;
  email: string;
  name: string;
  current_identity: string;
  future_identity: string;
  target_areas: string[];
  affirmations?: string[];
  manifesto?: string;
  coins_total: number;
  avatar_url?: string;
  created_at: string;
  updated_at: string;
}

// Habits
export type HabitType = 'standard' | 'reading' | 'meditation' | 'english' | 'workout' | 'custom';
export type RitualBlock = 'morning' | 'afternoon' | 'evening' | 'sleep';

export interface Habit {
  id: string;
  user_id: string;
  name: string;
  icon: string;
  category: string;
  ritual_block: RitualBlock;
  coins_reward: number;
  type: HabitType;
  is_active: boolean;
  custom_metadata?: Record<string, any>;
  created_at: string;
  updated_at: string;
}

export interface HabitCompletion {
  id: string;
  habit_id: string;
  date: string;
  completed_at: string;
  streak_count: number;
  coins_earned: number;
}

export interface HabitStats {
  habit_id: string;
  times_executed: number; // Total vezes executado
  current_streak: number; // Dias consecutivos atuais
  longest_streak: number; // Maior streak histórico
  last_completed_date?: string;
  completion_rate: number; // Percentual mensal
}

// Vices
export interface Vice {
  id: string;
  user_id: string;
  name: string;
  icon: string;
  coins_cost: number; // Moedas gastas ao consumir
  frequency_tracking: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface ViceLog {
  id: string;
  vice_id: string;
  date: string;
  consumed_at: string;
  abstinence_streak: number; // Dias de abstinência (contador regressivo)
}

// Coins & Transactions
export interface CoinTransaction {
  id: string;
  user_id: string;
  amount: number;
  type: 'earned' | 'spent';
  source: 'habit' | 'reward' | 'bonus' | 'other';
  source_id?: string;
  description: string;
  created_at: string;
}

// Rewards & Shop
export interface Reward {
  id: string;
  user_id: string;
  name: string;
  icon: string;
  coins_cost: number;
  description?: string;
  category: string;
  stock?: number;
  is_custom: boolean;
  created_at: string;
  updated_at: string;
}

export interface RewardRedemption {
  id: string;
  reward_id: string;
  user_id: string;
  redeemed_at: string;
  coins_spent: number;
}

// Journal
export interface JournalEntry {
  id: string;
  user_id: string;
  date: string;
  gratitudes: string[]; // Array de 3 entradas
  mood: 1 | 2 | 3 | 4 | 5; // 1-5 scale
  reflection?: string;
  coins_earned: number;
  created_at: string;
  updated_at: string;
}

// AI Mentor
export type MentorLogType = 'daily' | 'weekly' | 'chat';

export interface MentorLog {
  id: string;
  user_id: string;
  type: MentorLogType;
  prompt: string;
  response: string;
  tokens_used: number;
  created_at: string;
}

// Planning & Strategy
export interface StrategicMilestone {
  id: string;
  horizon: '12m' | 'quarter' | 'month';
  title: string;
  description?: string;
  target_date: string;
  completed: boolean;
}

export interface FinancialMetrics {
  user_id: string;
  current_patrimony: number;
  target_patrimony: number;
  current_income: number;
  target_income: number;
  monthly_expenses: number;
  created_at: string;
}

// UI State
export interface AppState {
  user: User | null;
  is_authenticated: boolean;
  is_loading: boolean;
  coins: number;
  current_streak: number;
  habits: Habit[];
  vices: Vice[];
}
