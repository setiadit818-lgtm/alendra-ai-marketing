import { Activity, Bot, CheckCircle2, ClipboardList, Megaphone, ShieldCheck, Users } from "lucide-react";
import { departments } from "@/lib/agents";

const stats = [
  { label: "Divisi AI", value: "05", icon: Bot },
  { label: "Tugas berjalan", value: "00", icon: Activity },
  { label: "Menunggu persetujuan", value: "00", icon: ClipboardList },
  { label: "Kampanye aktif", value: "00", icon: Megaphone },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-midnight text-slate-100">
      <header className="border-b border-white/10 bg-slate-950/70">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div><p className="text-xs tracking-[0.3em] text-gold">ALENDRA TRANS</p><h1 className="mt-1 text-xl font-semibold tracking-wide">AI MARKETING <span className="text-gold">CONTROL CENTER</span></h1></div>
          <div className="rounded-full border border-gold/30 px-4 py-2 text-xs text-gold">CEO WORKSPACE</div>
        </div>
      </header>
      <div className="mx-auto max-w-7xl px-6 py-10">
        <section className="mb-9">
          <p className="text-sm text-gold">DASHBOARD UTAMA</p>
          <h2 className="mt-2 text-3xl font-semibold">Selamat datang di pusat kendali ALENDRA.</h2>
          <p className="mt-2 max-w-2xl text-slate-400">Pantau strategi, kreativitas, pertumbuhan digital, penjualan, dan performa pemasaran dalam satu tempat.</p>
        </section>
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(({ label, value, icon: Icon }) => <div key={label} className="rounded-2xl border border-white/10 bg-panel p-5"><div className="flex items-center justify-between text-slate-400"><span className="text-sm">{label}</span><Icon size={18} className="text-gold" /></div><p className="mt-4 text-3xl font-semibold">{value}</p></div>)}
        </section>
        <section className="mt-10">
          <div className="mb-4 flex items-center justify-between"><h3 className="text-xl font-semibold">Lima divisi AI</h3><span className="text-xs text-slate-500">STATUS: TAHAP FONDASI</span></div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {departments.map((dept) => <article key={dept.id} className="rounded-2xl border border-white/10 bg-panel p-5"><div className="flex items-start justify-between"><div><p className="text-xs text-gold">{dept.division}</p><h4 className="mt-2 font-semibold">{dept.name}</h4></div><Bot size={20} className="text-gold" /></div><p className="mt-3 min-h-12 text-sm leading-6 text-slate-400">{dept.description}</p><div className="mt-5 flex items-center gap-2 text-xs text-slate-500"><span className="h-2 w-2 rounded-full bg-slate-500" />Belum diaktifkan</div></article>)}
          </div>
        </section>
        <section className="mt-10 rounded-2xl border border-gold/20 bg-gold/5 p-6">
          <div className="flex items-start gap-4"><ShieldCheck className="mt-1 shrink-0 text-gold" /><div><h3 className="font-semibold">Kendali dan persetujuan CEO</h3><p className="mt-2 text-sm leading-6 text-slate-300">AI dapat menyiapkan riset, konsep, analisis, dan rekomendasi secara mandiri. Publikasi, pengiriman pesan eksternal, penggunaan anggaran iklan, diskon khusus, serta perubahan kebijakan harus menunggu persetujuan CEO yang tervalidasi.</p></div></div>
        </section>
        <footer className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-500"><span>ALENDRA AI MARKETING · INTERNAL WORKSPACE</span><span className="flex items-center gap-2"><CheckCircle2 size={14} className="text-gold" />Fondasi antarmuka berhasil dimuat</span></footer>
      </div>
    </main>
  );
}