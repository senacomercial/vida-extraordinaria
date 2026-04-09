import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

interface FloatingActionButtonProps {
  onClick?: () => void;
}

export default function FloatingActionButton({ onClick }: FloatingActionButtonProps) {
  return (
    <motion.button
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      onClick={onClick}
      className={`
        fixed bottom-32 left-1/2 -translate-x-1/2 z-40
        w-16 h-16 rounded-full
        bg-gradient-to-br from-cyan-400 to-cyan-500
        shadow-glow hover:shadow-glow
        flex items-center justify-center
        text-dark-950 font-bold
        transition-all duration-300
        active:scale-95
        animate-pulse-glow
      `}
    >
      <div className="flex items-center justify-center">
        <Play size={28} fill="currentColor" />
      </div>
    </motion.button>
  );
}
