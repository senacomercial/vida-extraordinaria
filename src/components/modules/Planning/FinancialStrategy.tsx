import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/Card';
import type { FinancialStrategy } from '../../../hooks/usePlanning';

interface FinancialStrategyProps {
  strategy: FinancialStrategy;
  onChange: (strategy: FinancialStrategy) => void;
}

export default function FinancialStrategyComponent({
  strategy,
  onChange,
}: FinancialStrategyProps) {
  const monthlyProjection = (strategy.monthly_income || 0) - (strategy.monthly_expenses || 0);
  const projectedAnnualWealth =
    (strategy.current_patrimony || 0) + monthlyProjection * 12;
  const savingsRate =
    (strategy.monthly_income || 0) > 0
      ? ((monthlyProjection / (strategy.monthly_income || 1)) * 100).toFixed(1)
      : '0';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card variant="elevated">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">💰 Estratégia Financeira</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Current Patrimony */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm text-gray-400">Patrimônio Atual</label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-gray-500">R$</span>
                <input
                  type="number"
                  value={strategy.current_patrimony || 0}
                  onChange={(e) =>
                    onChange({
                      ...strategy,
                      current_patrimony: parseFloat(e.target.value) || 0,
                    })
                  }
                  className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 pl-8 text-sm text-gray-100 placeholder-gray-500 focus:border-cyan-400 focus:bg-white/10 transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm text-gray-400">Patrimônio Projetado (12m)</label>
              <div className="px-3 py-2 bg-green-500/10 border border-green-400/30 rounded">
                <p className="text-sm font-semibold text-green-400">
                  R$ {projectedAnnualWealth.toLocaleString('pt-BR')}
                </p>
              </div>
            </div>
          </div>

          {/* Income & Expenses */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-white/10 pt-4">
            <div className="space-y-2">
              <label className="text-sm text-gray-400">Renda Mensal</label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-gray-500">R$</span>
                <input
                  type="number"
                  value={strategy.monthly_income || 0}
                  onChange={(e) =>
                    onChange({
                      ...strategy,
                      monthly_income: parseFloat(e.target.value) || 0,
                    })
                  }
                  className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 pl-8 text-sm text-gray-100 placeholder-gray-500 focus:border-cyan-400 focus:bg-white/10 transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm text-gray-400">Despesas Mensais</label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-gray-500">R$</span>
                <input
                  type="number"
                  value={strategy.monthly_expenses || 0}
                  onChange={(e) =>
                    onChange({
                      ...strategy,
                      monthly_expenses: parseFloat(e.target.value) || 0,
                    })
                  }
                  className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 pl-8 text-sm text-gray-100 placeholder-gray-500 focus:border-cyan-400 focus:bg-white/10 transition-all"
                />
              </div>
            </div>
          </div>

          {/* Projection */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-white/10 pt-4">
            <div className="space-y-2">
              <label className="text-sm text-gray-400">Fluxo Mensal</label>
              <div
                className={`px-3 py-2 rounded border ${
                  monthlyProjection >= 0
                    ? 'bg-green-500/10 border-green-400/30'
                    : 'bg-red-500/10 border-red-400/30'
                }`}
              >
                <p
                  className={`text-sm font-semibold ${
                    monthlyProjection >= 0 ? 'text-green-400' : 'text-red-400'
                  }`}
                >
                  {monthlyProjection >= 0 ? '+' : ''}R$ {monthlyProjection.toLocaleString('pt-BR')}
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm text-gray-400">Taxa de Economia</label>
              <div className="px-3 py-2 bg-cyan-500/10 border border-cyan-400/30 rounded">
                <p className="text-sm font-semibold text-cyan-400">{savingsRate}%</p>
              </div>
            </div>
          </div>

          {/* Goals & Strategy */}
          <div className="space-y-4 border-t border-white/10 pt-4">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-300">Meta de Poupança Mensal</label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-gray-500">R$</span>
                <input
                  type="number"
                  value={strategy.monthly_savings_goal || 0}
                  onChange={(e) =>
                    onChange({
                      ...strategy,
                      monthly_savings_goal: parseFloat(e.target.value) || 0,
                    })
                  }
                  className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 pl-8 text-sm text-gray-100 placeholder-gray-500 focus:border-cyan-400 focus:bg-white/10 transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-300">Estratégia de Investimento</label>
              <textarea
                value={strategy.investment_strategy || ''}
                onChange={(e) =>
                  onChange({
                    ...strategy,
                    investment_strategy: e.target.value,
                  })
                }
                placeholder="Ex: 70% renda fixa, 20% ações, 10% cripto..."
                className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-sm text-gray-100 placeholder-gray-500 focus:border-cyan-400 focus:bg-white/10 transition-all resize-none"
                rows={3}
              />
            </div>
          </div>

          <div className="p-3 bg-indigo-500/10 border border-indigo-400/30 rounded">
            <p className="text-xs text-indigo-300">
              💡 Projete seu patrimônio anual mantendo este fluxo mensal constante. Aumente sua renda
              e diminua suas despesas para crescer mais rápido!
            </p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
