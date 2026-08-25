import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  ExternalLink, 
  CheckCircle, 
  Layers, 
  Tag, 
  Building2,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Images
} from 'lucide-react';

export const ProjectModal = ({ project, isOpen, onClose }) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const imageList = project?.images && project.images.length > 0 
    ? project.images 
    : (project?.image ? [project.image] : []);

  useEffect(() => {
    setActiveImageIndex(0);
  }, [project]);

  if (!project) return null;

  const currentImage = imageList[activeImageIndex] || project.image;

  const handlePrevImage = (e) => {
    e.stopPropagation();
    setActiveImageIndex((prev) => (prev > 0 ? prev - 1 : imageList.length - 1));
  };

  const handleNextImage = (e) => {
    e.stopPropagation();
    setActiveImageIndex((prev) => (prev < imageList.length - 1 ? prev + 1 : 0));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md">
          {/* Scrollable Container Wrapper */}
          <div className="min-h-full flex items-center justify-center p-3 sm:p-6 py-8 sm:py-12">
            {/* Click backdrop to close */}
            <div 
              onClick={onClose}
              className="fixed inset-0"
              aria-hidden="true"
            />

            {/* Modal Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: 'spring', duration: 0.4 }}
              className="relative w-full max-w-4xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-white/10 overflow-hidden z-10 my-auto flex flex-col max-h-[88vh]"
            >
              {/* Sticky Top Header */}
              <div className="sticky top-0 z-20 px-5 py-4 sm:px-6 sm:py-5 border-b border-slate-200 dark:border-white/10 flex items-center justify-between gap-4 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-xs">
                <div className="space-y-1 pr-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-500/10 text-brand-600 dark:text-brand-400 border border-brand-500/20">
                      {project.categoryLabel}
                    </span>
                    {project.client && (
                      <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                        • {project.client}
                      </span>
                    )}
                    {imageList.length > 1 && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                        <Images className="w-3 h-3 text-brand-500" />
                        <span>Foto {activeImageIndex + 1} dari {imageList.length}</span>
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg sm:text-2xl font-extrabold text-slate-900 dark:text-white leading-tight">
                    {project.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  <button
                    onClick={onClose}
                    aria-label="Tutup Detail Modal"
                    className="p-2.5 rounded-xl text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Modal Scrollable Body */}
              <div className="p-5 sm:p-7 overflow-y-auto space-y-6 flex-1">
                
                {/* Full Screenshot Showcase Frame */}
                <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-950 shadow-xl">
                  {/* Browser-like window bar */}
                  <div className="px-4 py-2.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></span>
                      <span className="ml-2 text-[11px] font-medium text-slate-300 hidden sm:inline-block truncate max-w-xs md:max-w-md">
                        {project.title}
                      </span>
                    </div>

                    {imageList.length > 1 && (
                      <div className="flex items-center gap-1.5 text-xs text-slate-400">
                        <span className="text-[11px] font-mono font-bold text-brand-400">
                          {activeImageIndex + 1}/{imageList.length}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Screenshot Display with full clean view + carousel navigation */}
                  <div className="relative p-2 sm:p-4 flex items-center justify-center bg-slate-950/90 min-h-[260px]">
                    {imageList.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={handlePrevImage}
                          aria-label="Foto Sebelumnya"
                          className="absolute left-3 sm:left-5 z-10 p-2.5 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white border border-white/20 shadow-xl backdrop-blur-sm transition-all hover:scale-110"
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                          type="button"
                          onClick={handleNextImage}
                          aria-label="Foto Berikutnya"
                          className="absolute right-3 sm:right-5 z-10 p-2.5 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white border border-white/20 shadow-xl backdrop-blur-sm transition-all hover:scale-110"
                        >
                          <ChevronRight className="w-5 h-5" />
                        </button>
                      </>
                    )}

                    <div className="w-full text-center">
                      <img
                        key={currentImage}
                        src={currentImage}
                        alt={`${project.title} screenshot ${activeImageIndex + 1}`}
                        className="w-full h-auto max-h-[500px] object-contain mx-auto rounded-lg shadow-2xl transition-all duration-300"
                      />
                    </div>
                  </div>

                  {/* Thumbnail Strip for Multi-Image Projects */}
                  {imageList.length > 1 && (
                    <div className="p-3 bg-slate-900 border-t border-slate-800/80 flex items-center justify-center gap-2.5 overflow-x-auto">
                      {imageList.map((imgUrl, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setActiveImageIndex(idx)}
                          className={`relative h-14 sm:h-16 w-24 sm:w-28 rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 bg-slate-950 ${
                            activeImageIndex === idx
                              ? 'border-brand-500 shadow-md shadow-brand-500/30 scale-105'
                              : 'border-slate-700/60 opacity-60 hover:opacity-100 hover:border-slate-500'
                          }`}
                        >
                          <img
                            src={imgUrl}
                            alt={`Preview ${idx + 1}`}
                            className="w-full h-full object-cover object-top"
                          />
                          <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded text-[9px] font-bold bg-slate-950/80 text-white">
                            #{idx + 1}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Client & Period Meta */}
                {(project.client || project.period) && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 text-xs">
                    {project.client && (
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400">
                          <Building2 className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wider">Klien / Instansi</span>
                          <span className="font-semibold text-slate-800 dark:text-slate-200 text-xs sm:text-sm">{project.client}</span>
                        </div>
                      </div>
                    )}
                    {project.period && (
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400">
                          <Calendar className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wider">Periode Pengerjaan</span>
                          <span className="font-semibold text-slate-800 dark:text-slate-200 text-xs sm:text-sm">{project.period}</span>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Description */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
                    Deskripsi & Ruang Lingkup Sistem
                  </h4>
                  <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Key Features */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3 flex items-center gap-1.5">
                    <Layers className="w-4 h-4 text-brand-500" />
                    <span>Fitur & Fungsionalitas Utama</span>
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {project.features.map((feature, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300"
                      >
                        <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Stack */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2.5 flex items-center gap-1.5">
                    <Tag className="w-4 h-4 text-brand-500" />
                    <span>Teknologi yang Digunakan</span>
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-lg text-xs font-semibold bg-brand-500/10 dark:bg-brand-500/20 text-brand-700 dark:text-brand-300 border border-brand-500/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Footer / Actions */}
              <div className="p-4 sm:p-6 bg-slate-50 dark:bg-slate-900/90 border-t border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700 transition-all"
                >
                  Tutup Detail
                </button>

                <a
                  href={project.liveUrl}
                  onClick={(e) => {
                    if (project.liveUrl === '#') {
                      e.preventDefault();
                      alert('Live demo link siap dihubungkan setelah deployment publik.');
                    }
                  }}
                  className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold btn-theme-primary flex items-center gap-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Live Demo</span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
