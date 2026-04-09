import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import RitualBlock from '../components/modules/Dashboard/RitualBlock';
import HabitModal from '../components/modules/Dashboard/HabitModal';
import { useHabits } from '../hooks/useHabits';
import { useAppStore } from '../services/store';
import { getDateString, calculateCompletionRate } from '../lib/utils';
import type { Habit } from '../types';

export default function Dashboard() {
  const user = useAppStore((state) => state.user);
  const coins = useAppStore((state) => state.coins);
  const setCoins = useAppStore((state) => state.setCoins);
  const { habits, completions, streaks, loading, createHabit, completeHabit, updateHabit, deleteHabit } = useHabits();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedHabit, setSelectedHabit] = useState<Habit | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  // Calculate stats
  const today = getDateString();
  const todayCompletions = Object.entries(completions).filter(([, comps]) =>
    comps.some((c) => c.date === today)
  ).length;
  const totalHabits = habits.length;
  const dailyProgress = totalHabits > 0 ? (todayCompletions / totalHabits) * 100 : 0;

  const maxStreak = useMemo(() => {
    return Object.values(streaks).reduce((max, streak) => Math.max(max, streak), 0);
  }, [streaks]);

  const handleAddHabit = () => {
    setSelectedHabit(null);
    setIsModalOpen(true);
  };

  const handleEditHabit = (habit: Habit) => {
    setSelectedHabit(habit);
    setIsModalOpen(true);
  };

  const handleSaveHabit = async (habitData: any) => {
    setIsSaving(true);
    try {
      if (habitData.id) {
        await updateHabit(habitData.id, habitData);
      } else {
        await createHabit(habitData);
      }
    } catch (error) {
      console.error('Error saving habit:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleCompleteHabit = async (habitId: string) => {
    try {
      await completeHabit(habitId);

      // Trigger confetti
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });

      // Show coin reward (you could add a toast notification here)
      const habit = habits.find((h) => h.id === habitId);
      if (habit) {
        setCoins(coins + habit.coins_reward);
      }
    } catch (error) {
      console.error('Error completing habit:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-950 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-400">Carregando seus hábitos...</p>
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
        className="max-w-2xl mx-auto"
      >
        {/* Header */}
        <div className="mb-8 pt-4">
          <h1 className="text-3xl font-bold text-gray-100 mb-1 font-display">
            Olá, {user?.name.split(' ')[0]}! 👋
          </h1>
          <p className="text-gray-400">Vamos começar seu dia extraordinário</p>
        </div>

        {/* Coin Balance Card */}
        <Card variant="elevated" className="mb-6 text-center">
          <CardHeader className="flex-col mb-2">
            <span className="text-5xl">💰</span>
          </CardHeader>
          <CardContent>
            <motion.div
              key={coins}
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
              className="text-4xl font-bold text-cyan-400 font-display"
            >
              {coins}
            </motion.div>
            <p className="text-gray-400 mt-2">Moedas Disponíveis</p>
          </CardContent>
        </Card>

        {/* Daily Progress */}
        <Card variant="elevated" className="mb-6">
          <CardHeader>
            <CardTitle>Progresso de Hoje</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-gray-300">Hábitos Completados</span>
                  <span className="text-sm text-cyan-400 font-semibold">
                    {todayCompletions}/{totalHabits}
                  </span>
                </div>
                <div className="w-full bg-white/[0.05] rounded-full h-3 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${dailyProgress}%` }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                    className="h-full bg-gradient-to-r from-cyan-400 to-cyan-500"
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <Card variant="default" className="text-center">
            <CardContent className="py-4">
              <div className="text-3xl font-bold text-indigo-400">{maxStreak}</div>
              <p className="text-xs text-gray-400 mt-2">Melhor Streak</p>
            </CardContent>
          </Card>
          <Card variant="default" className="text-center">
            <CardContent className="py-4">
              <div className="text-3xl font-bold text-green-400">
                {calculateCompletionRate(todayCompletions, totalHabits)}%
              </div>
              <p className="text-xs text-gray-400 mt-2">Hoje</p>
            </CardContent>
          </Card>
          <Card variant="default" className="text-center">
            <CardContent className="py-4">
              <div className="text-3xl font-bold text-yellow-400">{totalHabits}</div>
              <p className="text-xs text-gray-400 mt-2">Hábitos</p>
            </CardContent>
          </Card>
        </div>

        {/* Ritual Blocks */}
        <div className="space-y-6">
          {(['morning', 'afternoon', 'evening', 'sleep'] as const).map((ritual) => (
            <RitualBlock
              key={ritual}
              ritual={ritual}
              habits={habits.filter((h) => h.ritual_block === ritual)}
              completions={Object.fromEntries(
                habits
                  .filter((h) => h.ritual_block === ritual)
                  .map((h) => [
                    h.id,
                    completions[h.id]?.find((c) => c.date === today) || null,
                  ])
              )}
              streaks={Object.fromEntries(
                habits
                  .filter((h) => h.ritual_block === ritual)
                  .map((h) => [h.id, streaks[h.id] || 0])
              )}
              onAddHabit={handleAddHabit}
              onCompleteHabit={handleCompleteHabit}
              onEditHabit={handleEditHabit}
              onDeleteHabit={deleteHabit}
            />
          ))}
        </div>

        {/* Habit Modal */}
        <HabitModal
          isOpen={isModalOpen}
          habit={selectedHabit}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedHabit(null);
          }}
          onSave={handleSaveHabit}
          isLoading={isSaving}
        />
      </motion.div>
    </div>
  );
}
