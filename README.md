# Portfolio Website - Andre Sarlindo

Website portofolio profesional untuk **Andre Sarlindo**, Fresh Graduate Teknik Informatika dari Universitas Sains dan Teknologi Indonesia (USTI) & Web Developer. Dibangun menggunakan React.js + Vite + Tailwind CSS + Framer Motion.

## 🚀 Fitur Utama

- **Modern & Premium UI/UX**: Glassmorphism ringan, soft shadow, smooth typography, dan micro-animation dengan Framer Motion.
- **Dark Mode & Light Mode**: Dilengkapi toggle tema dengan penyimpanan lokal (*localStorage*) dan deteksi sistem.
- **Modular Data Architecture**: Seluruh data (profil, skills, pengalaman, proyek, layanan) dipisahkan rapi di folder `src/data/` sehingga sangat mudah dikustomisasi.
- **Filterable Projects & Rich Modal**: Filter proyek berdasarkan kategori (*All, Web App, E-Commerce, Education, Information System*) dan modal detail lengkap.
- **Interactive Timeline**: Menampilkan pengalaman Freelance Web Developer dan Magang di Biro Perekonomian Setda Prov Riau.
- **Form Kontak Terintegrasi**: Form pengiriman pesan langsung via `mailto:` dan tautan WhatsApp dinamis tanpa backend.
- **Zero Backend / Ready for Vercel**: 100% Client-side React, tidak membutuhkan database / XAMPP, dan langsung siap dideploy ke Vercel atau platform hosting statis lainnya.

## 📁 Struktur Folder

```
src/
├── assets/          # Asset gambar dan icon statis
├── components/      # Komponen antarmuka React (Reusable)
│   ├── About.jsx
│   ├── Contact.jsx
│   ├── Experience.jsx
│   ├── Footer.jsx
│   ├── Hero.jsx
│   ├── Navbar.jsx
│   ├── ProjectModal.jsx
│   ├── Projects.jsx
│   └── Services.jsx
├── context/         # React Context untuk Dark/Light Theme
│   └── ThemeContext.jsx
├── data/            # Sumber data yang mudah diubah
│   ├── experience.js
│   ├── profile.js
│   ├── projects.js
│   ├── services.js
│   └── skills.js
├── App.jsx          # Komposisi utama seluruh section
├── index.css        # Styling Tailwind dan utilitas Glassmorphism
└── main.jsx         # Entry point React
```

## 🛠️ Instalasi & Menjalankan di Lokal

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Jalankan Mode Development:**
   ```bash
   npm run dev
   ```
   Buka browser di `http://localhost:3000`.

3. **Build untuk Production:**
   ```bash
   npm run build
   ```

## ☁️ Deployment ke Vercel

1. Push repository ini ke akun GitHub Anda.
2. Buka [Vercel](https://vercel.com/) dan buat **New Project**.
3. Import repository GitHub Anda.
4. Framework Preset akan otomatis terdeteksi sebagai **Vite**.
5. Klik **Deploy**!
