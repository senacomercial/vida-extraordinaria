import { motion } from 'framer-motion';
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/Card';
import { Volume2 } from 'lucide-react';

interface ManifestoEditorProps {
  manifesto: string;
  onChange: (value: string) => void;
  onSpeak: (text: string) => void;
}

export default function ManifestoEditor({
  manifesto,
  onChange,
  onSpeak,
}: ManifestoEditorProps) {
  const [isSpeaking, setIsSpeaking] = useState(false);

  const handleSpeak = () => {
    if (manifesto.trim().length === 0) return;

    setIsSpeaking(true);
    onSpeak(manifesto);
    setTimeout(() => setIsSpeaking(false), manifesto.length * 50);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
      <Card variant="elevated">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">📜 Meu Manifesto</span>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleSpeak}
              disabled={isSpeaking || manifesto.trim().length === 0}
              className="flex items-center gap-2 px-3 py-1 text-sm bg-cyan-500/20 border border-cyan-400 rounded hover:bg-cyan-500/30 transition-all disabled:opacity-50"
            >
              <Volume2 className="w-4 h-4" />
              {isSpeaking ? 'Lendo...' : 'Ouvir'}
            </motion.button>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-gray-400">
            Escreva um manifesto pessoal que defina seus valores, sua missão e sua visão de vida.
            Este é um documento sagrado que guiará suas decisões diárias.
          </p>

          <textarea
            value={manifesto}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Meu manifesto de vida é...&#10;&#10;Eu acredito em...&#10;Minha missão é...&#10;Minha visão para o futuro é..."
            className="w-full bg-white/5 border border-white/10 rounded-lg p-4 text-sm text-gray-100 placeholder-gray-500 focus:border-cyan-400 focus:bg-white/10 transition-all resize-none font-serif"
            rows={8}
          />

          <div className="flex items-center justify-between text-xs text-gray-500">
            <span>{manifesto.length} caracteres</span>
            <span>{manifesto.split('\n').length} parágrafos</span>
          </div>

          <div className="p-4 bg-cyan-500/10 border border-cyan-400/30 rounded-lg">
            <p className="text-xs text-cyan-300">
              💡 Dica: Leia seu manifesto em voz alta todos os dias para reforçar seus
              compromissos e manter seu propósito em foco.
            </p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
