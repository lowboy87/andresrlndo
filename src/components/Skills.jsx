import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { TechIcon } from './TechIcons';
import { useLanguage } from '../context/LanguageContext';

const row1Skills = [
  { name: "React.js", level: "Component & Hooks", tag: "Library" },
  { name: "Laravel", level: "MVC & REST API", tag: "Framework" },
  { name: "JavaScript", level: "ES6+, Async, DOM", tag: "Language" },
  { name: "Tailwind CSS", level: "Utility-First, Responsive", tag: "CSS" },
  { name: "Node.js", level: "Runtime & Scripts", tag: "Runtime" },
  { name: "Next.js", level: "SSR & Fullstack UI", tag: "Framework" },
  { name: "MySQL", level: "Schema & Indexing", tag: "RDBMS" },
  { name: "Figma", level: "UI/UX & Design System", tag: "Design Tool" },
  { name: "Git", level: "Version Control", tag: "VCS" },
  { name: "GitHub", level: "Repository & CI/CD", tag: "Platform" },
  { name: "REST API Development", level: "JSON & Endpoints", tag: "Architecture" },
  { name: "Visual Studio Code", level: "IDE & Extensions", tag: "Editor" },
  { name: "HTML5 & CSS3", level: "Semantic & Flexbox", tag: "Core Web" },
  { name: "Canva", level: "Visual Asset Design", tag: "Design" }
];

const row2Skills = [
  { name: "PostgreSQL", level: "Relational Queries", tag: "RDBMS" },
  { name: "PHP Native", level: "OOP & Procedural", tag: "Language" },
  { name: "CodeIgniter", level: "MVC Architecture", tag: "Framework" },
  { name: "Bootstrap", level: "Responsive Grid", tag: "CSS" },
  { name: "phpMyAdmin", level: "Database Management", tag: "Tool" },
  { name: "Wireframing", level: "Layout Planning", tag: "UX Skill" },
  { name: "Prototyping", level: "Interactive Flows", tag: "UX Skill" },
  { name: "MVC Architecture", level: "Clean Design Pattern", tag: "Concept" },
  { name: "PWA (Progressive Web App)", level: "Offline & App-Like", tag: "Web Standard" },
  { name: "Postman", level: "API Testing & Docs", tag: "API Tool" },
  { name: "XAMPP & Laragon", level: "Local Dev Server", tag: "Environment" },
  { name: "Microsoft Office & Excel", level: "Data & Calculation", tag: "Productivity" },
  { name: "Hardware & Network Support", level: "Troubleshooting PC", tag: "IT Support" },
  { name: "Responsive Web Design", level: "Cross-Device UI", tag: "Standard" }
];

// Marquee Skill Card Item
const SkillCardItem = ({ skill }) => (
  <div className="flex-shrink-0 mx-2.5 sm:mx-3.5 group cursor-default select-none">
    <div className="flex items-center gap-3.5 px-4 sm:px-5 py-3 sm:py-3.5 rounded-2xl bg-white/90 dark:bg-slate-800/80 border border-slate-200/90 dark:border-slate-700/80 hover:border-brand-500/50 dark:hover:border-brand-400/50 shadow-sm hover:shadow-lg hover:shadow-brand-500/10 dark:hover:shadow-brand-500/10 backdrop-blur-md transition-all duration-300 transform group-hover:-translate-y-1">
      <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-slate-100 dark:bg-slate-750 border border-slate-200/60 dark:border-white/5 flex items-center justify-center p-2 flex-shrink-0 group-hover:scale-110 transition-transform duration-200">
        <TechIcon name={skill.name} className="w-6 h-6 object-contain" />
      </div>
      <div className="text-left">
        <div className="flex items-center gap-2">
          <span className="text-sm sm:text-base font-bold text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors whitespace-nowrap">
            {skill.name}
          </span>
          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-700/80 text-slate-600 dark:text-slate-300 border border-slate-200/60 dark:border-slate-600/50 whitespace-nowrap">
            {skill.tag}
          </span>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 font-medium whitespace-nowrap mt-0.5">
          {skill.level}
        </p>
      </div>
    </div>
  </div>
);

export const Skills = () => {
  const { t, lang } = useLanguage();

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-slate-100/50 dark:bg-slate-900/40">
      {/* Background Decorative Glow */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-brand-500/10 rounded-full blur-[130px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-accent-violet/10 rounded-full blur-[130px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-500/10 dark:bg-brand-500/20 text-brand-600 dark:text-brand-400 text-xs font-semibold uppercase tracking-wider mb-4 border border-brand-500/20"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.skills.badge}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight"
          >
            {t.skills.heading}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-base text-slate-600 dark:text-slate-400 leading-relaxed"
          >
            {t.skills.subHeading}
          </motion.p>
        </div>
      </div>

      {/* INFINITE RUNNING MARQUEE SECTION */}
      <div className="w-full relative py-4 marquee-container overflow-hidden">
        {/* Left & Right Gradient Blur Fade */}
        <div className="absolute top-0 left-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-slate-100/90 dark:from-[#070b12] to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 right-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-slate-100/90 dark:from-[#070b12] to-transparent z-10 pointer-events-none" />

        {/* Row 1: Running from Right to Left */}
        <div className="py-2.5 overflow-hidden flex">
          <div className="animate-marquee-left flex items-center">
            {row1Skills.map((skill, index) => (
              <SkillCardItem key={`r1-a-${index}`} skill={skill} />
            ))}
            {row1Skills.map((skill, index) => (
              <SkillCardItem key={`r1-b-${index}`} skill={skill} />
            ))}
          </div>
        </div>

        {/* Row 2: Running from Left to Right */}
        <div className="py-2.5 overflow-hidden flex">
          <div className="animate-marquee-right flex items-center">
            {row2Skills.map((skill, index) => (
              <SkillCardItem key={`r2-a-${index}`} skill={skill} />
            ))}
            {row2Skills.map((skill, index) => (
              <SkillCardItem key={`r2-b-${index}`} skill={skill} />
            ))}
          </div>
        </div>

        <p className="text-center text-xs text-slate-600 dark:text-slate-400 mt-6">
          💡 {lang === 'id' ? 'Arahkan kursor / sentuh untuk menghentikan gerakan' : 'Hover or touch to pause animation'}
        </p>
      </div>
    </section>
  );
};


