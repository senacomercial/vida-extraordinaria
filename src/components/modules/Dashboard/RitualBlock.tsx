import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle, CardContent } from '../../ui/Card';
import { Button } from '../../ui/Button';
import HabitCard from './HabitCard';
import type { Habit, HabitCompletion, RitualBlock as RitualBlockType } from '../../../types';
import { RITUAL_BLOCKS } from '../../../lib/constants';
import { Plus } from 'lucide-react';

interface RitualBlockProps {
  ritual: RitualBlockType;
  habits: Habit[];
  completions: Record<string, HabitCompletion | null>;
  streaks: Record<string, number>;
  onAddHabit: () => void;
  onCompleteHabit: (habitId: string) => void;
  onEditHabit: (habit: Habit) => void;
  onDeleteHabit: (habitId: string) => void;
}

export default function RitualBlockComponent({
  ritual,
  habits,
  completions,
  streaks,
  onAddHabit,
  onCompleteHabit,
  onEditHabit,
  onDeleteHabit,
}: RitualBlockProps) {
  const config = RITUAL_BLOCKS[ritual];
  const ritualHabits = habits.filter((h) => h.ritual_block === ritual);
  const completedCount = ritualHabits.filter((h) => completions[h.id]).length;
  const totalCount = ritualHabits.length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card variant="elevated">
        <CardHeader className="flex-row items-center justify-between">
          <div>
            <CardTitle>{config.label}</CardTitle>
            <p className="text-xs text-gray-500 mt-1">{config.time}</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-cyan-400">
              {completedCount}/{totalCount}
            </div>
            <div className="text-xs text-gray-400 mt-1">
              {totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0}%
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-3">
          {/* Progress Bar */}
          {totalCount > 0 && (
            <div className="w-full bg-white/[0.05] rounded-full h-2 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(completedCount / totalCount) * 100}%` }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="h-full bg-gradient-to-r from-cyan-400 to-cyan-500"
              />
            </div>
          )}

          {/* Habit List */}
          {ritualHabits.length > 0 ? (
            <div className="space-y-2">
              {ritualHabits.map((habit) => (
                <HabitCard
                  key={habit.id}
                  habit={habit}
                  isCompleted={!!completions[habit.id]}
                  streakCount={streaks[habit.id] || 0}
                  onComplete={() => onCompleteHabit(habit.id)}
                  onEdit={() => onEditHabit(habit)}
                  onDelete={() => onDeleteHabit(habit.id)}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-sm text-gray-500 mb-4">Nenhum hábito neste ritual ainda</p>
            </div>
          )}

          {/* Add Habit Button */}
          <Button
            variant="ghost"
            size="sm"
            fullWidth
            onClick={onAddHabit}
            icon={<Plus size={18} />}
            className="mt-2"
          >
            Adicionar Hábito
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}
