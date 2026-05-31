import CSRFInitializer from "@/components/CSRFInitializer";
import SessionTimeoutHandler from "@/components/SessionTimeoutHandler";
import { ThemeProvider } from "@/components/ThemeProvider";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://aiotchain.id"),
  title: "AIoT Chain - Ecosystem Inovasi AI & IoT",
  description: "Platform edukasi keuangan ZettaGain: blog investasi, kursus, game simulasi, dan komunitas.",
  keywords: ["Investasi", "Reksa Dana", "Saham", "Crypto", "Keuangan Pribadi", "Edukasi Finansial"],
  authors: [{ name: "AIoT Chain Team" }],
  openGraph: {
    title: "AIoT Chain - Ecosystem Inovasi AI & IoT",
    description: "Platform kolaborasi untuk pengembang AI dan IoT.",
    url: "https://aiotchain.id",
    siteName: "AIoT Chain",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "/icon.svg", // Ganti dengan URL gambar banner yang sesuai (min 1200x630)
        width: 1200,
        height: 630,
        alt: "AIoT Chain Banner",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AIoT Chain - Ecosystem Inovasi AI & IoT",
    description: "Platform kolaborasi untuk pengembang AI dan IoT.",
    images: ["/icon.svg"], // Ganti dengan URL gambar banner yang sesuai
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "AIoT Chain",
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport = {
  themeColor: "#2563eb",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className="antialiased min-h-screen bg-background text-foreground transition-colors duration-300">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <CSRFInitializer />
          <SessionTimeoutHandler />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}