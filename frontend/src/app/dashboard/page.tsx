"use client";

import { fetchAPI } from "@/lib/api";
import {
  getToken,
  getUserId,
  getUserRole,
  isLoggedIn,
} from "@/lib/auth";
import { jwtDecode } from "jwt-decode";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface UserToken {
  username: string;
  user_id: number;
  role?: string;
}

interface UserProfile {
  username: string;
  email: string;
}

interface UserStats {
  quizzesCompleted: number;
  articlesRead: number;
  assetsUploaded: number;
  points: number;
}

interface LearningPath {
  id: number;
  title: string;
  description: string;
  thumbnail: string;
  difficulty: string;
  progress: number;
}

interface Certificate {
  id: number;
  certificateId: string;
  LearningPath?: { title: string };
}

const quickLinks = [
  { href: "/quiz", label: "Kursus & Edukasi", emoji: "🧠", desc: "Lanjutkan pembelajaran" },
  { href: "/blog", label: "Blog Keuangan", emoji: "📰", desc: "Artikel & insight" },
  { href: "/game", label: "Game Investasi", emoji: "🎮", desc: "Simulasi tanpa risiko" },
  { href: "/community", label: "Komunitas", emoji: "👥", desc: "Diskusi & forum" },
  { href: "/pricing", label: "Paket Premium", emoji: "💎", desc: "Langganan & layanan" },
];

export default function DashboardPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [username, setUsername] = useState("");
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [stats, setStats] = useState<UserStats | null>(null);
  const [paths, setPaths] = useState<LearningPath[]>([]);
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isLoggedIn()) {
      router.replace("/login");
      return;
    }

    const role = getUserRole();
    if (role === "admin" || role === "super_admin") {
      router.replace("/admin");
      return;
    }

    const token = getToken();
    if (!token) {
      router.replace("/login");
      return;
    }

    try {
      const decoded = jwtDecode<UserToken>(token);
      setUsername(decoded.username);
    } catch {
      router.replace("/login");
      return;
    }

    const userId = getUserId();
    if (!userId) {
      setLoading(false);
      return;
    }

    (async () => {
      try {
        const [me, summary, joinedPaths, certs] = await Promise.all([
          fetchAPI<UserProfile>("/me"),
          fetchAPI<UserStats>(`/progress/summary?userId=${userId}`),
          fetchAPI<LearningPath[]>(
            `/learning-paths?joined=true&userId=${userId}`,
          ),
          fetchAPI<Certificate[]>(`/certificates`),
        ]);

        setProfile(me);
        setStats(summary);
        setPaths(joinedPaths || []);
        setCertificates(certs || []);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    })();
  }, [router]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
      </div>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-6 pb-20 pt-28">
      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
            Dashboard
          </p>
          <h1 className="text-4xl font-black tracking-tight text-foreground">
            Halo, {username}!
          </h1>
          <p className="mt-2 text-muted-foreground">
            {profile?.email
              ? profile.email
              : "Ringkasan aktivitas Anda di ZettaGain."}
          </p>
        </div>
        <Link
          href="/profile"
          className="inline-flex items-center justify-center rounded-2xl border border-border bg-card px-5 py-3 text-sm font-bold text-foreground shadow-sm transition hover:border-blue-600/40 hover:text-blue-600"
        >
          Kelola profil →
        </Link>
      </div>

      {error && (
        <div className="mb-8 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700">
          Beberapa data belum dapat dimuat: {error}. Pastikan backend Docker
          berjalan.
        </div>
      )}

      {/* Stats */}
      <div className="mb-10 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
        {[
          {
            label: "Modul selesai",
            value: stats?.quizzesCompleted ?? 0,
            icon: "✅",
          },
          {
            label: "Poin belajar",
            value: stats?.points ?? 0,
            icon: "⭐",
          },
          {
            label: "Kursus aktif",
            value: paths.length,
            icon: "🎓",
          },
          {
            label: "Sertifikat",
            value: certificates.length,
            icon: "🏆",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-[1.5rem] border border-border bg-card p-6 shadow-sm"
          >
            <span className="text-2xl">{item.icon}</span>
            <p className="mt-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">
              {item.label}
            </p>
            <p className="text-3xl font-black tabular-nums text-foreground">
              {item.value}
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-8 xl:grid-cols-12">
        {/* Learning progress */}
        <section className="space-y-6 rounded-[2rem] border border-border bg-card p-8 shadow-sm xl:col-span-7">
          <div className="flex items-center justify-between border-b border-border pb-4">
            <h2 className="text-xl font-bold">Kursus Anda</h2>
            <Link
              href="/quiz"
              className="text-xs font-bold text-blue-600 hover:underline"
            >
              JELAJAHI KURSUS
            </Link>
          </div>

          {paths.length === 0 ? (
            <div className="py-8 text-center">
              <p className="text-muted-foreground">
                Belum ada kursus yang dimulai.
              </p>
              <Link
                href="/quiz"
                className="mt-4 inline-block rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white hover:bg-blue-700"
              >
                Mulai belajar
              </Link>
            </div>
          ) : (
            <ul className="space-y-4">
              {paths.slice(0, 5).map((path) => (
                <li key={path.id}>
                  <Link
                    href={`/quiz/${path.id}`}
                    className="block rounded-2xl border border-border p-4 transition hover:border-blue-600/30 hover:bg-muted/50"
                  >
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <h3 className="font-bold text-foreground line-clamp-1">
                        {path.title}
                      </h3>
                      <span className="shrink-0 text-sm font-bold text-blue-600">
                        {path.progress}%
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-blue-600 transition-all"
                        style={{ width: `${path.progress}%` }}
                      />
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Quick access */}
        <section className="space-y-4 xl:col-span-5">
          <h2 className="text-xl font-bold px-1">Akses cepat</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-1">
            {quickLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4 shadow-sm transition hover:border-blue-600/30 hover:shadow-md"
              >
                <span className="text-2xl">{link.emoji}</span>
                <div>
                  <p className="font-bold text-foreground">{link.label}</p>
                  <p className="text-xs text-muted-foreground">{link.desc}</p>
                </div>
              </Link>
            ))}
          </div>

          {certificates.length > 0 && (
            <div className="mt-6 rounded-2xl border border-amber-200/50 bg-amber-50/50 p-5 dark:border-amber-900/30 dark:bg-amber-950/20">
              <p className="text-sm font-bold text-amber-800 dark:text-amber-200">
                🏆 {certificates.length} sertifikat diperoleh
              </p>
              <Link
                href="/profile?tab=certificates"
                className="mt-2 inline-block text-xs font-bold text-amber-700 underline dark:text-amber-300"
              >
                Lihat sertifikat
              </Link>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
