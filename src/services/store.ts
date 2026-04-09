import { create } from 'zustand';
import type { User, Habit, Vice, HabitCompletion } from '../types';

interface AppStore {
  // Auth state
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;

  // User data
  coins: number;
  habits: Habit[];
  vices: Vice[];
  habitCompletions: HabitCompletion[];

  // UI state
  currentPage: string;
  selectedHabitDate: string;

  // Actions
  setUser: (user: User | null) => void;
  setIsAuthenticated: (value: boolean) => void;
  setIsLoading: (value: boolean) => void;
  setCoins: (amount: number) => void;
  setHabits: (habits: Habit[]) => void;
  setVices: (vices: Vice[]) => void;
  setHabitCompletions: (completions: HabitCompletion[]) => void;
  addCoins: (amount: number) => void;
  removeCoins: (amount: number) => void;
  setCurrentPage: (page: string) => void;
  setSelectedHabitDate: (date: string) => void;
  reset: () => void;
}

export const useAppStore = create<AppStore>((set) => ({
  // Initial state
  user: null,
  isAuthenticated: false,
  isLoading: true,
  coins: 0,
  habits: [],
  vices: [],
  habitCompletions: [],
  currentPage: 'dashboard',
  selectedHabitDate: new Date().toISOString().split('T')[0],

  // Auth actions
  setUser: (user) => set({ user }),
  setIsAuthenticated: (value) => set({ isAuthenticated: value }),
  setIsLoading: (value) => set({ isLoading: value }),

  // Data actions
  setCoins: (amount) => set({ coins: amount }),
  setHabits: (habits) => set({ habits }),
  setVices: (vices) => set({ vices }),
  setHabitCompletions: (completions) => set({ habitCompletions: completions }),
  addCoins: (amount) => set((state) => ({ coins: state.coins + amount })),
  removeCoins: (amount) => set((state) => ({ coins: Math.max(0, state.coins - amount) })),

  // UI actions
  setCurrentPage: (page) => set({ currentPage: page }),
  setSelectedHabitDate: (date) => set({ selectedHabitDate: date }),

  // Reset
  reset: () => set({
    user: null,
    isAuthenticated: false,
    isLoading: true,
    coins: 0,
    habits: [],
    vices: [],
    habitCompletions: [],
    currentPage: 'dashboard',
  }),
}));
