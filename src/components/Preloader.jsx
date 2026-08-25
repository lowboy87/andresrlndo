import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Code2 } from 'lucide-react';

export const Preloader = ({ onFinish }) => {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('Memuat sistem...');

  useEffect(() => {
    // Progress counter animation
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        // Organic increment
        const increment = Math.floor(Math.random() * 8) + 4;
        return Math.min(prev + increment, 100);
      });
    }, 60);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress < 30) {
      setStatusText('Memuat Konfigurasi & Profil...');
    } else if (progress < 65) {
      setStatusText('Menyiapkan Portofolio Proyek & GIS...');
    } else if (progress < 95) {
      setStatusText('Menginisialisasi Antarmuka...');
    } else {
      setStatusText('Selamat Datang!');
      const timeout = setTimeout(() => {
        if (onFinish) onFinish();
      }, 500);
      return () => clearTimeout(timeout);
    }
  }, [progress, onFinish]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ 
        opacity: 0, 
        y: -30,
        transition: { duration: 0.7, ease: [0.65, 0, 0.35, 1] } 
      }}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-slate-950 text-white overflow-hidden select-none"
    >
      {/* Background Subtle Ambient Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-500/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-indigo-500/15 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center max-w-sm px-6 text-center">
        
        {/* Animated Brand Logo Icon with Orbital Glow */}
        <div className="relative mb-8">
          {/* Pulsing Outer Glow Ring */}
          <motion.div
            animate={{ 
              scale: [1, 1.15, 1],
              opacity: [0.3, 0.7, 0.3]
            }}
            transition={{ 
              duration: 2.5, 
              repeat: Infinity,
              ease: "easeInOut" 
            }}
            className="absolute -inset-3 rounded-2xl bg-gradient-to-r from-brand-500 to-indigo-500 blur-md opacity-50"
          />

          {/* Rotating Dashed Border */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ 
              duration: 8, 
              repeat: Infinity, 
              ease: "linear" 
            }}
            className="absolute -inset-2 rounded-2xl border border-dashed border-brand-400/40"
          />

          {/* Logo Center Box */}
          <div className="relative w-20 h-20 rounded-2xl bg-slate-900 border border-white/10 shadow-2xl flex items-center justify-center backdrop-blur-xl p-3">
            <img
              src="/favicon.ico"
              alt="Andre Sarlindo Logo"
              className="w-12 h-12 object-contain drop-shadow-md"
            />
          </div>
        </div>

        {/* Developer Moniker */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-2 mb-6"
        >
          <h2 className="text-lg sm:text-xl font-normal tracking-wider text-white flex items-center justify-center">
            <span>𝑀𝓎𝓅𝑜𝓇𝓉𝒻𝑜𝓁𝒾𝑜</span>
          </h2>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/80 border border-white/10 text-[11px] font-mono text-brand-300">
            <Code2 className="w-3.5 h-3.5" />
            <span>Fullstack Web Developer</span>
          </div>
        </motion.div>

        {/* Progress Bar Container */}
        <div className="w-64 sm:w-72 space-y-3">
          <div className="w-full h-2 rounded-full bg-slate-900 border border-white/10 overflow-hidden p-[1px]">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-brand-500 via-indigo-500 to-cyan-400 shadow-[0_0_12px_rgba(59,130,246,0.6)]"
              style={{ width: `${progress}%` }}
              transition={{ ease: "easeOut", duration: 0.1 }}
            />
          </div>

          {/* Status Text & Progress Percentage */}
          <div className="flex items-center justify-between text-xs font-mono text-slate-400">
            <span className="truncate pr-2">{statusText}</span>
            <span className="font-bold text-brand-400">{progress}%</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
