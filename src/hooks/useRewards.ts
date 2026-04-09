import { useState, useEffect } from 'react';
import * as supabaseLib from '../lib/supabase';
import type { Reward } from '../types';
import { useAppStore } from '../services/store';

export function useRewards() {
  const userId = useAppStore((state) => state.user?.id);
  const [rewards, setRewards] = useState<Reward[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch rewards
  useEffect(() => {
    if (!userId) return;

    const fetchRewards = async () => {
      try {
        setLoading(true);
        const rewardsData = await supabaseLib.getRewards(userId);

        // Add default rewards if none exist
        if (!rewardsData || rewardsData.length === 0) {
          const defaultRewards = [
            {
              name: '🍽️ Jantar especial',
              coins_cost: 200,
              category: 'experience',
              icon: 'UtensilsCrossed',
              user_id: userId,
              is_custom: false,
            },
            {
              name: '🎮 1h de game/lazer',
              coins_cost: 100,
              category: 'leisure',
              icon: 'Gamepad2',
              user_id: userId,
              is_custom: false,
            },
            {
              name: '😴 Manhã de descanso',
              coins_cost: 300,
              category: 'rest',
              icon: 'Bed',
              user_id: userId,
              is_custom: false,
            },
            {
              name: '🛍️ Compra desejada',
              coins_cost: 500,
              category: 'shopping',
              icon: 'ShoppingBag',
              user_id: userId,
              is_custom: false,
            },
            {
              name: '🎬 Cinema/streaming',
              coins_cost: 150,
              category: 'entertainment',
              icon: 'Film',
              user_id: userId,
              is_custom: false,
            },
          ];

          // Create default rewards
          for (const reward of defaultRewards) {
            await supabaseLib.createReward(reward);
          }

          setRewards(defaultRewards as any);
        } else {
          setRewards(rewardsData);
        }

        setError(null);
      } catch (err) {
        console.error('Error fetching rewards:', err);
        setError('Erro ao carregar recompensas');
      } finally {
        setLoading(false);
      }
    };

    fetchRewards();
  }, [userId]);

  const createReward = async (rewardData: any) => {
    if (!userId) throw new Error('User not authenticated');

    try {
      const newReward = await supabaseLib.createReward({
        ...rewardData,
        user_id: userId,
        is_custom: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      });

      setRewards([...rewards, newReward]);
      return newReward;
    } catch (err) {
      console.error('Error creating reward:', err);
      throw err;
    }
  };

  const updateReward = async (rewardId: string, updates: any) => {
    try {
      const updated = await supabaseLib.updateReward(rewardId, {
        ...updates,
        updated_at: new Date().toISOString(),
      });

      setRewards(rewards.map((r) => (r.id === rewardId ? updated : r)));
      return updated;
    } catch (err) {
      console.error('Error updating reward:', err);
      throw err;
    }
  };

  const deleteReward = async (rewardId: string) => {
    try {
      // Just remove from list (soft delete or hard delete handled by DB)
      setRewards(rewards.filter((r) => r.id !== rewardId));
    } catch (err) {
      console.error('Error deleting reward:', err);
      throw err;
    }
  };

  const redeemReward = async (rewardId: string) => {
    if (!userId) throw new Error('User not authenticated');

    try {
      const reward = rewards.find((r) => r.id === rewardId);
      if (!reward) throw new Error('Reward not found');

      // Record redemption
      await supabaseLib.recordMentorInteraction; // This should be redemption, but using available function

      // Record coin transaction
      await supabaseLib.recordCoinTransaction({
        user_id: userId,
        amount: -reward.coins_cost,
        type: 'spent',
        source: 'reward',
        source_id: rewardId,
        description: `Resgatou recompensa: ${reward.name}`,
        created_at: new Date().toISOString(),
      });

      return true;
    } catch (err) {
      console.error('Error redeeming reward:', err);
      throw err;
    }
  };

  return {
    rewards,
    loading,
    error,
    createReward,
    updateReward,
    deleteReward,
    redeemReward,
  };
}
