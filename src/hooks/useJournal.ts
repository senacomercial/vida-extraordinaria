import { useCallback, useEffect, useState } from 'react';
import { useAppStore } from '../services/store';
import { supabase } from '../lib/supabase';
import type { JournalEntry } from '../types';
import { getDateString } from '../lib/utils';

export function useJournal() {
  const { user, addCoins, removeCoins } = useAppStore();
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [todayEntry, setTodayEntry] = useState<JournalEntry | null>(null);
  const [loading, setLoading] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const fetchEntries = useCallback(async () => {
    if (!user?.id) return;

    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('journal_entries')
        .select('*')
        .eq('user_id', user.id)
        .order('date', { ascending: false });

      if (error) throw error;

      setEntries(data || []);

      // Check if today's entry exists
      const today = getDateString();
      const today_entry = data?.find((e) => e.date === today);
      setTodayEntry(today_entry || null);

      // Check if today's entry is complete
      if (today_entry) {
        const isCompleted =
          today_entry.gratitudes &&
          today_entry.gratitudes.length === 3 &&
          today_entry.gratitudes.every((g: string) => g.trim().length > 0) &&
          today_entry.reflection &&
          today_entry.reflection.trim().length > 0 &&
          today_entry.mood;
        setIsComplete(isCompleted);
      } else {
        setIsComplete(false);
      }
    } catch (error) {
      console.error('Error fetching journal entries:', error);
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  useEffect(() => {
    fetchEntries();
  }, [fetchEntries]);

  const saveEntry = useCallback(
    async (gratitudes: string[], reflection: string, moodValue: number) => {
      if (!user?.id) return;

      try {
        const today = getDateString();
        const { data: existingEntry } = await supabase
          .from('journal_entries')
          .select('id')
          .eq('user_id', user.id)
          .eq('date', today)
          .single();

        let entryData: Partial<JournalEntry> = {
          gratitudes,
          reflection,
          ...(moodValue > 0 && { mood: moodValue as 1 | 2 | 3 | 4 | 5 }),
          updated_at: new Date().toISOString(),
        };

        let updatedEntry: JournalEntry;

        if (existingEntry) {
          // Update existing entry
          const { data, error } = await supabase
            .from('journal_entries')
            .update(entryData)
            .eq('id', existingEntry.id)
            .select()
            .single();

          if (error) throw error;
          updatedEntry = data;
        } else {
          // Create new entry
          entryData = {
            ...entryData,
            user_id: user.id,
            date: today,
            coins_earned: 0,
          };

          const { data, error } = await supabase
            .from('journal_entries')
            .insert([entryData])
            .select()
            .single();

          if (error) throw error;
          updatedEntry = data;
        }

        // Check if entry is now complete and award coins
        const isCompleted =
          gratitudes.length === 3 &&
          gratitudes.every((g) => g.trim().length > 0) &&
          reflection.trim().length > 0 &&
          moodValue > 0;

        if (isCompleted && (!todayEntry || !todayEntry.coins_earned || todayEntry.coins_earned === 0)) {
          // Award 15 coins for completing journal
          const coinsEarned = 15;

          // Record coin transaction
          await supabase.from('coins_transactions').insert({
            user_id: user.id,
            amount: coinsEarned,
            type: 'earned',
            source: 'journal_complete',
            created_at: new Date().toISOString(),
          });

          // Update journal entry with coins earned
          await supabase
            .from('journal_entries')
            .update({ coins_earned: coinsEarned })
            .eq('id', updatedEntry.id);

          // Update local state
          addCoins(coinsEarned);
          setIsComplete(true);
        }

        setTodayEntry(updatedEntry);
        await fetchEntries();
      } catch (error) {
        console.error('Error saving journal entry:', error);
      }
    },
    [user?.id, addCoins, todayEntry, fetchEntries]
  );

  const deleteEntry = useCallback(
    async (entryId: string) => {
      if (!user?.id) return;

      try {
        // Get the entry to check if coins were earned
        const entryToDelete = entries.find((e) => e.id === entryId);

        if (entryToDelete?.coins_earned) {
          // Refund coins
          await supabase.from('coins_transactions').insert({
            user_id: user.id,
            amount: -entryToDelete.coins_earned,
            type: 'refund',
            source: 'journal_delete',
            created_at: new Date().toISOString(),
          });

          removeCoins(entryToDelete.coins_earned);
        }

        const { error } = await supabase
          .from('journal_entries')
          .delete()
          .eq('id', entryId)
          .eq('user_id', user.id);

        if (error) throw error;

        await fetchEntries();
      } catch (error) {
        console.error('Error deleting journal entry:', error);
      }
    },
    [user?.id, entries, removeCoins, fetchEntries]
  );

  return {
    entries,
    todayEntry,
    loading,
    isComplete,
    saveEntry,
    deleteEntry,
    refresh: fetchEntries,
  };
}
