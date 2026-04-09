import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Card, CardContent } from '../../ui/Card';
import { Trash2 } from 'lucide-react';
import type { JournalEntry } from '../../../types';
import { MOOD_LEVELS } from '../../../lib/constants';

interface JournalEntryCardProps {
  entry: JournalEntry;
  onDelete: (id: string) => void;
}

export default function JournalEntryCard({ entry, onDelete }: JournalEntryCardProps) {
  const moodLevel = MOOD_LEVELS.find((m) => m.value === entry.mood);
  const formattedDate = format(new Date(entry.date + 'T00:00:00'), 'dd MMM yyyy', {
    locale: ptBR,
  });

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <Card variant="elevated">
        <CardContent className="space-y-4">
          {/* Header with date and mood */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">{formattedDate}</p>
              <div className="flex items-center gap-2 mt-1">
                {moodLevel && <span className="text-lg">{moodLevel.emoji}</span>}
                <span className="text-xs text-gray-500">{moodLevel?.label}</span>
              </div>
            </div>
            {entry.coins_earned > 0 && (
              <div className="flex items-center gap-1 px-2 py-1 bg-yellow-400/10 border border-yellow-400/20 rounded-lg">
                <span className="text-sm font-semibold text-yellow-400">{entry.coins_earned}</span>
                <span className="text-xs text-yellow-400">coins</span>
              </div>
            )}
          </div>

          {/* Gratitudes */}
          <div className="space-y-2 border-t border-white/5 pt-4">
            <p className="text-xs font-semibold text-gray-400 uppercase">Sou grato por</p>
            <div className="space-y-2">
              {entry.gratitudes && entry.gratitudes.length > 0 ? (
                entry.gratitudes.map((gratitude, idx) => (
                  <div key={idx} className="flex gap-2 text-sm text-gray-300">
                    <span className="text-cyan-400/70 flex-shrink-0">•</span>
                    <span>{gratitude}</span>
                  </div>
                ))
              ) : (
                <p className="text-xs text-gray-500 italic">Sem entradas</p>
              )}
            </div>
          </div>

          {/* Reflection */}
          {entry.reflection && (
            <div className="border-t border-white/5 pt-4 space-y-2">
              <p className="text-xs font-semibold text-gray-400 uppercase">Reflexão</p>
              <p className="text-sm text-gray-300 leading-relaxed">{entry.reflection}</p>
            </div>
          )}

          {/* Delete button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onDelete(entry.id)}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm text-red-400 hover:bg-red-400/10 border border-red-400/20 rounded-lg transition-all"
          >
            <Trash2 className="w-4 h-4" />
            Excluir entrada
          </motion.button>
        </CardContent>
      </Card>
    </motion.div>
  );
}
