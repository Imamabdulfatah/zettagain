"use client";

import Navbar from "@/components/Navbar";
import { useState } from "react";

// ── Types ──────────────────────────────────────────────────────────────────
interface Instrument {
  id: string;
  name: string;
  icon: string;
  color: string;
  risk: "Rendah" | "Sedang" | "Tinggi";
  description: string;
  baseReturn: number; // % base return per round
  volatility: number; // max swing % per round
}

interface Scenario {
  id: number;
  name: string;
  icon: string;
  description: string;
  multipliers: Record<string, number>; // instrument id → return multiplier
}

interface Allocation {
  instrumentId: string;
  amount: number; // in Rupiah
}

// ── Constants ──────────────────────────────────────────────────────────────
const INSTRUMENTS: Instrument[] = [
  { id: "deposito",   name: "Deposito Bank",    icon: "🏦", color: "#1d4ed8", risk: "Rendah", description: "Bunga tetap, aman, dijamin LPS hingga Rp 2 miliar.", baseReturn: 5.5,  volatility: 0 },
  { id: "reksadana",  name: "Reksa Dana Campuran", icon: "📦", color: "#0891b2", risk: "Sedang", description: "Dikelola manajer investasi, diversifikasi otomatis.", baseReturn: 10,   volatility: 8 },
  { id: "saham",      name: "Saham Blue Chip",  icon: "📈", color: "#7c3aed", risk: "Sedang", description: "Saham unggulan LQ45, potensi dividen & capital gain.", baseReturn: 15,   volatility: 20 },
  { id: "crypto",     name: "Kripto (Bitcoin)", icon: "₿",  color: "#D97706", risk: "Tinggi", description: "Aset digital volatil dengan potensi return ekstrem.", baseReturn: 30,   volatility: 60 },
  { id: "emas",       name: "Emas (Antam)",     icon: "✨", color: "#D4AF37", risk: "Rendah", description: "Safe haven, hedge inflasi, nilai stabil jangka panjang.", baseReturn: 8,    volatility: 5 },
  { id: "obligasi",   name: "Obligasi SBN",     icon: "🏛️", color: "#059669", risk: "Rendah", description: "Dijamin pemerintah, kupon tetap per tahun.", baseReturn: 6.5,  volatility: 1 },
];

const SCENARIOS: Scenario[] = [
  {
    id: 1,
    name: "Bull Market 🚀",
    icon: "🚀",
    description: "Pasar sedang tren naik kuat. Saham dan kripto sangat diuntungkan.",
    multipliers: { deposito: 1.0, reksadana: 1.5, saham: 2.2, crypto: 3.0, emas: 0.8, obligasi: 0.9 },
  },
  {
    id: 2,
    name: "Bear Market 🐻",
    icon: "🐻",
    description: "Pasar sedang jatuh. Aset safe haven menjadi pilihan terbaik.",
    multipliers: { deposito: 1.1, reksadana: 0.5, saham: -0.3, crypto: -0.8, emas: 1.8, obligasi: 1.3 },
  },
  {
    id: 3,
    name: "Inflasi Tinggi 🔥",
    icon: "🔥",
    description: "Inflasi melonjak drastis. Emas dan properti melindungi nilai aset.",
    multipliers: { deposito: 0.7, reksadana: 0.9, saham: 1.1, crypto: 1.4, emas: 2.5, obligasi: 0.6 },
  },
  {
    id: 4,
    name: "Krisis Ekonomi 💥",
    icon: "💥",
    description: "Resesi global. Hanya instrumen paling aman yang bertahan.",
    multipliers: { deposito: 1.2, reksadana: 0.2, saham: -0.5, crypto: -0.9, emas: 1.6, obligasi: 1.4 },
  },
  {
    id: 5,
    name: "Boom Teknologi 💻",
    icon: "💻",
    description: "Sektor teknologi meledak. Kripto dan saham tech menguat pesat.",
    multipliers: { deposito: 0.9, reksadana: 1.8, saham: 2.5, crypto: 4.0, emas: 0.7, obligasi: 0.8 },
  },
  {
    id: 6,
    name: "Pasar Stabil ⚖️",
    icon: "⚖️",
    description: "Kondisi pasar normal. Semua instrumen memberikan return sesuai baseline.",
    multipliers: { deposito: 1.0, reksadana: 1.0, saham: 1.0, crypto: 1.0, emas: 1.0, obligasi: 1.0 },
  },
];

const INITIAL_CAPITAL = 10_000_000;
const TOTAL_ROUNDS = 5;

function formatRupiah(amount: number): string {
  if (Math.abs(amount) >= 1_000_000_000) return `Rp ${(amount / 1_000_000_000).toFixed(2)} M`;
  if (Math.abs(amount) >= 1_000_000) return `Rp ${(amount / 1_000_000).toFixed(2)} Jt`;
  return `Rp ${amount.toLocaleString("id-ID")}`;
}

// ── Main Component ─────────────────────────────────────────────────────────
export default function InvestmentGame() {
  const [phase, setPhase] = useState<"intro" | "allocate" | "result" | "end">("intro");
  const [round, setRound] = useState(1);
  const [portfolio, setPortfolio] = useState(INITIAL_CAPITAL);
  const [allocations, setAllocations] = useState<Record<string, number>>({});
  const [pendingInput, setPendingInput] = useState<Record<string, string>>({});
  const [currentScenario, setCurrentScenario] = useState<Scenario | null>(null);
  const [roundResult, setRoundResult] = useState<{ instrument: Instrument; allocated: number; gain: number; returnPct: number }[]>([]);
  const [roundGain, setRoundGain] = useState(0);
  const [history, setHistory] = useState<{ round: number; scenario: string; gain: number; portfolio: number }[]>([]);
  const [showHelp, setShowHelp] = useState(false);

  const totalAllocated = Object.values(allocations).reduce((a, b) => a + b, 0);
  const remaining = portfolio - totalAllocated;

  const handleInputChange = (id: string, val: string) => {
    setPendingInput((prev) => ({ ...prev, [id]: val }));
  };

  const handleInputBlur = (id: string) => {
    const raw = pendingInput[id] ?? "";
    const parsed = parseFloat(raw.replace(/[^\d.]/g, "")) * 1_000_000;
    if (!isNaN(parsed) && parsed >= 0) {
      const tentativeTotal = Object.entries(allocations)
        .filter(([k]) => k !== id)
        .reduce((a, [, b]) => a + b, 0) + parsed;
      if (tentativeTotal <= portfolio) {
        setAllocations((prev) => ({ ...prev, [id]: parsed }));
      } else {
        const maxAllowed = portfolio - Object.entries(allocations).filter(([k]) => k !== id).reduce((a, [, b]) => a + b, 0);
        setAllocations((prev) => ({ ...prev, [id]: Math.max(0, maxAllowed) }));
        setPendingInput((prev) => ({ ...prev, [id]: (Math.max(0, maxAllowed) / 1_000_000).toFixed(1) }));
      }
    }
  };

  const handleConfirmAllocation = () => {
    if (totalAllocated === 0) return;
    const scenario = SCENARIOS[Math.floor(Math.random() * SCENARIOS.length)];
    setCurrentScenario(scenario);

    let totalGain = 0;
    const results = INSTRUMENTS.map((inst) => {
      const allocated = allocations[inst.id] || 0;
      if (allocated === 0) return { instrument: inst, allocated: 0, gain: 0, returnPct: 0 };

      const multiplier = scenario.multipliers[inst.id];
      const randomSwing = (Math.random() - 0.5) * 2 * inst.volatility * multiplier;
      const actualReturn = inst.baseReturn * multiplier + randomSwing;
      const gain = Math.round((allocated * actualReturn) / 100);
      totalGain += gain;
      return { instrument: inst, allocated, gain, returnPct: actualReturn };
    });

    setRoundResult(results.filter((r) => r.allocated > 0));
    setRoundGain(totalGain);
    const newPortfolio = portfolio + totalGain;
    setHistory((prev) => [
      ...prev,
      { round, scenario: scenario.name, gain: totalGain, portfolio: newPortfolio },
    ]);
    setPortfolio(newPortfolio);
    setPhase("result");
  };

  const handleNextRound = () => {
    if (round >= TOTAL_ROUNDS) {
      setPhase("end");
    } else {
      setRound((r) => r + 1);
      setAllocations({});
      setPendingInput({});
      setPhase("allocate");
    }
  };

  const handleRestart = () => {
    setPhase("intro");
    setRound(1);
    setPortfolio(INITIAL_CAPITAL);
    setAllocations({});
    setPendingInput({});
    setCurrentScenario(null);
    setRoundResult([]);
    setRoundGain(0);
    setHistory([]);
  };

  const totalReturn = portfolio - INITIAL_CAPITAL;
  const totalReturnPct = ((portfolio - INITIAL_CAPITAL) / INITIAL_CAPITAL) * 100;

  // ── INTRO SCREEN ──────────────────────────────────────────────────────────
  if (phase === "intro") {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="max-w-4xl mx-auto px-6 pt-20 pb-24">
          <div className="text-center mb-16">
            <div
              className="inline-block px-4 py-2 text-xs font-black uppercase tracking-[0.3em] rounded-full mb-6"
              style={{ color: "#D4AF37", background: "rgba(212,175,55,0.1)" }}
            >
              🎮 Simulasi Investasi
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-foreground mb-6 tracking-tight">
              <span style={{ color: "#D4AF37" }}>Invest</span>
              <span className="text-blue-600">Quest</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed mb-10">
              Kelola portofolio investasi Rp 10 juta selama 5 ronde. Hadapi berbagai skenario pasar dan buktikan kecerdasan finansial Anda!
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 text-left">
              {[
                { icon: "💰", title: "Modal Awal", desc: "Rp 10.000.000 untuk dikelola selama 5 ronde" },
                { icon: "🎲", title: "Skenario Acak", desc: "Setiap ronde menghadirkan kondisi pasar berbeda" },
                { icon: "📊", title: "6 Instrumen", desc: "Deposito, Reksa Dana, Saham, Kripto, Emas, Obligasi" },
              ].map((item, i) => (
                <div key={i} className="bg-card p-6 rounded-2xl border border-border">
                  <div className="text-3xl mb-3">{item.icon}</div>
                  <h3 className="font-bold text-foreground mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
            <button
              onClick={() => setPhase("allocate")}
              className="px-12 py-5 text-white font-black text-sm uppercase tracking-widest rounded-2xl hover:scale-105 transition-all shadow-xl"
              style={{ background: "linear-gradient(135deg, #1d4ed8, #D4AF37)", boxShadow: "0 10px 40px rgba(29,78,216,0.4)" }}
            >
              Mulai Bermain →
            </button>
          </div>

          {/* Instruments preview */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {INSTRUMENTS.map((inst) => (
              <div key={inst.id} className="bg-card rounded-2xl border border-border p-5 flex items-center gap-4">
                <span className="text-3xl">{inst.icon}</span>
                <div>
                  <div className="font-bold text-foreground text-sm">{inst.name}</div>
                  <div
                    className="text-xs font-black uppercase tracking-widest"
                    style={{ color: inst.risk === "Rendah" ? "#16a34a" : inst.risk === "Sedang" ? "#D4AF37" : "#dc2626" }}
                  >
                    Risiko {inst.risk}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    );
  }

  // ── END SCREEN ─────────────────────────────────────────────────────────────
  if (phase === "end") {
    const grade =
      totalReturnPct >= 80 ? { label: "Legendary Investor 🏆", color: "#D4AF37" }
      : totalReturnPct >= 40 ? { label: "Investor Handal 🥇", color: "#1d4ed8" }
      : totalReturnPct >= 10 ? { label: "Investor Potensial 🥈", color: "#0891b2" }
      : totalReturnPct >= 0  ? { label: "Investor Pemula 🥉", color: "#059669" }
      : { label: "Perlu Belajar Lagi 📚", color: "#dc2626" };

    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="max-w-3xl mx-auto px-6 pt-16 pb-24 text-center">
          <div className="text-6xl mb-6">{totalReturnPct >= 0 ? "🎉" : "😅"}</div>
          <h1 className="text-5xl font-extrabold text-foreground mb-4 tracking-tight">Permainan Selesai!</h1>
          <div className="text-2xl font-black mb-8" style={{ color: grade.color }}>{grade.label}</div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            <div className="bg-card rounded-2xl border border-border p-5">
              <div className="text-2xl font-black" style={{ color: totalReturn >= 0 ? "#16a34a" : "#dc2626" }}>
                {totalReturn >= 0 ? "+" : ""}{formatRupiah(totalReturn)}
              </div>
              <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest mt-1">Total Gain/Loss</div>
            </div>
            <div className="bg-card rounded-2xl border border-border p-5">
              <div className="text-2xl font-black" style={{ color: totalReturnPct >= 0 ? "#16a34a" : "#dc2626" }}>
                {totalReturnPct >= 0 ? "+" : ""}{totalReturnPct.toFixed(1)}%
              </div>
              <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest mt-1">Total Return</div>
            </div>
            <div className="bg-card rounded-2xl border border-border p-5">
              <div className="text-2xl font-black text-foreground">{formatRupiah(portfolio)}</div>
              <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest mt-1">Nilai Akhir</div>
            </div>
            <div className="bg-card rounded-2xl border border-border p-5">
              <div className="text-2xl font-black text-foreground">{TOTAL_ROUNDS}</div>
              <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest mt-1">Ronde Dimainkan</div>
            </div>
          </div>

          {/* History */}
          <div className="bg-card rounded-3xl border border-border p-6 mb-8 text-left">
            <h3 className="font-black text-foreground mb-4 uppercase text-sm tracking-widest">Riwayat Per Ronde</h3>
            <div className="space-y-3">
              {history.map((h) => (
                <div key={h.round} className="flex items-center justify-between p-4 bg-muted rounded-2xl">
                  <div>
                    <span className="font-bold text-foreground text-sm">Ronde {h.round}</span>
                    <span className="text-muted-foreground text-xs ml-3">{h.scenario}</span>
                  </div>
                  <div className="text-right">
                    <div className="font-black text-sm" style={{ color: h.gain >= 0 ? "#16a34a" : "#dc2626" }}>
                      {h.gain >= 0 ? "+" : ""}{formatRupiah(h.gain)}
                    </div>
                    <div className="text-xs text-muted-foreground">{formatRupiah(h.portfolio)}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-4 justify-center">
            <button
              onClick={handleRestart}
              className="px-10 py-5 text-white font-black text-xs uppercase tracking-widest rounded-2xl hover:scale-105 transition-all shadow-xl"
              style={{ background: "linear-gradient(135deg, #1d4ed8, #D4AF37)" }}
            >
              Main Lagi
            </button>
          </div>
        </main>
      </div>
    );
  }

  // ── ALLOCATE PHASE ─────────────────────────────────────────────────────────
  if (phase === "allocate") {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="max-w-5xl mx-auto px-6 pt-10 pb-24">
          {/* Header */}
          <div className="flex items-center justify-between mb-8 pb-6 border-b border-border">
            <div>
              <div
                className="text-xs font-black uppercase tracking-[0.3em] mb-2"
                style={{ color: "#D4AF37" }}
              >
                🎮 InvestQuest
              </div>
              <h1 className="text-3xl font-extrabold text-foreground">
                Ronde <span className="text-blue-600">{round}</span> / {TOTAL_ROUNDS}
              </h1>
            </div>
            <div className="text-right">
              <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">Portfolio Saat Ini</div>
              <div className="text-2xl font-black text-foreground">{formatRupiah(portfolio)}</div>
              <div
                className="text-xs font-bold"
                style={{ color: portfolio >= INITIAL_CAPITAL ? "#16a34a" : "#dc2626" }}
              >
                {portfolio >= INITIAL_CAPITAL ? "+" : ""}{(((portfolio - INITIAL_CAPITAL) / INITIAL_CAPITAL) * 100).toFixed(1)}% dari awal
              </div>
            </div>
          </div>

          {/* Progress bar */}
          <div className="h-2 bg-muted rounded-full mb-10 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{ width: `${((round - 1) / TOTAL_ROUNDS) * 100}%`, background: "linear-gradient(90deg, #1d4ed8, #D4AF37)" }}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Allocation Panel */}
            <div className="lg:col-span-2 space-y-4">
              <h2 className="text-xl font-bold text-foreground mb-2">Alokasikan Modal Anda</h2>
              <p className="text-sm text-muted-foreground mb-6">
                Masukkan jumlah (dalam juta rupiah) untuk setiap instrumen. Total tidak boleh melebihi nilai portofolio Anda.
              </p>

              {INSTRUMENTS.map((inst) => (
                <div key={inst.id} className="bg-card rounded-2xl border border-border p-5">
                  <div className="flex items-center gap-4 mb-3">
                    <span className="text-3xl">{inst.icon}</span>
                    <div className="flex-1">
                      <div className="font-bold text-foreground">{inst.name}</div>
                      <div className="text-xs text-muted-foreground">{inst.description}</div>
                    </div>
                    <div
                      className="text-xs font-black px-2.5 py-1 rounded-full uppercase tracking-widest"
                      style={{
                        color: inst.risk === "Rendah" ? "#16a34a" : inst.risk === "Sedang" ? "#D4AF37" : "#dc2626",
                        background: inst.risk === "Rendah" ? "#dcfce7" : inst.risk === "Sedang" ? "rgba(212,175,55,0.1)" : "#fee2e2",
                      }}
                    >
                      {inst.risk}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-muted-foreground whitespace-nowrap">Rp</span>
                    <input
                      type="number"
                      step="0.1"
                      min="0"
                      placeholder="0"
                      className="flex-1 px-4 py-3 bg-muted border border-border rounded-xl font-bold text-foreground outline-none focus:border-blue-500 transition-all text-right"
                      value={pendingInput[inst.id] ?? (allocations[inst.id] ? (allocations[inst.id] / 1_000_000).toFixed(1) : "")}
                      onChange={(e) => handleInputChange(inst.id, e.target.value)}
                      onBlur={() => handleInputBlur(inst.id)}
                    />
                    <span className="text-sm font-bold text-muted-foreground">Juta</span>
                  </div>
                  {(allocations[inst.id] || 0) > 0 && (
                    <div
                      className="h-1.5 mt-3 rounded-full"
                      style={{
                        background: `linear-gradient(90deg, ${inst.color}, #D4AF37)`,
                        width: `${Math.min(100, ((allocations[inst.id] || 0) / portfolio) * 100)}%`,
                      }}
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Summary Sidebar */}
            <div className="space-y-6">
              <div className="bg-card rounded-3xl border border-border p-6 sticky top-24">
                <h3 className="font-black text-foreground uppercase text-xs tracking-widest mb-6">Ringkasan Alokasi</h3>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground font-medium">Total Portfolio</span>
                    <span className="font-black text-foreground">{formatRupiah(portfolio)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground font-medium">Dialokasikan</span>
                    <span className="font-black text-blue-600">{formatRupiah(totalAllocated)}</span>
                  </div>
                  <div className="flex justify-between items-center pt-3 border-t border-border">
                    <span className="text-sm font-bold text-muted-foreground">Sisa</span>
                    <span
                      className="font-black text-lg"
                      style={{ color: remaining < 0 ? "#dc2626" : "#16a34a" }}
                    >
                      {formatRupiah(remaining)}
                    </span>
                  </div>
                </div>

                {/* Donut-style visual */}
                <div className="mb-6">
                  <div className="h-3 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${Math.min(100, (totalAllocated / portfolio) * 100)}%`,
                        background: remaining < 0 ? "#dc2626" : "linear-gradient(90deg, #1d4ed8, #D4AF37)",
                      }}
                    />
                  </div>
                  <div className="text-xs text-muted-foreground mt-2 text-right font-bold">
                    {((totalAllocated / portfolio) * 100).toFixed(0)}% teralokasi
                  </div>
                </div>

                <button
                  onClick={handleConfirmAllocation}
                  disabled={totalAllocated === 0 || remaining < 0}
                  className="w-full py-4 text-white font-black text-xs uppercase tracking-widest rounded-2xl transition-all disabled:opacity-40 disabled:cursor-not-allowed hover:scale-105 active:scale-95"
                  style={{ background: "linear-gradient(135deg, #1d4ed8, #D4AF37)" }}
                >
                  Konfirmasi & Investasikan →
                </button>

                <p className="text-[10px] text-muted-foreground text-center mt-3">
                  Sisa modal tidak diinvestasikan akan tersimpan sebagai kas.
                </p>
              </div>

              {/* Tips */}
              <div className="bg-muted rounded-2xl border border-border p-5">
                <h4 className="font-black text-foreground text-xs uppercase tracking-widest mb-3">💡 Tips Investasi</h4>
                <ul className="space-y-2 text-xs text-muted-foreground">
                  <li>• Diversifikasikan ke minimal 3 instrumen</li>
                  <li>• Sesuaikan dengan profil risiko Anda</li>
                  <li>• Skenario pasar dipilih acak setelah konfirmasi</li>
                  <li>• Instrumen risiko tinggi = potensi return & loss lebih besar</li>
                </ul>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  // ── RESULT PHASE ─────────────────────────────────────────────────────────
  if (phase === "result" && currentScenario) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="max-w-4xl mx-auto px-6 pt-10 pb-24">
          {/* Scenario reveal */}
          <div
            className="rounded-3xl p-8 mb-8 text-white text-center relative overflow-hidden"
            style={{ background: "linear-gradient(135deg, #0f172a, #1e3a5f)" }}
          >
            <div className="text-6xl mb-4">{currentScenario.icon}</div>
            <div className="text-xs font-black uppercase tracking-[0.3em] mb-2 opacity-60">Skenario Ronde {round}</div>
            <h2 className="text-3xl font-extrabold mb-3">{currentScenario.name}</h2>
            <p className="text-blue-200 max-w-lg mx-auto">{currentScenario.description}</p>
          </div>

          {/* Round summary */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-card rounded-2xl border border-border p-5 text-center">
              <div
                className="text-2xl font-black"
                style={{ color: roundGain >= 0 ? "#16a34a" : "#dc2626" }}
              >
                {roundGain >= 0 ? "+" : ""}{formatRupiah(roundGain)}
              </div>
              <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest mt-1">Gain / Loss Ronde Ini</div>
            </div>
            <div className="bg-card rounded-2xl border border-border p-5 text-center">
              <div className="text-2xl font-black text-foreground">{formatRupiah(portfolio)}</div>
              <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest mt-1">Nilai Portofolio</div>
            </div>
            <div className="bg-card rounded-2xl border border-border p-5 text-center">
              <div
                className="text-2xl font-black"
                style={{ color: portfolio >= INITIAL_CAPITAL ? "#16a34a" : "#dc2626" }}
              >
                {(((portfolio - INITIAL_CAPITAL) / INITIAL_CAPITAL) * 100).toFixed(1)}%
              </div>
              <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest mt-1">Return Total</div>
            </div>
          </div>

          {/* Per-instrument results */}
          <h3 className="font-black text-foreground uppercase text-sm tracking-widest mb-4">Hasil Per Instrumen</h3>
          <div className="space-y-4 mb-8">
            {roundResult.map(({ instrument, allocated, gain, returnPct }) => (
              <div key={instrument.id} className="bg-card rounded-2xl border border-border p-5">
                <div className="flex items-center gap-4">
                  <span className="text-3xl">{instrument.icon}</span>
                  <div className="flex-1">
                    <div className="font-bold text-foreground">{instrument.name}</div>
                    <div className="text-xs text-muted-foreground">Modal: {formatRupiah(allocated)}</div>
                  </div>
                  <div className="text-right">
                    <div
                      className="text-xl font-black"
                      style={{ color: gain >= 0 ? "#16a34a" : "#dc2626" }}
                    >
                      {gain >= 0 ? "+" : ""}{formatRupiah(gain)}
                    </div>
                    <div
                      className="text-xs font-bold"
                      style={{ color: returnPct >= 0 ? "#16a34a" : "#dc2626" }}
                    >
                      {returnPct >= 0 ? "+" : ""}{returnPct.toFixed(1)}% return
                    </div>
                  </div>
                </div>
                <div className="h-1.5 mt-4 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.min(100, Math.abs(gain / (portfolio * 0.01)))}%`,
                      background: gain >= 0 ? "#16a34a" : "#dc2626",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center">
            <button
              onClick={handleNextRound}
              className="px-12 py-5 text-white font-black text-xs uppercase tracking-widest rounded-2xl hover:scale-105 transition-all shadow-xl"
              style={{ background: "linear-gradient(135deg, #1d4ed8, #D4AF37)" }}
            >
              {round >= TOTAL_ROUNDS ? "Lihat Hasil Akhir 🏆" : `Lanjut ke Ronde ${round + 1} →`}
            </button>
          </div>
        </main>
      </div>
    );
  }

  return null;
}
