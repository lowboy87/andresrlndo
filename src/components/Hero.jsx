import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  Send, 
  Github, 
  Linkedin, 
  Mail, 
  MessageCircle, 
  Sparkles, 
  Terminal, 
  Layers, 
  Code,
  Brain,
  BarChart3,
  Globe,
  CheckCircle2,
  FileDown
} from 'lucide-react';

import { profileData } from '../data/profile';
import { useLanguage } from '../context/LanguageContext';

export const Hero = () => {
  const { t, lang } = useLanguage();
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const typingTitles = t.hero.typingTitles;

  useEffect(() => {
    setTitleIndex(0);
    setDisplayedText('');
    setIsDeleting(false);
  }, [lang]);

  useEffect(() => {
    const currentTitle = typingTitles[titleIndex] || typingTitles[0];
    let timeout;

    if (!isDeleting && displayedText.length < currentTitle.length) {
      timeout = setTimeout(() => {
        setDisplayedText(currentTitle.slice(0, displayedText.length + 1));
      }, 70);
    } else if (!isDeleting && displayedText.length === currentTitle.length) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 2000);
    } else if (isDeleting && displayedText.length > 0) {
      timeout = setTimeout(() => {
        setDisplayedText(currentTitle.slice(0, displayedText.length - 1));
      }, 35);
    } else if (isDeleting && displayedText.length === 0) {
      setIsDeleting(false);
      setTitleIndex((prev) => (prev + 1) % typingTitles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, titleIndex, typingTitles]);

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden bg-grid-pattern">
      {/* Dynamic Background Ambient Glow Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-teal-500/15 dark:bg-teal-500/20 rounded-full blur-[120px] pointer-events-none -z-10 animate-pulse-slow" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-500/15 dark:bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none -z-10" />
      <div className="absolute top-40 left-10 w-72 h-72 bg-emerald-500/15 dark:bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Availability Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 dark:bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-semibold tracking-wide uppercase shadow-sm mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              {t.hero.badge}
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]"
            >
              {t.hero.greeting}{' '}
              <span className="text-gradient inline-block">
                {profileData.name}
              </span>
            </motion.h1>

            {/* Sub-heading with Typewriter Animation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-4 min-h-[36px] sm:min-h-[40px] flex items-center"
            >
              <h2 className="text-xl sm:text-2xl font-semibold text-slate-700 dark:text-slate-200">
                <span className="text-gradient font-extrabold">
                  {displayedText}
                </span>
                <span
                  className="inline-block w-[3px] h-6 sm:h-7 ml-1.5 align-middle animate-pulse rounded-full"
                  style={{ backgroundColor: 'var(--primary-color)' }}
                />
              </h2>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed"
            >
              {t.hero.description}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-8 flex flex-wrap gap-3.5 w-full sm:w-auto"
            >
              <a
                href={profileData.contact.cvUrl}
                download="CV-ANDRE SARLINDO.pdf"
                target="_blank"
                rel="noreferrer"
                className="group px-6 py-3.5 rounded-xl font-semibold btn-theme-primary flex items-center justify-center gap-2"
              >
                <FileDown className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
                <span>{t.hero.downloadCv}</span>
              </a>

              <a
                href="#projects"
                className="px-6 py-3.5 rounded-xl font-semibold text-slate-800 dark:text-slate-200 bg-white/80 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-750 border border-slate-200 dark:border-slate-700/80 shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 flex items-center justify-center gap-2"
              >
                <span>{t.hero.viewProjects}</span>
                <ArrowRight className="w-4 h-4 text-brand-500" />
              </a>

              <a
                href="#contact"
                className="px-5 py-3.5 rounded-xl font-semibold text-slate-700 dark:text-slate-300 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-brand-500/5 transition-all duration-200 flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>{t.hero.contactBtn}</span>
              </a>
            </motion.div>

            {/* Social Icons & Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-10 pt-8 border-t border-slate-200 dark:border-slate-800/80 flex flex-wrap items-center gap-6"
            >
              <span className="text-xs font-semibold tracking-wider text-slate-500 dark:text-slate-400 uppercase">
                Connect With Me:
              </span>
              <div className="flex items-center gap-3">
                <a
                  href={profileData.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub Profile"
                  className="p-2.5 rounded-xl text-slate-600 dark:text-slate-300 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/90 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 hover:text-brand-500 dark:hover:text-brand-400 hover:scale-110 transition-all duration-200"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href={profileData.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn Profile"
                  className="p-2.5 rounded-xl text-slate-600 dark:text-slate-300 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/90 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 hover:text-brand-500 dark:hover:text-brand-400 hover:scale-110 transition-all duration-200"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href={profileData.socials.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp Chat"
                  className="p-2.5 rounded-xl text-slate-600 dark:text-slate-300 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/90 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 hover:text-emerald-500 hover:scale-110 transition-all duration-200"
                >
                  <MessageCircle className="w-5 h-5" />
                </a>
                <a
                  href={profileData.socials.email}
                  aria-label="Send Email"
                  className="p-2.5 rounded-xl text-slate-600 dark:text-slate-300 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/90 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 hover:text-brand-500 hover:scale-110 transition-all duration-200"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Developer Code & Showcase Card */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="relative mx-auto max-w-lg lg:max-w-none"
            >
              {/* Card Container with Glassmorphism & Shadow */}
              <div className="relative rounded-2xl glass-card overflow-hidden shadow-2xl shadow-brand-500/10 border border-slate-200 dark:border-white/10">
                {/* Code Window Header */}
                <div className="flex items-center justify-between px-4 py-3 bg-slate-200/70 dark:bg-slate-800/80 border-b border-slate-300/60 dark:border-white/5">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-rose-500/90"></div>
                    <div className="w-3 h-3 rounded-full bg-amber-500/90"></div>
                    <div className="w-3 h-3 rounded-full bg-emerald-500/90"></div>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-slate-500 dark:text-slate-400">
                    <Terminal className="w-3.5 h-3.5 text-brand-500" />
                    <span>DeveloperProfile.js</span>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-brand-500/10 text-brand-500 dark:text-brand-400 font-semibold">
                    UTF-8
                  </span>
                </div>

                {/* Code Body */}
                <div className="p-5 sm:p-6 font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto text-slate-800 dark:text-slate-200 bg-white/40 dark:bg-[#0c1220]/70">
                  <div className="flex gap-2">
                    <span className="text-slate-400 select-none">01</span>
                    <p>
                      <span className="text-purple-600 dark:text-purple-400 font-semibold">const</span>{' '}
                      <span className="text-blue-600 dark:text-blue-400">developer</span> = &#123;
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-slate-400 select-none">02</span>
                    <p className="pl-4">
                      <span className="text-slate-600 dark:text-slate-400">name:</span>{' '}
                      <span className="text-emerald-600 dark:text-emerald-400">'{profileData.name}'</span>,
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-slate-400 select-none">03</span>
                    <p className="pl-4">
                      <span className="text-slate-600 dark:text-slate-400">education:</span> &#123;
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-slate-400 select-none">04</span>
                    <p className="pl-8">
                      <span className="text-slate-600 dark:text-slate-400">degree:</span>{' '}
                      <span className="text-emerald-600 dark:text-emerald-400">'S1 Teknik Informatika'</span>,
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-slate-400 select-none">05</span>
                    <p className="pl-8">
                      <span className="text-slate-600 dark:text-slate-400">university:</span>{' '}
                      <span className="text-emerald-600 dark:text-emerald-400">'USTI'</span>,
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-slate-400 select-none">06</span>
                    <p className="pl-8">
                      <span className="text-slate-600 dark:text-slate-400">gpa:</span>{' '}
                      <span className="text-amber-600 dark:text-amber-400 font-bold">{profileData.education.gpa.split(' ')[0]}</span>
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-slate-400 select-none">07</span>
                    <p className="pl-4">&#125;,</p>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-slate-400 select-none">08</span>
                    <p className="pl-4">
                      <span className="text-slate-600 dark:text-slate-400">coreStack:</span> [
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-slate-400 select-none">09</span>
                    <p className="pl-8 text-cyan-600 dark:text-cyan-400">
                      'Laravel', 'PHP', 'React', 'Next.js', 'MySQL', 'REST API', 'GIS'
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-slate-400 select-none">10</span>
                    <p className="pl-4">],</p>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-slate-400 select-none">11</span>
                    <p className="pl-4">
                      <span className="text-slate-600 dark:text-slate-400">readyToWork:</span>{' '}
                      <span className="text-indigo-600 dark:text-indigo-400 font-bold">true</span>
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-slate-400 select-none">12</span>
                    <p>&#125;;</p>
                  </div>
                </div>

                {/* Card Footer Features */}
                <div className="p-4 bg-slate-100/80 dark:bg-slate-900/80 border-t border-slate-200 dark:border-white/5 grid grid-cols-2 gap-3 text-xs">
                  <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    <span>Clean Code & Modular</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    <span>Responsive UI / UX</span>
                  </div>
                </div>
              </div>

              {/* Floating Badge 1: Web Architecture (Bottom-Left) */}
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden sm:flex absolute -bottom-7 -left-8 items-center gap-3 p-3 rounded-xl glass-card shadow-xl border border-slate-200 dark:border-white/10 z-20"
              >
                <div className="p-2 rounded-lg bg-brand-500/15 text-brand-500">
                  <Layers className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">{t.hero.webArch}</p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">{t.hero.webArchSub}</p>
                </div>
              </motion.div>

              {/* Floating Badge 2: React + Laravel (Top-Right) */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden sm:flex absolute -top-7 -right-6 items-center gap-3 p-3 rounded-xl glass-card shadow-xl border border-slate-200 dark:border-white/10 z-20"
              >
                <div className="p-2 rounded-lg bg-cyan-500/15 text-cyan-500">
                  <Code className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">{t.hero.reactLaravel}</p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">{t.hero.reactLaravelSub}</p>
                </div>
              </motion.div>

              {/* Floating Badge 3: Machine Learning (Top-Left) */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="hidden sm:flex absolute -top-7 -left-6 items-center gap-3 p-3 rounded-xl glass-card shadow-xl border border-slate-200 dark:border-white/10 z-20"
              >
                <div className="p-2 rounded-lg bg-purple-500/15 text-purple-500">
                  <Brain className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">{t.hero.machineLearning}</p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">{t.hero.machineLearningSub}</p>
                </div>
              </motion.div>

              {/* Floating Badge 4: Data Science (Bottom-Right) */}
              <motion.div
                animate={{ y: [0, 7, 0] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="hidden sm:flex absolute -bottom-7 -right-8 items-center gap-3 p-3 rounded-xl glass-card shadow-xl border border-slate-200 dark:border-white/10 z-20"
              >
                <div className="p-2 rounded-lg bg-amber-500/15 text-amber-500">
                  <BarChart3 className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">{t.hero.dataScience}</p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">{t.hero.dataScienceSub}</p>
                </div>
              </motion.div>

              {/* Floating Badge 5: GIS & Spatial Web (Right Center) */}
              <motion.div
                animate={{ x: [0, 5, 0], y: [0, -4, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
                className="hidden md:flex absolute top-1/2 -right-12 -translate-y-1/2 items-center gap-3 p-3 rounded-xl glass-card shadow-xl border border-slate-200 dark:border-white/10 z-20"
              >
                <div className="p-2 rounded-lg bg-emerald-500/15 text-emerald-500">
                  <Globe className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">{t.hero.gisSpatial}</p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">{t.hero.gisSpatialSub}</p>
                </div>
              </motion.div>

            </motion.div>

            {/* Mobile Responsive Badges Deck (Visible on mobile screens < 640px) */}
            <div className="flex sm:hidden flex-wrap items-center justify-center gap-2.5 mt-5">
              <div className="flex items-center gap-2 p-2 px-3 rounded-xl glass-card border border-slate-200 dark:border-white/10 shadow-sm">
                <div className="p-1.5 rounded-lg bg-purple-500/15 text-purple-500">
                  <Brain className="w-3.5 h-3.5" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-slate-900 dark:text-white leading-tight">{t.hero.machineLearning}</p>
                  <p className="text-[9px] text-slate-500 dark:text-slate-400 leading-tight">{t.hero.machineLearningSub}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 p-2 px-3 rounded-xl glass-card border border-slate-200 dark:border-white/10 shadow-sm">
                <div className="p-1.5 rounded-lg bg-cyan-500/15 text-cyan-500">
                  <Code className="w-3.5 h-3.5" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-slate-900 dark:text-white leading-tight">{t.hero.reactLaravel}</p>
                  <p className="text-[9px] text-slate-500 dark:text-slate-400 leading-tight">{t.hero.reactLaravelSub}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 p-2 px-3 rounded-xl glass-card border border-slate-200 dark:border-white/10 shadow-sm">
                <div className="p-1.5 rounded-lg bg-brand-500/15 text-brand-500">
                  <Layers className="w-3.5 h-3.5" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-slate-900 dark:text-white leading-tight">{t.hero.webArch}</p>
                  <p className="text-[9px] text-slate-500 dark:text-slate-400 leading-tight">{t.hero.webArchSub}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 p-2 px-3 rounded-xl glass-card border border-slate-200 dark:border-white/10 shadow-sm">
                <div className="p-1.5 rounded-lg bg-amber-500/15 text-amber-500">
                  <BarChart3 className="w-3.5 h-3.5" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-slate-900 dark:text-white leading-tight">{t.hero.dataScience}</p>
                  <p className="text-[9px] text-slate-500 dark:text-slate-400 leading-tight">{t.hero.dataScienceSub}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 p-2 px-3 rounded-xl glass-card border border-slate-200 dark:border-white/10 shadow-sm">
                <div className="p-1.5 rounded-lg bg-emerald-500/15 text-emerald-500">
                  <Globe className="w-3.5 h-3.5" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-slate-900 dark:text-white leading-tight">{t.hero.gisSpatial}</p>
                  <p className="text-[9px] text-slate-500 dark:text-slate-400 leading-tight">{t.hero.gisSpatialSub}</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};


