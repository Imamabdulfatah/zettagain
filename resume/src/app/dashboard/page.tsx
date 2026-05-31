"use client";

import Navbar from "@/components/Navbar";
import { fetchAPI } from "@/lib/api";
import { isLoggedIn } from "@/lib/auth";
import { Edit2, LayoutDashboard, Plus, Trash2, Globe, Eye } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function DashboardPage() {
  const [resumes, setResumes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    if (!isLoggedIn()) {
      router.push("/login");
      return;
    }
    loadResumes();
  }, []);

  const loadResumes = async () => {
    try {
      const data = await fetchAPI<any[]>("/resumes");
      setResumes(data);
    } catch (err) {
      console.error("Failed to load resumes", err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async () => {
    const title = prompt("Enter CV Title:");
    const slug = prompt("Enter CV Slug (e.g., software-dev):");
    if (!title || !slug) return;

    try {
      await fetchAPI("/resumes", {
        method: "POST",
        body: JSON.stringify({
          title,
          slug,
          data: JSON.stringify({
            hero: { name: "New CV", role: "Role Name", intro: "Intro here...", socials: {} },
            stats: [],
            experience: [],
            organizations: [],
            skills: [],
            certificates: [],
            projects: []
          })
        })
      });
      loadResumes();
    } catch (err: any) {
      alert("Failed to create CV: " + err.message);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this CV?")) return;
    try {
      await fetchAPI(`/resumes/${id}`, { method: "DELETE" });
      loadResumes();
    } catch (err: any) {
      alert("Failed to delete CV: " + err.message);
    }
  };

  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />
      
      <main className="max-w-6xl mx-auto px-6 pt-32 pb-24">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-16">
          <div className="flex items-center gap-6">
            <div className="w-1.5 h-12 bg-blue-600 rounded-full"></div>
            <div>
              <h1 className="text-4xl font-black text-foreground tracking-tight">Resume Dashboard</h1>
              <p className="text-muted-foreground font-bold text-xs uppercase tracking-widest mt-1">Manage your multiple CV versions</p>
            </div>
          </div>
          
          <button 
            onClick={handleCreate}
            className="flex items-center gap-3 px-8 py-4 bg-blue-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-blue-600/20 hover:scale-105 active:scale-95 transition-all"
          >
            <Plus className="w-5 h-5" /> Create New CV
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center py-20 font-black text-xs uppercase tracking-widest text-muted-foreground animate-pulse">
            Loading your arsenals...
          </div>
        ) : resumes.length === 0 ? (
          <div className="text-center py-32 bg-muted/30 rounded-[4rem] border-2 border-dashed border-border">
            <LayoutDashboard className="w-16 h-16 text-muted-foreground mx-auto mb-6 opacity-20" />
            <h3 className="text-2xl font-black text-foreground mb-2">No CVs Found</h3>
            <p className="text-muted-foreground font-medium mb-8">Start building your first CV version to get started.</p>
            <button 
              onClick={handleCreate}
              className="px-10 py-4 bg-foreground text-background rounded-2xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-all"
            >
              Get Started
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {resumes.map((resume) => (
              <div key={resume.id} className="bg-card border border-border p-8 rounded-[3rem] shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group flex flex-col h-full">
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 bg-blue-600/10 rounded-2xl flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all">
                    <Globe className="w-6 h-6" />
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => handleDelete(resume.id)}
                      className="p-3 bg-muted text-muted-foreground hover:bg-red-500/10 hover:text-red-500 rounded-xl transition-all"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                
                <h3 className="text-2xl font-black text-foreground mb-2 group-hover:text-blue-600 transition-colors">
                  {resume.title}
                </h3>
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-8">
                  Slug: <span className="text-blue-600 font-black">/{resume.slug}</span>
                </p>

                <div className="mt-auto grid grid-cols-2 gap-4">
                  <Link 
                    href={`/dashboard/edit/${resume.id}`}
                    className="flex items-center justify-center gap-2 px-4 py-3.5 bg-muted text-foreground rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all"
                  >
                    <Edit2 className="w-4 h-4" /> Edit
                  </Link>
                  <Link 
                    href={`/${resume.slug}`}
                    target="_blank"
                    className="flex items-center justify-center gap-2 px-4 py-3.5 border border-border text-foreground rounded-xl font-black text-[10px] uppercase tracking-widest hover:border-blue-600 transition-all"
                  >
                    <Eye className="w-4 h-4" /> View
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
