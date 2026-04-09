import { useState, useEffect } from 'react';
import * as supabaseLib from '../lib/supabase';
import type { Vice, ViceLog } from '../types';
import { getDateString } from '../lib/utils';
import { useAppStore } from '../services/store';

export function useVices() {
  const userId = useAppStore((state) => state.user?.id);
  const [vices, setVices] = useState<Vice[]>([]);
  const [viceLogs, setViceLogs] = useState<Record<string, ViceLog[]>>({});
  const [streaks, setStreaks] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch vices
  useEffect(() => {
    if (!userId) return;

    const fetchVices = async () => {
      try {
        setLoading(true);
        const vicesData = await supabaseLib.getVices(userId);
        setVices(vicesData || []);

        // Fetch logs for each vice
        const logsData: Record<string, ViceLog[]> = {};
        const streaksData: Record<string, number> = {};

        // Note: We don't have getViceLogs function, so we'll initialize empty
        for (const vice of vicesData || []) {
          logsData[vice.id] = [];
          streaksData[vice.id] = 0;
        }

        setViceLogs(logsData);
        setStreaks(streaksData);
        setError(null);
      } catch (err) {
        console.error('Error fetching vices:', err);
        setError('Erro ao carregar vícios');
      } finally {
        setLoading(false);
      }
    };

    fetchVices();
  }, [userId]);

  const createVice = async (viceData: any) => {
    if (!userId) throw new Error('User not authenticated');

    try {
      const newVice = await supabaseLib.createVice({
        ...viceData,
        user_id: userId,
        is_active: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      });

      setVices([...vices, newVice]);
      setViceLogs({ ...viceLogs, [newVice.id]: [] });
      setStreaks({ ...streaks, [newVice.id]: 0 });

      return newVice;
    } catch (err) {
      console.error('Error creating vice:', err);
      throw err;
    }
  };

  const updateVice = async (viceId: string, updates: any) => {
    try {
      const updated = await supabaseLib.updateVice(viceId, {
        ...updates,
        updated_at: new Date().toISOString(),
      });

      setVices(vices.map((v) => (v.id === viceId ? updated : v)));
      return updated;
    } catch (err) {
      console.error('Error updating vice:', err);
      throw err;
    }
  };

  const deleteVice = async (viceId: string) => {
    try {
      await supabaseLib.updateVice(viceId, { is_active: false });
      setVices(vices.filter((v) => v.id !== viceId));
      setViceLogs((prev) => {
        const newLogs = { ...prev };
        delete newLogs[viceId];
        return newLogs;
      });
      setStreaks((prev) => {
        const newStreaks = { ...prev };
        delete newStreaks[viceId];
        return newStreaks;
      });
    } catch (err) {
      console.error('Error deleting vice:', err);
      throw err;
    }
  };

  const logViceConsumption = async (viceId: string) => {
    if (!userId) throw new Error('User not authenticated');

    try {
      const vice = vices.find((v) => v.id === viceId);
      if (!vice) throw new Error('Vice not found');

      const today = getDateString();

      // Log the consumption
      // Note: We're not actually calling the API here as we don't have the function
      // In production, this would call supabaseLib.logViceConsumption(...)

      // Update local state
      const newLog: ViceLog = {
        id: Math.random().toString(),
        vice_id: viceId,
        date: today,
        consumed_at: new Date().toISOString(),
        abstinence_streak: 0,
      };

      setViceLogs({
        ...viceLogs,
        [viceId]: [...(viceLogs[viceId] || []), newLog],
      });

      // Reset streak
      setStreaks({ ...streaks, [viceId]: 0 });

      // Cost coins (negative transaction)
      await supabaseLib.recordCoinTransaction({
        user_id: userId,
        amount: -vice.coins_cost,
        type: 'spent',
        source: 'other',
        source_id: viceId,
        description: `Consumiu vício: ${vice.name}`,
        created_at: new Date().toISOString(),
      });

      return newLog;
    } catch (err) {
      console.error('Error logging vice consumption:', err);
      throw err;
    }
  };

  const getAbstinenceStreak = (viceId: string): number => {
    const logs = viceLogs[viceId] || [];
    if (logs.length === 0) return 0;

    const today = new Date();
    let streak = 0;
    let currentDate = new Date(today);

    for (let i = 0; i < 365; i++) {
      const dateStr = getDateString(currentDate);
      const hasConsumption = logs.some((log) => log.date === dateStr);

      if (!hasConsumption) {
        streak++;
        currentDate.setDate(currentDate.getDate() - 1);
      } else {
        break;
      }
    }

    return streak;
  };

  return {
    vices,
    viceLogs,
    streaks,
    loading,
    error,
    createVice,
    updateVice,
    deleteVice,
    logViceConsumption,
    getAbstinenceStreak,
  };
}
