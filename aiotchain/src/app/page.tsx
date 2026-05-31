"use client";

import Navbar from "@/components/Navbar";
import { fetchAPI } from "@/lib/api";
import Link from "next/link";
import { useState } from "react";

const features = [
  {
    emoji: "📰",
    title: "Blog Keuangan",
    desc: "Artikel mendalam tentang investasi, saham, reksa dana, crypto, dan manajemen keuangan pribadi dari para praktisi.",
    href: "/blog",
    cta: "Baca Artikel",
    accent: "#1d4ed8",
  },
  {
    emoji: "🧠",
    title: "Kursus & Edukasi",
    desc: "Pelajari dasar hingga strategi advanced investasi dengan kurikulum terstruktur dari pakar keuangan berpengalaman.",
    href: "/quiz",
    cta: "Mulai Belajar",
    accent: "#D4AF37",
  },
  {
    emoji: "🎮",
    title: "Game Investasi",
    desc: "Simulasikan keputusan investasi tanpa risiko nyata. Alokasikan modal ke saham, crypto, emas, dan instrumen lainnya.",
    href: "/game",
    cta: "Main Sekarang",
    accent: "#1d4ed8",
  },
  {
    emoji: "📊",
    title: "Portfolio Showcase",
    desc: "Telusuri studi kasus portofolio investasi sukses dari berbagai instrumen dan strategi yang telah terbukti menghasilkan.",
    href: "/assets",
    cta: "Lihat Portfolio",
    accent: "#D4AF37",
  },
  {
    emoji: "👥",
    title: "Komunitas Forum",
    desc: "Diskusi, berbagi strategi, dan berkonsultasi dengan sesama investor dan perencana keuangan di forum komunitas.",
    href: "/community",
    cta: "Gabung Diskusi",
    accent: "#1d4ed8",
  },
  {
    emoji: "🏆",
    title: "Sertifikat Finansial",
    desc: "Dapatkan sertifikat kompetensi di bidang perencanaan keuangan dan investasi setelah menyelesaikan kursus.",
    href: "/quiz",
    cta: "Ikuti Kursus",
    accent: "#D4AF37",
  },
  {
    emoji: "💎",
    title: "Paket Berlangganan",
    desc: "Akses layanan konsultasi keuangan premium, analisis pasar eksklusif, dan sinyal investasi dari para ahli.",
    href: "/pricing",
    cta: "Lihat Paket",
    accent: "#1d4ed8",
  },
  {
    emoji: "📄",
    title: "Laporan Keuangan",
    desc: "Buat laporan keuangan pribadi dan rencana investasi yang profesional untuk dibagikan ke advisor atau institusi.",
    href: "/cv",
    cta: "Buat Laporan",
    accent: "#D4AF37",
  },
];

const services = [
  { icon: "🏦", title: "Konsultasi Investasi", desc: "Sesi 1-on-1 dengan certified financial planner untuk strategi portofolio optimal sesuai profil risiko Anda." },
  { icon: "📈", title: "Analisis Pasar", desc: "Riset mendalam dan rekomendasi saham, reksa dana, dan obligasi berbasis data real-time dan fundamental analysis." },
  { icon: "🛡️", title: "Perencanaan Asuransi", desc: "Proteksi aset dan perencanaan asuransi jiwa, kesehatan, dan properti agar keuangan tetap aman." },
  { icon: "🏠", title: "Investasi Properti", desc: "Panduan dan analisis investasi properti residensial maupun komersial di berbagai kota Indonesia." },
];

export default function LandingPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    category: "General Inquiry",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: "" });
    try {
      const data = await fetchAPI<{ message?: string; error?: string }>("/contact", {
        method: "POST",
        body: JSON.stringify(formData),
      });
      setSubmitStatus({ type: "success", message: data.message || "Pesan berhasil dikirim!" });
      setFormData({ name: "", email: "", category: "General Inquiry", message: "" });
    } catch (err: any) {
      setSubmitStatus({ type: "error", message: err.message || "Gagal mengirim pesan. Silakan coba lagi." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background transition-colors duration-300">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative pt-24 pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div
            className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wide uppercase rounded-full"
            style={{ color: "#D4AF37", background: "rgba(212,175,55,0.1)" }}
          >
            Platform Jasa Keuangan & Edukasi Investasi
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-foreground mb-8 tracking-tight">
            Raih{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #1d4ed8, #D4AF37)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Kebebasan Finansial
            </span>{" "}
            <br />
            Bersama ZettaGain.
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Konsultasi investasi profesional, edukasi keuangan mendalam, game simulasi investasi, dan komunitas investor
            aktif — semua dalam satu ekosistem untuk masa depan finansial Anda.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/quiz"
              className="px-8 py-4 text-white font-bold rounded-2xl hover:scale-105 transition-all shadow-xl"
              style={{ background: "linear-gradient(135deg, #1d4ed8, #1e40af)", boxShadow: "0 10px 30px rgba(29,78,216,0.3)" }}
            >
              🧠 Mulai Belajar
            </Link>
            <Link
              href="/blog"
              className="px-8 py-4 text-white font-bold rounded-2xl hover:scale-105 transition-all shadow-xl"
              style={{ background: "linear-gradient(135deg, #D4AF37, #b8960c)", boxShadow: "0 10px 30px rgba(212,175,55,0.3)" }}
            >
              📰 Blog Keuangan
            </Link>
            <Link
              href="/assets"
              className="px-8 py-4 bg-card text-foreground font-bold rounded-2xl border border-border hover:bg-accent transition-all"
            >
              📊 Lihat Portfolio
            </Link>
            <Link
              href="/game"
              className="px-8 py-4 bg-card text-foreground font-bold rounded-2xl border border-border hover:bg-accent transition-all"
            >
              🎮 Game Investasi
            </Link>
            <Link
              href="/donate"
              className="px-8 py-4 bg-red-600 text-white font-bold rounded-2xl hover:bg-red-700 hover:scale-105 transition-all shadow-xl shadow-red-600/20"
            >
              💙 Dukung Kami
            </Link>
          </div>
        </div>

        {/* Decorative blobs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-30 pointer-events-none">
          <div className="absolute top-10 left-10 w-80 h-80 rounded-full blur-[120px]" style={{ background: "#1d4ed8" }}></div>
          <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full blur-[120px]" style={{ background: "#D4AF37" }}></div>
        </div>
      </section>

      {/* LAYANAN UNGGULAN */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-sm font-black uppercase tracking-[0.3em] mb-4 italic" style={{ color: "#D4AF37" }}>
              Layanan Kami
            </h2>
            <p className="text-4xl font-black text-foreground">Solusi Keuangan Terlengkap</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((svc, i) => (
              <div
                key={i}
                className="p-8 bg-card rounded-3xl border border-border hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="text-4xl mb-5">{svc.icon}</div>
                <h3 className="text-lg font-bold mb-2 text-foreground">{svc.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{svc.desc}</p>
                <div
                  className="mt-6 w-8 h-1 rounded-full transition-all duration-300 group-hover:w-16"
                  style={{ background: "linear-gradient(135deg, #1d4ed8, #D4AF37)" }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-sm font-black text-blue-600 dark:text-blue-400 uppercase tracking-[0.3em] mb-4 italic">
              Semua Fitur
            </h2>
            <p className="text-4xl font-black text-foreground">Satu Platform, Banyak Cara Tumbuh</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f) => (
              <Link
                key={f.href + f.title}
                href={f.href}
                className="group p-8 bg-card rounded-3xl shadow-sm border border-border hover:border-blue-500/30 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <div className="text-4xl mb-4">{f.emoji}</div>
                <h3 className="text-lg font-bold mb-2 text-foreground">{f.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed flex-grow">{f.desc}</p>
                <div
                  className="mt-6 text-xs font-black uppercase tracking-widest group-hover:translate-x-1 transition-transform"
                  style={{ color: f.accent }}
                >
                  {f.cta} →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "Rp 2,4T+", label: "Dana Terkelola" },
              { value: "12.000+", label: "Klien Aktif" },
              { value: "98%", label: "Tingkat Kepuasan" },
              { value: "100%", label: "Gratis untuk Mulai" },
            ].map((stat, i) => (
              <div key={i} className="p-8 bg-card rounded-3xl border border-border shadow-sm">
                <div
                  className="text-3xl md:text-4xl font-black mb-2"
                  style={{
                    background: "linear-gradient(135deg, #1d4ed8, #D4AF37)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  {stat.value}
                </div>
                <div className="text-sm font-bold text-muted-foreground uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-background relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full blur-[100px] -z-10 opacity-20" style={{ background: "#D4AF37" }}></div>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-xl">
              <h2 className="text-sm font-black uppercase tracking-[0.3em] mb-4 italic" style={{ color: "#D4AF37" }}>
                Kisah Sukses
              </h2>
              <p className="text-4xl md:text-5xl font-black text-foreground leading-tight">
                Apa Kata Mereka Tentang ZettaGain?
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Rizky Pratama",
                role: "Financial Advisor",
                content:
                  "Platform ini membantu saya memberikan rekomendasi yang lebih akurat kepada klien. Analisis pasar dan studi kasus portofolionya sangat komprehensif.",
                avatar: "👤",
              },
              {
                name: "Sarah Kusumawardani",
                role: "Investor Ritel",
                content:
                  "Saya baru mulai investasi setahun lalu. Berkat kursus dan game simulasi di ZettaGain, sekarang portofolio saya sudah tumbuh 34% dalam 10 bulan!",
                avatar: "👤",
              },
              {
                name: "Budi Hartanto",
                role: "Manajer Keuangan",
                content:
                  "Komunitas ZettaGain sangat suportif dan penuh professional. Diskusi di forum sangat membantu pengambilan keputusan investasi saya.",
                avatar: "👤",
              },
            ].map((testi, idx) => (
              <div
                key={idx}
                className="bg-card p-10 rounded-[3rem] shadow-sm border border-border hover:shadow-2xl transition-all duration-500 group"
              >
                <div
                  className="text-4xl mb-8 transition-colors"
                  style={{ color: "rgba(212,175,55,0.2)" }}
                >
                  "
                </div>
                <p className="text-muted-foreground font-medium mb-10 leading-relaxed italic">{testi.content}</p>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center text-2xl border border-border">
                    {testi.avatar}
                  </div>
                  <div>
                    <h4 className="font-black text-foreground">{testi.name}</h4>
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{testi.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-24 bg-muted">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-sm font-black text-blue-600 dark:text-blue-400 uppercase tracking-[0.3em] mb-4 italic">
              FAQ
            </h2>
            <p className="text-4xl font-black text-foreground leading-tight">Pertanyaan yang Sering Diajukan</p>
          </div>
          <div className="space-y-4">
            {[
              {
                q: "Apa itu ZettaGain?",
                a: "ZettaGain adalah platform jasa keuangan dan edukasi investasi terpadu. Tersedia layanan konsultasi keuangan, blog artikel keuangan, kursus investasi, game simulasi, portfolio showcase, dan forum komunitas investor Indonesia.",
              },
              {
                q: "Bagaimana cara mulai berinvestasi?",
                a: "Mulailah dengan membaca artikel Blog Keuangan kami, lalu ikuti kursus dasar investasi. Coba Game Investasi kami untuk simulasi tanpa risiko, sebelum berkonsultasi dengan financial planner kami.",
              },
              {
                q: "Apakah platform ini gratis?",
                a: "Ya, sebagian besar fitur edukasi dapat diakses gratis. Layanan konsultasi premium, analisis pasar eksklusif, dan sertifikat advance tersedia mulai dari paket Pro.",
              },
              {
                q: "Apakah konsultan keuangan ZettaGain bersertifikat?",
                a: "Ya, seluruh financial planner dan advisor kami memiliki sertifikasi CFP (Certified Financial Planner) dan berpengalaman minimal 5 tahun di industri keuangan Indonesia.",
              },
            ].map((faq, idx) => (
              <details
                key={idx}
                className="group bg-card rounded-[2rem] border border-border open:bg-card open:shadow-xl transition-all duration-500"
              >
                <summary className="flex items-center justify-between p-8 list-none cursor-pointer">
                  <span className="font-black text-foreground tracking-tight">{faq.q}</span>
                  <span className="w-8 h-8 rounded-xl bg-muted border border-border flex items-center justify-center text-xs group-open:rotate-180 transition-transform shadow-sm text-foreground">
                    ↓
                  </span>
                </summary>
                <div className="px-8 pb-8 text-muted-foreground text-sm leading-relaxed font-medium">{faq.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="py-24 bg-card text-foreground relative overflow-hidden border-t border-border">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-[120px] -z-10 animate-pulse opacity-10" style={{ background: "#D4AF37" }}></div>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            <div className="space-y-10">
              <div>
                <h2 className="text-sm font-black uppercase tracking-[0.3em] mb-4 italic" style={{ color: "#D4AF37" }}>
                  Konsultasi Gratis
                </h2>
                <p className="text-5xl font-black leading-tight tracking-tight">
                  Punya Pertanyaan{" "}
                  <span style={{ color: "#1d4ed8" }}>Seputar Keuangan?</span>
                </p>
                <p className="text-muted-foreground mt-6 leading-relaxed max-w-md">
                  Tim financial advisor kami siap membantu Anda merencanakan keuangan dan strategi investasi yang tepat. Hubungi
                  kami sekarang!
                </p>
              </div>
              <div className="space-y-6">
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-muted border border-border flex items-center justify-center text-xl group-hover:scale-110 transition-all duration-300">
                    📍
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground">Kantor Kami</h4>
                    <p className="text-sm text-muted-foreground">Jakarta Selatan, Indonesia</p>
                  </div>
                </div>
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-muted border border-border flex items-center justify-center text-xl group-hover:scale-110 transition-all duration-300">
                    📨
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground">Email Kami</h4>
                    <p className="text-sm text-muted-foreground">support@zettagain.id</p>
                  </div>
                </div>
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-muted border border-border flex items-center justify-center text-xl group-hover:scale-110 transition-all duration-300">
                    📞
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground">Telepon / WhatsApp</h4>
                    <p className="text-sm text-muted-foreground">+62 812-3456-7890</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-muted p-10 md:p-14 rounded-[4rem] border border-border shadow-2xl">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-3 ml-2">
                      Nama Lengkap
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      minLength={3}
                      maxLength={255}
                      className="w-full px-6 py-4 bg-background border border-border rounded-2xl focus:outline-none focus:border-blue-500 transition-all font-bold text-foreground placeholder-muted-foreground"
                      placeholder="Budi Santoso"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-3 ml-2">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-6 py-4 bg-background border border-border rounded-2xl focus:outline-none focus:border-blue-500 transition-all font-bold text-foreground placeholder-muted-foreground"
                      placeholder="budi@example.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-3 ml-2">
                    Topik Konsultasi
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full px-6 py-4 bg-background border border-border rounded-2xl focus:outline-none focus:border-blue-500 transition-all font-bold text-foreground appearance-none cursor-pointer"
                  >
                    <option>General Inquiry</option>
                    <option>Konsultasi Investasi</option>
                    <option>Perencanaan Keuangan</option>
                    <option>Kerjasama Bisnis</option>
                    <option>Lainnya</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-3 ml-2">
                    Pesan Anda
                  </label>
                  <textarea
                    rows={4}
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    minLength={10}
                    maxLength={2000}
                    className="w-full px-6 py-4 bg-background border border-border rounded-2xl focus:outline-none focus:border-blue-500 transition-all font-bold text-foreground placeholder-muted-foreground"
                    placeholder="Ceritakan tujuan finansial atau pertanyaan Anda di sini..."
                  ></textarea>
                </div>

                {submitStatus.type && (
                  <div
                    className={`p-4 rounded-2xl text-sm font-bold ${
                      submitStatus.type === "success"
                        ? "bg-green-500/20 text-green-300 border border-green-500/30"
                        : "bg-red-500/20 text-red-300 border border-red-500/30"
                    }`}
                  >
                    {submitStatus.message}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-5 text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:-translate-y-1 active:scale-95 transition-all ${
                    isSubmitting ? "opacity-50 cursor-not-allowed" : ""
                  }`}
                  style={{ background: "linear-gradient(135deg, #1d4ed8, #D4AF37)", boxShadow: "0 10px 30px rgba(29,78,216,0.3)" }}
                >
                  {isSubmitting ? "Mengirim..." : "Kirim Pesan Sekarang →"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-20 bg-muted border-t border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2 space-y-6">
              <div className="flex items-center gap-2.5">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-white text-sm"
                  style={{ background: "linear-gradient(135deg, #1d4ed8, #D4AF37)" }}
                >
                  ZG
                </div>
                <span className="text-xl font-black text-foreground tracking-tight">
                  Zetta<span style={{ color: "#D4AF37" }}>Gain</span>
                </span>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-sm">
                Platform jasa keuangan dan edukasi investasi terdepan di Indonesia. Wujudkan kebebasan finansial Anda bersama kami.
              </p>
              <div className="flex gap-4">
                {["🐦", "📸", "💼"].map((icon, i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-xl bg-card border border-border flex items-center justify-center grayscale hover:grayscale-0 cursor-pointer transition-all shadow-sm hover:scale-110"
                  >
                    {icon}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-black text-foreground mb-6 uppercase text-[10px] tracking-widest">Layanan</h4>
              <ul className="space-y-4 text-sm text-muted-foreground font-medium">
                <li><Link href="/blog" className="hover:text-blue-600 transition-colors">Blog Keuangan</Link></li>
                <li><Link href="/quiz" className="hover:text-blue-600 transition-colors">Kursus & Edukasi</Link></li>
                <li><Link href="/game" className="hover:text-blue-600 transition-colors">Game Investasi</Link></li>
                <li><Link href="/assets" className="hover:text-blue-600 transition-colors">Portfolio Showcase</Link></li>
                <li><Link href="/community" className="hover:text-blue-600 transition-colors">Forum Komunitas</Link></li>
                <li><Link href="/pricing" className="hover:text-blue-600 transition-colors">Paket Harga</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-black text-foreground mb-6 uppercase text-[10px] tracking-widest">Akun</h4>
              <ul className="space-y-4 text-sm text-muted-foreground font-medium">
                <li><Link href="/register" className="hover:text-blue-600 transition-colors">Daftar Gratis</Link></li>
                <li><Link href="/login" className="hover:text-blue-600 transition-colors">Masuk</Link></li>
                <li><Link href="/cv" className="hover:text-blue-600 transition-colors">Laporan Keuangan</Link></li>
                <li><Link href="/profile" className="hover:text-blue-600 transition-colors">Profil Saya</Link></li>
                <li><Link href="/contact" className="hover:text-blue-600 transition-colors">Hubungi Kami</Link></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-muted-foreground text-xs font-bold">
            <p>© 2026 ZettaGain. All rights reserved.</p>
            <p>Made with 💛 and Next.js in Indonesia.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
