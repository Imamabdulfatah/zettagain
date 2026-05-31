"use client";

import Navbar from "@/components/Navbar";
import { Award, Briefcase, Code, Cpu, Download, ExternalLink, Github, Globe, Linkedin, Mail, Rocket, ShieldCheck, Star, Twitter } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function CVPage() {
  const [activeSegment, setActiveSegment] = useState("all");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const skills = [
    { name: "Computer Vision", level: 90, icon: <Cpu className="w-5 h-5" />, category: "ai" },
    { name: "AI Agent Builder", level: 85, icon: <Rocket className="w-5 h-5" />, category: "ai" },
    { name: "Aviation Safety & SOP", level: 90, icon: <ShieldCheck className="w-5 h-5" />, category: "hardware" },
    { name: "Electrical Design", level: 85, icon: <ShieldCheck className="w-5 h-5" />, category: "hardware" },
    { name: "Mechanical Design", level: 80, icon: <Star className="w-5 h-5" />, category: "hardware" },
    { name: "Embedded Systems", level: 85, icon: <Cpu className="w-5 h-5" />, category: "hardware" },
  ];

  const experience = [
    {
      company: "Scale AI",
      role: "Data Engineer & AI Builder",
      period: "Jan 2026 - Present",
      description: "Creating high quality datasets for LLM and developing vision language models optimized for minicomputers.",
      tags: ["LLM", "VLM", "Data Engineering"]
    },
    {
      company: "Outlier AI",
      role: "Machine Learning Engineer",
      period: "Feb 2025 - Dec 2025",
      description: "Testing and validating generative models for the Indonesian language. Structured language and instruction datasets for generative models.",
      tags: ["Generative AI", "NLP", "Dataset Structuring"]
    },
    {
      company: "Lab UG ROBOT",
      role: "IoT & Machine Learning",
      period: "Jan 2024 - Present",
      description: "Developed advanced automation systems achieving a 15% increase in operational efficiency. Built chili harvest autonomous robots, ROPI Robot MRT, JetRacer Autonomous Driving, and designed hardware for UAV platforms.",
      tags: ["Robotics", "IoT", "UAV", "Automation"]
    },
    {
      company: "Sari Teknologi",
      role: "Robotics Internship",
      period: "Jun 2022 - Aug 2022",
      description: "Designed and optimized robotic control systems, achieving a 70% performance improvement. Coordinated testing and validation for ROPI Robots MRT Jakarta and JetRacer autonomous driving.",
      tags: ["Robotics", "Control Systems", "Optimization"]
    },
    {
      company: "Aerotron Industries",
      role: "Drone Engineer",
      period: "2023 - Present",
      description: "Maintaining and replacing UAV platform components. Implementing aviation safety/security procedures and applying technical documentation/SOPs for mission-critical drone systems.",
      tags: ["UAV", "Aviation Safety", "SOP", "Maintenance"]
    },
    {
      company: "Garuda Maintenance Facility (GMF)",
      role: "Aircraft Maintenance Technician",
      period: "Jan 2020 - April 2020",
      description: "Maintained and replaced components for Boeing and Airbus aircraft. Conducted pre-operation inspections and testing.",
      tags: ["Aerospace", "Maintenance", "Testing"]
    }
  ];

  const education = [
    {
      university: "Gunadarma University",
      degree: "Bachelor of Computer",
      period: "Sep 2021 - Sep 2025",
      details: "Focus on IoT design, networking, mobile computing, machine learning, and electrical design."
    }
  ];

  const professionalCertificates = [
    {
      title: "Best Graduate - Machine Learning",
      issuer: "Digital Talent Scholarship (Kemenkominfo)",
      date: "2024",
      icon: <Award className="w-8 h-8 text-amber-500" />
    },
    {
      title: "Project Management",
      issuer: "Google",
      date: "2024",
      icon: <Award className="w-8 h-8 text-blue-500" />
    },
    {
      title: "Machine Learning",
      issuer: "Dicoding",
      date: "2023",
      icon: <Award className="w-8 h-8 text-emerald-500" />
    },
    {
      title: "Embedded System K6",
      issuer: "BNSP",
      date: "2023",
      icon: <Award className="w-8 h-8 text-orange-500" />
    }
  ];

  const projects = [
    {
      title: "YOLOv11 Depth Detection",
      category: "AI & CV",
      tags: ["YOLOv11", "Depth Camera", "Python"],
      link: "https://github.com/Imamabdulfatah/depth-camera-yolov11-detection"
    },
    {
      title: "Autonomous Chilli Harvest",
      category: "Robotics",
      tags: ["YOLOv8", "Roboflow", "Agricultural"],
      link: "https://github.com/Imamabdulfatah/yolov8-roboflow"
    },
    {
      title: "Industrial Arm Control",
      category: "Automation",
      tags: ["AUBO i5", "Coffee Robot", "JS"],
      link: "https://github.com/Imamabdulfatah/web-armrobotcontrol-coffe"
    },
    {
      title: "GenAI Health Chatbot",
      category: "AI & NLP",
      tags: ["LangChain", "HealthAI", "LLM"],
      link: "https://github.com/Imamabdulfatah/chatbot-health-langchain"
    },
    {
      title: "Toddler Nutrition Vision",
      category: "AI Health",
      tags: ["IBM Granite", "Vision", "Python"],
      link: "https://github.com/Imamabdulfatah/Toddler-Nutrition-Monitoring-IBMgranite-vision"
    },
    {
      title: "MQTT Weather Station",
      category: "IoT",
      tags: ["MQTT", "ESP32", "Sensors"],
      link: "https://github.com/Imamabdulfatah/web-weatherStation-MQTT"
    }
  ];

  return (
    <div className="min-h-screen bg-background transition-colors duration-300 selection:bg-blue-100 selection:text-blue-900">
      <Navbar />

      <main className="max-w-6xl mx-auto px-6 pt-32 pb-24">
        {/* HERO SECTION - Premium Personal Branding */}
        <section className="relative mb-32 flex flex-col md:flex-row items-center gap-16">
          {/* Abstract Decorations */}
          <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] -z-10 animate-pulse"></div>
          <div className="absolute top-0 right-0 w-80 h-80 bg-purple-600/5 rounded-full blur-[100px] -z-10 animate-bounce-slow"></div>

          {/* Avatar Container */}
          <div className="relative group">
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-[4rem] bg-muted overflow-hidden ring-8 ring-background shadow-2xl transition-transform duration-1000 group-hover:scale-[1.02] group-hover:rotate-2 relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="w-full h-full flex items-center justify-center text-8xl grayscale-0 group-hover:grayscale-0 transition-all">
                  👤
                </div>
            </div>
            {/* Status Badge */}
            <div className="absolute -bottom-4 -right-4 px-6 py-3 bg-white dark:bg-slate-900 text-foreground border border-border rounded-2xl shadow-xl flex items-center gap-3 animate-in slide-in-from-right-10 duration-1000">
               <span className="w-3 h-3 bg-green-500 rounded-full animate-ping"></span>
               <span className="text-[10px] font-black uppercase tracking-widest">Available for hire</span>
            </div>
          </div>

          {/* Intro Text */}
          <div className="flex-1 text-center md:text-left space-y-8">
            <div className="space-y-4">
                <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-blue-600/5 dark:bg-blue-600/10 text-blue-600 dark:text-blue-400 rounded-full text-[10px] font-black uppercase tracking-[0.3em] italic">
                   Autonomous Systems & AI Engineer
                </div>
                <h1 className="text-6xl md:text-8xl font-black text-foreground tracking-tight leading-none">
                    Imam <span className="text-blue-600">Abdul Fatah</span>
                </h1>
                <p className="text-xl md:text-2xl text-muted-foreground font-medium leading-relaxed max-w-2xl">
                    Fresh Computer Systems graduate based in <span className="text-foreground font-bold italic underline decoration-blue-500/30">Depok, Indonesia</span>. Passionate about autonomous drone technology and AI building.
                </p>
            </div>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
                <Link href="/contact" className="px-10 py-5 bg-blue-600 text-white rounded-[2rem] font-black text-xs uppercase tracking-widest shadow-2xl shadow-blue-500/30 hover:scale-105 active:scale-95 transition-all">
                    Let's Connect
                </Link>
                <a href="https://resume.aiotchain.id/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-10 py-5 bg-card text-foreground border border-border rounded-[2rem] font-black text-xs uppercase tracking-widest hover:bg-muted transition-all">
                    <Download className="w-4 h-4" /> View Resume
                </a>
            </div>

            <div className="flex items-center justify-center md:justify-start gap-8 pt-4 opacity-70">
                <a href="https://www.linkedin.com/in/imam-abdul-fatah/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors"><Linkedin className="w-6 h-6" /></a>
                <a href="mailto:imam.fatah.13@gmail.com" className="hover:text-blue-600 transition-colors"><Mail className="w-6 h-6" /></a>
                <a href="https://resume.aiotchain.id/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors"><Globe className="w-6 h-6" /></a>
            </div>
          </div>
        </section>

        {/* EDUCATION SECTION */}
        <section className="mb-32">
            <div className="flex items-center gap-6 mb-16">
                <div className="w-1.5 h-10 bg-blue-600 rounded-full"></div>
                <h2 className="text-4xl font-black text-foreground tracking-tight">Academic Foundation</h2>
            </div>
            {education.map((edu, i) => (
                <div key={i} className="bg-card border border-border p-10 rounded-[3rem] shadow-sm hover:shadow-2xl transition-all duration-500 group">
                    <div className="flex justify-between items-start mb-6">
                        <div>
                            <h3 className="text-2xl font-black text-foreground group-hover:text-blue-600 transition-colors">{edu.university}</h3>
                            <p className="text-blue-600 dark:text-blue-400 font-bold italic">{edu.degree}</p>
                        </div>
                        <span className="px-5 py-2 bg-muted text-muted-foreground rounded-2xl text-[10px] font-black uppercase tracking-widest">
                            {edu.period}
                        </span>
                    </div>
                    <p className="text-muted-foreground text-lg leading-relaxed">{edu.details}</p>
                </div>
            ))}
        </section>

        {/* EXPERIENCE TIMELINE */}
        <section className="mb-32">
            <div className="flex items-center gap-6 mb-16">
                <div className="w-1.5 h-10 bg-blue-600 rounded-full"></div>
                <h2 className="text-4xl font-black text-foreground tracking-tight">Professional Experience</h2>
            </div>

            <div className="space-y-12">
                {experience.map((exp, i) => (
                    <div key={i} className="relative pl-12 before:absolute before:left-0 before:top-4 before:bottom-0 before:w-1 before:bg-muted before:rounded-full group">
                        <div className="absolute left-[-6px] top-4 w-4 h-4 rounded-full bg-muted border-4 border-background group-hover:bg-blue-600 group-hover:scale-150 transition-all duration-500"></div>
                        <div className="bg-card border border-border p-8 md:p-12 rounded-[3.5rem] shadow-sm hover:shadow-2xl transition-all duration-700">
                            <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-6">
                                <div>
                                    <h3 className="text-2xl font-black text-foreground">{exp.role}</h3>
                                    <p className="text-blue-600 dark:text-blue-400 font-bold italic">{exp.company}</p>
                                </div>
                                <span className="px-5 py-2 bg-muted text-muted-foreground rounded-2xl text-[10px] font-black uppercase tracking-widest self-start md:self-auto">
                                    {exp.period}
                                </span>
                            </div>
                            <p className="text-muted-foreground leading-relaxed text-lg mb-8 max-w-3xl">
                                {exp.description}
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {exp.tags.map((tag, j) => (
                                    <span key={j} className="px-4 py-1.5 bg-background border border-border rounded-xl text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                                        #{tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>

        {/* SKILLS VISUALIZATION */}
        <section className="mb-32">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                <div className="flex items-center gap-6">
                    <div className="w-1.5 h-10 bg-blue-600 rounded-full"></div>
                    <h2 className="text-4xl font-black text-foreground tracking-tight">Technical Skills</h2>
                </div>
                <div className="flex gap-2">
                    {["all", "ai", "hardware", "software"].map(cat => (
                        <button 
                            key={cat}
                            onClick={() => setActiveSegment(cat)}
                            className={`px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${
                                activeSegment === cat ? "bg-blue-600 text-white shadow-lg" : "bg-muted text-muted-foreground hover:bg-card border border-transparent hover:border-border"
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {skills.filter(s => activeSegment === "all" || s.category === activeSegment).map((skill, i) => (
                    <div key={i} className="bg-card border border-border p-8 rounded-[2.5rem] group hover:shadow-2xl transition-all duration-500">
                        <div className="flex justify-between items-center mb-6">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-muted rounded-2xl flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all">
                                    {skill.icon}
                                </div>
                                <h4 className="font-black text-foreground tracking-tight">{skill.name}</h4>
                            </div>
                            <span className="text-xs font-black text-blue-600 dark:text-blue-400 italic">{skill.level}%</span>
                        </div>
                        <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
                            <div 
                                className="h-full bg-blue-600 rounded-full transition-all duration-1000 group-hover:scale-x-105"
                                style={{ width: `${skill.level}%` }}
                            ></div>
                        </div>
                    </div>
                ))}
            </div>
        </section>

        {/* SERTIFIKAT SECTION */}
        <section className="mb-32">
            <div className="flex items-center gap-6 mb-16">
                <div className="w-1.5 h-10 bg-blue-600 rounded-full"></div>
                <h2 className="text-4xl font-black text-foreground tracking-tight">Certifications</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {professionalCertificates.map((cert, i) => (
                    <div key={i} className="bg-card border border-border p-8 rounded-[3rem] shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col items-center text-center group">
                        <div className="w-20 h-20 bg-muted rounded-[2rem] flex items-center justify-center mb-6 group-hover:bg-blue-600/10 group-hover:scale-110 transition-all">
                            {cert.icon}
                        </div>
                        <h3 className="text-lg font-black text-foreground mb-2 leading-tight">{cert.title}</h3>
                        <p className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest mb-4">{cert.issuer}</p>
                        <span className="mt-auto px-4 py-1.5 bg-muted text-muted-foreground rounded-xl text-[10px] font-black uppercase tracking-widest">
                            {cert.date}
                        </span>
                    </div>
                ))}
            </div>
        </section>

        {/* PROJECTS SECTION */}
        <section className="mb-32">
            <div className="flex items-center gap-6 mb-16">
                <div className="w-1.5 h-10 bg-blue-600 rounded-full"></div>
                <h2 className="text-4xl font-black text-foreground tracking-tight">Key Projects</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project, i) => (
                    <div key={i} className="bg-card border border-border p-8 rounded-[3rem] shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col group">
                        <div className="flex justify-between items-start mb-6">
                            <span className="text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest bg-blue-600/5 px-4 py-1.5 rounded-full">
                                {project.category}
                            </span>
                            {project.link && (
                                <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-blue-600 transition-colors">
                                    <Github className="w-5 h-5" />
                                </a>
                            )}
                        </div>
                        <h3 className="text-xl font-black text-foreground mb-4 leading-tight">{project.title}</h3>
                        <div className="flex flex-wrap gap-2 mt-auto">
                            {project.tags.map((tag, j) => (
                                <span key={j} className="text-[10px] font-bold text-muted-foreground/60">
                                    #{tag}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>

        {/* CTA BOX */}
        <section className="bg-blue-600 rounded-[4rem] p-12 md:p-24 text-center text-white relative overflow-hidden shadow-2xl shadow-blue-500/20">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-[100px] -z-0"></div>
            <div className="relative z-10 space-y-10">
                <h2 className="text-4xl md:text-6xl font-black tracking-tight leading-tight">
                    Interested in starting <br /> a project together?
                </h2>
                <p className="text-blue-100 text-lg font-medium max-w-xl mx-auto opacity-80">
                    I'm currently looking for opportunities specializing in autonomous robotics and AI solutions.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-6">
                    <Link href="/contact" className="px-12 py-6 bg-white text-blue-600 rounded-[2.5rem] font-black text-xs uppercase tracking-widest hover:scale-110 hover:shadow-2xl transition-all">
                        Let's Talk
                    </Link>
                    <a href="mailto:imam.fatah.13@gmail.com" className="text-white hover:underline decoration-white/30 underline-offset-8 font-black text-xs uppercase tracking-widest">
                        imam.fatah.13@gmail.com
                    </a>
                </div>
            </div>
        </section>
      </main>

      <footer className="py-12 border-t border-border text-center">
        <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">
           © 2026 Imam Abdul Fatah • Built with AIoT Spirit
        </p>
      </footer>
    </div>
  );
}
