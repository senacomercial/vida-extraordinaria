import { useCallback, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import type { User } from '../types';

export interface AdminStats {
  totalUsers: number;
  totalHabits: number;
  totalRewards: number;
  totalVices: number;
  totalCoinsAwarded: number;
}

export function useAdmin() {
  const [stats, setStats] = useState<AdminStats>({
    totalUsers: 0,
    totalHabits: 0,
    totalRewards: 0,
    totalVices: 0,
    totalCoinsAwarded: 0,
  });
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const fetchStats = useCallback(async () => {
    try {
      setLoading(true);

      // Fetch user count
      const { count: userCount } = await supabase
        .from('users')
        .select('id', { count: 'exact' });

      // Fetch habits count
      const { count: habitCount } = await supabase
        .from('habits')
        .select('id', { count: 'exact' });

      // Fetch rewards count
      const { count: rewardCount } = await supabase
        .from('rewards')
        .select('id', { count: 'exact' });

      // Fetch vices count
      const { count: viceCount } = await supabase
        .from('vices')
        .select('id', { count: 'exact' });

      // Fetch total coins awarded
      const { data: coinData } = await supabase
        .from('coins_transactions')
        .select('amount')
        .eq('type', 'earned');

      const totalCoins = (coinData || []).reduce((sum, t) => sum + t.amount, 0);

      setStats({
        totalUsers: userCount || 0,
        totalHabits: habitCount || 0,
        totalRewards: rewardCount || 0,
        totalVices: viceCount || 0,
        totalCoinsAwarded: totalCoins,
      });
    } catch (error) {
      console.error('Error fetching admin stats:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchUsers = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .limit(50);

      if (error) throw error;
      setUsers(data || []);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  }, []);

  useEffect(() => {
    fetchStats();
    fetchUsers();
  }, [fetchStats, fetchUsers]);

  const updateUserCoins = useCallback(
    async (userId: string, newAmount: number) => {
      try {
        setIsSaving(true);

        const { error } = await supabase
          .from('users')
          .update({ coins_total: newAmount })
          .eq('id', userId);

        if (error) throw error;

        // Update local state
        setUsers((prev) =>
          prev.map((u) => (u.id === userId ? { ...u, coins_total: newAmount } : u))
        );

        await fetchStats();
      } catch (error) {
        console.error('Error updating user coins:', error);
      } finally {
        setIsSaving(false);
      }
    },
    [fetchStats]
  );

  const resetUserData = useCallback(
    async (userId: string) => {
      if (!window.confirm('Tem certeza que deseja resetar os dados deste usuário?')) return;

      try {
        setIsSaving(true);

        // Delete all user data
        await supabase.from('habit_completions').delete().eq('habit_id', userId);
        await supabase.from('habits').delete().eq('user_id', userId);
        await supabase.from('vice_logs').delete().eq('vice_id', userId);
        await supabase.from('vices').delete().eq('user_id', userId);
        await supabase.from('reward_redemptions').delete().eq('user_id', userId);
        await supabase.from('rewards').delete().eq('user_id', userId);
        await supabase.from('coins_transactions').delete().eq('user_id', userId);
        await supabase.from('journal_entries').delete().eq('user_id', userId);

        // Reset user stats
        await supabase
          .from('users')
          .update({
            coins_total: 0,
            updated_at: new Date().toISOString(),
          })
          .eq('id', userId);

        await fetchUsers();
        await fetchStats();
      } catch (error) {
        console.error('Error resetting user data:', error);
      } finally {
        setIsSaving(false);
      }
    },
    [fetchUsers, fetchStats]
  );

  const deleteUser = useCallback(
    async (userId: string) => {
      if (!window.confirm('Tem certeza que deseja excluir este usuário permanentemente?')) return;

      try {
        setIsSaving(true);

        // Delete user (cascade will handle related data)
        const { error } = await supabase.from('users').delete().eq('id', userId);

        if (error) throw error;

        await fetchUsers();
        await fetchStats();
      } catch (error) {
        console.error('Error deleting user:', error);
      } finally {
        setIsSaving(false);
      }
    },
    [fetchUsers, fetchStats]
  );

  return {
    stats,
    users,
    loading,
    isSaving,
    updateUserCoins,
    resetUserData,
    deleteUser,
    refresh: () => {
      fetchStats();
      fetchUsers();
    },
  };
}
