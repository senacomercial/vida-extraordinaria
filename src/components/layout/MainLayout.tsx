import React from 'react';
import { motion } from 'framer-motion';
import BottomNav from './BottomNav';
import FloatingActionButton from './FloatingActionButton';
import { useAppStore } from '../../services/store';

interface MainLayoutProps {
  children: React.ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  const currentPage = useAppStore((state) => state.currentPage);
  const setCurrentPage = useAppStore((state) => state.setCurrentPage);

  return (
    <div className="h-screen w-screen bg-dark-950 flex flex-col overflow-hidden">
      {/* Main content area */}
      <div className="flex-1 overflow-y-auto pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="h-full"
        >
          {children}
        </motion.div>
      </div>

      {/* Bottom Navigation Bar */}
      <BottomNav currentPage={currentPage} onPageChange={setCurrentPage} />

      {/* Floating Action Button */}
      <FloatingActionButton />

      {/* Safe area for notch/gesture bar (iOS) */}
      <div className="h-safe-bottom" />
    </div>
  );
}
