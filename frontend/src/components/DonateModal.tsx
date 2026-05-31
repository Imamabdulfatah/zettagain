"use client";

import { fetchAPI } from "@/lib/api";
import { isLoggedIn } from "@/lib/auth";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface DonateModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PRESET_AMOUNTS = [
  { label: "Rp 10.000", value: 10000 },
  { label: "Rp 25.000", value: 25000 },
  { label: "Rp 50.000", value: 50000 },
  { label: "Rp 100.000", value: 100000 },
  { label: "Rp 250.000", value: 250000 },
];

export default function DonateModal({ isOpen, onClose }: DonateModalProps) {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  // Load Midtrans Snap Script
  useEffect(() => {
    if (typeof window === "undefined" || document.getElementById("midtrans-script")) return;

    const script = document.createElement("script");
    script.id = "midtrans-script";
    const clientKey = process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY || "";
    const isProduction = process.env.NEXT_PUBLIC_MIDTRANS_IS_PRODUCTION === "true";
    
    script.src = isProduction 
      ? "https://app.midtrans.com/snap/snap.js" 
      : "https://app.sandbox.midtrans.com/snap/snap.js";
      
    script.setAttribute("data-client-key", clientKey);
    document.body.appendChild(script);
  }, []);

  // Reset state when modal opens
  useEffect(() => {
    if (isOpen) {
      setSelectedAmount(null);
      setCustomAmount("");
      setLoading(false);
    }
  }, [isOpen]);

  const finalAmount = selectedAmount ?? (parseInt(customAmount.replace(/\D/g, "")) || 0);

  const formatRupiah = (val: number) =>
    val > 0 ? `Rp ${val.toLocaleString("id-ID")}` : "";

  const handleLanjutKeSnap = async () => {
    if (!isLoggedIn()) {
      alert("Silakan login terlebih dahulu untuk melakukan donasi.");
      router.push(`/login?redirect=${window.location.pathname}`);
      return;
    }

    if (finalAmount < 1000) {
      alert("Minimum donasi adalah Rp 1.000");
      return;
    }

    setLoading(true);

    try {
      // Request transaction token from backend
      const response = await fetchAPI<{ token: string; redirect_url: string; order_id: string }>("/payments/create", {
        method: "POST",
        body: JSON.stringify({
          amount: finalAmount,
          plan: "donation",
        }),
      });

      if (!response || !response.token) {
        throw new Error("Gagal membuat transaksi donasi");
      }

      // Open Snap Popup
      if (window.snap) {
        window.snap.pay(response.token, {
          onSuccess: function (result: any) {
            console.log("Donation success:", result);
            alert("Terima kasih! Donasi Anda berhasil diterima. 💙");
            onClose();
          },
          onPending: function (result: any) {
            console.log("Donation pending:", result);
            alert("Menunggu pembayaran...");
            onClose();
          },
          onError: function (result: any) {
            console.error("Donation error:", result);
            alert("Terjadi kesalahan pada pembayaran.");
          },
          onClose: function () {
            console.log("Customer closed the snap popup");
          },
        });
      } else {
        alert("Sistem pembayaran sedang memuat, silakan coba lagi.");
      }
    } catch (error: any) {
      console.error("Donation Error:", error);
      alert(error.message || "Gagal memproses donasi.");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(8px)" }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="relative bg-card w-full max-w-lg rounded-[2rem] shadow-2xl border border-border overflow-hidden animate-in">
        {/* Header */}
        <div className="relative px-8 pt-8 pb-6 bg-gradient-to-br from-blue-600 to-purple-600 text-white">
          <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(circle at 80% 20%, rgba(255,255,255,0.3) 0%, transparent 60%)"
            }}
          />
          <button
            onClick={onClose}
            className="absolute top-5 right-5 w-8 h-8 bg-white/20 hover:bg-white/30 rounded-xl flex items-center justify-center transition-all"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-white/20 rounded-2xl flex items-center justify-center text-xl">
              💙
            </div>
            <div>
              <h2 className="text-xl font-black tracking-tight">Dukung AIoT Chain</h2>
              <p className="text-white/70 text-xs font-medium">Bantu kami menjaga platform tetap gratis</p>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="px-8 py-6">
          <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-4">
            Pilih Nominal Donasi
          </p>
          <div className="grid grid-cols-3 gap-3 mb-4">
            {PRESET_AMOUNTS.map((a) => (
              <button
                key={a.value}
                onClick={() => {
                  setSelectedAmount(a.value);
                  setCustomAmount("");
                }}
                className={`py-3 rounded-2xl text-sm font-black border-2 transition-all duration-200 ${
                  selectedAmount === a.value
                    ? "bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-500/30 scale-105"
                    : "bg-card border-border text-foreground hover:border-blue-500 hover:text-blue-600"
                }`}
              >
                {a.label}
              </button>
            ))}
            <button
              onClick={() => {
                setSelectedAmount(null);
              }}
              className={`py-3 rounded-2xl text-sm font-black border-2 transition-all duration-200 ${
                selectedAmount === null && customAmount
                  ? "bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-500/30"
                  : "bg-card border-border text-foreground hover:border-blue-500 hover:text-blue-600"
              }`}
            >
              Lainnya
            </button>
          </div>

          {/* Custom amount input */}
          {selectedAmount === null && (
            <div className="mb-4">
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-bold text-muted-foreground">
                  Rp
                </span>
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="Masukkan nominal..."
                  className="w-full pl-12 pr-4 py-3 bg-background border border-border rounded-2xl focus:outline-none focus:border-blue-500 transition font-bold text-foreground"
                  value={customAmount}
                  onChange={(e) => {
                    const raw = e.target.value.replace(/\D/g, "");
                    const formatted = raw ? parseInt(raw).toLocaleString("id-ID") : "";
                    setCustomAmount(formatted);
                  }}
                />
              </div>
            </div>
          )}

          {/* Info nominal */}
          {finalAmount > 0 && (
            <div className="mb-5 px-4 py-3 bg-blue-50 dark:bg-blue-600/10 border border-blue-200 dark:border-blue-600/30 rounded-2xl flex items-center gap-3">
              <span className="text-blue-500 text-lg">✓</span>
              <div>
                <p className="text-xs text-blue-600 dark:text-blue-400 font-black uppercase tracking-widest">Nominal Dipilih</p>
                <p className="text-xl font-black text-blue-700 dark:text-blue-300">{formatRupiah(finalAmount)}</p>
              </div>
            </div>
          )}

          <button
            onClick={handleLanjutKeSnap}
            disabled={loading || finalAmount < 1000}
            className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-blue-500/20 transition-all hover:-translate-y-0.5 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed disabled:translate-y-0"
          >
            {loading ? (
               <div className="flex items-center justify-center gap-2">
                 <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                 <span>Memproses...</span>
               </div>
            ) : "Lanjut Pembayaran →"}
          </button>
          
          <div className="mt-6 flex items-center justify-center gap-4 opacity-50 grayscale hover:grayscale-0 transition-all">
            <span className="text-[10px] font-bold uppercase tracking-widest">Secured by Midtrans</span>
          </div>

          <p className="text-center text-[10px] text-muted-foreground mt-4 font-medium leading-relaxed">
            Mendukung QRIS, GoPay, ShopeePay, Transfer Bank & Kartu Kredit.<br/>
            Pembayaran Anda diproses secara aman oleh gateway Midtrans.
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes animate-in {
          from { opacity: 0; transform: scale(0.95) translateY(10px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        .animate-in {
          animation: animate-in 0.25s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
