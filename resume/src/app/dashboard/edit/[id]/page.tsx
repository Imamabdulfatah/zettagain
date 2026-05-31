"use client";

import Navbar from "@/components/Navbar";
import ResumeEditor from "@/components/ResumeEditor";
import { fetchAPI } from "@/lib/api";
import { getUserRole, isLoggedIn } from "@/lib/auth";
import { Award, Briefcase, Code, Cpu, Download, Edit2, ExternalLink, Github, Linkedin, Mail, Rocket, ShieldCheck, Star, Twitter, Save, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function EditResumePage() {
  const { id } = useParams();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [resumeMetadata, setResumeMetadata] = useState<any>(null);
  const [data, setData] = useState<any>(null);
  const [isSuperAdmin, setIsSuperAdmin] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (!isLoggedIn()) {
      router.push("/login");
      return;
    }
    setIsSuperAdmin(getUserRole() === "super_admin");
    loadResume();
  }, []);

  const loadResume = async () => {
    try {
      const resumes = await fetchAPI<any[]>("/resumes");
      const found = resumes.find(r => String(r.id) === String(id));
      if (found) {
        setResumeMetadata(found);
        setData(JSON.parse(found.data));
      }
    } catch (err) {
      console.error("Failed to load resume", err);
    }
  };

  const handleSave = async (newData: any) => {
    try {
      await fetchAPI(`/resumes/${id}`, {
        method: "PUT",
        body: JSON.stringify({ 
          ...resumeMetadata,
          data: JSON.stringify(newData) 
        }),
      });
      setData(newData);
      alert("Resume saved successfully!");
    } catch (err: any) {
      alert("Failed to save: " + err.message);
      throw err;
    }
  };

  if (!mounted || !data) return null;

  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />

      <div className="fixed bottom-8 right-8 z-50 flex flex-col gap-4">
        <Link
          href="/dashboard"
          className="p-4 bg-muted text-foreground rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all group border border-border"
        >
          <ArrowLeft className="w-6 h-6" />
        </Link>
        <button
          onClick={() => setIsEditing(true)}
          className="p-4 bg-blue-600 text-white rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all group"
        >
          <Edit2 className="w-6 h-6" />
        </button>
      </div>

      {isEditing && (
        <ResumeEditor
          initialData={data}
          onSave={handleSave}
          onClose={() => setIsEditing(false)}
        />
      )}

      <main className="max-w-6xl mx-auto px-6 pt-32 pb-24 opacity-50 pointer-events-none grayscale">
        <div className="text-center mb-20 p-8 bg-blue-600/10 rounded-[3rem] border border-blue-600/20">
            <h1 className="text-2xl font-black text-blue-600 uppercase tracking-[0.2em]">Editing: {resumeMetadata?.title}</h1>
            <p className="text-muted-foreground font-bold text-xs mt-2">Preview mode disabled during editing. Click the blue edit button below to modify content.</p>
        </div>
        {/* Placeholder for preview content would go here if needed, but we keep it simple */}
      </main>
    </div>
  );
}
