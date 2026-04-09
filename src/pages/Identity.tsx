import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import CurrentFutureIdentity from '../components/modules/Identity/CurrentFutureIdentity';
import AffirmationsList from '../components/modules/Identity/AffirmationsList';
import ManifestoEditor from '../components/modules/Identity/ManifestoEditor';
import { useIdentity } from '../hooks/useIdentity';

export default function Identity() {
  const { identity, loading, isSaving, saveIdentity, addAffirmation, removeAffirmation, speakText } = useIdentity();
  const [currentIdentity, setCurrentIdentity] = useState('');
  const [futureIdentity, setFutureIdentity] = useState('');
  const [affirmations, setAffirmations] = useState<string[]>([]);
  const [manifesto, setManifesto] = useState('');
  const [isRecitationMode, setIsRecitationMode] = useState(false);

  useEffect(() => {
    setCurrentIdentity(identity.current_identity);
    setFutureIdentity(identity.future_identity);
    setAffirmations(identity.affirmations);
    setManifesto(identity.manifesto);
  }, [identity]);

  const handleSave = async () => {
    await saveIdentity(currentIdentity, futureIdentity, affirmations, manifesto);
  };

  const handleAddAffirmation = async (affirmation: string) => {
    const updated = [...affirmations, affirmation];
    setAffirmations(updated);
    await addAffirmation(affirmation);
  };

  const handleRemoveAffirmation = async (index: number) => {
    const updated = affirmations.filter((_, i) => i !== index);
    setAffirmations(updated);
    await removeAffirmation(index);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-950 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-400">Carregando identidade...</p>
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
        className="max-w-4xl mx-auto"
      >
        {/* Header */}
        <div className="mb-8 pt-4">
          <h1 className="text-3xl font-bold text-gray-100 mb-2 font-display">Identidade & Propósito</h1>
          <p className="text-gray-400">Redefina quem você é e quem quer ser</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {[
            { id: 'identity', label: '👤 Identidade' },
            { id: 'affirmations', label: '💫 Afirmações' },
            { id: 'manifesto', label: '📜 Manifesto' },
          ].map((tab) => (
            <motion.button
              key={tab.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
                tab.id === 'identity'
                  ? 'bg-cyan-500/20 border border-cyan-400 text-cyan-300'
                  : 'bg-white/5 border border-white/10 text-gray-400 hover:border-white/20'
              }`}
              onClick={() => {
                // Tab switching would be handled by parent state
                // For now, showing all tabs
              }}
            >
              {tab.label}
            </motion.button>
          ))}

          {affirmations.length > 0 && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsRecitationMode(!isRecitationMode)}
              className={`px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap ml-auto ${
                isRecitationMode
                  ? 'bg-indigo-500/20 border border-indigo-400 text-indigo-300'
                  : 'bg-white/5 border border-white/10 text-gray-400 hover:border-white/20'
              }`}
            >
              🎙️ {isRecitationMode ? 'Modo Normal' : 'Recitação'}
            </motion.button>
          )}
        </div>

        {/* Content */}
        <div className="space-y-8">
          {/* Identity Section */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <CurrentFutureIdentity
              currentIdentity={currentIdentity}
              futureIdentity={futureIdentity}
              onCurrentChange={setCurrentIdentity}
              onFutureChange={setFutureIdentity}
            />
          </motion.div>

          {/* Affirmations Section */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <AffirmationsList
              affirmations={affirmations}
              onAdd={handleAddAffirmation}
              onRemove={handleRemoveAffirmation}
              onSpeak={speakText}
              isRecitationMode={isRecitationMode}
            />
          </motion.div>

          {/* Manifesto Section */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            <ManifestoEditor
              manifesto={manifesto}
              onChange={setManifesto}
              onSpeak={speakText}
            />
          </motion.div>

          {/* Save Button */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.3 }}
            className="flex gap-4 pt-4"
          >
            <Button
              variant="primary"
              size="lg"
              onClick={handleSave}
              disabled={isSaving}
              className="flex-1"
            >
              {isSaving ? 'Salvando...' : '✓ Salvar Alterações'}
            </Button>
          </motion.div>

          {/* Inspirational Card */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.4 }}
          >
            <Card variant="elevated">
              <CardContent className="py-6 space-y-3">
                <p className="text-sm text-gray-300 leading-relaxed">
                  <span className="font-semibold text-cyan-400">✨ Lembrete Poderoso:</span> A identidade
                  que você cultiva aqui não é quem você é hoje, mas quem você está se tornando. Cada dia que você age de
                  acordo com sua identidade futura, você reforça esse novo padrão neural.
                </p>
                <p className="text-xs text-gray-500">
                  Releia suas afirmações e manifesto diariamente para programar sua mente e seu comportamento.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
