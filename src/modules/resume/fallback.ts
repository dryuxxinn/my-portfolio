import type {
  EducationItem,
  ExperienceItem,
  ExpertisePillarItem,
  SkillItem,
  ToolItem,
} from "@/modules/resume/types";

export const fallbackExperiences: ExperienceItem[] = [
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

export const fallbackEducations: EducationItem[] = [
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

export const fallbackSkills: SkillItem[] = [
  { id: "sk-1", description: "Proficient in Linux & Windows Server administration", sort_order: 1 },
  { id: "sk-2", description: "Skilled in network setup and topology design", sort_order: 2 },
  { id: "sk-3", description: "Experienced as Security Analyst and Incident Responder", sort_order: 3 },
  { id: "sk-4", description: "Hands-on with SIEM deployment (Wazuh) and log monitoring", sort_order: 4 },
  { id: "sk-5", description: "Familiar with Cisco and Mikrotik networking and device configuration", sort_order: 5 },
  { id: "sk-6", description: "Knowledge of virtualization (VMware, VirtualBox, Proxmox)", sort_order: 6 },
  { id: "sk-7", description: "Basic knowledge of penetration testing methodologies", sort_order: 7 },
  { id: "sk-8", description: "Strong troubleshooting and problem-solving skills", sort_order: 8 },
];

export const fallbackTools: ToolItem[] = [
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

export const fallbackExpertisePillars: ExpertisePillarItem[] = [
  {
    id: "pillar-1",
    icon: "bi-diagram-3",
    title: "Network Engineering",
    description:
      "Perancangan topologi adaptif, konfigurasi router, firewall, VPN, dan manajemen akses jaringan.",
    tags: ["Cisco", "Mikrotik", "VPN", "Firewall"],
    sort_order: 1,
  },
  {
    id: "pillar-2",
    icon: "bi-shield-shaded",
    title: "SIEM & SOC Monitoring",
    description:
      "Deteksi ancaman real-time, korelasi log server/endpoint, IDS/IPS, dan respons insiden keamanan.",
    tags: ["Wazuh", "Suricata", "Snort", "Forensic"],
    sort_order: 2,
  },
  {
    id: "pillar-3",
    icon: "bi-hdd-rack",
    title: "Server & Virtualization",
    description:
      "Administrasi server Linux & Windows, virtualisasi cluster, backup rutin, serta dukungan 24/7.",
    tags: ["Linux", "Windows", "Proxmox", "VMware"],
    sort_order: 3,
  },
  {
    id: "pillar-4",
    icon: "bi-box-seam",
    title: "DevOps & Self-Hosting",
    description:
      "Deployment container, manajemen reverse proxy, DNS, SSL/TLS, dan akses aman Cloudflare Tunnel.",
    tags: ["Docker", "Nginx", "Cloudflare", "SSL/TLS"],
    sort_order: 4,
  },
];
