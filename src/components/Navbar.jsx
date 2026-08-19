import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { 
  Moon, Sun, Menu, X, Code2, Sparkles, FileDown, 
  Home, User, Cpu, Briefcase, Layers, Award, Send, 
  ChevronRight, Github, Linkedin, MessageCircle, Mail,
  Globe
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { profileData } from '../data/profile';

export const Navbar = () => {
  const { isDark, toggleTheme, accent, changeAccent, themes } = useTheme();
  const { lang, setLang, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: t.nav.home, href: '#home', icon: Home, desc: lang === 'id' ? 'Beranda & Intro' : 'Home & Intro' },
    { label: t.nav.about, href: '#about', icon: User, desc: lang === 'id' ? 'Profil & Pendidikan' : 'Profile & Degree' },
    { label: t.nav.skills, href: '#skills', icon: Cpu, desc: lang === 'id' ? 'Keahlian & Tech Stack' : 'Skills & Tech Stack' },
    { label: t.nav.experience, href: '#experience', icon: Briefcase, desc: lang === 'id' ? 'Riwayat Pekerjaan' : 'Work History' },
    { label: t.nav.projects, href: '#projects', icon: Layers, desc: lang === 'id' ? 'Koleksi Portofolio' : 'Portfolio Works' },
    { label: t.nav.credentials, href: '#credentials', icon: Award, desc: lang === 'id' ? 'Sertifikasi & Lisensi' : 'Licenses & Orgs' },
    { label: t.nav.services, href: '#services', icon: Sparkles, desc: lang === 'id' ? 'Layanan Digital' : 'Digital Services' },
    { label: t.nav.contact, href: '#contact', icon: Send, desc: lang === 'id' ? 'Hubungi Saya' : 'Get in Touch' },
  ];

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Track active section
      const sections = navItems.map(item => item.href.substring(1));
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const sectionEl = document.getElementById(sections[i]);
        if (sectionEl && sectionEl.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scroll to section with navbar offset for mobile
  const handleNavClick = (e, href) => {
    if (e && e.preventDefault) {
      e.preventDefault();
    }
    setMobileMenuOpen(false);

    setTimeout(() => {
      const targetId = href.replace('#', '');
      const element = document.getElementById(targetId);
      if (element) {
        const navHeight = 70;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - navHeight;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });

        if (window.history.pushState) {
          window.history.pushState(null, '', href);
        }
      }
    }, 150);
  };

  return (
    <>
      {/* Top Reading Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] z-[60] origin-left pointer-events-none"
        style={{
          scaleX,
          background: 'linear-gradient(to right, var(--gradient-from), var(--gradient-via), var(--gradient-to))',
          boxShadow: '0 0 10px var(--primary-glow)'
        }}
      />

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'glass-nav shadow-lg shadow-black/5 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            
            {/* Brand Logo */}
            <a
              href="#home"
              className="flex items-center gap-3 group focus:outline-none flex-shrink-0"
              aria-label="Andre Sarlindo Home"
            >
              <div className="w-10 h-10 min-w-[40px] min-h-[40px] rounded-xl overflow-hidden shadow-md group-hover:scale-105 transition-transform duration-300 flex-shrink-0 flex items-center justify-center bg-white/80 dark:bg-slate-800/80 border border-slate-200 dark:border-white/10 p-1">
                <img 
                  src="/favicon.ico" 
                  alt="Andre Sarlindo Logo" 
                  className="w-full h-full object-contain rounded-lg"
                  onError={(e) => {
                    // Fallback in case icon fails to load
                    e.target.style.display = 'none';
                  }}
                />
              </div>
              <div className="flex flex-col justify-center whitespace-nowrap">
                <span className="font-heading font-bold text-base sm:text-lg tracking-tight whitespace-nowrap text-slate-900 dark:text-white group-hover:text-brand-500 transition-colors leading-tight">
                  {profileData.name}
                </span>
                <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 whitespace-nowrap flex items-center gap-1.5 leading-tight mt-0.5">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse flex-shrink-0"></span>
                  <span>Web Developer</span>
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 px-2.5 py-1 rounded-full bg-slate-200/60 dark:bg-slate-800/60 backdrop-blur-md border border-slate-300/40 dark:border-white/5 shadow-inner flex-shrink-0">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.substring(1);
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    className={`relative px-3 py-1.5 text-xs xl:text-sm font-medium rounded-full transition-all duration-200 whitespace-nowrap ${
                      isActive
                        ? 'text-white'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeNavIndicator"
                        className="absolute inset-0 rounded-full btn-theme-primary shadow-sm"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </a>
                );
              })}
            </nav>

            {/* Right Action: Language, Palette dots, Theme Toggle & Contact Button */}
            <div className="hidden md:flex items-center gap-2 flex-shrink-0">
              {/* Language Switcher Button */}
              <div className="flex items-center p-0.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 text-xs font-bold">
                <button
                  onClick={() => setLang('id')}
                  aria-label="Bahasa Indonesia"
                  className={`px-2 py-1 rounded-lg transition-all ${
                    lang === 'id'
                      ? 'btn-theme-primary text-white shadow-xs'
                      : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  ID
                </button>
                <button
                  onClick={() => setLang('en')}
                  aria-label="English"
                  className={`px-2 py-1 rounded-lg transition-all ${
                    lang === 'en'
                      ? 'btn-theme-primary text-white shadow-xs'
                      : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  EN
                </button>
              </div>

              {/* Quick Color Palette Selector */}
              <div className="flex items-center gap-1.5 px-2 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60">
                {themes.map((t) => {
                  const isSelected = accent === t.id;
                  return (
                    <button
                      key={t.id}
                      onClick={() => changeAccent(t.id)}
                      title={`Ubah ke tema ${t.label}`}
                      aria-label={`Pilih warna ${t.label}`}
                      className={`w-3.5 h-3.5 rounded-full transition-all duration-200 ${
                        isSelected
                          ? 'scale-125 ring-2 ring-white dark:ring-slate-900 shadow-sm'
                          : 'opacity-70 hover:opacity-100 hover:scale-110'
                      }`}
                      style={{ backgroundColor: t.color }}
                    />
                  );
                })}
              </div>

              <button
                onClick={toggleTheme}
                aria-label={isDark ? "Ganti ke Light Mode" : "Ganti ke Dark Mode"}
                className="p-2 rounded-xl text-slate-600 dark:text-slate-300 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/80 dark:hover:bg-slate-750 border border-slate-200 dark:border-slate-700/60 transition-all duration-200 focus:outline-none focus:ring-2"
                style={{ outlineColor: 'var(--primary-color)' }}
              >
                {isDark ? (
                  <Sun className="w-4 h-4 text-amber-400 hover:rotate-90 transition-transform duration-300" />
                ) : (
                  <Moon className="w-4 h-4 text-slate-700 hover:-rotate-12 transition-transform duration-300" />
                )}
              </button>

              <a
                href={profileData.contact.cvUrl}
                download="CV-ANDRE SARLINDO.pdf"
                target="_blank"
                rel="noreferrer"
                className="hidden xl:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-750 border border-slate-200 dark:border-slate-700 transition-all duration-200 flex-shrink-0"
              >
                <FileDown className="w-3.5 h-3.5" style={{ color: 'var(--primary-color)' }} />
                <span>{t.nav.cv}</span>
              </a>

              <a
                href="#contact"
                className="px-3.5 py-1.5 rounded-xl text-xs xl:text-sm font-semibold btn-theme-primary flex items-center gap-1.5 flex-shrink-0 whitespace-nowrap"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{t.nav.hireMe}</span>
              </a>
            </div>

            {/* Mobile Actions: Language, Theme Toggle & Hamburger */}
            <div className="flex items-center gap-1.5 lg:hidden">
              <div className="flex items-center p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px] font-bold">
                <button
                  onClick={() => setLang(lang === 'id' ? 'en' : 'id')}
                  aria-label="Ganti Bahasa"
                  className="px-2 py-1 rounded btn-theme-primary text-white"
                >
                  {lang.toUpperCase()}
                </button>
              </div>

              <button
                onClick={toggleTheme}
                aria-label="Toggle Theme"
                className="p-2 rounded-xl text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 active:scale-95 transition-transform"
              >
                {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
              </button>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle Menu"
                className={`p-2 rounded-xl border transition-all active:scale-95 ${
                  mobileMenuOpen
                    ? 'btn-theme-primary text-white border-transparent shadow-md'
                    : 'text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                }`}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer Navigation (Simple, Clean & Modern Minimalist) */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="lg:hidden glass-nav border-b border-slate-200/80 dark:border-white/10 px-5 pt-3 pb-6 shadow-2xl"
            >
              {/* Language Switcher Row in Mobile Menu */}
              <div className="flex items-center justify-between py-2 mb-1.5 border-b border-slate-200/60 dark:border-white/5">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Bahasa / Language</span>
                <div className="flex items-center gap-1 p-0.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 text-xs font-bold">
                  <button
                    onClick={() => setLang('id')}
                    className={`px-2.5 py-1 rounded-lg transition-all ${
                      lang === 'id' ? 'btn-theme-primary text-white shadow-xs' : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    🇮🇩 ID
                  </button>
                  <button
                    onClick={() => setLang('en')}
                    className={`px-2.5 py-1 rounded-lg transition-all ${
                      lang === 'en' ? 'btn-theme-primary text-white shadow-xs' : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    🇬🇧 EN
                  </button>
                </div>
              </div>

              {/* Color Accent Mini Row */}
              <div className="flex items-center justify-between py-2 mb-2 border-b border-slate-200/60 dark:border-white/5">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{t.nav.themeColor}</span>
                <div className="flex items-center gap-2">
                  {themes.map((t) => {
                    const isSelected = accent === t.id;
                    return (
                      <button
                        key={t.id}
                        onClick={() => changeAccent(t.id)}
                        aria-label={`Pilih warna ${t.label}`}
                        className={`w-5 h-5 rounded-full transition-all duration-200 ${
                          isSelected
                            ? 'scale-125 ring-2 ring-white dark:ring-slate-900 shadow-md ring-offset-2 ring-offset-slate-900'
                            : 'opacity-60 hover:opacity-100 hover:scale-110'
                        }`}
                        style={{ backgroundColor: t.color }}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Clean Nav Links List */}
              <div className="py-1 space-y-0.5">
                {navItems.map((item, idx) => {
                  const isActive = activeSection === item.href.substring(1);
                  const Icon = item.icon;
                  return (
                    <motion.a
                      key={item.label}
                      href={item.href}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.2, delay: idx * 0.02 }}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl transition-all text-sm font-semibold cursor-pointer ${
                        isActive
                          ? 'text-white btn-theme-primary shadow-sm'
                          : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400 dark:text-slate-500'}`} />
                        <span>{item.label}</span>
                      </div>
                      <ChevronRight className={`w-4 h-4 transition-transform ${
                        isActive ? 'text-white' : 'text-slate-400 opacity-60'
                      }`} />
                    </motion.a>
                  );
                })}
              </div>

              {/* Bottom Quick Action CTAs */}
              <div className="pt-3 mt-2 border-t border-slate-200/60 dark:border-white/5 space-y-2.5">
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={profileData.contact.cvUrl}
                    download="CV-ANDRE SARLINDO.pdf"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-bold text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-all"
                  >
                    <FileDown className="w-3.5 h-3.5" style={{ color: 'var(--primary-color)' }} />
                    <span>Unduh CV</span>
                  </a>

                  <a
                    href="#contact"
                    onClick={(e) => handleNavClick(e, '#contact')}
                    className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold btn-theme-primary shadow-md transition-all cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Hire Me</span>
                  </a>
                </div>

                {/* Minimalist Social Media Row */}
                <div className="flex items-center justify-center gap-3 pt-1">
                  <a
                    href={profileData.socials.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 transition-all"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  <a
                    href={profileData.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 transition-all"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a
                    href={profileData.socials.whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="WhatsApp"
                    className="p-2 rounded-lg text-slate-500 hover:text-emerald-500 dark:text-slate-400 dark:hover:text-emerald-400 hover:bg-slate-100 dark:hover:bg-white/5 transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </a>
                  <a
                    href={profileData.socials.email}
                    aria-label="Email"
                    className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 transition-all"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                </div>
              </div>

            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};

