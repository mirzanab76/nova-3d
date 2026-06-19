export interface Stat {
  value: string;
  label: string;
}

export const stats: ReadonlyArray<Stat> = [
  { value: "1.2 GW", label: "Output fusi bersih" },
  { value: "47", label: "Peluncuran orbital" },
  { value: "12", label: "Fasilitas global" },
  { value: "99.99%", label: "Uptime jaringan" },
];

export interface Service {
  icon: string;
  title: string;
  description: string;
}

export const services: ReadonlyArray<Service> = [
  {
    icon: "⚛️",
    title: "Fusion Reactors",
    description: "Reaktor tokamak kompak yang menghasilkan energi bersih nyaris tanpa limbah.",
  },
  {
    icon: "🛰️",
    title: "Orbital Systems",
    description: "Satelit dan platform orbit untuk komunikasi, observasi, dan riset.",
  },
  {
    icon: "🔋",
    title: "Energy Grids",
    description: "Jaringan pintar adaptif yang menyalurkan daya stabil ke jutaan rumah.",
  },
  {
    icon: "🧪",
    title: "Advanced R&D",
    description: "Laboratorium material & plasma yang mendorong batas sains terapan.",
  },
];

export const showcaseFeatures: ReadonlyArray<string> = [
  "Kurungan magnetik superkonduktor suhu tinggi",
  "Pendinginan kriogenik adaptif real-time",
  "Kontrol plasma berbasis AI",
  "Material tahan radiasi generasi baru",
];

export interface Milestone {
  year: string;
  title: string;
  description: string;
}

export const milestones: ReadonlyArray<Milestone> = [
  { year: "2019", title: "NOVA didirikan", description: "Dimulai dari laboratorium kecil dengan visi energi tak terbatas." },
  { year: "2021", title: "Plasma stabil pertama", description: "Mencapai kurungan plasma stabil selama 60 detik." },
  { year: "2023", title: "Net energy gain", description: "Output energi melampaui input untuk pertama kalinya." },
  { year: "2025", title: "Konstelasi orbital", description: "Meluncurkan 40+ satelit untuk jaringan global." },
  { year: "2026", title: "Grid komersial", description: "Menyalurkan daya fusi ke jaringan kota pertama." },
];

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

export const testimonials: ReadonlyArray<Testimonial> = [
  { quote: "Teknologi NOVA mengubah cara kami memandang energi masa depan.", name: "Dr. Elena Vasquez", role: "Director, Global Energy Forum" },
  { quote: "Presisi dan ambisi mereka benar-benar di level berbeda.", name: "Marcus Lee", role: "CTO, Orbital Dynamics" },
  { quote: "Mitra paling visioner yang pernah kami ajak bekerja sama.", name: "Aisha Rahman", role: "Head of Research, AstraLab" },
];
