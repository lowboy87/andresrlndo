import React from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  Briefcase, 
  Calendar, 
  MapPin, 
  CheckCircle2, 
  FolderGit2, 
  Building, 
  Code2 
} from 'lucide-react';
import { experiences } from '../data/experience';

export const Experience = () => {
  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-brand-500/10 rounded-full blur-[130px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 dark:bg-brand-500/20 text-brand-600 dark:text-brand-400 text-xs font-semibold uppercase tracking-wider mb-4 border border-brand-500/20"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Career Journey</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight"
          >
            Pengalaman <span className="text-gradient">Profesional & Magang</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-base text-slate-600 dark:text-slate-400"
          >
            Rekam jejak pengerjaan proyek nyata, kolaborasi institusi, serta implementasi sistem informasi berbasis web.
          </motion.p>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical central/left spine line */}
          <div className="absolute left-4 md:left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-brand-500 via-indigo-500 to-accent-cyan/30 -translate-x-1/2" />

          <div className="space-y-12">
            {experiences.map((exp, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Central Node Icon */}
                  <div
                    className="absolute left-4 md:left-1/2 -translate-x-1/2 w-9 h-9 rounded-full text-white flex items-center justify-center shadow-lg ring-4 ring-white dark:ring-dark-bg z-20 transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: 'var(--primary-color)', boxShadow: '0 0 15px var(--primary-glow)' }}
                  >
                    <Briefcase className="w-4 h-4" />
                  </div>

                  {/* Spacer for MD screens */}
                  <div className="hidden md:block w-1/2" />

                  {/* Card Content */}
                  <div className={`pl-12 md:pl-0 w-full md:w-1/2 ${isEven ? 'md:pr-10' : 'md:pl-10'}`}>
                    <motion.div
                      whileHover={{ y: -5 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="p-6 sm:p-7 rounded-3xl glass-card border border-slate-200 dark:border-white/10 shadow-lg hover:shadow-2xl transition-all duration-300"
                    >
                      
                      {/* Header Badge & Period */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <div className="flex items-center gap-2">
                          <span className="px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider bg-brand-500/10 text-brand-600 dark:text-brand-400">
                            {exp.type}
                          </span>

                          {/* Exact "Aktif" Pill Badge matching screenshot */}
                          {exp.status === 'Aktif' ? (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#d1fae5] dark:bg-emerald-950/70 text-[#059669] dark:text-emerald-300 border border-emerald-300/60 dark:border-emerald-500/30 shadow-xs">
                              <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse flex-shrink-0"></span>
                              <span>Aktif</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700">
                              <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
                              <span>Selesai</span>
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                          <Calendar className="w-3.5 h-3.5" style={{ color: 'var(--primary-color)' }} />
                          <span>{exp.period}</span>
                        </div>
                      </div>

                      {/* Role & Company */}
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                        {exp.role}
                      </h3>
                      {exp.company && (
                        <p className="text-sm font-semibold text-brand-600 dark:text-brand-400 flex items-center gap-1.5 mt-1">
                          <Building className="w-4 h-4" />
                          <span>{exp.company}</span>
                        </p>
                      )}

                      {/* Description */}
                      <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {exp.description}
                      </p>

                      {/* Project Deliverables List */}
                      <div className="mt-4 pt-4 border-t border-slate-200/80 dark:border-white/10">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-400 mb-2.5 flex items-center gap-1.5">
                          <FolderGit2 className="w-3.5 h-3.5 text-brand-500" />
                          <span>Key Projects & Tasks:</span>
                        </h4>
                        <ul className="space-y-2">
                          {exp.highlights.map((highlight, hIdx) => (
                            <li key={hIdx} className="text-xs text-slate-600 dark:text-slate-300 flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                              <span className="leading-normal">{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Tech Stack Pills */}
                      <div className="mt-5 pt-3 border-t border-slate-200/80 dark:border-white/10 flex flex-wrap gap-1.5">
                        {exp.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700/60"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
