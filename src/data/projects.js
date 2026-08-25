export const projectCategories = [
  "All",
  "Government & GIS",
  "Web App & SaaS",
  "E-Commerce & POS",
  "Health & Education"
];

export const projects = [
  {
    id: "pupr-irigasi-siak",
    title: "Sistem Pemetaan & Rencana Terpadu Irigasi Rawa",
    category: "Government & GIS",
    categoryLabel: "Government System / GIS",
    client: "Dinas PUPR Kabupaten Siak, Riau",
    period: "Mei 2026 – Juli 2026",
    tagline: "Sistem Pemetaan Monitoring Analisis & Rencana Terpadu Irigasi Rawa",
    description: "Sistem pemetaan spasial dan monitoring terpadu daerah irigasi rawa untuk Dinas PUPR Kabupaten Siak guna mendukung analisis debit air, rencana pemeliharaan saluran, dan pengelolaan infrastruktur pertanian.",
    image: "/image/project/smart-irwa.jpg",
    techStack: ["Laravel", "PHP", "MySQL", "GIS Mapping", "JavaScript", "Bootstrap", "REST API"],
    features: [
      "Pemetaan Spasial Daerah Irigasi Rawa Kabupaten Siak",
      "Monitoring Kondisi Saluran & Tanggul Secara Digital",
      "Analisis Rencana Terpadu Pemeliharaan Infrastruktur",
      "Laporan Rekapitulasi Data Spasial & Ekspor Dokumen",
      "Panel Kontrol Admin & Hak Akses Surveyor Lapangan"
    ],
    liveUrl: "#",
    githubUrl: "https://github.com/andresarlindo",
    featured: true
  },
  {
    id: "disdik-sarpras-siak",
    title: "SIP-SAPRAS Sistem Informasi Sarana & Prasarana Sekolah",
    category: "Government & GIS",
    categoryLabel: "Government / Education",
    client: "Dinas Pendidikan Kabupaten Siak, Riau",
    period: "Mei 2026 – Juli 2026",
    tagline: "Digitalisasi Pelaporan, Monitoring & Tata Kelola Sarana Prasarana Sekolah",
    description: "Sistem digitalisasi terpadu untuk pelaporan kondisi fisik gedung dan sarana prasarana sekolah di seluruh kecamatan Kabupaten Siak secara realtime, akuntabel, dan transparan.",
    image: "/image/project/sip-sapras.jpg",
    techStack: ["Laravel", "PHP", "MySQL", "Tailwind CSS", "JavaScript", "REST API"],
    features: [
      "Pelaporan Kondisi Bangunan & Fasilitas Sekolah Realtime",
      "Verifikasi Berjenjang oleh Tim Survey Dinas Pendidikan",
      "Monitoring Status Prioritas dan Realisasi Bantuan Sarpras",
      "Dashboard Statistik Kelayakan Fasilitas Pendidikan per Wilayah",
      "Arsip Digital Dokumentasi Foto Kondisi Lapangan"
    ],
    liveUrl: "#",
    githubUrl: "https://github.com/andresarlindo",
    featured: true
  },
  {
    id: "diskominfo-kinerja-sdm",
    title: "SIM Kinerja SDM Diskominfo Pelalawan",
    category: "Government & GIS",
    categoryLabel: "Government Web App",
    client: "Diskominfo Kabupaten Pelalawan, Riau",
    period: "Juli 2026 – Juli 2026",
    tagline: "Sistem Informasi Manajemen & Monitoring Kinerja Pegawai",
    description: "Aplikasi web manajemen kinerja pegawai yang memudahkan penilaian capaian target kerja aparatur, pemantauan tugas harian, dan evaluasi berkala di lingkungan Diskominfo Kabupaten Pelalawan.",
    image: "/image/project/simksdm-pelalawan.jpg",
    techStack: ["PHP", "Laravel", "MySQL", "Bootstrap", "JavaScript", "REST API"],
    features: [
      "Manajemen Data Pegawai & Struktur Jabatan",
      "Pengisian & Verifikasi Laporan Capaian Kinerja Harian/Bulanan",
      "Perhitungan Indikator Kinerja Utama (IKU)",
      "Role-Based Access Control (Staf, Kasubag, Kepala Dinas)",
      "Cetak Rekapitulasi Laporan Penilaian Kinerja Terformat"
    ],
    liveUrl: "#",
    githubUrl: "https://github.com/andresarlindo",
    featured: true
  },
  {
    id: "gis-ispa-tanah-merah",
    title: "GIS Pemetaan Penyakit ISPA (NNA & Moran)",
    category: "Health & Education",
    categoryLabel: "Health GIS / Spatial Analysis",
    client: "UPT Puskesmas Tanah Merah, Inhil",
    period: "Juni 2026 – Juli 2026",
    tagline: "Pemetaan Sebaran ISPA dengan Nearest Neighbor Analysis & Indeks Moran",
    description: "Sistem Informasi Geografis epidemiologi yang menerapkan algoritma spasial Nearest Neighbor Analysis (NNA) dan Indeks Moran untuk mengidentifikasi pola klaster dan autokorelasi spasial penyebaran penyakit ISPA.",
    image: "/image/project/ispa-1.jpg",
    images: [
      "/image/project/ispa-1.jpg",
      "/image/project/ispa-2.jpg",
      "/image/project/ispa-3.jpg"
    ],
    techStack: ["PHP", "MySQL", "GIS Spatial Math", "Leaflet JS", "Bootstrap", "JavaScript"],
    features: [
      "Pemetaan Titik Kasus Penderita ISPA berbasis Geospasial",
      "Kalkulasi Otomatis Pola Sebaran dengan Nearest Neighbor Analysis",
      "Analisis Autokorelasi Spasial Menggunakan Indeks Moran",
      "Visualisasi Peta Zonasi Risiko Kerentanan Penyakit",
      "Statistik Tren Kasus Bulanan dan Demografi Pasien"
    ],
    liveUrl: "#",
    githubUrl: "https://github.com/andresarlindo",
    featured: true
  },
  {
    id: "gis-dbd-kuala-enok",
    title: "GIS Monitoring Pemetaan Demam Berdarah (DBD)",
    category: "Health & Education",
    categoryLabel: "Health GIS",
    client: "UPT Puskesmas Kuala Enok, Inhil",
    period: "Juni 2026 – Juli 2026",
    tagline: "Sistem Informasi Geografis Pemantauan & Pemetaan Kasus DBD",
    description: "Aplikasi GIS monitoring persebaran kasus Demam Berdarah Dengue (DBD) untuk memetakan lokasi temuan jentik, deteksi dini potensi outbreak, dan evaluasi kegiatan fogging.",
    image: "/image/project/dbd-1.jpg",
    images: [
      "/image/project/dbd-1.jpg",
      "/image/project/dbd-2.jpg",
      "/image/project/dbd-3.jpg"
    ],
    techStack: ["PHP Native", "MySQL", "GIS Leaflet", "JavaScript", "HTML5", "CSS3"],
    features: [
      "Plotting Titik Persebaran Kasus Positif DBD",
      "Pemetaan Wilayah Rawan Jentik & Radius Paparan",
      "Dashboard Rekapitulasi Data Surveilans Puskesmas",
      "Pelacakan Riwayat Penanganan & Tindakan Fogging",
      "Laporan Grafik Insiden Penyakit Berkelanjutan"
    ],
    liveUrl: "#",
    githubUrl: "https://github.com/andresarlindo",
    featured: true
  },
  {
    id: "fun-frozen-food-pos",
    title: "POS Kasir Fun Frozen Food (PWA)",
    category: "E-Commerce & POS",
    categoryLabel: "POS & Progressive Web App",
    client: "Fun Frozen Food Surabaya",
    period: "Maret 2026 – April 2026",
    tagline: "Aplikasi Kasir Modern Point of Sale Terintegrasi PWA",
    description: "Sistem Point of Sale (POS) ritel frozen food berbasis web yang terintegrasi penuh dengan platform e-commerce, dilengkapi kapabilitas Progressive Web App (PWA) untuk transaksi kasir cepat dan offline-ready.",
    image: "/image/project/funfrozenfood-thumb.jpg",
    images: [
      "/image/project/funfrozenfood-thumb.jpg",
      "/image/project/poskasir-thumb.jpg"
    ],
    techStack: ["React.js", "PWA", "Node.js", "MySQL", "Tailwind CSS", "REST API"],
    features: [
      "Antarmuka Kasir POS Cepat dengan Scanner Barcode",
      "Sinkronisasi Stok Realtime ke Website E-Commerce",
      "Cetak Struk Transaksi Bluetooth / Thermal Printer",
      "Dukungan Progressive Web App (Instalasi di Desktop/Tablet)",
      "Laporan Omzet Penjualan, Profit Margin & Analitik Produk Terlaris"
    ],
    liveUrl: "#",
    githubUrl: "https://github.com/andresarlindo",
    featured: true
  },
  {
    id: "afdal-gorden-sim",
    title: "Sistem Informasi Manajemen Afdal Gorden",
    category: "E-Commerce & POS",
    categoryLabel: "Management & Sales System",
    client: "Toko Afdal Gorden Pekanbaru (Tugas Akhir / Skripsi)",
    period: "Juni 2025 – Juli 2025",
    tagline: "Optimasi Layanan Penjualan Berbasis Web dengan Feature-Driven Development",
    description: "Sistem informasi manajemen dan penjualan komprehensif yang dikembangkan dengan metodologi Feature-Driven Development (FDD) untuk mengotomatisasi pencatatan pesanan kustom, stok kain, dan pembukuan finansial toko.",
    image: "/image/project/afdalgorden-1.jpg",
    images: [
      "/image/project/afdalgorden-1.jpg",
      "/image/project/afdalgorden-2.jpg",
      "/image/project/afdalgorden-3.jpg"
    ],
    techStack: ["PHP", "MySQL", "Bootstrap", "JavaScript", "FDD Framework"],
    features: [
      "Katalog Produk Gorden & Simulasi Biaya Ukuran Custom",
      "Pencatatan Transaksi Penjualan & Pelunasan DP",
      "Manajemen Stok Bahan Baku Kain & Aksesoris",
      "Monitoring Status Pengerjaan Jahit & Pemasangan ke Pelanggan",
      "Laporan Laba/Rugi & Rekapitulasi Keuangan Otomatis"
    ],
    liveUrl: "#",
    githubUrl: "https://github.com/andresarlindo",
    featured: true
  },
  {
    id: "laptop-ecommerce-saas",
    title: "Toko Laptop E-Commerce SaaS",
    category: "E-Commerce & POS",
    categoryLabel: "E-Commerce & SaaS",
    client: "Proyek Mandiri",
    period: "Proyek Mandiri",
    tagline: "Platform E-Commerce Berbasis Arsitektur PHP MVC Modern",
    description: "Platform e-commerce katalog laptop dengan arsitektur PHP MVC, fitur perbandingan spesifikasi interaktif, sistem kalkulasi voucher diskon dinamis, dan dashboard admin komprehensif.",
    image: "/image/project/tokolaptop-1.jpg",
    images: [
      "/image/project/tokolaptop-1.jpg",
      "/image/project/tokolaptop-2.jpg",
      "/image/project/tokolaptop-3.jpg"
    ],
    techStack: ["PHP Native MVC", "MySQL", "JavaScript", "Tailwind CSS", "AJAX"],
    features: [
      "Fitur Filter Spesifikasi Canggih (Processor, RAM, VGA)",
      "Komparasi Spesifikasi 2 Produk Secara Berdampingan",
      "Sistem Voucher & Kupon Promo Diskon Dinamis",
      "Shopping Cart & Multi-Step Checkout Flow",
      "Dashboard Manajemen Pesanan & Analitik Penjualan"
    ],
    liveUrl: "#",
    githubUrl: "https://github.com/andresarlindo",
    featured: false
  },
  {
    id: "simbangizi-mbg",
    title: "Simbangizi - Pengawasan MBG Sekolah",
    category: "Health & Education",
    categoryLabel: "Education & Health Web App",
    client: "Proyek Mandiri",
    period: "Proyek Mandiri",
    tagline: "Sistem Monitoring & Pengawasan Program Makan Bergizi Sekolah",
    description: "Aplikasi transparansi dan akuntabilitas untuk memonitor distribusi menu, pemenuhan standar gizi, serta pelaporan penerimaan Program Makan Bergizi Gratis (MBG) di sekolah.",
    image: "/image/project/simbangizi-thumb.jpg",
    techStack: ["Laravel", "React", "MySQL", "Tailwind CSS", "Chart.js"],
    features: [
      "Pencatatan Komposisi Kalori & Nutrisi Menu Harian",
      "Verifikasi Penerimaan Makanan oleh Pihak Sekolah",
      "Modul Pelaporan Umpan Balik Kualitas Makanan",
      "Dashboard Pengawasan Ketercukupan Gizi Siswa",
      "Transparansi Anggaran & Rekapitulasi Penyaluran"
    ],
    liveUrl: "#",
    githubUrl: "https://github.com/andresarlindo",
    featured: false
  },
  {
    id: "ai-text-content-detector",
    title: "Sistem Deteksi & Analisis Keaslian Teks AI",
    category: "Web App & SaaS",
    categoryLabel: "AI & NLP Detection Platform",
    client: "Riset AI & Audit Integritas Digital",
    period: "2026",
    tagline: "Deteksi Probabilitas Teks Buatan AI (ChatGPT, GPT-4, Gemini) & Human",
    description: "Sistem deteksi dan analisis keaslian konten teks berbasis kecerdasan buatan (AI) terpadu untuk mendeteksi probabilitas teks buatan AI (seperti ChatGPT, GPT-4, Gemini) maupun tulisan manusia, guna mendukung integritas akademik, verifikasi dokumen, dan audit orisinalitas konten.",
    image: "/image/project/analisis-1.jpeg",
    images: [
      "/image/project/analisis-1.jpeg",
      "/image/project/analisis-2.jpeg",
      "/image/project/analisis-3.jpeg",
      "/image/project/analisis-4.jpeg",
      "/image/project/codingan.jpg"
    ],
    techStack: [
      "PHP",
      "Python",
      "FastAPI",
      "MySQL",
      "PyTorch",
      "Transformers",
      "Scikit-Learn",
      "XGBoost",
      "JavaScript",
      "Bootstrap",
      "Chart.js",
      "REST API"
    ],
    features: [
      "Deteksi Teks Real-Time & Analisis Probabilitas AI vs Human",
      "Pemindaian & Ekstraksi Dokumen Multi-Format (PDF, DOCX, TXT)",
      "Analisis Metrik NLP (Perplexity, Burstiness & Machine Learning Inference)",
      "Riwayat Pemindaian Terperinci & Ekspor Laporan Analisis (PDF)",
      "Panel Kontrol Admin, Manajemen Pengguna & Konfigurasi Threshold Model"
    ],
    liveUrl: "#",
    githubUrl: "https://github.com/andresarlindo",
    featured: true
  },
  {
    id: "siparkir-qr",
    title: "Siparkir - Monitoring Juru Parkir QR",
    category: "Web App & SaaS",
    categoryLabel: "Smart City / Utility",
    client: "Proyek Mandiri",
    period: "Proyek Mandiri",
    tagline: "Verifikasi Keaslian Juru Parkir Resmi via Scan QR Code",
    description: "Sistem monitoring juru parkir resmi berbasis web untuk membantu masyarakat memverifikasi identitas legal juru parkir dan transparansi tarif retribusi melalui pemindaian QR Code.",
    image: "/image/project/siparkir-thumb.jpg",
    techStack: ["PHP", "MySQL", "QR Code Engine", "Bootstrap", "JavaScript"],
    features: [
      "Generate ID & QR Code Unik untuk Tiap Juru Parkir Resmi",
      "Halaman Verifikasi Publik Cepat saat Scan QR",
      "Peta Titik Lokasi Parkir Legal & Penetapan Tarif Resmi",
      "Modul Pengaduan Pungutan Liar oleh Masyarakat",
      "Dashboard Rekapitulasi Retribusi Parkir Daerah"
    ],
    liveUrl: "#",
    githubUrl: "https://github.com/andresarlindo",
    featured: false
  },
  {
    id: "wisata-bukittinggi",
    title: "Wisata Bukittinggi - Platform Tiket Wisata",
    category: "E-Commerce & POS",
    categoryLabel: "Tourism & Booking Platform",
    client: "Proyek Mandiri",
    period: "Proyek Mandiri",
    tagline: "Portal Informasi Destinasi & Pemesanan E-Tiket Wisata",
    description: "Platform digital pariwisata yang mempermudah wisatawan mengeksplorasi objek wisata di Kota Bukittinggi, Sumatera Barat, serta melakukan pemesanan e-tiket destinasi wisata secara praktis.",
    image: "/image/project/wisatabukittinggi-thumb.jpg",
    techStack: ["Laravel", "MySQL", "Tailwind CSS", "JavaScript", "Midtrans Payment"],
    features: [
      "Katalog Destinasi Wisata dengan Ulasan & Galeri Foto",
      "Pemesanan E-Tiket Masuk Wisata dengan QR Code",
      "Integrasi Payment Gateway Pembayaran Digital",
      "Panduan Rute & Fasilitas di Sekitar Lokasi Wisata"
    ],
    liveUrl: "#",
    githubUrl: "https://github.com/andresarlindo",
    featured: false
  },
  {
    id: "koskampus-platform",
    title: "Koskampus - Platform Pencarian Kos",
    category: "Web App & SaaS",
    categoryLabel: "Real Estate / Directory",
    client: "Proyek Mandiri",
    period: "Proyek Mandiri",
    tagline: "Platform Pencarian Tempat Kos Terbaik di Sekitar Kampus",
    description: "Website direktori dan pemesanan sewa kamar kos di sekitar kampus yang dilengkapi filter harga, fasilitas kamar, ulasan penghuni, serta kontak langsung ke pemilik kos.",
    image: "/image/project/koskampus-thumb.jpg",
    techStack: ["PHP", "CodeIgniter", "MySQL", "Bootstrap", "JavaScript"],
    features: [
      "Filter Pencarian Berdasarkan Jarak ke Kampus & Budget",
      "Galeri Foto 360 Kamar & Detail Fasilitas Lengkap",
      "Fitur Chat / Hubungi Pemilik Kos via WhatsApp",
      "Panel Pemilik Kos untuk Kelola Status Kamar Kosong"
    ],
    liveUrl: "#",
    githubUrl: "https://github.com/andresarlindo",
    featured: false
  },
  {
    id: "biro-perekonomian-portal",
    title: "Website Portal Biro Perekonomian Prov. Riau",
    category: "Government & GIS",
    categoryLabel: "Government Web Portal",
    client: "Kantor Gubernur Riau (Biro Perekonomian Setda)",
    period: "Agustus 2024 – September 2024",
    tagline: "Redesain Website Profil Instansi & Portal Berita Publik",
    description: "Proyek redesain website resmi Biro Perekonomian Provinsi Riau untuk meningkatkan tampilan modern, kecepatan akses, dan kemudahan penyampaian informasi berita ekonomi kepada publik.",
    image: "/image/project/websiteinstansi-thumb.jpg",
    techStack: ["PHP", "MySQL", "Bootstrap 5", "JavaScript", "Figma Design"],
    features: [
      "Desain Antarmuka Modern & Responsif Standar Portal Pemerintah",
      "Publikasi Berita, Agenda & Dokumen Laporan Kinerja",
      "Struktur Menu Terorganisir untuk Kemudahan Informasi Publik",
      "Optimalisasi Kecepatan Akses & Keamanan Sistem Web"
    ],
    liveUrl: "#",
    githubUrl: "https://github.com/andresarlindo",
    featured: false
  },
  {
    id: "alga-group-solusi",
    title: "Alga Group & SIM Penjualan Alga Riau Jaya",
    category: "E-Commerce & POS",
    categoryLabel: "Company Profile & Sales SIM",
    client: "Alga Group / Alga Riau Jaya",
    period: "Proyek Klien",
    tagline: "Company Profile & Sistem Manajemen Penjualan Solusi Otomotif",
    description: "Website profil perusahaan dan katalog online otomotif yang terintegrasi dengan sistem informasi manajemen penjualan, pelacakan performa sales person, dan inventory produk sparepart.",
    image: "/image/project/algagroup-thumb.jpg",
    images: [
      "/image/project/algagroup-thumb.jpg",
      "/image/project/algariautjaya-thumb.jpg"
    ],
    techStack: ["PHP", "MySQL", "Bootstrap", "JavaScript", "HTML5/CSS3"],
    features: [
      "Website Company Profile & Katalog Solusi Otomotif",
      "Sistem Manajemen Penjualan & Transaksi Klien",
      "Pelacakan Kinerja Sales & Komisi Penjualan",
      "Manajemen Stok Produk & Kategori Layanan"
    ],
    liveUrl: "#",
    githubUrl: "https://github.com/andresarlindo",
    featured: false
  }
];
