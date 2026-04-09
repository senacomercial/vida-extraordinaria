import { useState, useEffect } from 'react';
import * as supabaseLib from '../lib/supabase';
import type { Habit, HabitCompletion } from '../types';
import { getDateString, calculateCurrentStreak } from '../lib/utils';
import { useAppStore } from '../services/store';

export function useHabits() {
  const userId = useAppStore((state) => state.user?.id);
  const [habits, setHabits] = useState<Habit[]>([]);
  const [completions, setCompletions] = useState<Record<string, HabitCompletion[]>>({});
  const [streaks, setStreaks] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch all habits and their completions
  useEffect(() => {
    if (!userId) return;

    const fetchHabits = async () => {
      try {
        setLoading(true);
        const habitsData = await supabaseLib.getHabits(userId);
        setHabits(habitsData || []);

        // Fetch completions for each habit
        const completionsData: Record<string, HabitCompletion[]> = {};
        const streaksData: Record<string, number> = {};

        for (const habit of habitsData || []) {
          const habitCompletions = await supabaseLib.getHabitCompletions(habit.id);
          completionsData[habit.id] = habitCompletions || [];

          // Calculate current streak
          const completionDates = (habitCompletions || []).map((c) => c.date);
          const currentStreak = calculateCurrentStreak(completionDates);
          streaksData[habit.id] = currentStreak;
        }

        setCompletions(completionsData);
        setStreaks(streaksData);
        setError(null);
      } catch (err) {
        console.error('Error fetching habits:', err);
        setError('Erro ao carregar hábitos');
      } finally {
        setLoading(false);
      }
    };

    fetchHabits();
  }, [userId]);

  const createHabit = async (habitData: any) => {
    if (!userId) throw new Error('User not authenticated');

    try {
      const newHabit = await supabaseLib.createHabit({
        ...habitData,
        user_id: userId,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      });

      setHabits([...habits, newHabit]);
      setCompletions({ ...completions, [newHabit.id]: [] });
      setStreaks({ ...streaks, [newHabit.id]: 0 });

      return newHabit;
    } catch (err) {
      console.error('Error creating habit:', err);
      throw err;
    }
  };

  const updateHabit = async (habitId: string, updates: any) => {
    try {
      const updated = await supabaseLib.updateHabit(habitId, {
        ...updates,
        updated_at: new Date().toISOString(),
      });

      setHabits(habits.map((h) => (h.id === habitId ? updated : h)));
      return updated;
    } catch (err) {
      console.error('Error updating habit:', err);
      throw err;
    }
  };

  const deleteHabit = async (habitId: string) => {
    try {
      await supabaseLib.deleteHabit(habitId);
      setHabits(habits.filter((h) => h.id !== habitId));
      setCompletions((prev) => {
        const newComps = { ...prev };
        delete newComps[habitId];
        return newComps;
      });
      setStreaks((prev) => {
        const newStreaks = { ...prev };
        delete newStreaks[habitId];
        return newStreaks;
      });
    } catch (err) {
      console.error('Error deleting habit:', err);
      throw err;
    }
  };

  const completeHabit = async (habitId: string) => {
    if (!userId) throw new Error('User not authenticated');

    try {
      const today = getDateString();
      const habit = habits.find((h) => h.id === habitId);
      if (!habit) throw new Error('Habit not found');

      // Check if already completed today
      const todayCompletion = completions[habitId]?.find((c) => c.date === today);
      if (todayCompletion) {
        throw new Error('Hábito já foi completado hoje');
      }

      // Calculate new streak
      const habitCompletions = completions[habitId] || [];
      const newCompletionDates = [...habitCompletions.map((c) => c.date), today];
      const newStreak = calculateCurrentStreak(newCompletionDates);

      // Log completion
      const completion = await supabaseLib.logHabitCompletion({
        habit_id: habitId,
        date: today,
        completed_at: new Date().toISOString(),
        streak_count: newStreak,
        coins_earned: habit.coins_reward,
      });

      // Record coin transaction
      await supabaseLib.recordCoinTransaction({
        user_id: userId,
        amount: habit.coins_reward,
        type: 'earned',
        source: 'habit',
        source_id: habitId,
        description: `Completou hábito: ${habit.name}`,
        created_at: new Date().toISOString(),
      });

      // Update local state
      setCompletions({
        ...completions,
        [habitId]: [...(completions[habitId] || []), completion],
      });
      setStreaks({ ...streaks, [habitId]: newStreak });

      return completion;
    } catch (err) {
      console.error('Error completing habit:', err);
      throw err;
    }
  };

  const isTodayCompleted = (habitId: string): boolean => {
    const today = getDateString();
    return !!(completions[habitId] || []).find((c) => c.date === today);
  };

  return {
    habits,
    completions,
    streaks,
    loading,
    error,
    createHabit,
    updateHabit,
    deleteHabit,
    completeHabit,
    isTodayCompleted,
  };
}
