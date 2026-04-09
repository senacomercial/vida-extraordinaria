import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import MoodSelector from '../components/modules/Journal/MoodSelector';
import GratitudeInput from '../components/modules/Journal/GratitudeInput';
import JournalEntryCard from '../components/modules/Journal/JournalEntryCard';
import { useJournal } from '../hooks/useJournal';
import { useAppStore } from '../services/store';
import confetti from 'canvas-confetti';
import { Calendar } from 'lucide-react';

export default function Journal() {
  const { coins } = useAppStore();
  const { entries, todayEntry, loading, isComplete, saveEntry, deleteEntry } = useJournal();
  const [gratitudes, setGratitudes] = useState<string[]>(['', '', '']);
  const [reflection, setReflection] = useState('');
  const [mood, setMood] = useState(0);
  const [isSaving, setIsSaving] = useState(false);

  // Load today's entry data
  useEffect(() => {
    if (todayEntry) {
      setGratitudes(todayEntry.gratitudes || ['', '', '']);
      setReflection(todayEntry.reflection || '');
      setMood(todayEntry.mood || 0);
    }
  }, [todayEntry]);

  const handleSave = async () => {
    setIsSaving(true);

    const isCompleted =
      gratitudes.length === 3 &&
      gratitudes.every((g) => g.trim().length > 0) &&
      reflection.trim().length > 0 &&
      mood > 0;

    await saveEntry(gratitudes, reflection, mood);

    if (isCompleted && (!todayEntry || !todayEntry.coins_earned)) {
      // Trigger confetti animation
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
    }

    setIsSaving(false);
  };

  const progressCount = [
    gratitudes.filter((g) => g.trim().length > 0).length,
    reflection.trim().length > 0 ? 1 : 0,
    mood > 0 ? 1 : 0,
  ].reduce((a, b) => a + b, 0);

  const totalSteps = 5; // 3 gratitudes + reflection + mood

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-950 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-400">Carregando diário...</p>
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
          <h1 className="text-3xl font-bold text-gray-100 mb-2 font-display">Diário da Gratidão</h1>
          <p className="text-gray-400">Reflita e cultive a gratidão diariamente</p>
        </div>

        {/* Coin Balance */}
        <div className="mb-8 flex items-center gap-3 bg-yellow-400/10 border border-yellow-400/20 rounded-lg p-4">
          <span className="text-2xl">🪙</span>
          <div>
            <p className="text-xs text-gray-400">Saldo disponível</p>
            <p className="text-2xl font-bold text-yellow-400">{coins}</p>
          </div>
        </div>

        {/* Today's Entry Form */}
        <Card variant="elevated" className="mb-8">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Entrada de Hoje
              </CardTitle>
              {isComplete && (
                <div className="flex items-center gap-2 px-3 py-1 bg-green-400/10 border border-green-400/20 rounded-full">
                  <span className="text-sm font-semibold text-green-400">✓ Completo</span>
                </div>
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Progress */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Progresso</span>
                <span className="text-cyan-400 font-semibold">
                  {progressCount}/{totalSteps}
                </span>
              </div>
              <div className="w-full bg-white/5 rounded-full h-2 overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-cyan-400 to-indigo-600"
                  initial={{ width: 0 }}
                  animate={{ width: `${(progressCount / totalSteps) * 100}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </div>

            {/* Gratitude Input */}
            <GratitudeInput gratitudes={gratitudes} onChange={setGratitudes} />

            {/* Reflection */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">Reflexão pessoal</label>
              <textarea
                value={reflection}
                onChange={(e) => setReflection(e.target.value)}
                placeholder="O que você aprendeu hoje? Quais foram os momentos importantes?"
                className="w-full bg-white/5 border border-white/10 rounded-lg p-4 text-sm text-gray-100 placeholder-gray-500 focus:border-cyan-400 focus:bg-white/10 transition-all resize-none"
                rows={4}
              />
            </div>

            {/* Mood Selector */}
            <MoodSelector value={mood} onChange={setMood} />

            {/* Save Button */}
            <Button
              variant="primary"
              size="lg"
              onClick={handleSave}
              disabled={isSaving || isComplete}
              className="w-full"
            >
              {isSaving ? 'Salvando...' : isComplete ? '✓ Salvo' : 'Salvar Entrada'}
            </Button>

            {isComplete && (
              <div className="p-3 bg-green-400/10 border border-green-400/20 rounded-lg text-sm text-green-400">
                🎉 Parabéns! Você ganhou 15 moedas por completar seu diário hoje!
              </div>
            )}
          </CardContent>
        </Card>

        {/* Timeline of Entries */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-gray-100">Histórico</h2>
          {entries.length > 0 ? (
            <div className="space-y-4">
              {entries.map((entry) => (
                <JournalEntryCard
                  key={entry.id}
                  entry={entry}
                  onDelete={deleteEntry}
                />
              ))}
            </div>
          ) : (
            <Card variant="default">
              <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                <span className="text-4xl mb-4">📝</span>
                <p className="text-gray-400">Nenhuma entrada ainda.</p>
                <p className="text-sm text-gray-500 mt-2">
                  Comece a jornada de gratidão hoje mesmo!
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </motion.div>
    </div>
  );
}
