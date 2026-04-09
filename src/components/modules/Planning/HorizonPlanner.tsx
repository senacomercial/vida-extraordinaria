import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/Card';
import { Plus, Trash2 } from 'lucide-react';
import type { PlanningHorizon } from '../../../hooks/usePlanning';

interface HorizonPlannerProps {
  horizon: PlanningHorizon;
  onChange: (horizon: PlanningHorizon) => void;
}

export default function HorizonPlanner({ horizon, onChange }: HorizonPlannerProps) {
  const [newGoal, setNewGoal] = useState('');
  const [newKeyResult, setNewKeyResult] = useState('');

  const addGoal = (goal: string) => {
    if (goal.trim().length === 0) return;
    onChange({
      ...horizon,
      goals: [...horizon.goals, goal],
    });
    setNewGoal('');
  };

  const removeGoal = (index: number) => {
    onChange({
      ...horizon,
      goals: horizon.goals.filter((_, i) => i !== index),
    });
  };

  const addKeyResult = (kr: string) => {
    if (kr.trim().length === 0) return;
    onChange({
      ...horizon,
      key_results: [...horizon.key_results, kr],
    });
    setNewKeyResult('');
  };

  const removeKeyResult = (index: number) => {
    onChange({
      ...horizon,
      key_results: horizon.key_results.filter((_, i) => i !== index),
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card variant="elevated">
        <CardHeader>
          <CardTitle className="text-lg">{horizon.period_label}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Goals Section */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-semibold text-gray-300">🎯 Objetivos</h4>
              <span className="text-xs text-gray-500">{horizon.goals.length} itens</span>
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={newGoal}
                onChange={(e) => setNewGoal(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') addGoal(newGoal);
                }}
                placeholder="Adicionar objetivo..."
                className="flex-1 bg-white/5 border border-white/10 rounded px-3 py-2 text-sm text-gray-100 placeholder-gray-500 focus:border-cyan-400 focus:bg-white/10 transition-all"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => addGoal(newGoal)}
                className="px-3 py-2 bg-cyan-500/20 border border-cyan-400 rounded hover:bg-cyan-500/30 transition-all"
              >
                <Plus className="w-4 h-4" />
              </motion.button>
            </div>

            <AnimatePresence>
              <div className="space-y-2">
                {horizon.goals.length > 0 ? (
                  horizon.goals.map((goal, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      className="flex items-start gap-2 p-2 bg-white/5 rounded group hover:bg-white/10 transition-all"
                    >
                      <span className="text-cyan-400 flex-shrink-0 mt-0.5">•</span>
                      <p className="flex-1 text-sm text-gray-300">{goal}</p>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => removeGoal(idx)}
                        className="p-1 text-red-400 opacity-0 group-hover:opacity-100 hover:bg-red-500/20 rounded transition-all"
                      >
                        <Trash2 className="w-3 h-3" />
                      </motion.button>
                    </motion.div>
                  ))
                ) : (
                  <p className="text-xs text-gray-500 italic">Nenhum objetivo ainda</p>
                )}
              </div>
            </AnimatePresence>
          </div>

          {/* Key Results Section */}
          <div className="space-y-3 border-t border-white/10 pt-4">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-semibold text-gray-300">📊 Resultados-Chave</h4>
              <span className="text-xs text-gray-500">{horizon.key_results.length} itens</span>
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={newKeyResult}
                onChange={(e) => setNewKeyResult(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') addKeyResult(newKeyResult);
                }}
                placeholder="Adicionar resultado-chave (OKR)..."
                className="flex-1 bg-white/5 border border-white/10 rounded px-3 py-2 text-sm text-gray-100 placeholder-gray-500 focus:border-cyan-400 focus:bg-white/10 transition-all"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => addKeyResult(newKeyResult)}
                className="px-3 py-2 bg-indigo-500/20 border border-indigo-400 rounded hover:bg-indigo-500/30 transition-all"
              >
                <Plus className="w-4 h-4" />
              </motion.button>
            </div>

            <AnimatePresence>
              <div className="space-y-2">
                {horizon.key_results.length > 0 ? (
                  horizon.key_results.map((kr, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      className="flex items-start gap-2 p-2 bg-white/5 rounded group hover:bg-white/10 transition-all"
                    >
                      <span className="text-indigo-400 flex-shrink-0 mt-0.5">◆</span>
                      <p className="flex-1 text-sm text-gray-300">{kr}</p>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => removeKeyResult(idx)}
                        className="p-1 text-red-400 opacity-0 group-hover:opacity-100 hover:bg-red-500/20 rounded transition-all"
                      >
                        <Trash2 className="w-3 h-3" />
                      </motion.button>
                    </motion.div>
                  ))
                ) : (
                  <p className="text-xs text-gray-500 italic">Nenhum resultado-chave ainda</p>
                )}
              </div>
            </AnimatePresence>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
