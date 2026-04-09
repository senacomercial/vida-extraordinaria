import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { Card, CardContent } from '../../ui/Card';
import { Button } from '../../ui/Button';
import type { Habit } from '../../../types';
import { getStreakMultiplier } from '../../../lib/utils';

interface HabitCardProps {
  habit: Habit;
  isCompleted?: boolean;
  streakCount?: number;
  onComplete: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export default function HabitCard({
  habit,
  isCompleted = false,
  streakCount = 0,
  onComplete,
  onEdit,
  onDelete,
}: HabitCardProps) {
  const Icon = (LucideIcons as any)[habit.icon] || LucideIcons.CheckCircle2;
  const multiplier = getStreakMultiplier(streakCount);
  const finalCoins = Math.round(habit.coins_reward * multiplier);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2 }}
    >
      <Card
        variant={isCompleted ? 'elevated' : 'default'}
        padding="md"
        className={`cursor-pointer transition-all ${
          isCompleted ? 'border-cyan-400/50 bg-cyan-400/5' : ''
        }`}
      >
        <CardContent className="space-y-3">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3 flex-1">
              <div className={`p-2 rounded-lg ${isCompleted ? 'bg-cyan-400/20' : 'bg-white/[0.05]'}`}>
                <Icon
                  size={24}
                  className={isCompleted ? 'text-cyan-400' : 'text-gray-400'}
                />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-gray-100 truncate">{habit.name}</h4>
                <p className="text-xs text-gray-500">{habit.category}</p>
              </div>
            </div>

            {/* Status Badge */}
            {isCompleted && (
              <div className="flex-shrink-0 px-2 py-1 bg-green-500/20 border border-green-500/30 rounded-full">
                <span className="text-xs font-semibold text-green-400">✓</span>
              </div>
            )}
          </div>

          {/* Streak & Coins Info */}
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="bg-white/[0.02] rounded-lg p-2">
              <div className="text-lg font-bold text-indigo-400">{streakCount}</div>
              <div className="text-xs text-gray-500">Dias</div>
            </div>
            <div className="bg-white/[0.02] rounded-lg p-2">
              <div className="text-lg font-bold text-cyan-400">{finalCoins}</div>
              <div className="text-xs text-gray-500">Moedas</div>
            </div>
            <div className="bg-white/[0.02] rounded-lg p-2">
              <div className="text-lg font-bold text-yellow-400">x{multiplier.toFixed(1)}</div>
              <div className="text-xs text-gray-500">Combo</div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 pt-2">
            {!isCompleted ? (
              <Button
                variant="primary"
                size="sm"
                fullWidth
                onClick={onComplete}
                className="text-sm"
              >
                Completar
              </Button>
            ) : (
              <div className="flex-1 px-3 py-2 bg-green-500/10 border border-green-500/30 rounded-lg flex items-center justify-center">
                <span className="text-sm font-semibold text-green-400">Concluído hoje</span>
              </div>
            )}
            <button
              onClick={onEdit}
              className="p-2 hover:bg-white/[0.05] rounded-lg transition-colors"
            >
              <LucideIcons.Edit2 size={18} className="text-gray-400" />
            </button>
            <button
              onClick={onDelete}
              className="p-2 hover:bg-red-500/10 rounded-lg transition-colors"
            >
              <LucideIcons.Trash2 size={18} className="text-red-400" />
            </button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
