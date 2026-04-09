import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { NAV_TABS } from '../../lib/constants';

interface BottomNavProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export default function BottomNav({ currentPage, onPageChange }: BottomNavProps) {
  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed bottom-0 left-0 right-0 glass border-t border-white/[0.06] px-4 py-3"
    >
      <div className="max-w-md mx-auto flex justify-around items-center">
        {NAV_TABS.map((tab) => {
          const Icon = (LucideIcons as any)[tab.icon];
          const isActive = currentPage === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => onPageChange(tab.id)}
              className={`
                flex flex-col items-center justify-center py-2 px-3 rounded-lg
                transition-all duration-200
                ${
                  isActive
                    ? 'text-cyan-400 bg-cyan-400/10'
                    : 'text-gray-400 hover:text-gray-300 hover:bg-white/[0.05]'
                }
              `}
            >
              <Icon size={24} />
              <span className="text-xs mt-1 font-medium">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </motion.div>
  );
}
