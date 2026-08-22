import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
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
import { useLanguage } from '../context/LanguageContext';

export const Experience = () => {
  const { t, lang } = useLanguage();
  const timelineRef = useRef(null);

  // Dynamic Scroll Progress along the timeline
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 75%"]
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 25,
    restDelta: 0.001
  });

  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      {/* Ambient Background Glows */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-brand-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-indigo-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-500/10 dark:bg-brand-500/20 text-brand-600 dark:text-brand-400 text-xs font-semibold uppercase tracking-wider mb-4 border border-brand-500/20"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.experience.badge}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight"
          >
            {t.experience.heading}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-base text-slate-600 dark:text-slate-400 leading-relaxed"
          >
            {t.experience.subHeading}
          </motion.p>
        </div>

        {/* Timeline Container */}
        <div ref={timelineRef} className="relative max-w-4xl mx-auto">
          
          {/* Static Background Spine Guide */}
          <div className="absolute left-4 md:left-1/2 top-4 bottom-4 w-0.5 bg-slate-200 dark:bg-slate-800 -translate-x-1/2 rounded-full" />

          {/* Dynamic Animated Scroll Progress Line */}
          <motion.div 
            style={{ scaleY, originY: 0 }}
            className="absolute left-4 md:left-1/2 top-4 bottom-4 w-1 bg-gradient-to-b from-brand-500 via-indigo-500 to-cyan-400 -translate-x-1/2 rounded-full shadow-[0_0_12px_rgba(37,99,235,0.6)] z-0" 
          />

          <div className="space-y-16">
            {experiences.map((exp, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={exp.id}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Milestone Node with Glowing Ripple on Scroll */}
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-4 md:left-1/2 -translate-x-1/2 w-9 h-9 rounded-full border-4 border-slate-50 dark:border-dark-bg btn-theme-primary text-white flex items-center justify-center z-10 shadow-lg shadow-brand-500/25"
                  >
                    <Briefcase className="w-4 h-4" />
                  </motion.div>

                  {/* Spacer for MD desktop alignment */}
                  <div className="hidden md:block w-1/2" />

                  {/* Card Content with Dynamic Slide-in Entrance */}
                  <motion.div 
                    initial={{ 
                      opacity: 0, 
                      x: isEven ? 50 : -50,
                      y: 30,
                      filter: 'blur(6px)'
                    }}
                    whileInView={{ 
                      opacity: 1, 
                      x: 0, 
                      y: 0,
                      filter: 'blur(0px)'
                    }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ 
                      duration: 0.7, 
                      delay: index * 0.05, 
                      ease: [0.16, 1, 0.3, 1] 
                    }}
                    className={`pl-12 md:pl-0 w-full md:w-1/2 ${isEven ? 'md:pr-10' : 'md:pl-10'}`}
                  >
                    <motion.div
                      whileHover={{ y: -6, scale: 1.01 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="p-6 sm:p-8 rounded-3xl glass-card border border-slate-200 dark:border-white/10 hover:border-brand-500/50 dark:hover:border-brand-400/50 shadow-lg hover:shadow-2xl hover:shadow-brand-500/10 transition-all duration-300"
                    >
                      
                      {/* Header Badge & Period */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                        <div className="flex items-center gap-2">
                          <span className="px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider bg-brand-500/10 text-brand-600 dark:text-brand-400 border border-brand-500/20">
                            {exp.type}
                          </span>

                          {/* "Aktif" / "Selesai" Pill Badge */}
                          {exp.status === 'Aktif' ? (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 shadow-xs">
                              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                              <span>{t.experience.activeStatus}</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700">
                              <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
                              <span>{t.experience.completedStatus}</span>
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                          <Calendar className="w-3.5 h-3.5 text-brand-500" />
                          <span>{exp.period}</span>
                        </div>
                      </div>

                      {/* Role & Company */}
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white leading-snug">
                        {exp.role}
                      </h3>
                      {exp.company && (
                        <p className="text-sm font-semibold text-brand-600 dark:text-brand-400 flex items-center gap-1.5 mt-1.5">
                          <Building className="w-4 h-4" />
                          <span>{exp.company}</span>
                        </p>
                      )}

                      {/* Description */}
                      <p className="mt-3.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {exp.description}
                      </p>

                      {/* Project Deliverables List */}
                      <div className="mt-5 pt-4 border-t border-slate-200/80 dark:border-white/10">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3 flex items-center gap-1.5">
                          <FolderGit2 className="w-3.5 h-3.5 text-brand-500" />
                          <span>{t.experience.keyHighlights || 'Key Projects & Tasks:'}</span>
                        </h4>
                        <ul className="space-y-2.5">
                          {exp.highlights.map((highlight, hIdx) => (
                            <li key={hIdx} className="text-xs text-slate-600 dark:text-slate-300 flex items-start gap-2.5">
                              <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                              <span className="leading-relaxed">{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Tech Stack Pills */}
                      <div className="mt-5 pt-3.5 border-t border-slate-200/80 dark:border-white/10 flex flex-wrap gap-1.5">
                        {exp.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 shadow-xs"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>


                    </motion.div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

