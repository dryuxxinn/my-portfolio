import type {
  CertificateItem,
  EducationItem,
  ExperienceItem,
  ProfileSettings,
  ProjectItem,
  SkillItem,
  ToolItem,
} from "@/types/portfolio";

export const profileSettings: ProfileSettings = {
  full_name: "Bergas Ahmad Ardiansyah",
  brand_logo: "BAA",
  typed_roles: [
    "Cyber Security Engineer",
    "Network Engineer",
    "System Administrator",
  ],
  hero_bio:
    "Saya adalah praktisi jaringan yang berfokus pada rancangan jaringan dan keamanan sistem. Berpengalaman dalam konfigurasi router, pengelolaan server Linux dan Windows, serta perancangan topologi jaringan adaptif, saya juga mendalami Penetration Testing dan Cyber Forensic. Terbiasa menggunakan SIEM Wazuh, IDS Snort, dan optimasi server.",
  profile_image_url: "/assets/img/profile/profile.png",
  cv_pdf_url: "/CV Bergas Ardiansyah.pdf",
  location: "Depok, Indonesia",
  whatsapp_number: "6285179958005",
  whatsapp_display: "+62 851 7995 8005",
  email: "bgasrdy@gmail.com",
  github_url: "https://github.com/dryuxxinn",
  github_username: "Dryuxxinn",
  linkedin_url: "https://www.linkedin.com/in/bgasrdy/",
  linkedin_display: "Bergas Ahmad Ardiansyah",
  instagram_url: "https://www.instagram.com/bgasrdy/",
  instagram_username: "bgasrdy",
  blog_url: "https://blog.bgasrdy.my.id",
  cta_title: "Ready to Secure Your System?",
  cta_subtitle:
    "Mari berkolaborasi untuk membangun infrastruktur jaringan yang aman dan efisien.",
};

export const experiences: ExperienceItem[] = [
  {
    id: "exp-1",
    role: "Security Operations Center Analyst Internship",
    home_role: "SOC Analyst Internship",
    company: "PT. Krakatau Sarana Properti",
    period: "2025",
    short_summary:
      "Menganalisis log aktivitas, mendeteksi anomali jaringan, dan simulasi tools SIEM.",
    highlights: [
      "Merancang dan mensimulasikan tools keamanan jaringan untuk Server dan Endpoint menggunakan Tools SIEM",
      "Menganalisis log aktivitas (network traffic, firewall, IDS/IPS, endpoint) untuk mendeteksi anomali dan potensi serangan.",
      "Membantu investigasi insiden keamanan dengan mengumpulkan, mengkorelasikan, dan mendokumentasikan bukti digital.",
      "Berkolaborasi dengan tim IT dalam menanggapi insiden serta melakukan tindakan mitigasi awal.",
      "Melakukan riset sederhana tentang tren ancaman siber terbaru untuk meningkatkan efektivitas deteksi.",
    ],
    show_on_home: true,
    sort_order: 1,
  },
  {
    id: "exp-2",
    role: "Junior Data Analyst",
    home_role: "Junior Data Analyst",
    company: "Partai Persatuan Pembangunan",
    period: "2023 - 2024",
    short_summary:
      "Mengelola dan menganalisis data, serta menyusun pelaporan hasil analisis yang akurat.",
    highlights: [
      "Mengumpulkan, mengelola, dan menganalisis data menggunakan Microsoft Excel.",
      "Memastikan ketelitian dalam proses pengumpulan data agar hasil akurat dan konsisten.",
      "Mengorganisir data ke dalam format yang rapi serta mudah dipahami.",
      "Membuat laporan berdasarkan hasil analisis untuk mendukung kebutuhan tim atau manajemen.",
    ],
    show_on_home: true,
    sort_order: 2,
  },
  {
    id: "exp-3",
    role: "Parking System Technical Support 24/7 | DevOps, Server, and Network Administrator",
    company: "PT Bangsawan Cyberindo Indonesia",
    period: "May 2026 - Ongoing",
    short_summary:
      "Technical support 24/7 sistem parking gate, DevOps, administrasi server Linux/Windows, virtualisasi, dan jaringan.",
    highlights: [
      "Memberikan technical support 24/7 untuk sistem parking gate, termasuk troubleshooting perangkat gate, PC, server, dan komponen pendukung sistem.",
      "Mengelola dan memelihara server, virtual machine, serta infrastruktur IT untuk memastikan availability dan reliability layanan parking system.",
      "Melakukan administrasi server berbasis Linux dan Windows, termasuk konfigurasi, deployment, monitoring, maintenance, dan troubleshooting layanan.",
      "Mengelola lingkungan virtualisasi untuk menjalankan dan mendukung berbagai server serta layanan aplikasi.",
      "Mengelola infrastruktur jaringan, termasuk router, firewall, VPN, IP addressing, dan konektivitas antara server, PC, dan perangkat parking gate.",
      "Melakukan deployment, konfigurasi, monitoring, dan maintenance aplikasi serta layanan menggunakan Docker dan praktik DevOps.",
      "Mengelola domain, DNS, SSL/TLS, reverse proxy, serta layanan yang mendukung akses dan konektivitas sistem.",
      "Melakukan monitoring performa server dan jaringan serta menangani incident dan troubleshooting untuk meminimalkan downtime sistem.",
      "Melakukan troubleshooting dan maintenance hardware seperti PC, server, storage, network devices, dan perangkat pendukung parking system.",
      "Melakukan backup, maintenance, dokumentasi konfigurasi, serta evaluasi infrastruktur untuk meningkatkan reliability dan operational efficiency.",
    ],
    show_on_home: false,
    sort_order: 3,
  },
];

export const educations: EducationItem[] = [
  {
    id: "edu-1",
    institution: "Universitas Trilogi",
    home_institution: "Universitas Trilogi",
    major: "Teknik Informatika",
    home_major: "Teknik Informatika (S1)",
    period: "2025 - Sekarang",
    description:
      "Program Sarjana Teknik Informatika yang menekankan pengembangan kemampuan analisis, perancangan, dan implementasi sistem berbasis teknologi informasi.",
    show_on_home: true,
    sort_order: 1,
  },
  {
    id: "edu-2",
    institution: "CEP CCIT Fakultas Teknik Universitas Indonesia",
    home_institution: "CEP CCIT FT Universitas Indonesia",
    major: "Teknologi Informasi - Cyber Security",
    home_major: "Cyber Security",
    period: "2023 - 2025",
    description:
      "Program Profesional dari Universitas Indonesia. Saya berfokus pada Cyber Security, meliputi network security, penetration testing, incident response, digital forensics, serta implementasi sistem keamanan berbasis industri.",
    show_on_home: true,
    sort_order: 2,
  },
];

export const skills: SkillItem[] = [
  { id: "sk-1", description: "Proficient in Linux & Windows Server administration", sort_order: 1 },
  { id: "sk-2", description: "Skilled in network setup and topology design", sort_order: 2 },
  { id: "sk-3", description: "Experienced as Security Analyst and Incident Responder", sort_order: 3 },
  { id: "sk-4", description: "Hands-on with SIEM deployment (Wazuh) and log monitoring", sort_order: 4 },
  { id: "sk-5", description: "Familiar with Cisco and Mikrotik networking and device configuration", sort_order: 5 },
  { id: "sk-6", description: "Knowledge of virtualization (VMware, VirtualBox, Proxmox)", sort_order: 6 },
  { id: "sk-7", description: "Basic knowledge of penetration testing methodologies", sort_order: 7 },
  { id: "sk-8", description: "Strong troubleshooting and problem-solving skills", sort_order: 8 },
];

export const tools: ToolItem[] = [
  { id: "tl-1", name: "Linux", icon_url: "https://www.svgrepo.com/show/452054/linux.svg", show_on_home: true, sort_order: 1 },
  { id: "tl-2", name: "Windows", icon_url: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/webp/windows-11.webp", show_on_home: false, sort_order: 2 },
  { id: "tl-3", name: "Cisco", icon_url: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/webp/cisco.webp", show_on_home: true, sort_order: 3 },
  { id: "tl-4", name: "Mikrotik", icon_url: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/mikrotik-light.svg", show_on_home: true, sort_order: 4 },
  { id: "tl-5", name: "Wazuh", icon_url: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/webp/wazuh.webp", show_on_home: true, sort_order: 5 },
  { id: "tl-6", name: "Snort", icon_url: "/assets/img/snort.svg", show_on_home: false, sort_order: 6 },
  { id: "tl-7", name: "VMware", icon_url: "https://img.icons8.com/color/96/vmware.png", show_on_home: false, sort_order: 7 },
  { id: "tl-8", name: "Proxmox", icon_url: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/webp/proxmox-light.webp", show_on_home: false, sort_order: 8 },
  { id: "tl-9", name: "VirtualBox", icon_url: "https://www.virtualbox.org/graphics/vbox_logo2_gradient.png", show_on_home: false, sort_order: 9 },
  { id: "tl-10", name: "Docker", icon_url: "https://img.icons8.com/color/96/docker.png", show_on_home: true, sort_order: 10 },
  { id: "tl-11", name: "GitHub", icon_url: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/webp/github-light.webp", show_on_home: false, sort_order: 11 },
];

export const certificates: CertificateItem[] = [
  // Course & Certifications
  {
    id: "cert-1",
    title: "Internship Certificate",
    issuer: "PT Krakatau Sarana Properti",
    category: "course",
    image_url: "/assets/Certificate/Academic/Internship Certificate.webp",
    sort_order: 1,
  },
  {
    id: "cert-2",
    title: "CyberOps Associate",
    issuer: "Cisco",
    category: "course",
    image_url: "/assets/Certificate/Academic/Cyberops.webp",
    sort_order: 2,
  },
  {
    id: "cert-3",
    title: "AWS Cloud Practitioner",
    issuer: "Dicoding",
    category: "course",
    image_url: "/assets/Certificate/Academic/AWS Cloud Practitioner Essentials.webp",
    sort_order: 3,
  },
  {
    id: "cert-4",
    title: "Basic DevOps",
    issuer: "Dicoding",
    category: "course",
    image_url: "/assets/Certificate/Academic/Basic DevOps.webp",
    sort_order: 4,
  },
  {
    id: "cert-5",
    title: "Basic Python",
    issuer: "Dicoding",
    category: "course",
    image_url: "/assets/Certificate/Academic/Basic Python.webp",
    sort_order: 5,
  },
  {
    id: "cert-6",
    title: "Data Virtualization",
    issuer: "Dicoding",
    category: "course",
    image_url: "/assets/Certificate/Academic/Data Virtualization.webp",
    sort_order: 6,
  },
  // Workshops
  {
    id: "cert-7",
    title: "Cyber Hygiene",
    issuer: "CCIT FTUI",
    category: "workshop",
    image_url: "/assets/Certificate/Workshop/Cyber Hygiene.webp",
    sort_order: 1,
  },
  {
    id: "cert-8",
    title: "Cyber Security Fundamental",
    issuer: "CCIT FTUI",
    category: "workshop",
    image_url: "/assets/Certificate/Workshop/Cyber Security Fundamental.webp",
    sort_order: 2,
  },
  {
    id: "cert-9",
    title: "Penetration Testing Basic",
    issuer: "CCIT FTUI",
    category: "workshop",
    image_url:
      "/assets/Certificate/Workshop/Penetration Testing Basic PRACTICAL SKILLS FOR CYBER SECURITY ENTHUSIASTS.webp",
    sort_order: 3,
  },
  // Volunteer Experience
  {
    id: "cert-10",
    title: "Staff Open House",
    issuer: "Komandro CEP CCIT FTUI",
    category: "volunteer",
    image_url: "/assets/Certificate/Volunteer/Open House Komandro.webp",
    sort_order: 1,
  },
  {
    id: "cert-11",
    title: "Staff Kombyte",
    issuer: "Komandro CEP CCIT FTUI",
    category: "volunteer",
    image_url: "/assets/Certificate/Volunteer/Panitia Kombyte.webp",
    sort_order: 2,
  },
  {
    id: "cert-12",
    title: "Staff DevFest 2024",
    issuer: "Google Development Center Depok",
    category: "volunteer",
    image_url: "/assets/Certificate/Volunteer/Volunteer DevFest Depok 2024.webp",
    sort_order: 3,
  },
];

export const projects: ProjectItem[] = [
  {
    id: "proj-1",
    slug: "wazuh-suricata-integration",
    title: "Rancangan SIEM Terintegrasi dengan Network IDS berbasis Wazuh dan Suricata",
    short_title: "Integrasi SIEM Wazuh & Suricata",
    short_description:
      "Mendeteksi ancaman jaringan secara real-time dengan integrasi IDS dan visualisasi log.",
    subtitle: "Internship Project",
    category_badge: "SIEM Integration",
    project_date: "September 2025",
    client_or_context: "Cyber Security Final Project - CCIT",
    thumbnail_url: "/assets/img/portfolio/wazuh-suri1.webp",
    gallery_urls: [
      "/assets/img/portfolio/wazuh-suri1.webp",
      "/assets/img/portfolio/wazuh-suri2.webp",
      "/assets/img/portfolio/wazuh-suri3.webp",
      "/assets/img/portfolio/wazuh-suri4.webp",
    ],
    tech_stack: ["SIEM", "CentOS", "IDS", "Exploit"],
    lead_description:
      "Proyek ini mengimplementasikan integrasi Security Information and Event Management (SIEM) menggunakan Wazuh dengan Intrusion Detection System (IDS) Suricata untuk mendeteksi ancaman keamanan secara real-time. Suricata menganalisis lalu lintas jaringan, sementara Wazuh mengelola log, melakukan korelasi data, dan menampilkan alert melalui dashboard. Sistem ini dilengkapi File Integrity Monitoring (FIM), Vulnerability Detection, dan Active Response, sehingga mampu meningkatkan deteksi dini, memperluas visibilitas, serta mempercepat respons insiden secara otomatis.",
    accordions: [
      {
        title: "Detail Penjelasan",
        content:
          "Proyek ini bertujuan membangun sistem Security Information and Event Management (SIEM) berbasis open source dengan mengintegrasikan Wazuh sebagai pusat analisis log dan Suricata sebagai Intrusion Detection System (IDS). Integrasi ini memungkinkan pendeteksian ancaman baik dari sisi jaringan maupun host secara real-time, dengan dukungan fitur File Integrity Monitoring (FIM) untuk memantau perubahan file, Vulnerability Detection untuk menemukan celah keamanan, serta Active Response untuk memberikan respons otomatis terhadap serangan. Dengan adanya visualisasi melalui dashboard interaktif, administrator dapat melakukan monitoring keamanan secara terpusat, efisien, dan adaptif.",
      },
    ],
    features_title: "Kelebihan Wazuh Sebagai SIEM",
    features: [
      "Open Source & Gratis",
      "Real-time Monitoring",
      "Integrasi Komprehensif",
      "Fitur Lengkap",
      "Dashboard Interaktif",
      "Fleksibel & Skalabel",
    ],
    primary_cta_label: null,
    primary_cta_url: null,
    secondary_cta_label: "Documentation",
    secondary_cta_url: "https://github.com/dryuxxinn/Wazuh-Surricata-Integration",
    is_featured: true,
    is_published: true,
    sort_order: 1,
  },
  {
    id: "proj-2",
    slug: "casaos",
    title: "Membuat Home Server dengan Casa OS pada STB HG680P",
    short_title: "Home Server CasaOS STB HG680P",
    short_description:
      "Eksplorasi pembuatan server lokal hemat daya menggunakan STB bekas dan manajemen container.",
    subtitle: "Self Project",
    category_badge: "Server",
    project_date: "January 2025",
    client_or_context: "Self Project",
    thumbnail_url: "/assets/img/portfolio/Armbian1.webp",
    gallery_urls: [
      "/assets/img/portfolio/Armbian1.webp",
      "/assets/img/portfolio/Armbian2.webp",
      "/assets/img/portfolio/Armbian3.webp",
    ],
    thumbnail_grid_urls: [
      "/assets/img/portfolio/Armbian1.webp",
      "/assets/img/portfolio/Armbian2.webp",
      "/assets/img/portfolio/Armbian3.webp",
      "/assets/img/portfolio/portfolio-12.webp",
    ],
    tech_stack: ["SSH", "Linux Server", "CasaOS", "Topologi"],
    lead_description:
      "Project ini bertujuan untuk memanfaatkan STB HG680P menjadi Home Server menggunakan CasaOS. Dengan konfigurasi ini, perangkat STB dapat diubah menjadi server lokal yang ringan, hemat daya, dan mudah diakses melalui antarmuka berbasis web untuk mengelola aplikasi maupun layanan server pribadi.",
    accordions: [
      {
        title: "Detail Penjelasan",
        content:
          "Dalam project ini, dilakukan instalasi dan konfigurasi CasaOS pada STB HG680P berbasis Armbian. CasaOS dipilih karena memiliki antarmuka sederhana, manajemen aplikasi berbasis container (Docker), serta fleksibilitas untuk pengelolaan server rumahan. Implementasi meliputi proses flashing Armbian ke STB, instalasi CasaOS sebagai environment server berbasis web, integrasi berbagai layanan, serta optimasi keamanan menggunakan Cloudflare Tunnel dan monitoring dengan Wazuh. Hasil akhirnya adalah sebuah home server berbasis STB yang stabil, hemat biaya, dan bermanfaat sebagai home lab sederhana, file sharing lokal seperti NAS, cloud pribadi dengan Nextcloud, hingga self-hosting melalui Cloudflare Tunnel.",
      },
    ],
    features_title: "Fitur Casa OS",
    features: [
      "Dashboard Web UI",
      "Manajemen Container (Docker)",
      "File Management",
      "App Store Terintegrasi",
      "Storage Management",
      "System Monitoring",
    ],
    primary_cta_label: "Live Demo Casa OS (Official)",
    primary_cta_url: "https://casaos.zimaspace.com/",
    secondary_cta_label: "Documentation",
    secondary_cta_url:
      "https://github.com/dryuxxinn/Implementasi-CasaOS-pada-STB-HG680P-sebagai-Home-Server-Berbasis-Armbian",
    is_featured: true,
    is_published: true,
    sort_order: 2,
  },
  {
    id: "proj-3",
    slug: "nextcloud-docker",
    title: "Deploy Nextcloud pada Home Server dengan CasaOS dan Docker",
    short_title: "Deploy Nextcloud dengan Docker",
    short_description:
      "Deploy cloud storage pribadi pada Home Server menggunakan CasaOS dan Docker container.",
    subtitle: "Self Project",
    category_badge: "Server",
    project_date: "January 2025",
    client_or_context: "Self Project",
    thumbnail_url: "/assets/img/portfolio/Nextcloud1.webp",
    gallery_urls: [
      "/assets/img/portfolio/Nextcloud1.webp",
      "/assets/img/portfolio/Nextcloud2.webp",
      "/assets/img/portfolio/Nextcloud3.webp",
    ],
    thumbnail_grid_urls: [
      "/assets/img/portfolio/Nextcloud1.webp",
      "/assets/img/portfolio/Nextcloud2.webp",
      "/assets/img/portfolio/Nextcloud3.webp",
      "/assets/img/portfolio/portfolio-12.webp",
    ],
    tech_stack: ["Cloud", "Docker", "CasaOS", "Server"],
    lead_description:
      "Project ini bertujuan untuk deploy Nextcloud pada Home Server dengan memanfaatkan CasaOS sebagai antarmuka manajemen dan Docker sebagai container engine. Dengan konfigurasi ini, perangkat sederhana dapat dijadikan cloud storage pribadi yang aman, mudah diakses, serta mendukung sinkronisasi file, berbagi dokumen, dan kolaborasi lintas perangkat.",
    accordions: [
      {
        title: "Detail Penjelasan",
        content:
          "Sistem ini mengimplementasikan Nextcloud sebagai layanan cloud storage pribadi yang berjalan di atas Docker container dan dikelola melalui CasaOS. Server menggunakan perangkat sederhana (seperti STB/mini PC) dengan sistem operasi ringan, sehingga dapat dijadikan home server hemat biaya. Dengan integrasi CasaOS, pengguna dapat melakukan instalasi, konfigurasi, dan manajemen Nextcloud melalui antarmuka web yang user-friendly. Nextcloud memungkinkan sinkronisasi file, berbagi dokumen, kalender, kontak, dan kolaborasi tim secara aman baik di jaringan lokal maupun melalui akses publik.",
      },
    ],
    features_title: "Fitur Casa OS",
    features: [
      "Open-source & gratis",
      "User-friendly",
      "Cloud pribadi",
      "Dukungan sinkronisasi",
      "Kolaborasi",
      "Hemat biaya & daya",
    ],
    primary_cta_label: "Nextcloud Saya",
    primary_cta_url: "https://cloud.bgasrdy.my.id/",
    secondary_cta_label: null,
    secondary_cta_url: null,
    is_featured: false,
    is_published: true,
    sort_order: 3,
  },
  {
    id: "proj-4",
    slug: "self-hosted-blog",
    title:
      "Implementasi Infrastruktur Blog Berbasis Container pada Home Server Menggunakan CasaOS dan Cloudflare Tunnel",
    short_title: "Self-Hosted Container Blog",
    short_description:
      "Deployment infrastruktur web statis menggunakan Nginx, Docker, dan akses aman Cloudflare Tunnel.",
    subtitle: "Cyber Security Ethics Project - CCIT",
    category_badge: "Server",
    project_date: "Maret 2025",
    client_or_context: "Cyber Security Ethics Project - CCIT",
    thumbnail_url: "/assets/img/portfolio/blog.png",
    gallery_urls: [
      "/assets/img/portfolio/blog1.webp",
      "/assets/img/portfolio/blog2.webp",
      "/assets/img/portfolio/blog3.webp",
      "/assets/img/portfolio/blog4.webp",
    ],
    tech_stack: ["Hosting", "Cloudflare", "SSL", "Docker", "HTML"],
    lead_description:
      "Project ini bertujuan untuk mengimplementasikan blog self-hosted berbasis container pada STB HG680P menggunakan CasaOS. Dengan dukungan Cloudflare Tunnel, server lokal dapat diakses secara aman melalui domain publik ber-SSL, sehingga perangkat sederhana dapat berfungsi sebagai home server hemat biaya sekaligus sarana belajar self-hosting.",
    accordions: [
      {
        title: "Detail Penjelasan",
        content:
          "Proyek ini mengimplementasikan blog self-hosted pada STB HG680P berbasis Armbian dengan memanfaatkan CasaOS sebagai platform manajemen container. Proses deployment dilakukan menggunakan Docker dengan Nginx untuk menjalankan website statis. Akses publik disediakan melalui Cloudflare Tunnel, sehingga blog dapat diakses menggunakan domain ber-SSL tanpa perlu IP publik atau konfigurasi firewall yang rumit.\n\nDengan konfigurasi ini, STB HG680P dapat dimanfaatkan sebagai home server hemat biaya yang mendukung praktik self-hosting, pengelolaan file sederhana, serta dapat dikembangkan menjadi lab pribadi untuk pembelajaran DevOps maupun keamanan jaringan.",
      },
    ],
    features_title: "Kelebihan Deployment Ini",
    features: [
      "Hemat biaya.",
      "Daya rendah, efisien 24/7.",
      "Mudah dikelola via CasaOS.",
      "Fleksibel dengan Docker.",
      "Akses aman via Cloudflare + SSL.",
      "Tanpa IP publik & port forwarding.",
    ],
    primary_cta_label: "Kunjungi Blog",
    primary_cta_url: "https://blog.bgasrdy.my.id",
    secondary_cta_label: "Documentation",
    secondary_cta_url: "https://github.com/dryuxxinn/Infrastruktur-Blog-Project",
    is_featured: true,
    is_published: true,
    sort_order: 4,
  },
  {
    id: "proj-5",
    slug: "owncloud",
    title: "Simulasi Setup OwnCloud pada Ubuntu Menggunakan VirtualBox",
    short_title: "Simulasi Setup OwnCloud Ubuntu",
    short_description:
      "Konfigurasi OwnCloud sebagai layanan cloud storage pribadi di Ubuntu dengan Apache, PHP, dan MySQL.",
    subtitle: "Linux Server Configuration Project - CCIT",
    category_badge: "Server",
    project_date: "January 2025",
    client_or_context: "Linux Server Configuration Project - CCIT",
    thumbnail_url: "/assets/img/portfolio/Owncloud.webp",
    gallery_urls: [
      "/assets/img/portfolio/Owncloud.webp",
      "/assets/img/portfolio/Owncloud1.webp",
      "/assets/img/portfolio/Owncloud2.webp",
    ],
    tech_stack: ["Cloud", "Self Hosted", "Linux Server", "Casa OS", "Open Source"],
    lead_description:
      "Project ini bertujuan untuk mengonfigurasi OwnCloud sebagai layanan penyimpanan awan pribadi pada sistem operasi Linux dengan dukungan web server Apache, PHP, dan MySQL. Melalui instalasi dan konfigurasi ini, OwnCloud dapat digunakan untuk menyimpan, mengelola, dan mengakses file secara aman melalui jaringan.",
    accordions: [
      {
        title: "Detail Penjelasan",
        content:
          "Sistem ini mengimplementasikan OwnCloud sebagai platform penyimpanan awan pribadi berbasis open-source. OwnCloud dijalankan di atas web server Linux dengan dukungan Apache, PHP, dan MySQL untuk mengelola file serta autentikasi pengguna. Server berfungsi sebagai pusat penyimpanan data, sedangkan client dapat mengakses layanan melalui browser dengan akun masing-masing. Dengan konfigurasi ini, OwnCloud memungkinkan pengguna menyimpan, mengunggah, dan berbagi file secara aman melalui jaringan lokal maupun internet.",
      },
    ],
    features_title: "Kelebihan OwnCloud",
    features: [
      "Open-source & gratis, fleksibel dikembangkan.",
      "Akses multi-platform via browser atau aplikasi.",
      "Manajemen file terpusat mirip cloud komersial.",
      "Integrasi Apache, PHP, MySQL yang stabil.",
      "Kolaborasi dan berbagi file antar pengguna.",
      "Kontrol penuh data (self-managed server).",
    ],
    primary_cta_label: null,
    primary_cta_url: null,
    secondary_cta_label: "Documentation",
    secondary_cta_url: "https://github.com/dryuxxinn/Owncloud_Server_Configuration",
    is_featured: false,
    is_published: true,
    sort_order: 5,
  },
  {
    id: "proj-6",
    slug: "mikrotik-captive-portal",
    title: "Implementasi Captive Portal menggunakan Mikrotik pada Wifi Kos Griya Indah",
    short_title: "Mikrotik Captive Portal",
    short_description:
      "Implementasi autentikasi hotspot dan manajemen akses jaringan Wifi menggunakan Mikrotik.",
    subtitle: "Self Project",
    category_badge: "Server",
    project_date: "January 2025",
    client_or_context: "Self Project",
    thumbnail_url: "/assets/img/portfolio/Mikrotik1.webp",
    gallery_urls: [
      "/assets/img/portfolio/Armbian1.webp",
      "/assets/img/portfolio/Armbian2.webp",
      "/assets/img/portfolio/Armbian3.webp",
    ],
    thumbnail_grid_urls: [
      "/assets/img/portfolio/Armbian1.webp",
      "/assets/img/portfolio/Armbian2.webp",
      "/assets/img/portfolio/Armbian3.webp",
      "/assets/img/portfolio/portfolio-12.webp",
    ],
    tech_stack: ["SSH", "Linux Server", "CasaOS", "Topologi"],
    lead_description:
      "Project ini bertujuan untuk memanfaatkan STB HG680P menjadi Home Server menggunakan CasaOS. Dengan konfigurasi ini, perangkat STB dapat diubah menjadi server lokal yang ringan, hemat daya, dan mudah diakses melalui antarmuka berbasis web untuk mengelola aplikasi maupun layanan server pribadi.",
    accordions: [
      {
        title: "Detail Penjelasan",
        content:
          "Dalam project ini, dilakukan instalasi dan konfigurasi CasaOS pada STB HG680P berbasis Armbian. CasaOS dipilih karena memiliki antarmuka sederhana, manajemen aplikasi berbasis container, serta fleksibilitas untuk pengelolaan server rumahan. Implementasi meliputi proses flashing Armbian ke STB, instalasi CasaOS sebagai environment server berbasis web, integrasi berbagai layanan, serta optimasi keamanan menggunakan Cloudflare Tunnel dan monitoring dengan Wazuh.",
      },
    ],
    features_title: "Fitur Utama",
    features: [
      "Dashboard Web UI",
      "Manajemen Container (Docker)",
      "File Management",
      "App Store Terintegrasi",
      "Storage Management",
      "System Monitoring",
    ],
    primary_cta_label: null,
    primary_cta_url: null,
    secondary_cta_label: null,
    secondary_cta_url: null,
    is_featured: false,
    is_published: true,
    sort_order: 6,
  },
  {
    id: "proj-7",
    slug: "wazuh",
    title: "Instalasi dan Konfigurasi Wazuh untuk Monitoring Server",
    short_title: "Wazuh Server Monitoring",
    short_description:
      "Implementasi deteksi serangan SQL Injection dengan Wazuh sebagai platform SIEM untuk monitoring log real-time.",
    subtitle: "Cyber Analyst Project - CCIT",
    category_badge: "Server",
    project_date: "January 2025",
    client_or_context: "Cyber Analyst Project - CCIT",
    thumbnail_url: "/assets/img/portfolio/Wazuh.webp",
    gallery_urls: [
      "/assets/img/portfolio/Wazuh.webp",
      "/assets/img/portfolio/Wazuh 1.webp",
      "/assets/img/portfolio/Wazuh2.webp",
    ],
    tech_stack: ["SQL Injection", "SIEM", "Log Monitoring", "Cyber Security"],
    lead_description:
      "Project ini membahas implementasi deteksi serangan SQL Injection dengan memanfaatkan Wazuh sebagai platform SIEM untuk melakukan monitoring log secara real-time. Melalui konfigurasi Wazuh, sistem dapat mengidentifikasi upaya serangan berbasis SQLi, menganalisis aktivitas mencurigakan, serta memberikan notifikasi berupa alert untuk meningkatkan keamanan database dan aplikasi web.",
    accordions: [
      {
        title: "Detail Penjelasan",
        content:
          "Sistem ini dirancang untuk memantau dan menganalisis log dari Apache Web Server yang berpotensi menjadi target serangan SQL Injection. Wazuh digunakan sebagai IDS (Intrusion Detection System) sekaligus SIEM (Security Information and Event Management) untuk mendeteksi anomali, menghubungkan log, dan mengaktifkan alert otomatis. Dengan rule-based detection dan integrasi log monitoring, sistem mampu mengenali serangan seperti SQLi, scanning, maupun perubahan status port, sehingga membantu meningkatkan visibilitas dan respons keamanan terhadap ancaman pada server.",
      },
    ],
    features_title: "Fitur Wazuh",
    features: [
      "Deteksi serangan real-time",
      "Meningkatkan keamanan database",
      "Otomatisasi alert",
      "Visibilitas menyeluruh",
      "Fleksibilitas konfigurasi",
      "Open-source & gratis",
    ],
    primary_cta_label: "Wazuh Official Docs",
    primary_cta_url:
      "https://documentation.wazuh.com/current/deployment-options/virtual-machine/virtual-machine.html",
    secondary_cta_label: "Project Documentation",
    secondary_cta_url:
      "https://github.com/dryuxxinn/Installing_and_Configuring_Wazuh_For_Monitoring_Server",
    is_featured: false,
    is_published: true,
    sort_order: 7,
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((p) => p.slug === slug && p.is_published);
}
