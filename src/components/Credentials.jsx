import React from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  Award, 
  Users, 
  CheckCircle2, 
  Calendar, 
  MapPin, 
  ShieldCheck, 
  ExternalLink,
  BookOpen
} from 'lucide-react';
import { certifications } from '../data/certifications';
import { organizations } from '../data/organizations';

export const Credentials = () => {
  return (
    <section id="credentials" className="py-24 relative overflow-hidden">
      {/* Glow */}
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-brand-500/10 rounded-full blur-[130px] pointer-events-none -z-10" />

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
            <span>Certificates & Leadership</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight"
          >
            Sertifikasi & <span className="text-gradient">Pengalaman Organisasi</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-base text-slate-600 dark:text-slate-400"
          >
            Kredensial lisensi profesi, sertifikasi pelatihan teknologi & kecerdasan buatan, serta kepemimpinan di organisasi kemahasiswaan.
          </motion.p>
        </div>

        {/* 2 Column Layout: Certifications & Organizations */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left: Certifications (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2.5 mb-2">
              <div className="p-2 rounded-xl bg-brand-500/10 text-brand-500">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  Sertifikasi & Lisensi Resmi
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {certifications.length} Sertifikat terdaftar dalam CV
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {certifications.map((cert, index) => (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.6, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -4, scale: 1.015, transition: { duration: 0.2, ease: "easeOut" } }}
                  className="p-5 rounded-2xl glass-card border border-slate-200 dark:border-white/10 hover:border-brand-500/40 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-brand-500/10 text-brand-600 dark:text-brand-400">
                        {cert.badge}
                      </span>
                      <ShieldCheck className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    </div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                      {cert.title}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 line-clamp-2">
                      {cert.subTitle}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-200/80 dark:border-white/5 flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                      {cert.issuer}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Organizations (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2.5 mb-2">
              <div className="p-2 rounded-xl bg-purple-500/10 text-purple-500">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  Pengalaman Organisasi
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Aktivitas kemahasiswaan & kepengurusan
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {organizations.map((org, index) => (
                <motion.div
                  key={org.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -4, transition: { duration: 0.2, ease: "easeOut" } }}
                  className="p-6 rounded-3xl glass-card border border-slate-200 dark:border-white/10 shadow-md hover:shadow-xl transition-all"
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold text-purple-600 dark:text-purple-400 bg-purple-500/10">
                      {org.period}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-brand-500" />
                      {org.location}
                    </span>
                  </div>

                  <h4 className="text-base font-bold text-slate-900 dark:text-white">
                    {org.role}
                  </h4>
                  <p className="text-xs font-semibold text-brand-600 dark:text-brand-400 mt-0.5">
                    {org.organization}
                  </p>

                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
                    {org.description}
                  </p>

                  <div className="mt-4 pt-3 border-t border-slate-200/80 dark:border-white/5 space-y-1.5">
                    {org.highlights.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Quick CV Banner */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-5 rounded-2xl bg-gradient-to-r from-brand-600/10 to-indigo-600/10 border border-brand-500/20 text-center"
            >
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                Ingin Meninjau Riwayat Lengkap?
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 mb-3">
                Dokumen CV memuat seluruh deskripsi detail pekerjaan, link project, dan riwayat pendidikan.
              </p>
              <a
                href="/CV-ANDRE SARLINDO.pdf"
                download="CV-ANDRE SARLINDO.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-bold btn-theme-primary"
              >
                <span>Unduh File CV-ANDRE SARLINDO.pdf</span>
              </a>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
};
