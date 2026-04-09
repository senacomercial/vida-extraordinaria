import { useCallback, useEffect, useState } from 'react';
import { useAppStore } from '../services/store';
import { supabase } from '../lib/supabase';

export interface PlanningHorizon {
  id?: string;
  period: '12m' | '3m' | '1m';
  period_label: string;
  goals: string[];
  key_results: string[];
  health_score?: number; // 1-10
  finance_score?: number; // 1-10
  mind_score?: number; // 1-10
  relationships_score?: number; // 1-10
  career_score?: number; // 1-10
  spirituality_score?: number; // 1-10
  created_at?: string;
  updated_at?: string;
}

export interface FinancialStrategy {
  id?: string;
  current_patrimony: number;
  monthly_income: number;
  monthly_expenses: number;
  monthly_savings_goal: number;
  investment_strategy?: string;
  financial_goals?: string[];
  created_at?: string;
  updated_at?: string;
}

const DEFAULT_HORIZONS: PlanningHorizon[] = [
  {
    period: '12m',
    period_label: '12 Meses (1 Ano)',
    goals: [],
    key_results: [],
  },
  {
    period: '3m',
    period_label: '3 Meses (Trimestre)',
    goals: [],
    key_results: [],
  },
  {
    period: '1m',
    period_label: '1 Mês (Mensal)',
    goals: [],
    key_results: [],
  },
];

export function usePlanning() {
  const { user } = useAppStore();
  const [horizons, setHorizons] = useState<PlanningHorizon[]>(DEFAULT_HORIZONS);
  const [financialStrategy, setFinancialStrategy] = useState<FinancialStrategy>({
    current_patrimony: 0,
    monthly_income: 0,
    monthly_expenses: 0,
    monthly_savings_goal: 0,
  });
  const [loading, setLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const fetchPlanning = useCallback(async () => {
    if (!user?.id) return;

    try {
      setLoading(true);

      // Fetch planning horizons
      const { data: horizonsData, error: horizonsError } = await supabase
        .from('planning_horizons')
        .select('*')
        .eq('user_id', user.id)
        .order('period', { ascending: false });

      if (horizonsError) throw horizonsError;

      if (horizonsData && horizonsData.length > 0) {
        setHorizons(horizonsData);
      }

      // Fetch financial strategy
      const { data: financialData, error: financialError } = await supabase
        .from('financial_strategy')
        .select('*')
        .eq('user_id', user.id)
        .single();

      if (!financialError && financialData) {
        setFinancialStrategy(financialData);
      }
    } catch (error) {
      console.error('Error fetching planning:', error);
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  useEffect(() => {
    fetchPlanning();
  }, [fetchPlanning]);

  const savePlanningHorizon = useCallback(
    async (horizon: PlanningHorizon) => {
      if (!user?.id) return;

      try {
        setIsSaving(true);

        const { error } = await supabase.from('planning_horizons').upsert({
          user_id: user.id,
          period: horizon.period,
          goals: horizon.goals.filter((g) => g.trim().length > 0),
          key_results: horizon.key_results.filter((kr) => kr.trim().length > 0),
          health_score: horizon.health_score,
          finance_score: horizon.finance_score,
          mind_score: horizon.mind_score,
          relationships_score: horizon.relationships_score,
          career_score: horizon.career_score,
          spirituality_score: horizon.spirituality_score,
          updated_at: new Date().toISOString(),
        });

        if (error) throw error;

        // Update local state
        setHorizons((prev) =>
          prev.map((h) => (h.period === horizon.period ? horizon : h))
        );
      } catch (error) {
        console.error('Error saving planning horizon:', error);
      } finally {
        setIsSaving(false);
      }
    },
    [user?.id]
  );

  const saveFinancialStrategy = useCallback(
    async (strategy: FinancialStrategy) => {
      if (!user?.id) return;

      try {
        setIsSaving(true);

        const { error } = await supabase.from('financial_strategy').upsert({
          user_id: user.id,
          current_patrimony: strategy.current_patrimony,
          monthly_income: strategy.monthly_income,
          monthly_expenses: strategy.monthly_expenses,
          monthly_savings_goal: strategy.monthly_savings_goal,
          investment_strategy: strategy.investment_strategy,
          financial_goals: strategy.financial_goals,
          updated_at: new Date().toISOString(),
        });

        if (error) throw error;

        setFinancialStrategy(strategy);
      } catch (error) {
        console.error('Error saving financial strategy:', error);
      } finally {
        setIsSaving(false);
      }
    },
    [user?.id]
  );

  return {
    horizons,
    financialStrategy,
    loading,
    isSaving,
    savePlanningHorizon,
    saveFinancialStrategy,
    refresh: fetchPlanning,
  };
}
