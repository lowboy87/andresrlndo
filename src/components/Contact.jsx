import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  Mail, 
  MessageCircle, 
  Github, 
  Linkedin, 
  Send, 
  MapPin, 
  Copy, 
  Check, 
  ArrowUpRight,
  Clock
} from 'lucide-react';
import { profileData } from '../data/profile';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [sendMethod, setSendMethod] = useState('email'); // 'email' or 'whatsapp'

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profileData.contact.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, subject, message } = formData;

    if (sendMethod === 'whatsapp') {
      const waText = encodeURIComponent(
        `Halo Andre Sarlindo,\n\nNama: ${name}\nEmail: ${email}\nSubjek: ${subject}\n\nPesan:\n${message}`
      );
      window.open(`https://wa.me/${profileData.contact.whatsapp}?text=${waText}`, '_blank');
    } else {
      const mailtoUrl = `mailto:${profileData.contact.email}?subject=${encodeURIComponent(subject || 'Inquiry dari Portfolio')}&body=${encodeURIComponent(`Nama: ${name}\nEmail: ${email}\n\nPesan:\n${message}`)}`;
      window.location.href = mailtoUrl;
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-slate-100/50 dark:bg-slate-900/40">
      {/* Glow */}
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-brand-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />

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
            <span>Get In Touch</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight"
          >
            Let's Work <span className="text-gradient">Together</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-base text-slate-600 dark:text-slate-400"
          >
            Punya tawaran pekerjaan, proyek website, atau ingin berdiskusi? Jangan ragu untuk menghubungi saya melalui formulir atau kontak langsung di bawah ini.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Direct Contact Details & Cards */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Status Card */}
            <div className="p-6 rounded-3xl glass-card border border-slate-200 dark:border-white/10 shadow-lg">
              <div className="flex items-center gap-3">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  {profileData.contact.status}
                </span>
              </div>
              <h3 className="mt-3 text-xl font-bold text-slate-900 dark:text-white">
                Siap Berkolaborasi
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Terbuka untuk posisi Web Developer (Full-time, Kontrak, Freelance) maupun kolaborasi proyek sistem informasi digital.
              </p>
              <div className="mt-4 pt-4 border-t border-slate-200/80 dark:border-white/10 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <MapPin className="w-4 h-4 text-brand-500" />
                <span>{profileData.contact.location}</span>
              </div>
            </div>

            {/* Quick Contact Links */}
            <div className="space-y-3">
              {/* Email item */}
              <div className="p-4 rounded-2xl glass-card border border-slate-200 dark:border-white/10 shadow-sm flex items-center justify-between">
                <div className="flex items-center gap-3.5">
                  <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase">Email</p>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">{profileData.contact.displayEmail}</p>
                  </div>
                </div>
                <button
                  onClick={handleCopyEmail}
                  aria-label="Salin alamat email"
                  className="p-2 rounded-lg text-slate-500 hover:text-brand-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* WhatsApp item */}
              <a
                href={profileData.socials.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="group p-4 rounded-2xl glass-card border border-slate-200 dark:border-white/10 shadow-sm hover:border-emerald-500/40 flex items-center justify-between transition-all"
              >
                <div className="flex items-center gap-3.5">
                  <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase">WhatsApp</p>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">{profileData.contact.displayWhatsapp}</p>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-emerald-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>

              {/* Social Channels Row */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <a
                  href={profileData.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="group p-3.5 rounded-2xl glass-card border border-slate-200 dark:border-white/10 flex items-center gap-3 hover:border-brand-500/40 transition-all"
                >
                  <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 group-hover:text-brand-500">
                    <Github className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase font-semibold">GitHub</p>
                    <p className="text-xs font-bold text-slate-900 dark:text-white">Profile</p>
                  </div>
                </a>

                <a
                  href={profileData.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="group p-3.5 rounded-2xl glass-card border border-slate-200 dark:border-white/10 flex items-center gap-3 hover:border-blue-500/40 transition-all"
                >
                  <div className="p-2 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 group-hover:scale-110">
                    <Linkedin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase font-semibold">LinkedIn</p>
                    <p className="text-xs font-bold text-slate-900 dark:text-white">Connect</p>
                  </div>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="p-8 sm:p-9 rounded-3xl glass-card border border-slate-200 dark:border-white/10 shadow-xl">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200 dark:border-white/10">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  Kirim Pesan Cepat
                </h3>
                
                {/* Method selector */}
                <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                  <button
                    type="button"
                    onClick={() => setSendMethod('email')}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                      sendMethod === 'email'
                        ? 'bg-brand-600 text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    Email
                  </button>
                  <button
                    type="button"
                    onClick={() => setSendMethod('whatsapp')}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                      sendMethod === 'whatsapp'
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    WhatsApp
                  </button>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                      Nama Lengkap *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Masukkan nama Anda"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-white/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                      Alamat Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="nama@perusahaan.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-white/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                    Subjek *
                  </label>
                  <input
                    type="text"
                    name="subject"
                    required
                    placeholder="Contoh: Tawaran Pekerjaan / Pembuatan Web App"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-white/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                    Pesan / Keterangan Proyek *
                  </label>
                  <textarea
                    name="message"
                    required
                    rows="4"
                    placeholder="Tuliskan detail kebutuhan, pertanyaan, atau ruang lingkup proyek..."
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-white/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className={`w-full py-3.5 px-6 rounded-xl font-bold text-sm text-white shadow-lg flex items-center justify-center gap-2 transition-all ${
                    sendMethod === 'whatsapp'
                      ? 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 shadow-emerald-500/25 hover:shadow-emerald-500/35'
                      : 'btn-theme-primary'
                  }`}
                >
                  <Send className="w-4 h-4" />
                  <span>
                    {sendMethod === 'whatsapp' ? 'Kirim via WhatsApp' : 'Kirim via Email Client'}
                  </span>
                </button>
              </form>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
