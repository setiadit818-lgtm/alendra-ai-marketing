export const departments = [
  { id: "strategist", name: "ALENDRA STRATEGIST", division: "Research & Strategy", description: "Riset pasar, pesaing, segmentasi, dan perencanaan pemasaran." },
  { id: "creative", name: "ALENDRA CREATIVE", division: "Creative & Production", description: "Konsep kreatif, desain, video, naskah, dan identitas merek." },
  { id: "growth", name: "ALENDRA GROWTH", division: "Digital Marketing", description: "Strategi kanal digital, SEO, kampanye, dan distribusi konten." },
  { id: "sales", name: "ALENDRA SALES", division: "Sales & CRM", description: "Pengelolaan prospek, tindak lanjut, dan pengalaman pelanggan." },
  { id: "intelligence", name: "ALENDRA INTELLIGENCE", division: "Analytics & Performance", description: "KPI, laporan, evaluasi kampanye, dan rekomendasi optimasi." },
] as const;

export const approvalRequiredActions = [
  "Menerbitkan konten atau kampanye",
  "Mengirim pesan kepada pelanggan",
  "Mengeluarkan atau mengubah diskon khusus",
  "Mengaktifkan iklan atau menggunakan anggaran",
  "Mengubah kebijakan bisnis",
] as const;