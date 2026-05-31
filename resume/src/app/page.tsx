"use client";

import Navbar from "@/components/Navbar";
import { ArrowRight, User, Rocket, Code, Cpu } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { isLoggedIn } from "@/lib/auth";

export default function RootPage() {
  const [mounted, setMounted] = useState(false);
  const [auth, setAuth] = useState(false);

  useEffect(() => {
    setMounted(true);
    setAuth(isLoggedIn());
  }, []);

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />

      <main className="max-w-6xl mx-auto px-6 pt-32 pb-24">
        <div className="relative group mb-16 text-center md:text-left">
           <div className="absolute -top-40 -left-20 w-80 h-80 bg-blue-600/10 rounded-full blur-[100px] -z-10"></div>
           
           <div className="inline-flex items-center gap-3 px-6 py-2 bg-blue-600/5 text-blue-600 rounded-full text-xs font-black uppercase tracking-widest mb-10">
              <span className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></span>
              Fresh Graduate & AI Enthusiast
           </div>

           <h1 className="text-6xl md:text-8xl font-black text-foreground tracking-tighter leading-[0.9] mb-10">
              Imam <br /> <span className="text-blue-600 italic">Abdul Fatah</span>
           </h1>

           <p className="text-xl md:text-3xl text-muted-foreground font-medium leading-relaxed max-w-3xl mb-12">
              Fresh Computer Systems graduate based in Depok. Passionate about 
              <span className="text-foreground font-bold"> autonomous drone technology</span>, 
              <span className="text-foreground font-bold"> AI agent systems</span>, and 
              <span className="text-foreground font-bold"> robotics automation</span>.
           </p>

           <div className="flex flex-wrap items-center justify-center md:justify-start gap-6">
              <Link href="/imam-cv" className="px-10 py-5 bg-blue-600 text-white rounded-[2rem] font-black text-xs uppercase tracking-widest shadow-2xl shadow-blue-500/30 hover:scale-105 active:scale-95 transition-all flex items-center gap-3 group">
                 View Primary CV <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              {auth ? (
                <Link href="/dashboard" className="px-10 py-5 bg-card border border-border text-foreground rounded-[2rem] font-black text-xs uppercase tracking-widest hover:bg-muted transition-all flex items-center gap-3">
                   <Rocket className="w-5 h-5" /> Admin Dashboard
                </Link>
              ) : (
                <Link href="/login" className="px-10 py-5 bg-card border border-border text-foreground rounded-[2rem] font-black text-xs uppercase tracking-widest hover:bg-muted transition-all">
                   Manage CVs
                </Link>
              )}
           </div>
        </div>


      </main>

      <footer className="py-12 text-center text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground opacity-50">
        AIoT Chain Resume Platform • 2026
      </footer>
    </div>
  );
}
