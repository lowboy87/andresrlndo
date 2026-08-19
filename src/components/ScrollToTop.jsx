import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const ScrollToTop = () => {
  const { t } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      
      setScrollProgress(progress);
      setIsVisible(scrollTop > 350);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-6 left-6 z-40"
        >
          <motion.button
            whileHover={{ scale: 1.08, y: -2 }}
            whileTap={{ scale: 0.92 }}
            onClick={scrollToTop}
            aria-label={t.misc.backToTop}
            className="group relative flex items-center gap-2.5 px-3.5 py-2.5 rounded-full glass-card border border-slate-200/90 dark:border-white/10 shadow-xl hover:shadow-2xl text-slate-800 dark:text-white transition-all cursor-pointer"
          >
            {/* Circular Progress Ring with Arrow */}
            <div className="relative w-7 h-7 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-slate-200 dark:text-slate-750 stroke-current"
                  strokeWidth="3.5"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="stroke-current transition-all duration-100"
                  strokeWidth="3.5"
                  strokeDasharray={`${scrollProgress}, 100`}
                  strokeLinecap="round"
                  fill="none"
                  style={{ color: 'var(--primary-color)' }}
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <ArrowUp 
                className="w-3.5 h-3.5 absolute group-hover:-translate-y-0.5 transition-transform" 
                style={{ color: 'var(--primary-color)' }}
              />
            </div>

            {/* Label Text for clarity */}
            <span className="text-xs font-bold tracking-tight pr-1 hidden sm:inline">
              {t.misc.backToTop}
            </span>
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
