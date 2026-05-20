"use client";

import { useEffect, useState } from "react";
import { DashboardShell } from "@/components/layouts/DashboardShell";
import { SectionHeading } from "@/components/shared/SectionHeading";

interface ProjectItem {
  id: string;
  title: string;
  description: string | null;
  status: string;
  updated_at: string;
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      const token = localStorage.getItem("supabase-auth-token");
      if (!token) {
        setLoading(false);
        return;
      }

      const response = await fetch("/api/user/projects", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        console.error("Failed to load projects");
        setLoading(false);
        return;
      }

      const data = await response.json();
      setProjects(data || []);
      setLoading(false);
    };

    fetchProjects();
  }, []);

  return (
    <DashboardShell>
      <div className="space-y-8">
        <SectionHeading title="Projects" description="Manage all active and archived workspaces." />
        <div className="grid gap-4 xl:grid-cols-3">
          {loading ? (
            <div className="col-span-full rounded-3xl border border-white/10 bg-slate-900/80 p-6 text-slate-400">Loading projects...</div>
          ) : projects.length === 0 ? (
            <div className="col-span-full rounded-3xl border border-white/10 bg-slate-900/80 p-6 text-slate-400">No projects found.</div>
          ) : (
            projects.map((project) => (
              <div key={project.id} className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                    <p className="mt-2 text-sm text-slate-400">{project.description || "No description provided."}</p>
                  </div>
                  <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs uppercase tracking-[0.3em] text-emerald-300">{project.status}</span>
                </div>
                <p className="mt-5 text-sm text-slate-500">Updated {new Date(project.updated_at).toLocaleDateString()}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </DashboardShell>
  );
}
