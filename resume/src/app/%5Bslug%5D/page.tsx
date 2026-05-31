"use client";

import Navbar from "@/components/Navbar";
import { fetchAPI } from "@/lib/api";
import { Award, Briefcase, Code, Cpu, Download, ExternalLink, Github, Linkedin, Mail, Rocket, ShieldCheck, Star, Twitter } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function DynamicCVPage() {
  const { slug } = useParams();
  const [mounted, setMounted] = useState(false);
  const [data, setData] = useState<any>(null);
  const [activeSegment, setActiveSegment] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setMounted(true);
    loadResume();
  }, [slug]);

  const loadResume = async () => {
    try {
      const resume = await fetchAPI<any>(`/resumes/slug/${slug}`);
      if (resume && resume.data) {
        setData(JSON.parse(resume.data));
      }
    } catch (err) {
      console.error("Resume not found", err);
    } finally {
      setLoading(false);
    }
  };

  if (!mounted) return null;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center font-black text-xs uppercase tracking-widest text-muted-foreground animate-pulse">
        Loading CV Experience...
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
        <h1 className="text-4xl font-black mb-4">404 - Resume Not Found</h1>
        <p className="text-muted-foreground mb-8">The resume you are looking for does not exist or is private.</p>
        <Link href="/" className="px-8 py-4 bg-blue-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest">
            Back to Home
        </Link>
      </div>
    );
  }

  const skillIcons: any = {
    "ai": <Cpu className="w-5 h-5" />,
    "hardware": <ShieldCheck className="w-5 h-5" />,
    "software": <Code className="w-5 h-5" />,
    "default": <Cpu className="w-5 h-5" />
  };

  const statIcons: any = {
    "experience": <Briefcase className="w-5 h-5 text-blue-600"/>,
    "projects": <Star className="w-5 h-5 text-amber-500"/>,
    "clients": <Rocket className="w-5 h-5 text-emerald-500"/>,
    "tech": <Cpu className="w-5 h-5 text-purple-600"/>
  };

  const certIcons: any = {
    "default": <Award className="w-8 h-8 text-blue-600" />
  };

  return (
    <div className="min-h-screen bg-background transition-colors duration-300 selection:bg-blue-100 selection:text-blue-900 font-sans">
      <Navbar />

      <main className="max-w-6xl mx-auto px-6 pt-32 pb-24">
        {/* HERO SECTION */}
        <section className="relative mb-32 flex flex-col md:flex-row items-center gap-16">
          <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] -z-10"></div>
          
          <div className="relative group">
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-[4rem] bg-muted overflow-hidden ring-8 ring-background shadow-2xl relative flex items-center justify-center text-8xl">
                👤
            </div>
          </div>

          <div className="flex-1 text-center md:text-left space-y-8">
            <div className="space-y-4">
                <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-blue-600/5 text-blue-600 rounded-full text-[10px] font-black uppercase tracking-[0.3em] italic font-sans">
                   {data.hero.role}
                </div>
                <h1 className="text-6xl md:text-8xl font-black text-foreground tracking-tight leading-none font-sans">
                    {data.hero.name.split(' ')[0]} <span className="text-blue-600">{data.hero.name.split(' ').slice(1).join(' ')}</span>
                </h1>
                <p className="text-xl md:text-2xl text-muted-foreground font-medium leading-relaxed max-w-2xl font-sans">
                   {data.hero.intro}
                </p>
            </div>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 font-sans">
                <Link href="#" className="px-10 py-5 bg-blue-600 text-white rounded-[2rem] font-black text-xs uppercase tracking-widest shadow-2xl shadow-blue-500/30 hover:scale-105 transition-all">
                    Contact Me
                </Link>
                <button className="flex items-center gap-3 px-10 py-5 bg-card text-foreground border border-border rounded-[2rem] font-black text-xs uppercase tracking-widest hover:bg-muted transition-all">
                    <Download className="w-4 h-4" /> Download CV
                </button>
            </div>
          </div>
        </section>

        {/* STATS */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-32">
            {data.stats?.map((stat: any, i: number) => (
                <div key={i} className="bg-card border border-border p-8 rounded-[3rem] shadow-sm hover:shadow-xl transition-all duration-500 font-sans">
                    <div className="mb-4">{statIcons[stat.type] || statIcons.experience}</div>
                    <h3 className="text-2xl font-black text-foreground">{stat.value}</h3>
                    <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">{stat.label}</p>
                </div>
            ))}
        </section>

        {/* EXPERIENCE */}
        <section className="mb-32">
            <div className="flex items-center gap-6 mb-16 font-sans">
                <div className="w-1.5 h-10 bg-blue-600 rounded-full"></div>
                <h2 className="text-4xl font-black text-foreground tracking-tight">Experience</h2>
            </div>
            <div className="space-y-12">
                {data.experience?.map((exp: any, i: number) => (
                    <div key={i} className="bg-card border border-border p-8 md:p-12 rounded-[3.5rem] shadow-sm hover:shadow-2xl transition-all duration-700">
                        <h3 className="text-2xl font-black text-foreground">{exp.role}</h3>
                        <p className="text-blue-600 font-bold italic mb-4">{exp.company}</p>
                        <p className="text-muted-foreground leading-relaxed text-lg">{exp.description}</p>
                    </div>
                ))}
            </div>
        </section>

        {/* SKILLS */}
        <section className="mb-32">
            <div className="flex items-center gap-6 mb-16">
                <div className="w-1.5 h-10 bg-blue-600 rounded-full"></div>
                <h2 className="text-4xl font-black text-foreground tracking-tight">Skills</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-sans">
                {data.skills?.map((skill: any, i: number) => (
                    <div key={i} className="bg-card border border-border p-8 rounded-[2.5rem] group hover:shadow-2xl transition-all duration-500">
                        <div className="flex justify-between items-center mb-4">
                            <h4 className="font-black text-foreground tracking-tight">{skill.name}</h4>
                            <span className="text-xs font-black text-blue-600 italic">{skill.level}%</span>
                        </div>
                        <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                            <div className="h-full bg-blue-600 rounded-full" style={{ width: `${skill.level}%` }}></div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
      </main>
    </div>
  );
}
