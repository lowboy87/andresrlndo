import React from 'react';
import { motion } from 'framer-motion';
import { 
  GraduationCap, 
  Briefcase, 
  FolderKanban, 
  CheckCircle2, 
  Award, 
  Sparkles,
  Download,
  MapPin,
  Building2,
  Calendar,
  BookOpen,
  FileDown,
  ShieldCheck,
  Smartphone
} from 'lucide-react';
import { profileData } from '../data/profile';

export const About = () => {
  const cards = [
    {
      icon: GraduationCap,
      title: "Pendidikan & Kualifikasi",
      main: "Informatics Engineering Graduate",
      sub: "Konsentrasi Mobile Software Developer (USTI)",
      detail: `IPK: ${profileData.education.gpa}`,
      accent: "from-blue-500/20 to-indigo-500/20",
      textColor: "text-blue-500 dark:text-blue-400"
    },
    {
      icon: Briefcase,
      title: "Pengalaman & Magang",
      main: "Instansi & Klien Bisnis",
      sub: "Biro Perekonomian Setda Prov Riau, Dinas PUPR, Disdik, Diskominfo",
      detail: "Fullstack Web & IT Support",
      accent: "from-emerald-500/20 to-teal-500/20",
      textColor: "text-emerald-500 dark:text-emerald-400"
    },
    {
      icon: FolderKanban,
      title: "Fokus Portofolio",
      main: "Sistem Informasi & GIS",
      sub: "Aplikasi Pemerintah, GIS Kesehatan, POS PWA, & E-Commerce",
      detail: "18+ Sistem Terimplementasi",
      accent: "from-purple-500/20 to-pink-500/20",
      textColor: "text-purple-500 dark:text-purple-400"
    },
    {
      icon: CheckCircle2,
      title: "Status Ketersediaan",
      main: "Open to Work",
      sub: "Siap Berkontribusi Segera",
      detail: "Full-Time / Remote / On-Site",
      accent: "from-amber-500/20 to-orange-500/20",
      textColor: "text-amber-500 dark:text-amber-400"
    }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 -left-48 w-96 h-96 bg-brand-500/10 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 dark:bg-brand-500/20 text-brand-600 dark:text-brand-400 text-xs font-semibold uppercase tracking-wider mb-4 border border-brand-500/20"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>About Me</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight"
          >
            Mengenal Lebih Dekat <span className="text-gradient">Andre Sarlindo</span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mt-3 flex justify-center"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-white/10 text-xs font-semibold text-slate-700 dark:text-slate-300 shadow-xs">
              <Smartphone className="w-3.5 h-3.5" style={{ color: 'var(--primary-color)' }} />
              <span>Mobile Software Developer Concentration & Informatics Engineering Graduate</span>
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed"
          >
            {profileData.shortBio}
          </motion.p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {cards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6, transition: { duration: 0.25, ease: [0.16, 1, 0.3, 1] } }}
                className="group relative p-6 rounded-3xl glass-card transition-all duration-300 border hover:border-brand-500/40 dark:hover:border-white/20 shadow-md hover:shadow-xl flex flex-col justify-between"
              >
                <div>
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.accent} flex items-center justify-center ${card.textColor} mb-5 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    {card.title}
                  </span>
                  <h3 className="mt-1 text-base font-bold text-slate-900 dark:text-white leading-snug">
                    {card.main}
                  </h3>
                  <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {card.sub}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-200/80 dark:border-white/5">
                  <span className={`text-xs font-semibold ${card.textColor}`}>
                    {card.detail}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Narrative Biography & Profile Detail */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="p-8 sm:p-10 rounded-3xl glass-card border border-slate-200 dark:border-white/10 shadow-xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                Dedikasi untuk Solusi Web & Sistem Berkualitas
              </h3>
              
              {profileData.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx} className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
                  {paragraph}
                </p>
              ))}

              {/* Thesis Box */}
              <div className="mt-4 p-4 rounded-2xl bg-slate-100/80 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-brand-500/10 text-brand-500 flex-shrink-0 mt-0.5">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Topik Skripsi / Tugas Akhir:
                    </h4>
                    <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mt-0.5 leading-snug">
                      "{profileData.education.thesis}"
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4 text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400">
                <div className="flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 text-brand-500" />
                  <span>Universitas Sains dan Teknologi Indonesia</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Smartphone className="w-4 h-4 text-brand-500" />
                  <span>Konsentrasi: Mobile Software Developer</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-brand-500" />
                  <span>{profileData.contact.location}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-brand-500" />
                  <span>IPK 3.37 / 4.00 (Sep 2021 – Nov 2025)</span>
                </div>
              </div>
            </div>

            {/* Quick Action Box */}
            <div className="lg:col-span-4 flex flex-col justify-center p-6 rounded-2xl bg-gradient-to-br from-teal-600/10 via-emerald-600/10 to-cyan-500/10 border border-teal-500/20 text-center lg:text-left">
              <span className="text-xs font-semibold uppercase tracking-wider text-teal-600 dark:text-teal-400 mb-1">
                Mari Berkolaborasi
              </span>
              <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                Siap Berkontribusi di Tim Anda
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 mb-5">
                Unduh berkas CV resmi saya untuk informasi kualifikasi lengkap atau hubungi langsung via WhatsApp / Email.
              </p>
              <div className="flex flex-col gap-2.5">
                <a
                  href={profileData.contact.cvUrl}
                  download="CV-ANDRE SARLINDO.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm btn-theme-primary"
                >
                  <FileDown className="w-4 h-4" />
                  <span>Unduh CV (PDF)</span>
                </a>
                <a
                  href="#contact"
                  className="w-full text-center px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm text-slate-800 dark:text-slate-200 bg-white/80 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-300/80 dark:border-slate-700 transition-all"
                >
                  Hubungi Saya
                </a>
              </div>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};
