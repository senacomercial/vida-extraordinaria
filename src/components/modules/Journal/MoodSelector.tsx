import { motion } from 'framer-motion';
import { MOOD_LEVELS } from '../../../lib/constants';

interface MoodSelectorProps {
  value: number;
  onChange: (mood: number) => void;
}

export default function MoodSelector({ value, onChange }: MoodSelectorProps) {
  return (
    <div className="space-y-4">
      <label className="text-sm font-medium text-gray-300">Como você se sente?</label>
      <div className="flex justify-between gap-3">
        {MOOD_LEVELS.map((mood) => (
          <motion.button
            key={mood.value}
            onClick={() => onChange(mood.value)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className={`flex flex-col items-center gap-2 p-3 rounded-lg transition-all ${
              value === mood.value
                ? 'bg-cyan-500/20 border border-cyan-400'
                : 'bg-white/5 border border-white/10 hover:border-white/20'
            }`}
          >
            <span className="text-2xl">{mood.emoji}</span>
            <span className="text-xs text-gray-400">{mood.label}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
