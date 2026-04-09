import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import HorizonPlanner from '../components/modules/Planning/HorizonPlanner';
import FinancialStrategyComponent from '../components/modules/Planning/FinancialStrategy';
import { usePlanning } from '../hooks/usePlanning';
import type { PlanningHorizon, FinancialStrategy } from '../hooks/usePlanning';

export default function Planning() {
  const { horizons, financialStrategy, loading, isSaving, savePlanningHorizon, saveFinancialStrategy } =
    usePlanning();
  const [localHorizons, setLocalHorizons] = useState<PlanningHorizon[]>([]);
  const [localFinancialStrategy, setLocalFinancialStrategy] = useState<FinancialStrategy>({
    current_patrimony: 0,
    monthly_income: 0,
    monthly_expenses: 0,
    monthly_savings_goal: 0,
  });

  useEffect(() => {
    setLocalHorizons(horizons);
  }, [horizons]);

  useEffect(() => {
    setLocalFinancialStrategy(financialStrategy);
  }, [financialStrategy]);

  const handleSaveHorizon = async (horizon: PlanningHorizon) => {
    setLocalHorizons((prev) =>
      prev.map((h) => (h.period === horizon.period ? horizon : h))
    );
    await savePlanningHorizon(horizon);
  };

  const handleSaveFinancial = async (strategy: FinancialStrategy) => {
    setLocalFinancialStrategy(strategy);
    await saveFinancialStrategy(strategy);
  };

  const handleSaveAll = async () => {
    for (const horizon of localHorizons) {
      await savePlanningHorizon(horizon);
    }
    await saveFinancialStrategy(localFinancialStrategy);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-950 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-400">Carregando planejamento...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-950 p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="max-w-5xl mx-auto"
      >
        {/* Header */}
        <div className="mb-8 pt-4">
          <h1 className="text-3xl font-bold text-gray-100 mb-2 font-display">Rota Estratégica</h1>
          <p className="text-gray-400">Planeje seus objetivos em múltiplos horizontes temporais</p>
        </div>

        {/* Horizons Section */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-100 mb-4">📅 Horizontes Temporais</h2>
          <div className="grid grid-cols-1 gap-6">
            {localHorizons.map((horizon) => (
              <HorizonPlanner
                key={horizon.period}
                horizon={horizon}
                onChange={handleSaveHorizon}
              />
            ))}
          </div>
        </div>

        {/* Financial Strategy Section */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-100 mb-4">💰 Finanças & Patrimônio</h2>
          <FinancialStrategyComponent
            strategy={localFinancialStrategy}
            onChange={handleSaveFinancial}
          />
        </div>

        {/* Overview Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.4 }}
          className="mb-8"
        >
          <Card variant="elevated">
            <CardContent className="py-6 space-y-4">
              <h3 className="text-lg font-semibold text-gray-100 flex items-center gap-2">
                📊 Resumo Financeiro
              </h3>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="space-y-1">
                  <p className="text-xs text-gray-500">Patrimônio Atual</p>
                  <p className="text-lg font-bold text-cyan-400">
                    R$ {(localFinancialStrategy.current_patrimony || 0).toLocaleString('pt-BR')}
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-gray-500">Fluxo Mensal</p>
                  <p className="text-lg font-bold text-green-400">
                    R${' '}
                    {(
                      (localFinancialStrategy.monthly_income || 0) -
                      (localFinancialStrategy.monthly_expenses || 0)
                    ).toLocaleString('pt-BR')}
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-gray-500">Meta de Poupança</p>
                  <p className="text-lg font-bold text-indigo-400">
                    R$ {(localFinancialStrategy.monthly_savings_goal || 0).toLocaleString('pt-BR')}
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-gray-500">Projeção (12m)</p>
                  <p className="text-lg font-bold text-yellow-400">
                    R${' '}
                    {(
                      (localFinancialStrategy.current_patrimony || 0) +
                      ((localFinancialStrategy.monthly_income || 0) -
                        (localFinancialStrategy.monthly_expenses || 0)) *
                        12
                    ).toLocaleString('pt-BR')}
                  </p>
                </div>
              </div>

              <div className="p-3 bg-green-500/10 border border-green-400/30 rounded mt-4">
                <p className="text-xs text-green-300">
                  ✨ Com sua estratégia atual, seu patrimônio pode crescer significativamente ao
                  longo de 12 meses. Mantenha a disciplina e aumente gradualmente sua renda!
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Save Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.5 }}
        >
          <Button
            variant="primary"
            size="lg"
            onClick={handleSaveAll}
            disabled={isSaving}
            className="w-full"
          >
            {isSaving ? 'Salvando...' : '✓ Salvar Plano Estratégico'}
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
}
