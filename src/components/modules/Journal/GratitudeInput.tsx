import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

interface GratitudeInputProps {
  gratitudes: string[];
  onChange: (gratitudes: string[]) => void;
}

export default function GratitudeInput({ gratitudes, onChange }: GratitudeInputProps) {
  const handleChange = (index: number, value: string) => {
    const updated = [...gratitudes];
    updated[index] = value;
    onChange(updated);
  };

  return (
    <div className="space-y-4">
      <label className="text-sm font-medium text-gray-300">Sou grato por...</label>
      <div className="space-y-3">
        {[0, 1, 2].map((index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="relative"
          >
            <div className="absolute left-4 top-4 text-cyan-400/50 text-sm font-semibold">
              {index + 1}
            </div>
            <textarea
              value={gratitudes[index] || ''}
              onChange={(e) => handleChange(index, e.target.value)}
              placeholder={`Coisa ${index + 1}...`}
              className="w-full bg-white/5 border border-white/10 rounded-lg p-3 pl-10 text-sm text-gray-100 placeholder-gray-500 focus:border-cyan-400 focus:bg-white/10 transition-all resize-none"
              rows={2}
            />
            {gratitudes[index]?.trim().length > 0 && (
              <Check className="absolute right-3 top-3 w-4 h-4 text-green-400" />
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
