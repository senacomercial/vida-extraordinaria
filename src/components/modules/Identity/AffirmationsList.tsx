import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/Card';
import { Button } from '../../ui/Button';
import { Trash2, Volume2, Plus } from 'lucide-react';

interface AffirmationsListProps {
  affirmations: string[];
  onAdd: (affirmation: string) => void;
  onRemove: (index: number) => void;
  onSpeak: (text: string) => void;
  isRecitationMode?: boolean;
}

export default function AffirmationsList({
  affirmations,
  onAdd,
  onRemove,
  onSpeak,
  isRecitationMode = false,
}: AffirmationsListProps) {
  const [newAffirmation, setNewAffirmation] = useState('');
  const [currentAffirmationIndex, setCurrentAffirmationIndex] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const handleAddAffirmation = async () => {
    if (newAffirmation.trim().length === 0) return;

    await onAdd(newAffirmation);
    setNewAffirmation('');
  };

  const handleSpeak = (text: string, index: number) => {
    setIsSpeaking(true);
    setCurrentAffirmationIndex(index);
    onSpeak(text);
    // Reset after speech finishes (roughly)
    setTimeout(() => setIsSpeaking(false), text.length * 50);
  };

  if (isRecitationMode && affirmations.length > 0) {
    return (
      <Card variant="elevated">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>🎙️ Modo Recitação</span>
            <span className="text-sm font-normal text-gray-400">
              {currentAffirmationIndex + 1} de {affirmations.length}
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentAffirmationIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="text-center space-y-6 py-8"
            >
              <p className="text-2xl font-semibold text-cyan-400 leading-relaxed">
                {affirmations[currentAffirmationIndex]}
              </p>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() =>
                  handleSpeak(affirmations[currentAffirmationIndex], currentAffirmationIndex)
                }
                disabled={isSpeaking}
                className="flex items-center justify-center gap-2 mx-auto px-6 py-3 bg-cyan-500/20 border border-cyan-400 rounded-lg hover:bg-cyan-500/30 transition-all disabled:opacity-50"
              >
                <Volume2 className="w-5 h-5" />
                {isSpeaking ? 'Recitando...' : 'Recitar'}
              </motion.button>

              <div className="flex gap-3 justify-center">
                <Button
                  variant="secondary"
                  onClick={() =>
                    setCurrentAffirmationIndex(
                      (currentAffirmationIndex - 1 + affirmations.length) % affirmations.length
                    )
                  }
                >
                  ← Anterior
                </Button>
                <Button
                  variant="secondary"
                  onClick={() =>
                    setCurrentAffirmationIndex((currentAffirmationIndex + 1) % affirmations.length)
                  }
                >
                  Próxima →
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card variant="elevated">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          💫 Afirmações Poderosas
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Add new affirmation */}
        <div className="flex gap-2">
          <input
            type="text"
            value={newAffirmation}
            onChange={(e) => setNewAffirmation(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleAddAffirmation();
              }
            }}
            placeholder="Ex: Eu sou forte, focado e determinado..."
            className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm text-gray-100 placeholder-gray-500 focus:border-cyan-400 focus:bg-white/10 transition-all"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleAddAffirmation}
            className="px-4 py-2 bg-cyan-500/20 border border-cyan-400 rounded-lg hover:bg-cyan-500/30 transition-all"
          >
            <Plus className="w-5 h-5" />
          </motion.button>
        </div>

        {/* Affirmations list */}
        <AnimatePresence>
          <div className="space-y-2">
            {affirmations.length > 0 ? (
              affirmations.map((affirmation, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-start gap-3 p-3 bg-white/5 border border-white/10 rounded-lg hover:border-cyan-400/50 transition-all group"
                >
                  <span className="text-cyan-400 flex-shrink-0 mt-1">•</span>
                  <p className="flex-1 text-sm text-gray-300 leading-relaxed">{affirmation}</p>
                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleSpeak(affirmation, index)}
                      className="p-1 text-cyan-400 hover:bg-cyan-500/20 rounded transition-all"
                    >
                      <Volume2 className="w-4 h-4" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => onRemove(index)}
                      className="p-1 text-red-400 hover:bg-red-500/20 rounded transition-all"
                    >
                      <Trash2 className="w-4 h-4" />
                    </motion.button>
                  </div>
                </motion.div>
              ))
            ) : (
              <p className="text-sm text-gray-500 italic text-center py-4">
                Nenhuma afirmação ainda. Adicione uma para começar!
              </p>
            )}
          </div>
        </AnimatePresence>
      </CardContent>
    </Card>
  );
}
