"use client";

import DonateModal from "@/components/DonateModal";
import Navbar from "@/components/Navbar";
import { useState } from "react";

const DONORS = [
  { name: "Anonim", amount: 50000, time: "2 jam lalu", message: "Semangat terus AIoT Chain! 🔥" },
  { name: "Rizky R.", amount: 25000, time: "5 jam lalu", message: "Platform terbaik buat belajar IoT!" },
  { name: "Sarah W.", amount: 100000, time: "1 hari lalu", message: "Keep up the great work 👏" },
  { name: "Budi S.", amount: 10000, time: "2 hari lalu", message: "Terima kasih ilmunya 🙏" },
  { name: "Anonim", amount: 25000, time: "3 hari lalu", message: "" },
];

const PRESET_AMOUNTS = [
  { label: "Rp 5.000", value: 5000, desc: "Secangkir kopi ☕" },
  { label: "Rp 10.000", value: 10000, desc: "Snack 1 hari 🍪" },
  { label: "Rp 25.000", value: 25000, desc: "Kerja keras 1 jam 💪" },
  { label: "Rp 50.000", value: 50000, desc: "Support besar 🚀" },
  { label: "Rp 100.000", value: 100000, desc: "Kontributor setia 🏆" },
  { label: "Custom", value: 0, desc: "Nominal bebas 💫" },
];

export default function DonatePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPreset, setSelectedPreset] = useState<number | null>(null);

  const totalDonated = DONORS.reduce((sum, d) => sum + d.amount, 0);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-28 pb-20 overflow-hidden">
        <div className="absolute inset-0 -z-10 pointer-events-none">
          <div className="absolute top-10 left-1/4 w-80 h-80 bg-blue-400/20 rounded-full blur-[100px]" />
          <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-purple-400/20 rounded-full blur-[100px]" />
        </div>

        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-50 dark:bg-red-600/10 text-red-500 dark:text-red-400 rounded-full text-sm font-black uppercase tracking-widest mb-6">
            <span className="text-base">💙</span> Dukung Platform Ini
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-foreground mb-6 tracking-tight leading-tight">
            Bersama Kita Bangun<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              Masa Depan AIoT
            </span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            AIoT Chain dikembangkan dengan penuh semangat oleh tim kecil. Donasi kecil Anda sangat berarti untuk menjaga platform ini tetap gratis dan terus berkembang.
          </p>

          {/* Stats */}
          <div className="flex flex-wrap items-center justify-center gap-8 mb-12">
            {[
              { val: DONORS.length + "+", label: "Donatur" },
              { val: `Rp ${(totalDonated / 1000).toFixed(0)}K+`, label: "Terkumpul" },
              { val: "100%", label: "Transparan" },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl font-black text-blue-600">{s.val}</div>
                <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <main className="max-w-5xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">

          {/* Left: QR + CTA */}
          <div className="lg:col-span-3 bg-card rounded-[2.5rem] border border-border shadow-xl overflow-hidden">
            {/* Top gradient bar */}
            <div className="h-2 bg-gradient-to-r from-blue-600 to-purple-600" />

            <div className="p-8 text-center">
              <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-6">
                Scan & Bayar dengan QRIS
              </p>

              {/* Big QR Code */}
              <div className="relative inline-block mb-6">
                <div className="w-64 h-64 mx-auto bg-white rounded-3xl p-4 shadow-2xl border-4 border-blue-100 dark:border-blue-900">
                  <img
                    src="/qris.png"
                    alt="QRIS Donasi AIoT Chain"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="absolute -top-3 -right-3 bg-green-500 text-white text-[9px] font-black px-3 py-1.5 rounded-full shadow-lg uppercase tracking-wider border-2 border-white">
                  ✓ AKTIF
                </div>
              </div>

              {/* Recipient */}
              <div className="inline-flex items-center gap-3 px-6 py-3 bg-muted rounded-2xl mb-6 border border-border">
                <div className="w-8 h-8 bg-blue-600 rounded-xl flex items-center justify-center text-white text-sm font-black">A</div>
                <div className="text-left">
                  <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Penerima Donasi</p>
                  <p className="font-black text-foreground text-sm">AIoT Chain</p>
                </div>
              </div>

              {/* Supported wallets */}
              <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
                {["GoPay", "OVO", "Dana", "ShopeePay", "LinkAja", "BCA", "BNI", "Mandiri"].map((w) => (
                  <span key={w} className="px-3 py-1 bg-background border border-border rounded-lg text-[10px] font-bold text-muted-foreground">
                    {w}
                  </span>
                ))}
                <span className="px-3 py-1 bg-background border border-border rounded-lg text-[10px] font-bold text-muted-foreground">& semua bank</span>
              </div>

              <button
                onClick={() => setIsModalOpen(true)}
                className="w-full py-5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-2xl shadow-blue-500/30 transition-all hover:-translate-y-1 hover:shadow-blue-500/40 active:scale-95"
              >
                💙 Donasi Sekarang
              </button>
              <p className="text-[10px] text-muted-foreground mt-3 font-medium">
                Minimum Rp 1.000 • Aman & Terpercaya
              </p>
            </div>
          </div>

          {/* Right: Presets + Donors */}
          <div className="lg:col-span-2 space-y-6">
            {/* Choose amount */}
            <div className="bg-card rounded-[2rem] border border-border p-6">
              <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-4">
                Pilih Nominal
              </p>
              <div className="space-y-2">
                {PRESET_AMOUNTS.map((a) => (
                  <button
                    key={a.value}
                    onClick={() => {
                      setSelectedPreset(a.value);
                      setIsModalOpen(true);
                    }}
                    className="w-full flex items-center justify-between px-4 py-3.5 rounded-2xl border-2 border-border hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-600/10 transition-all group text-left"
                  >
                    <div>
                      <p className="font-black text-foreground text-sm group-hover:text-blue-600 transition-colors">
                        {a.label}
                      </p>
                      <p className="text-[10px] text-muted-foreground font-medium">{a.desc}</p>
                    </div>
                    <svg className="w-4 h-4 text-muted-foreground group-hover:text-blue-600 group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                ))}
              </div>
            </div>

            {/* Recent donors */}
            <div className="bg-card rounded-[2rem] border border-border p-6">
              <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-4">
                Donatur Terbaru 💙
              </p>
              <div className="space-y-3">
                {DONORS.map((d, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center text-white text-xs font-black flex-shrink-0">
                      {d.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-black text-foreground text-xs truncate">{d.name}</p>
                        <p className="text-[10px] font-bold text-blue-600 whitespace-nowrap">
                          Rp {d.amount.toLocaleString("id-ID")}
                        </p>
                      </div>
                      {d.message && (
                        <p className="text-[10px] text-muted-foreground mt-0.5 italic truncate">&quot;{d.message}&quot;</p>
                      )}
                      <p className="text-[9px] text-muted-foreground/60 font-medium mt-0.5">{d.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Why Donate Section */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: "🚀",
              title: "Pengembangan Fitur",
              desc: "Donasi membantu kami menambah fitur baru seperti kuis lanjutan, artikel premium, dan konten edukasi.",
            },
            {
              icon: "🌐",
              title: "Server & Infrastruktur",
              desc: "Menjaga platform tetap online 24/7 membutuhkan biaya server, CDN, dan keamanan data yang stabil.",
            },
            {
              icon: "🎓",
              title: "Konten Edukasi",
              desc: "Biaya riset dan penulisan artikel mendalam tentang AI & IoT agar tetap akurat dan relevan.",
            },
          ].map((item, i) => (
            <div key={i} className="bg-card rounded-3xl border border-border p-8 hover:border-blue-500/50 hover:shadow-xl transition-all duration-300">
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="font-black text-foreground mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </main>

      <DonateModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
