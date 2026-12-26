export const PROFILE = {
  name: "Titis Fajar Nurdiansyah",
  shortName: "Titis Fajar",
  brandName: "Fajar.",
  roleLine1: "Hi, I'm Fajar",
  roleLine2: "Data & BI Analyst",
  headline:
    "Treasury Data Analyst at Pelindo Terminal Petikemas | Business and Data Driven Enthusiast | BNSP Certified Junior CRM | Ex-Bank Indonesia Scholarship Awardee 2024 - 2026",
  location: "Surabaya & Blitar, Jawa Timur, Indonesia",
  availability: "Open for Data Analyst & BI Roles",
  gpa: "GPA 3.95 / 4.00",
  badgeHighlight: "BNSP Junior CRM · Ex-BI Awardee 2024 - 2026",
  shortBio:
    "Informatics Engineering graduate (GPA 3.95/4.00) and Treasury Data Analyst at Pelindo Terminal Petikemas, turning SAP, SQL, and time-series data into actionable business decisions.",
  bio: "Informatics Engineering graduate (GPA 3.95/4.00) and Treasury Data Analyst at Pelindo Terminal Petikemas, building dashboards, pivot reports, and SAP data extraction workflows for the Finance & Taxation Division. Skilled in SQL, Python, and time-series forecasting, with prior experience leading a team in business and technology analysis as Co-Founder of Angkasa Agency Group. Interested in turning data into business insight and supporting better decisions through analytics. Seeking Data Analyst or Business Intelligence roles.",
  email: "titisfajar984@gmail.com",
  phone: "+6285784031260",
  linkedin: "https://www.linkedin.com/in/tfajar",
  instagram: "https://instagram.com/tfajaaar",
  instagramHandle: "@tfajaaar",
  topSkills: [
    "Business Analysis",
    "Data & BI Analytics",
    "Google Ads",
    "Demand Generation",
    "SQL & Python",
    "UI/UX Design & Figma",
  ],
  languages: [
    { name: "Indonesian", level: "Native or Bilingual" },
    { name: "English", level: "Limited Working" },
  ],
};

export const ORGANIZATIONS = [
  "PT Pelindo Terminal Petikemas",
  "Central Bank of Indonesia (East Java)",
  "Angkasa Agency Group",
  "PT Imersa Solusi Teknologi",
  "Bangkit Academy (Google, GoTo, Traveloka)",
  "GenBI UPNVJT",
  "ParagonCorp (Novo Club)",
  "Yayasan Purbaya",
  "Youth Ranger Indonesia",
  "Indorelawan",
  "Trash Ranger Indonesia",
  "MySkill",
  "UPN Veteran Jawa Timur",
];

export const SKILL_PILLS_LEFT = [
  { label: "SQL & Python", color: "from-orange-500 to-amber-500" },
  { label: "Power BI & SAP", color: "from-orange-600 to-neutral-900" },
  { label: "Business Analysis", color: "from-amber-500 to-orange-600" },
];

export const SKILL_PILLS_RIGHT = [
  { label: "Time-Series Forecasting", color: "from-neutral-800 to-orange-600" },
  { label: "Google Ads & Demand Gen", color: "from-orange-500 to-red-600" },
  { label: "UI/UX & Figma", color: "from-neutral-900 to-orange-500" },
];

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Discover",
    description:
      "Memahami alur proses bisnis, kebutuhan stakeholder, serta melakukan audit sumber data mulai dari SAP, database SQL, hingga spreadsheet operasional.",
    rotate: "lg:-rotate-2",
  },
  {
    number: "02",
    title: "Analyze & Model",
    description:
      "Pembersihan data, eksplorasi statistik, pemodelan Machine Learning atau time-series forecasting, dan perancangan arsitektur KPI yang akurat.",
    rotate: "lg:rotate-1",
  },
  {
    number: "03",
    title: "Deliver",
    description:
      "Membangun dashboard interaktif, otomatisasi pelaporan mingguan/bulanan, serta dokumentasi sistem yang berdampak langsung pada efisiensi.",
    rotate: "lg:-rotate-1",
  },
];

export const SELECTED_WORKS = [
  {
    id: "fast-search",
    title: "Fast Search - Instant Local & Web Search Tool",
    folderLabel: "Fast Search",
    folderMeta: "Open Source · GitHub",
    subtitle: "github.com/titisfajar984/fast-search",
    tags: ["Search", "Performance", "GitHub"],
    impact: "Open Source Project",
    image: "/projects/analytics.webp",
    seed: 3,
    github: "https://github.com/titisfajar984/fast-search",
    files: [
      { name: "README.md", meta: "GitHub Repository", image: "/projects/analytics.webp" },
      { name: "Source Code", meta: "titisfajar984/fast-search", art: "dusk" },
    ],
    gradient: "from-orange-500/20 via-amber-500/20 to-neutral-900/20",
    description:
      "Proyek open-source Fast Search yang dikembangkan untuk mempercepat pencarian dan akses informasi secara instan dengan arsitektur ringan dan responsif.",
    highlights: [
      "Tersedia di repository GitHub: https://github.com/titisfajar984/fast-search",
      "Dirancang fokus pada kecepatan pencarian, efisiensi, dan pengalaman pengguna yang ringkas.",
    ],
    tools: ["GitHub", "JavaScript", "Search Optimization"],
  },
  {
    id: "giro-dashboard",
    title: "Giro Balance & Interest Return Dashboard",
    folderLabel: "Pelindo Treasury",
    folderMeta: "Rp 350M+ Impact",
    subtitle: "PT Pelindo Terminal Petikemas",
    tags: ["Dashboard", "SAP", "Finance"],
    impact: "Rp 350M+ Interest Potential",
    image: "/projects/giro.webp",
    seed: 5,
    files: [
      { name: "Giro Dashboard.pbix", meta: "25+ Accounts", image: "/projects/giro.webp" },
      {
        name: "SAP Pipeline.xlsx",
        meta: "~85% Time Cut",
        art: {
          style: "streak",
          colors: ["#fff7ed", "#fdba74", "#f97316", "#171717", "#ea580c", "#ffedd5"],
          scale: 0.7,
          warp: 1.5,
          angle: -0.5,
          gloss: 0.25,
        },
      },
      { name: "Interest Return Audit.pdf", meta: "9 Months · 6 Banks" },
    ],
    gradient: "from-orange-500/20 via-amber-500/20 to-neutral-900/20",
    description:
      "Membangun dashboard monitoring saldo giro terpusat untuk Divisi Finance & Taxation yang mencakup 25+ rekening di 6 bank berbeda, menggantikan rekapitulasi manual dan menstandarisasi ekstraksi data SAP.",
    highlights: [
      "Mencakup 25+ rekening giro di 6 bank secara real-time dan terstruktur.",
      "Menstandarisasi ekstraksi data SAP dan pivot reporting menjadi template reusable, memangkas waktu pelaporan mingguan hingga ~85%.",
      "Menganalisis imbal hasil bunga giro per bank selama 9 bulan dan mengidentifikasi potensi tambahan bunga sebesar Rp 350+ juta.",
    ],
    tools: ["SAP", "Excel / Pivot", "Power BI", "Financial Analysis"],
  },
  {
    id: "papan-pasar",
    title: "Papan Pasar - Food Price Forecasting",
    folderLabel: "Papan Pasar AI",
    folderMeta: "37.37% MAPE Cut",
    subtitle: "Skripsi / Temporal Convolutional Network",
    tags: ["Deep Learning", "Python", "Forecasting"],
    impact: "37.37% MAPE Reduction",
    image: "/projects/papan-pasar.webp",
    seed: 9,
    files: [
      { name: "TCN Model Weights", meta: "Optuna Tuned", image: "/projects/papan-pasar.webp" },
      { name: "PIHPS 2017-2026", meta: "10 Commodities", art: "dusk" },
      { name: "Skripsi Evaluation.pdf", meta: "MAPE -37.37%" },
    ],
    gradient: "from-amber-500/20 via-orange-600/20 to-neutral-950/20",
    description:
      "Sistem prediksi harga 10 komoditas pangan strategis Jawa Timur menggunakan data historis PIHPS (2017-2026) dengan arsitektur Temporal Convolutional Network (TCN) dan dashboard interaktif.",
    highlights: [
      "Mengolah data time-series 10 komoditas pangan Jawa Timur periode 2017-2026.",
      "Mengoptimalkan model TCN hingga mampu menurunkan nilai error (MAPE) sebesar 37.37%.",
      "Menyajikan hasil prediksi ke dalam dashboard Papan Pasar untuk pemantauan tren harga.",
    ],
    tools: ["Python", "PyTorch / TensorFlow", "Optuna", "Time-Series"],
  },
  {
    id: "tanicare",
    title: "TaniCare - Smart Agriculture ML & API",
    folderLabel: "TaniCare ML",
    folderMeta: "Top Graduate",
    subtitle: "Bangkit Academy 2024 Distinction",
    tags: ["Machine Learning", "Kotlin", "Figma"],
    impact: "Top Graduate Project",
    image: "/projects/tanicare.webp",
    seed: 14,
    files: [
      { name: "Crop Health Vision", meta: "TensorFlow", image: "/projects/tanicare.webp" },
      { name: "Android & REST API", meta: "Kotlin · Flask", art: "verdant" },
      { name: "Capstone Brief.pdf", meta: "Distinction" },
    ],
    gradient: "from-orange-400/20 via-orange-600/20 to-neutral-900/20",
    description:
      "Proyek capstone Bangkit Academy 2024 Batch 2 (Google, GoTo, Traveloka) dengan predikat Distinction. Mengembangkan aplikasi Android (Kotlin) dengan desain UI/UX Figma serta integrasi model Machine Learning deteksi kesehatan tanaman dan REST API.",
    highlights: [
      "Menyelesaikan 470+ jam (termasuk 300+ jam mobile development Kotlin & Android Studio) dengan 100% ketepatan waktu.",
      "Membangun aplikasi pertanian TaniCare dengan antarmuka Figma, model ML, dan Flask REST API.",
      "Meraih predikat Top Graduate (Distinction) pada Bangkit Academy 2024 Batch 2.",
    ],
    tools: ["Kotlin", "Android Studio", "Python", "TensorFlow", "Flask", "Figma"],
  },
  {
    id: "invoice-system",
    title: "Invoice & Payment Dashboard System",
    folderLabel: "Imersa Invoice",
    folderMeta: "65% Fewer Steps",
    subtitle: "PT Imersa Solusi Teknologi",
    tags: ["System Analysis", "Figma", "PHP"],
    impact: "50% Faster Processing & 65% Fewer Steps",
    image: "/projects/invoice.webp",
    seed: 21,
    files: [
      { name: "Figma Prototype.fig", meta: "10+ Wireframes", image: "/projects/invoice.webp" },
      { name: "Payment Dashboard", meta: "4 KPI Cards", art: "aurora" },
      { name: "BPMN & Fullstack.php", meta: "15+ Bugs Fixed" },
    ],
    gradient: "from-neutral-900/20 via-orange-500/20 to-amber-500/20",
    description:
      "Mengelola 2+ proyek klien untuk sistem dashboard pemantauan transaksi pembayaran digital, analisis proses bisnis, perancangan wireframe Figma, dan pengembangan fitur fullstack berbasis PHP.",
    highlights: [
      "Mengelola 2+ proyek klien sistem dashboard transaksi pembayaran digital serta menyelesaikan 15+ bug dalam sprint agile.",
      "Merancang 10+ wireframe dan prototipe Figma, termasuk admin dashboard dengan 4 KPI cards.",
      "Mengotomatiskan pembuatan invoice dan menyederhanakan alur kwitansi/pembayaran sehingga memangkas waktu pemrosesan hingga 50% dan langkah manual 65%.",
    ],
    tools: ["Figma", "System Analysis", "PHP", "BPMN", "Fullstack Dev"],
  },
  {
    id: "sales-finance-tracker",
    title: "Sales, Finance & Job Pipeline Trackers",
    folderLabel: "Automation Suite",
    folderMeta: "80% Manual Cut",
    subtitle: "Freelance Data Integration & Automation",
    tags: ["Apps Script", "Google Sheets", "JavaScript"],
    impact: "80% Manual Recording Cut",
    image: "/projects/tracker.webp",
    seed: 27,
    files: [
      { name: "Sales & Invoice Bot", meta: "Apps Script", image: "/projects/tracker.webp" },
      { name: "Finance Auto-PDF", meta: "Monthly Export", art: "glacier" },
      { name: "Job Pipeline Sheet", meta: "50+ Records" },
    ],
    gradient: "from-orange-500/20 via-neutral-800/20 to-orange-600/20",
    description:
      "Serangkaian sistem integrasi data dan dashboard otomatis untuk klien UMKM dan personal productivity, lengkap dengan generator laporan PDF bulanan dan penyimpanan Google Drive.",
    highlights: [
      "Membangun Sales Tracker dengan dashboard dan invoice PDF otomatis, memangkas pencatatan manual hingga 80%.",
      "Mengembangkan Finance Tracker dengan pemantauan anggaran dan laporan PDF bulanan otomatis untuk 20 transaksi/bulan.",
      "Membuat Job Application Tracker dengan metrik pipeline otomatis dan penyimpanan Drive untuk 50+ data.",
    ],
    tools: ["Google Apps Script", "JavaScript", "Google Sheets", "Drive API"],
  },
  {
    id: "mpstore-sentiment",
    title: 'SVM Sentiment Analysis ("Mpstore - Super App UMKM")',
    folderLabel: "JIP NLP Research",
    folderMeta: "90% Accuracy",
    subtitle: "JIP Journal Publication",
    tags: ["NLP", "SVM", "Python"],
    impact: "90% Accuracy & 0.92 Precision",
    image: "/projects/sentiment.webp",
    seed: 33,
    files: [
      { name: "SVM Classifier.ipynb", meta: "0.92 Precision", image: "/projects/sentiment.webp" },
      { name: "3,992 Reviews Corpus", meta: "TF-IDF Matrix", art: "ember" },
      { name: "JIP Journal Paper.pdf", meta: "Published" },
    ],
    gradient: "from-orange-600/20 via-neutral-900/20 to-amber-500/20",
    description:
      'Publikasi ilmiah pada Jurnal JIP berjudul "Implementasi Support Vector Machine untuk Analisis Sentimen Aplikasi Mpstore - Super App UMKM" menggunakan dataset 3,992 ulasan pengguna.',
    highlights: [
      "Mengumpulkan dan melakukan preprocessing pada 3,992 ulasan aplikasi MPStore untuk pemodelan NLP.",
      "Mencapai akurasi klasifikasi sebesar 90% dengan positive precision 0.92.",
      "Dipublikasikan secara resmi pada Jurnal JIP sebagai kontribusi riset analisis sentimen produk digital UMKM.",
    ],
    tools: ["Python", "Scikit-Learn", "SVM", "NLP"],
  },
  {
    id: "ilmu-audit",
    title: "ISO/IEC 27001:2022 IT Security Audit",
    folderLabel: "ISO 27001 Audit",
    folderMeta: "FMEA & Gap",
    subtitle: "ILMU E-Learning Platform",
    tags: ["IT Audit", "ISO 27001", "FMEA"],
    impact: "Gap Analysis & Risk Scoring",
    image: "/projects/audit.webp",
    seed: 42,
    files: [
      { name: "Security Controls Map", meta: "ISO 27001:2022", image: "/projects/audit.webp" },
      {
        name: "FMEA Risk Matrix",
        meta: "Severity Scoring",
        art: {
          style: "marble",
          colors: ["#09090b", "#27272a", "#ea580c", "#f97316", "#fed7aa"],
          scale: 0.7,
          warp: 3.1,
          angle: 0.6,
          gloss: 0.5,
          veins: 0.45,
        },
      },
      { name: "Mitigation Roadmap.pdf", meta: "Audit Report" },
    ],
    gradient: "from-neutral-950/20 via-orange-500/20 to-amber-400/20",
    description:
      "Audit tata kelola dan keamanan informasi pada platform e-learning ILMU berdasarkan standar internasional ISO/IEC 27001:2022.",
    highlights: [
      "Melakukan gap analysis menyeluruh terhadap kontrol keamanan sistem e-learning.",
      "Menerapkan metode FMEA (Failure Mode and Effects Analysis) untuk penilaian skor risiko.",
      "Menyusun rekomendasi mitigasi risiko dan perbaikan kepatuhan standar keamanan.",
    ],
    tools: ["ISO/IEC 27001:2022", "FMEA", "Gap Analysis", "IT Governance"],
  },
];

export const EXPERIENCES = [
  {
    id: "pelindo",
    image: "/experience/exp-pelindo.webp",
    category: "work",
    role: "Treasury Data Analyst",
    company: "PT Pelindo Terminal Petikemas",
    location: "Surabaya, Jawa Timur",
    period: "Sept 2026 - Present",
    summary:
      "Mengelola analisis data keuangan dan treasury pada Divisi Finance & Taxation, membangun dashboard saldo giro serta otomatisasi ekstraksi data SAP.",
    metrics: [
      { label: "Reporting Time Saved", value: "~85%" },
      { label: "Interest Potential", value: "Rp 350M+" },
      { label: "Bank Accounts", value: "25+ / 6 Banks" },
    ],
    highlights: [
      "Membangun dashboard saldo giro yang mencakup 25+ rekening di 6 bank, menggantikan rekapitulasi saldo manual.",
      "Menstandarisasi ekstraksi data SAP dan pivot reporting menjadi template yang dapat digunakan ulang, memangkas waktu pelaporan mingguan hingga ~85%.",
      "Menganalisis imbal hasil bunga giro per bank selama 9 bulan dan mengidentifikasi potensi tambahan bunga lebih dari Rp 350 juta.",
    ],
    tools: ["SAP", "Power BI", "Excel Pivot", "Financial Analytics"],
  },
  {
    id: "angkasa",
    image: "/experience/exp-angkasa.webp",
    category: "work",
    role: "Co-Founder & Chief Technology Officer (CTO)",
    company: "Angkasa Agency Group",
    location: "Surabaya / Hybrid",
    period: "Jun 2025 - Oct 2026",
    summary:
      "Memimpin analisis bisnis & teknologi, mengawasi tim developer/desainer/kreator konten, dan menghadirkan platform digital berbasis WordPress, SEO, serta branding untuk klien UMKM.",
    metrics: [
      { label: "Turnaround Faster", value: "30%" },
      { label: "On-Time Delivery", value: "95%" },
      { label: "SMEs & Projects", value: "8+ SMEs / 5+ Projects" },
    ],
    highlights: [
      "Memimpin pengembangan dan pemeliharaan 5+ proyek digital klien termasuk website, sistem branding, dan platform bisnis dengan pemangkasan turnaround time 30%.",
      "Menganalisis data ordering-journey dari 8+ klien UMKM, menilai kesiapan digital 8 UMKM, dan menghadirkan 3+ landing page berbasis SEO.",
      "Mengawasi tim multidisiplin (developer, designer, content creator) serta mengimplementasikan solusi web responsif berbasis WordPress dan teknologi modern.",
    ],
    tools: ["Business Analysis", "Product Strategy", "WordPress", "SEO", "Project Management"],
  },
  {
    id: "bi-seasonal",
    image: "/experience/exp-bi.webp",
    category: "work",
    role: "Project Seasonal (East Java Region)",
    company: "Central Bank of Indonesia (Bank Indonesia)",
    location: "Surabaya, Jawa Timur",
    period: "Aug 2025 - Sep 2026",
    summary:
      "Memfasilitasi berbagai program literasi keuangan nasional dan regional Bank Indonesia Jawa Timur, layanan penukaran uang baru, sinkronisasi data transaksi, hingga Museum Tour Guide di De Javasche Bank.",
    metrics: [
      { label: "Tenure", value: "1 Yr 2 Mos" },
      { label: "Major Events", value: "QRIS & FESyar" },
      { label: "Venue", value: "De Javasche Bank" },
    ],
    highlights: [
      "Menjadi Fasilitator QRIS Jelajah Indonesia Se-Jawa 2026, Panitia Puncak Pekan QRIS Nasional 2026 Jawa Timur, serta Panitia Registrasi Festival Ekonomi Syariah 2025 & Mall Siap QRIS Tap 2026 di Ciputra World.",
      "Mengelola operasional layanan publik dan guest relations pada layanan penukaran uang baru, sinkronisasi data transaksi, serta menjadi Museum Tour Guide Women of Light 2026 di De Javasche Bank.",
      "Menangani registrasi pengunjung, manajemen alur peserta, dan koordinasi logistik end-to-end untuk inisiatif ekonomi, budaya, dan perbankan Bank Indonesia.",
    ],
    tools: ["Event Operations", "Data Synchronization", "Public Relations", "Financial Literacy"],
  },
  {
    id: "freelance",
    image: "/projects/tracker.webp",
    category: "work",
    role: "Data Integration & Dashboard Developer",
    company: "Freelance",
    location: "Remote",
    period: "2025 - 2026",
    summary:
      "Mengembangkan solusi integrasi data, tracker keuangan, dan dashboard otomatis untuk berbagai klien menggunakan Google Workspace & JavaScript.",
    metrics: [
      { label: "Manual Recording Cut", value: "80%" },
      { label: "Client Dashboards", value: "3 Projects" },
      { label: "Pipeline Records", value: "50+ Automated" },
    ],
    highlights: [
      "Menyelesaikan 3 proyek dashboard klien menggunakan Google Sheets, Apps Script, dan JavaScript.",
      "Membangun sales tracker dengan dashboard dan invoice PDF otomatis, memangkas pencatatan manual hingga 80%.",
      "Mengembangkan finance tracker dengan pemantauan anggaran dan laporan PDF bulanan otomatis untuk 20 transaksi per bulan.",
      "Membuat job application tracker dengan metrik pipeline otomatis dan penyimpanan Google Drive untuk 50+ data.",
    ],
    tools: ["Google Apps Script", "JavaScript", "Google Sheets", "PDF Automation"],
  },
  {
    id: "imersa",
    image: "/projects/invoice.webp",
    category: "work",
    role: "Business Process & System Analyst",
    company: "PT Imersa Solusi Teknologi",
    location: "Hybrid",
    period: "Feb 2025 - Jul 2025",
    summary:
      "Mengelola 2+ proyek klien untuk dashboard pemantauan pembayaran digital, analisis proses bisnis, perancangan wireframe Figma, dan pengembangan fitur fullstack PHP.",
    metrics: [
      { label: "Invoice Time Cut", value: "50% / 65% Steps" },
      { label: "Bugs Resolved", value: "15+ Sprints" },
      { label: "Figma Prototypes", value: "10+ Screens" },
    ],
    highlights: [
      "Mengelola 2+ proyek klien dalam membangun sistem dashboard transaksi untuk pemantauan pembayaran digital.",
      "Meningkatkan keandalan sistem dengan menyelesaikan 15+ bug dan mengoptimalkan performa aplikasi pada sprint agile serta berkontribusi pada pengembangan frontend dan backend.",
      "Merancang 10+ wireframe/prototipe Figma (termasuk admin dashboard dengan 4 KPI cards) dan memangkas waktu pemrosesan invoice hingga 50% (65% langkah manual berkurang).",
    ],
    tools: ["Figma", "System Analysis", "PHP", "Fullstack Dev", "Agile Sprints"],
  },
  {
    id: "purbaya",
    image: "/experience/exp-academic.webp",
    category: "work",
    role: "IT Admin",
    company: "Yayasan Purbaya",
    location: "Surabaya, Jawa Timur",
    period: "Oct 2023 - Nov 2024",
    summary:
      "Mengelola administrasi data yayasan untuk pelaporan ke Kementerian Pendidikan dan Kebudayaan serta penyusunan laporan dana hibah Program Kebudayaan Dana Indonesiana.",
    metrics: [
      { label: "Tenure", value: "1 Yr 2 Mos" },
      { label: "Program", value: "Dana Indonesiana" },
      { label: "Focus", value: "Data Compliance" },
    ],
    highlights: [
      "Bertanggung jawab atas pengelolaan dan validasi data yayasan yang disubmit ke Kementerian Pendidikan dan Kebudayaan.",
      "Menyusun Foundation Fund Report untuk pengajuan pendanaan pemerintah pada Program Kebudayaan Dana Indonesiana.",
      "Melakukan rekapitulasi bukti data (evidence recapitulation) untuk memastikan akurasi dan kepatuhan regulasi.",
    ],
    tools: ["Data Administration", "Reporting", "Regulatory Compliance", "Spreadsheets"],
  },
  {
    id: "lecturer-helper",
    image: "/experience/exp-academic.webp",
    category: "work",
    role: "Lecturer Helper (Academic & IT Support)",
    company: "Project With Lecturer (UPNVJT)",
    location: "Surabaya, Jawa Timur",
    period: "Oct 2022 - Mar 2024",
    summary:
      "Mendukung dosen selama 1,5 tahun dalam penerjemahan jurnal akademik Inggris-Indonesia, tim IT webinar/seminar, dan kompilasi dokumen pengajuan Guru Besar.",
    metrics: [
      { label: "Duration", value: "1 Yr 6 Mos" },
      { label: "Support", value: "IT & Research" },
      { label: "Milestone", value: "Professorship Docs" },
    ],
    highlights: [
      "Membantu dosen menerjemahkan jurnal, paper ilmiah, dan buku akademik dari bahasa Inggris ke bahasa Indonesia.",
      "Menjadi bagian dari tim IT dosen dalam penyelenggaraan berbagai webinar, seminar, dan proyek akademik lainnya.",
      "Meringkas dokumen pengabdian masyarakat, unsur penunjang, penelitian, dan pendidikan untuk berkas pengajuan Guru Besar (Professorship confirmation) serta menyiapkan tugas kelas internasional.",
    ],
    tools: ["Academic Research", "IT Event Support", "Document Management", "Translation"],
  },
  {
    id: "genbi",
    image: "/experience/exp-genbi.webp",
    category: "leadership",
    role: "Co-Leader / Vice Chairman",
    company: "Generasi Baru Indonesia (GenBI) UPNVJT",
    location: "Surabaya, Jawa Timur",
    period: "Aug 2025 - Aug 2026",
    summary:
      "Memimpin perencanaan strategis dan operasional 6 divisi serta 100+ anggota aktif di Jawa Timur untuk menjalankan program edukasi, sosial, dan kemitraan Bank Indonesia.",
    metrics: [
      { label: "Programs Led", value: "15+ Programs" },
      { label: "Satisfaction / On-Time", value: "95% / 90%+" },
      { label: "Active Network", value: "100+ Members" },
    ],
    highlights: [
      "Mengoordinasikan 15+ program pengembangan pendidikan, sosial, dan kepemimpinan yang melibatkan 100+ anggota aktif di Jawa Timur.",
      "Mengawasi 6 divisi dalam mengeksekusi aktivitas bulanan organisasi dengan tingkat ketepatan waktu 90%+ dan kepuasan peserta 95%.",
      "Memantau alur operasional dan pelaporan 10+ aktivitas strategis tahunan, membangun kemitraan eksternal, dan mewakili organisasi pada forum regional.",
    ],
    tools: ["Leadership", "Strategic Planning", "Stakeholder Engagement", "Program Monitoring"],
  },
  {
    id: "novoclub",
    image: "/experience/exp-genbi.webp",
    category: "leadership",
    role: "Head of Division Program & Project (Region 6)",
    company: "Novo Club by ParagonCorp",
    location: "Surabaya, Jawa Timur",
    period: "Oct 2023 - Nov 2024",
    summary:
      "Memimpin divisi Program & Project untuk Region 6, merancang format acara edukatif, kolaborasi langsung dengan Paragon, serta pengelolaan anggaran dan jadwal.",
    metrics: [
      { label: "On-Time Completion", value: "100%" },
      { label: "Engagement Boost", value: "+40%" },
      { label: "Participants", value: "300+ People" },
    ],
    highlights: [
      "Memimpin perencanaan dan eksekusi 5+ program dan acara kolaborasi bersama Paragon untuk 300+ peserta dengan tingkat penyelesaian 100% tepat waktu.",
      "Mengembangkan format acara edukatif baru serta meningkatkan keterlibatan peserta hingga 40% melalui evaluasi kinerja terukur.",
      "Mengimplementasikan metodologi manajemen acara yang efisien untuk penghematan biaya serta mengoordinasikan 20+ anggota tim lintas fungsi.",
    ],
    tools: ["Program Management", "Event Methodology", "Cross-functional Team", "Evaluation"],
  },
  {
    id: "yri",
    image: "/experience/exp-community.webp",
    category: "leadership",
    role: "Lead Coordinator in Surabaya (East Java Staff)",
    company: "Youth Ranger Indonesia",
    location: "Surabaya, Jawa Timur",
    period: "Oct 2023 - Oct 2024",
    summary:
      "Memimpin koordinasi kegiatan regional Surabaya melalui perencanaan strategis, eksekusi acara, dan evaluasi program pemberdayaan generasi muda.",
    metrics: [
      { label: "Duration", value: "1 Yr 1 Mo" },
      { label: "Region", value: "Surabaya / East Java" },
      { label: "Focus", value: "Youth Leadership" },
    ],
    highlights: [
      "Terlibat aktif dalam perencanaan strategis, eksekusi acara, dan evaluasi program kepemudaan di Surabaya.",
      "Menggerakkan kolaborasi tim regional agar setiap inisiatif komunitas berjalan lancar dan memberi dampak positif.",
    ],
    tools: ["Strategic Planning", "Youth Empowerment", "Program Evaluation"],
  },
  {
    id: "bangkit",
    image: "/projects/tanicare.webp",
    category: "training",
    role: "Mobile Development Cohort (Distinction Graduate)",
    company: "Bangkit Academy (Google, GoTo, Traveloka)",
    location: "Remote / Indonesia",
    period: "Sep 2024 - Dec 2024",
    summary:
      "Menyelesaikan program Bangkit Academy 2024 Batch 2 Mobile Development dengan predikat Distinction, membangun aplikasi Android TaniCare menggunakan Kotlin, Figma, dan Machine Learning API.",
    metrics: [
      { label: "Training Hours", value: "470+ Hours" },
      { label: "On-Time Submission", value: "100%" },
      { label: "Graduate Tier", value: "Distinction" },
    ],
    highlights: [
      "Menyelesaikan 470+ jam pelatihan intensif (termasuk 300+ jam pengembangan Android dengan Kotlin dan Android Studio).",
      "Membangun aplikasi capstone bertema pertanian TaniCare dengan UI/UX Figma, model Machine Learning, dan REST API.",
      "Menuntaskan seluruh submission level beginner hingga intermediate dengan ketepatan waktu 100% dan meraih predikat Top Graduate.",
    ],
    tools: ["Kotlin", "Android Studio", "Figma", "Flask API", "Machine Learning"],
  },
  {
    id: "indorelawan",
    image: "/experience/exp-community.webp",
    category: "volunteer",
    role: "Community Facilitator (Generasi Literasi)",
    company: "Indorelawan x Novo Club Batch 3",
    location: "Remote / Indonesia",
    period: "Jun 2024 - Aug 2024",
    summary:
      "Mendampingi 4 kelompok peserta dalam proyek sosial Generasi Literasi dengan pemantauan progres berbasis Google Sheets.",
    metrics: [
      { label: "Groups Guided", value: "4 Groups" },
      { label: "Program", value: "Generasi Literasi" },
      { label: "Tracking", value: "Google Sheets" },
    ],
    highlights: [
      "Memandu dan memastikan 4 kelompok berbeda memiliki arahan dan sumber daya untuk menyelesaikan target proyek.",
      "Menjadi penghubung komunikasi antara peserta dengan mentor serta menyelesaikan hambatan tim secara cepat.",
      "Memantau performa kelompok menggunakan Google Sheets untuk memberikan umpan balik berbasis data.",
    ],
    tools: ["Community Facilitation", "Google Sheets", "Performance Tracking"],
  },
  {
    id: "myskill",
    image: "/projects/analytics.webp",
    category: "training",
    role: "Fullstack Bootcamp UI/UX Design Batch 13",
    company: "MySkill",
    location: "Remote / Indonesia",
    period: "Feb 2024 - Mar 2024",
    summary:
      "Pelatihan intensif end-to-end UI/UX Design dan pengembangan aplikasi web mulai dari user research, wireframing, prototyping Figma, hingga integrasi frontend & backend.",
    metrics: [
      { label: "Duration", value: "2 Months" },
      { label: "Batch", value: "Batch 13" },
      { label: "Focus", value: "UX to Fullstack" },
    ],
    highlights: [
      "Menguasai proses desain menyeluruh meliputi user research, wireframing, dan prototyping interaktif di Figma.",
      "Mengintegrasikan antarmuka UX yang intuitif dengan teknologi pengembangan web frontend dan backend.",
    ],
    tools: ["Figma", "User Research", "Wireframing", "Web Development"],
  },
  {
    id: "trash-ranger",
    image: "/experience/exp-community.webp",
    category: "volunteer",
    role: "Event and Mapping Division Staff",
    company: "Trash Ranger Indonesia",
    location: "Surabaya, Jawa Timur",
    period: "Oct 2023 - Dec 2023",
    summary:
      "Relawan divisi Event & Mapping yang berkontribusi dalam eksekusi aksi lingkungan dan pemetaan spasial di wilayah Jawa Timur.",
    metrics: [
      { label: "Programs", value: "2 Actions" },
      { label: "Division", value: "Event & Mapping" },
      { label: "Region", value: "East Java" },
    ],
    highlights: [
      "Berpartisipasi dalam perencanaan, koordinasi, dan implementasi acara sukarelawan lingkungan bersama Trash Ranger East Java.",
      "Mendukung inisiatif pemetaan spasial untuk representasi area aksi lingkungan yang akurat dan efektif.",
    ],
    tools: ["Event Coordination", "Spatial Mapping", "Environmental Volunteer"],
  },
];

export const PUBLICATIONS = [
  {
    title: 'Implementasi Support Vector Machine untuk Analisis Sentimen Aplikasi "Mpstore - Super App UMKM"',
    venue: "Jurnal JIP (Peer-Reviewed Journal)",
    badge: "90% Accuracy · 0.92 Precision",
    summary:
      "Menganalisis 3,992 ulasan pengguna aplikasi MPStore menggunakan pipeline NLP dan klasifikasi Support Vector Machine (SVM).",
  },
  {
    title: "Forecasting Harga 10 Komoditas Pangan Strategis Jawa Timur Menggunakan Temporal Convolutional Network (TCN)",
    venue: "Undergraduate Thesis · UPNVJT (2017 - 2026 Dataset)",
    badge: "37.37% MAPE Reduction",
    summary:
      "Mengolah data time-series historis PIHPS dan mengoptimalkan arsitektur TCN dengan Optuna serta dashboard Papan Pasar.",
  },
  {
    title: "Audit Keamanan Informasi Platform E-Learning ILMU Berbasis ISO/IEC 27001:2022 & FMEA",
    venue: "IT Governance & Security Audit Project",
    badge: "ISO/IEC 27001:2022",
    summary:
      "Evaluasi kesenjangan kontrol keamanan informasi (gap analysis) dan pemeringkatan skor risiko dengan metode Failure Mode and Effects Analysis.",
  },
];

export const EDUCATION_ACHIEVEMENTS = {
  university: 'UPN "Veteran" Jawa Timur',
  degree: "Bachelor of Informatics Engineering",
  period: "Jun 2022 - Sep 2026",
  gpa: "3.95 / 4.00",
  schools: [
    {
      school: 'Universitas Pembangunan Nasional "Veteran" Jawa Timur',
      degree: "S1 Informatics Engineering",
      period: "Jun 2022 - Sep 2026",
      badge: "GPA 3.95 / 4.00",
    },
    {
      school: "SMAN 2 Blitar",
      degree: "Sekolah Menengah Atas",
      period: "2019 - 2022",
      badge: "Kota Blitar, Jawa Timur",
    },
  ],
  academicHighlights: [
    "Thesis: Temporal Convolutional Network (TCN) forecasting prices of 10 East Java food commodities (PIHPS 2017-2026), cutting MAPE by up to 37.37%, plus Papan Pasar dashboard.",
    "Publication: SVM sentiment analysis of 3,992 MPStore app reviews, achieving 90% accuracy and 0.92 positive precision (JIP Journal).",
    "IT Audit: ISO/IEC 27001:2022 audit of the ILMU e-learning platform with gap analysis and FMEA risk scoring.",
    "Bangkit Academy 2024 (Google, GoTo, Traveloka): 470+ hours of Android & ML training, Distinction graduate, built TaniCare ML model and API.",
  ],
  achievements: [
    "Bank Indonesia Scholarship Awardee for 2 periods (2024/2025 & 2025/2026).",
    'Recipient of the "Best Awardee" recognition for the Bank Indonesia scholarship across East Java, representing UPNVJT chapter.',
    "Top Graduate (Distinction), Bangkit Academy 2024 Batch 2 (Google, GoTo, Traveloka).",
    "Best Paper Region East Java, Youth Economic Leadership Program, Bank Indonesia East Java.",
  ],
  volunteer: [
    "Community Facilitator for Generasi Literasi (Indorelawan x Paragon Novo Club Batch 3), guiding 4 groups with data-driven tracking.",
    "Event & Mapping Division Staff in 2 environmental volunteer programs with Trash Ranger Indonesia (East Java).",
    "Served as Committee & Facilitator across Bank Indonesia financial literacy and campus educational initiatives.",
  ],
  certifications: [
    "JSQO - Junior Customer Relationship Management (BNSP Certified)",
    "Belajar Dasar Structured Query Language / SQL (Dicoding Indonesia)",
    "Berkarir di bidang Project Management (Microsoft)",
    "AI Fluency: Framework and Foundation (Anthropic)",
    "Introduction to UI/UX Design and Figma",
    "Fullstack Bootcamp UI/UX Design Batch 13 (MySkill)",
    "Create and Convert Demand with Demand Gen (Google)",
    "Alibaba Cloud Certification (Alibaba Cloud)",
    "Project Management 101: PMP Certification Training (Simplilearn)",
    "Belajar Dasar Git dengan GitHub (Dicoding Indonesia)",
    "Memulai Dasar Pemrograman untuk Menjadi Pengembang Software (Dicoding Indonesia)",
  ],
};

export const FULL_SKILLS = [
  {
    category: "Data & BI Analytics",
    items: [
      "SQL",
      "Python (pandas, NumPy, SciPy, XGBoost)",
      "SAP Data Extraction",
      "Power BI",
      "Google Sheets",
      "Google Apps Script",
      "Dashboard Development",
      "Time-Series Forecasting",
      "Sentiment Analysis (NLP)",
    ],
  },
  {
    category: "Machine Learning & AI",
    items: [
      "TensorFlow",
      "PyTorch",
      "Optuna",
      "Temporal Convolutional Network (TCN)",
      "Support Vector Machine (SVM)",
      "AI Fluency",
    ],
  },
  {
    category: "Business, Marketing & Governance",
    items: [
      "Business Process Analysis",
      "Requirements Analysis",
      "Google Ads",
      "Demand Generation",
      "Junior CRM (BNSP)",
      "ISO/IEC 27001:2022",
      "FMEA Risk Scoring",
      "Project Management",
    ],
  },
  {
    category: "Design, Web & Mobile",
    items: [
      "Figma (UI/UX Wireframing)",
      "JavaScript",
      "React.js",
      "WordPress",
      "PHP",
      "Flask",
      "Kotlin & Android Studio",
      "HTML & CSS",
    ],
  },
  {
    category: "Tools, Leadership & Languages",
    items: [
      "Jira & Trello",
      "Notion & Microsoft Project",
      "Google Colab & Kaggle",
      "Git & GitHub",
      "Leadership & Event Ops",
      "Indonesian (Native or Bilingual)",
      "English (Limited Working)",
    ],
  },
];
