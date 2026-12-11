export interface PortfolioItem {
  id: string;
  title: string;
  titleId: string;
  badge: string;
  description: string;
  descriptionId: string;
  image?: string;
  contextPhoto?: string;
  techStack: string[];
  metrics: { label: string; value: string }[];
  liveUrl?: string;
  caseStudyUrl?: string;
  highlight: string;
}

// Case nyata engagement & in-house product Akordium Lab.
export const portfolioItems: PortfolioItem[] = [
  {
    id: "mis-apar",
    title: "MIS-APAR: Fire Safety Operations System",
    titleId: "MIS-APAR: Sistem Operasional Keselamatan Kebakaran",
    badge: "Inspeksi lapangan",
    description:
      "Unifies APAR inspections, physical barcode audits, and maintenance scheduling into one unified workflow with zero missed inspections.",
    descriptionId:
      "Menyatukan inspeksi APAR, pencatatan barcode audit fisik, dan jadwal perawatan berkala dalam satu alur kerja terpusat agar tidak ada tabung kedaluwarsa.",
    image: "/images/mis-apar-demo.png",
    contextPhoto: "/images/portfolio-apar.jpg",
    techStack: ["Go", "PostgreSQL", "Docker", "Tailwind CSS"],
    metrics: [
      { label: "Pengurangan Biaya Server", value: "50%" },
      { label: "Response Time", value: "4.2s → 0.4s" },
      { label: "Kepatuhan Audit", value: "100%" },
    ],
    highlight:
      "Migrasi sistem warisan ke arsitektur Go/PostgreSQL yang cepat & handal di lapangan.",
    caseStudyUrl: "/blog/maximizing-roi-with-it",
  },
  {
    id: "orin-gps",
    title: "Orin GPS: Real-time Telemetry & Asset Tracking",
    titleId: "Orin GPS: Pelacakan Armada & Telemetri Skala Besar",
    badge: "Pelacakan 10.000+ kendaraan",
    description:
      "Real-time fleet and asset telemetry for 10,000+ active devices, streaming continuous location data with low latency for industrial operations.",
    descriptionId:
      "Platform telemetri armada real-time untuk 10.000+ perangkat aktif, menangani streaming data lokasi tanpa henti dengan latensi minimal untuk operasi logistik.",
    image: "/images/orin-v3.png",
    techStack: ["Go", "PostgreSQL + TimescaleDB", "Redis", "WebSocket"],
    metrics: [
      { label: "Perangkat Terpantau", value: "10k+" },
      { label: "Volume Data / Bulan", value: "3TB" },
      { label: "Target Uptime", value: "99.9%" },
      { label: "Latensi Jaringan", value: "<100ms" },
    ],
    highlight:
      "Arsitektur telemetri Go + TimescaleDB untuk kompresi data time-series masif.",
    liveUrl: "https://app.orin.id",
  },
  {
    id: "katauser",
    title: "Katauser: Client Portal & Feedback System",
    titleId: "Katauser: Client Feedback & Review Management",
    badge: "Kami pakai sendiri di setiap proyek",
    description:
      "Token-gated client portal for tracking revision feedback and project milestones without messy WhatsApp threads or lost emails.",
    descriptionId:
      "Portal klien berbasis token aman untuk menampung revisi desain & status milestone proyek secara terstruktur, menggantikan screenshot yang tercecer di chat.",
    techStack: ["Laravel", "Livewire", "Flux UI Pro", "PostgreSQL"],
    metrics: [
      { label: "Efisiensi Siklus Revisi", value: "3×" },
      { label: "Tanpa Perlu Akun", value: "Tautan Khusus" },
      { label: "Status Handover", value: "Real-time" },
    ],
    highlight:
      "Produk buatan sendiri yang kami pakai sendiri di setiap proyek klien.",
  },
];
