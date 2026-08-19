import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Palette, Check, X, Sparkles } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const ThemeSwitcher = () => {
  const { accent, changeAccent, themes } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Popover Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 15 }}
            transition={{ duration: 0.2 }}
            className="mb-3 p-4 rounded-3xl glass-nav border border-slate-200 dark:border-white/10 shadow-2xl w-64 text-slate-800 dark:text-slate-200"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-white/10">
              <div className="flex items-center gap-2">
                <Palette className="w-4 h-4 text-brand-500" style={{ color: 'var(--primary-color)' }} />
                <h4 className="text-xs font-bold uppercase tracking-wider">Pilih Warna Tema</h4>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                aria-label="Tutup Palet Warna"
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2 mb-3">
              Pilih palet warna yang paling cocok dengan selera Anda:
            </p>

            <div className="space-y-1.5">
              {themes.map((t) => {
                const isSelected = accent === t.id;
                return (
                  <button
                    key={t.id}
                    onClick={() => {
                      changeAccent(t.id);
                    }}
                    className={`w-full flex items-center justify-between p-2 rounded-xl text-xs font-medium transition-all ${
                      isSelected
                        ? 'bg-slate-200/80 dark:bg-slate-800 font-bold shadow-sm'
                        : 'hover:bg-slate-100 dark:hover:bg-slate-800/50 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="w-4 h-4 rounded-full shadow-sm flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: t.color }}
                      >
                        {isSelected && <Check className="w-2.5 h-2.5 text-white" />}
                      </span>
                      <span>{t.label}</span>
                    </div>
                    {isSelected && (
                      <span className="text-[10px] text-slate-400 font-semibold">Aktif</span>
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Trigger Button */}
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Ganti Warna Tema"
        className="flex items-center gap-2 px-4 py-3 rounded-full btn-theme-primary shadow-xl font-bold text-xs sm:text-sm cursor-pointer group"
      >
        <Palette className="w-4 h-4 group-hover:rotate-45 transition-transform" />
        <span className="hidden sm:inline">Ganti Warna</span>
      </motion.button>
    </div>
  );
};
