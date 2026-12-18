import { PortfolioData, SkillCategory, Project, Certificate, SocialLink } from '@/types';
export const portfolioData: PortfolioData = {
  hero: {
    name: 'Khairul Rizky',
    subtitle: 'Available for Full-Time & High-Impact Projects',
    title: 'Software Engineer & Full-Stack Architect',
    description: 'Membangun platform web dan aplikasi mobile berkinerja tinggi, terukur (scalable), dan elegan secara visual dengan standar industri global.',
    photo: '/images/profile.jpg',
  },
  stats: {
    years: 3,
    projects: 50,
    clients: 30,
  },
  about: {
    role: 'Full-Stack Software Engineer',
    paragraphs: [
      'Halo! Saya Khairul Rizky, seorang Software Engineer yang berdedikasi menciptakan produk digital modern dengan pengalaman pengguna (UX) yang mulus dan performa tinggi.',
      'Berfokus pada arsitektur perangkat lunak yang bersih (clean architecture), pengujian otomatis, serta integrasi sistem cloud, saya membantu bisnis dari ideasi hingga peluncuran sistem berskala besar.',
    ],
  },
  experience: [
    {
      period: '2025 - Present',
      role: 'Software Engineer',
      company: 'Dinas Komunikasi dan Informatika Kota Padang',
      description: 'Memimpin arsitektur microservices dan frontend web skala enterprise. Mengoptimalkan pipeline CI/CD serta performa query database yang meningkatkan efisiensi load time hingga 42%.',
      technologies: ['React', 'Next.js', 'Vue.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker', 'Flutter'],
    },
    // {
    //   period: '2021 - 2023',
    //   role: 'Full-Stack Developer',
    //   company: 'Digital Innovate ID',
    //   description: 'Mengembangkan aplikasi e-commerce & SaaS terintegrasi payment gateway (Midtrans/Stripe), RESTful APIs & WebSocket real-time untuk klien skala nasional dan internasional.',
    //   technologies: ['JavaScript', 'React', 'Express.js', 'MongoDB', 'TailwindCSS', 'AWS'],
    // },
    // {
    //   period: '2020 - 2021',
    //   role: 'Frontend Developer (Intern)',
    //   company: 'CodeCraft Studio',
    //   description: 'Membangun komponen UI responsif berbasis design system Figma, memastikan aksesibilitas (a11y), cross-browser compatibility, dan animasi interaktif yang seamless.',
    //   technologies: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Figma', 'Git'],
    // },
  ],
  contact: {
    email: 'khrizki95@gmail.com',
    location: 'Padang, Sumatera Barat, Indonesia (Open to Remote)',
  },
  social: [
    {
      name: 'github',
      url: 'https://github.com/khrizki',
      icon: 'fab fa-github',
      label: 'GitHub',
    },
    {
      name: 'linkedin',
      url: 'https://www.linkedin.com/in/khairul-rizki-6a0540323/',
      icon: 'fab fa-linkedin',
      label: 'LinkedIn',
    },
    {
      name: 'email',
      url: 'mailto:khrizki95@gmail.com',
      icon: 'fas fa-envelope',
      label: 'Email',
    },
  ],
};

export const skillsData: SkillCategory[] = [
  {
    title: 'Frontend Architecture',
    icon: 'fas fa-laptop-code',
    skills: [
      { name: 'React / Next.js', level: 95, icon: 'fab fa-react' },
      { name: 'TypeScript', level: 90, icon: 'fab fa-js' },
      { name: 'Tailwind CSS', level: 95, icon: 'fab fa-css3-alt' },
      { name: 'HTML5 & Canvas', level: 98, icon: 'fab fa-html5' },
    ],
  },
  {
    title: 'Backend & Databases',
    icon: 'fas fa-server',
    skills: [
      { name: 'Node.js & Express', level: 88, icon: 'fab fa-node-js' },
      { name: 'Python & FastAPI', level: 82, icon: 'fab fa-python' },
      { name: 'PostgreSQL & SQL', level: 85, icon: 'fas fa-database' },
      { name: 'MongoDB / NoSQL', level: 84, icon: 'fas fa-leaf' },
    ],
  },
  {
    title: 'DevOps & Tooling',
    icon: 'fas fa-sliders',
    skills: [
      { name: 'Git & GitHub Actions', level: 92, icon: 'fab fa-git-alt' },
      { name: 'Docker & Containers', level: 80, icon: 'fab fa-docker' },
      { name: 'Cloud Services', level: 78, icon: 'fas fa-cloud' },
      { name: 'Figma & Design Systems', level: 88, icon: 'fab fa-figma' },
    ],
  },
];

export const projectsData: Project[] = [
  {
    title: 'Enterprise E-Commerce Platform',
    description:
      'Platform e-commerce berskala penuh dengan manajemen inventaris real-time, integrasi payment gateway, dan analitik penjualan.',
    category: 'web',
    year: '2024',
    tags: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'TailwindCSS'],
    links: { github: 'https://github.com/khrizki', live: 'https://github.com/khrizki' },
    icon: 'fas fa-shopping-bag',
    problem:
      'Katalog dengan 12.000+ produk terasa berat saat dibuka, checkout gagal di jam sibuk, dan stok tidak sinkron antar kanal penjualan saat kampanye diskon besar.',
    solution:
      'Menerapkan rendering SSR dengan edge caching, sinkronisasi inventaris berbasis event melalui message queue, serta optimasi query PostgreSQL dengan indeks komposit dan pagination cursor.',
    impact:
      'Platform tetap stabil saat flash sale dengan lonjakan traffic 10x, waktu muat katalog turun signifikan, dan kegagalan checkout hilang selama kampanye.',
    metrics: [
      { value: '-61%', label: 'waktu muat katalog' },
      { value: '10x', label: 'lonjakan traffic terserap' },
      { value: '99.98%', label: 'uptime kampanye' },
    ],
    snippet: 'edge: { catalog: swr-60s, checkout: no-store }\nqueue: redis-stream://inventory-sync\ndb: postgres://… (index: composite)',
  },
  {
    title: 'AI-Powered Fitness Mobile App',
    description:
      'Aplikasi mobile pelacak kebugaran dengan pelatih bertenaga AI, statistik latihan harian, dan fitur sosial antar pengguna.',
    category: 'mobile',
    year: '2024',
    tags: ['React Native', 'TypeScript', 'Firebase', 'TailwindCSS'],
    links: { github: 'https://github.com/khrizki', live: 'https://github.com/khrizki' },
    icon: 'fas fa-heart-pulse',
    problem:
      'Pengguna kesulitan menjaga konsistensi latihan: program statis tidak beradaptasi dengan progres, dan input manual rekap latihan memakan waktu sehingga banyak berhenti di minggu kedua.',
    solution:
      'Membangun engine rekomendasi latihan yang menyesuaikan beban berdasarkan riwayat performa, input cepat via widget offline-first, serta notifikasi cerdas yang dijadwalkan ulang bila pengguna melewatkan sesi.',
    impact:
      'Retensi pengguna naik signifikan berkat program yang beradaptif, dan waktu input rekap latihan berkurang drastis sehingga kebiasaan mencatat terbentuk.',
    metrics: [
      { value: '+34%', label: 'retensi 30 hari' },
      { value: '85%', label: 'input via widget' },
      { value: '4.7/5', label: 'rating pengguna' },
    ],
    snippet: 'sync: offline-first (local → cloud)\nengine: adaptive-load v2\npush: smart-reschedule@missed-session',
  },
  {
    title: 'Collaborative Kanban Tool',
    description:
      'Aplikasi manajemen proyek kolaboratif dengan kanban board drag-and-drop dan aktivitas tim real-time.',
    category: 'web',
    year: '2023',
    tags: ['React', 'Express.js', 'Socket.io', 'MongoDB'],
    links: { github: 'https://github.com/khrizki', live: 'https://github.com/khrizki' },
    icon: 'fas fa-layer-group',
    problem:
      'Tim tersebar di beberapa zona waktu kehilangan konteks: kartu tertimpa ketika dua orang mengedit bersamaan, dan riwayat perpindahan tugas tidak terlacak sehingga rapat harian selalu mundur dari jadwal.',
    solution:
      'Menerapkan operasi konflik-resolve (OT ringan) di atas WebSocket untuk sinkronisasi kartu, ditambah feed aktivitas terstruktur yang mencatat setiap transisi status beserta aktor dan waktunya.',
    impact:
      'Konflik edit hilang sepenuhnya, transparansi alur kerja meningkat, dan rapat sinkronisasi harian tergantikan oleh feed aktivitas yang bisa dibaca asinkron.',
    metrics: [
      { value: '0', label: 'konflik edit' },
      { value: '<80ms', label: 'latensi sinkronisasi' },
      { value: '-3 jam', label: 'rapat per minggu' },
    ],
    snippet: 'ws: socket.io://board/:id\nsync: OT-lite (ops: move|assign|archive)\nhistory: append-only activity-log',
  },
  {
    title: 'Analytics Dashboard Design System',
    description:
      'Design system dan antarmuka dashboard analitik data dengan grafik interaktif dan tema gelap modern.',
    category: 'ui',
    year: '2023',
    tags: ['Figma', 'UI/UX Design', 'Design System', 'Prototyping'],
    links: { behance: 'https://github.com/khrizki', live: 'https://github.com/khrizki' },
    icon: 'fas fa-chart-pie',
    problem:
      'Lima tim produk membangun dashboard dengan gaya visual berbeda-beda — komponen tidak konsisten, aksesibilitas rendah, dan setiap iterasi desain memakan waktu berlebih karena dikerjakan dari nol.',
    solution:
      'Menyusun design system berbasis token (warna, spasi, tipografi) dengan 40+ komponen terdokumentasi, skema warna sesuai kontras WCAG AA, dan pustaka grafik dengan interaksi terstandar.',
    impact:
      'Konsistensi visual antar produk terjaga, waktu desain ke dev berkurang karena komponen tinggal dirakit, dan audit aksesibilitas lulus tanpa revisi besar.',
    metrics: [
      { value: '40+', label: 'komponen terdokumentasi' },
      { value: '-55%', label: 'waktu desain→dev' },
      { value: 'AA', label: 'kontras WCAG' },
    ],
    snippet: 'tokens: color|spacing|type-scale\ncharts: unified-interaction-v1\na11y: wcag-aa (verified)',
  },
  {
    title: 'Food Delivery & Real-Time Tracking',
    description:
      'Sistem pengiriman makanan dengan pelacakan lokasi driver berbasis peta, notifikasi push, dan review.',
    category: 'mobile',
    year: '2023',
    tags: ['React Native', 'Google Maps API', 'Node.js', 'Redis'],
    links: { github: 'https://github.com/khrizki', live: 'https://github.com/khrizki' },
    icon: 'fas fa-motorcycle',
    problem:
      'Pelanggan menelepon layanan konsumen terus-menerus hanya untuk bertanya posisi pesanan, sementara posisi driver di peta patah-patah dan boros baterai karena pembaruan lokasi terlalu agresif.',
    solution:
      'Menerapkan geofencing dan throttling adaptif pembaruan lokasi (jarak pendek = jarang update), interpolasi posisi agar pergerakan terasa mulus, serta push notification per tahap pengiriman.',
    impact:
      'Panggilan ke layanan konsumen menurun drastis, peta terasa mulus dengan konsumsi baterai jauh lebih hemat, dan kepuasan pengiriman meningkat.',
    metrics: [
      { value: '-48%', label: 'panggilan CS' },
      { value: '-35%', label: 'konsumsi baterai' },
      { value: '4.5/5', label: 'kepuasan pengiriman' },
    ],
    snippet: 'geo: adaptive-throttle (nearby → 10s)\npos: interpolate (linear)\npush: stage-update@order-flow',
  },
  {
    title: 'Real-Time Workspace Chat & Call',
    description:
      'Platform obrolan dan kolaborasi tim dengan ruang terenkripsi, panggilan suara/video WebRTC, dan berbagi berkas.',
    category: 'web',
    year: '2022',
    tags: ['WebRTC', 'Socket.io', 'Next.js', 'TailwindCSS'],
    links: { github: 'https://github.com/khrizki', live: 'https://github.com/khrizki' },
    icon: 'fas fa-comments',
    problem:
      'Percakapan tim tersebar di beberapa aplikasi tanpa jejak terpadu, dan kualitas panggilan menurun tajam ketika peserta melewati batas 6 orang.',
    solution:
      'Membangun arsitektur SFU ringan untuk routing media WebRTC, enkripsi end-to-end pada pesan, serta federasi ruang kerja agar seluruh percakapan memiliki satu jejak audit.',
    impact:
      'Panggilan tetap stabil hingga belasan peserta, riwayat komunikasi terpusat dan aman, dan waktu pencarian keputusan lama dalam percakapan berkurang drastis.',
    metrics: [
      { value: '14', label: 'peserta video stabil' },
      { value: 'E2E', label: 'enkripsi pesan' },
      { value: '-70%', label: 'waktu cari keputusan' },
    ],
    snippet: 'media: sfu-lite (webrtc)\nmsg: e2e-encrypted (double-ratchet)\nlog: federated audit-trail',
  },
];

export const certificatesData: Certificate[] = [
  {
    title: 'Magang Studi Independen Bersertifikat (MSIB)',
    issuer: 'Kampus Merdeka',
    program: 'Full-Stack Web Development',
    period: 'Angkatan 7 · 2024',
    description:
      'Menyelesaikan program Studi Independen Bersertifikat selama satu semester dengan learning path Full-Stack Web Development, mencakup pengembangan front-end, back-end, basis data, hingga proyek akhir kolaboratif bersama mitra industri.',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'REST API', 'Database'],
    icon: 'fas fa-graduation-cap',
    credentialUrl: '#',
  },
  {
    title: 'Junior Web Programmer',
    issuer: 'Badan Nasional Sertifikasi Profesi (BNSP)',
    program: 'Web Development',
    period: '2024',
    description:
      'Sertifikasi kompetensi Junior Web Programmer yang mencakup dasar-dasar pemrograman web, logika pemrograman, pengembangan antarmuka, serta praktik terbaik dalam membangun aplikasi web modern.',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'Git', 'Web Design'],
    icon: 'fas fa-code',
    credentialUrl: '#',
  },
];

export const navLinks = [
  { name: 'Beranda', href: '#home' },
  { name: 'Tentang', href: '#about' },
  { name: 'Pengalaman', href: '#experience' },
  { name: 'Keahlian', href: '#skills' },
  { name: 'Proyek', href: '#projects' },
  { name: 'Sertifikat', href: '#certificates' },
  { name: 'Kontak', href: '#contact' },
];
