"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, BarChart3, FolderOpen, Sparkles } from "lucide-react";
import { DashboardShell } from "@/components/layouts/DashboardShell";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { StatCard } from "@/components/shared/StatCard";

interface RecentProject {
  id: string;
  title: string;
  description: string | null;
  status: string;
  updated_at: string;
}

interface DashboardData {
  stats: {
    projects: number;
    documents: number;
    conversations: number;
  };
  recentProjects: RecentProject[];
  subscription: {
    status: string;
    plan: string;
  } | null;
}

export default function DashboardPage() {
  const [dashboard, setDashboard] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      const token = localStorage.getItem("supabase-auth-token");
      if (!token) {
        setLoading(false);
        return;
      }

      const response = await fetch("/api/user/dashboard-stats", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        console.error("Failed to fetch dashboard stats");
        setLoading(false);
        return;
      }

      const data = await response.json();
      setDashboard({
        stats: data.stats,
        recentProjects: data.recentProjects,
        subscription: data.subscription
          ? {
              status: data.subscription.status,
              plan: data.subscription.plan,
            }
          : null,
      });
      setLoading(false);
    };

    fetchDashboard();
  }, []);

  const stats = dashboard?.stats;
  const recentProjects = dashboard?.recentProjects || [];
  const billingLabel = dashboard?.subscription?.plan || "Free";
  const billingAccent = dashboard?.subscription ? `Status: ${dashboard.subscription.status}` : "Free tier";

  return (
    <DashboardShell>
      <div className="space-y-10">
        <SectionHeading title="Overview" description="Your latest workspace performance" />
        <div className="grid gap-4 xl:grid-cols-4">
          <StatCard
            title="Projects"
            value={loading ? "—" : stats?.projects.toString() || "0"}
            subtitle="Active workflows"
            accent="Updated 1m ago"
          />
          <StatCard
            title="AI sessions"
            value={loading ? "—" : stats?.conversations.toString() || "0"}
            subtitle="Conversations this month"
            accent="85% response rate"
          />
          <StatCard
            title="Documents"
            value={loading ? "—" : stats?.documents.toString() || "0"}
            subtitle="Uploaded and indexed"
            accent="23 OCR jobs pending"
          />
          <StatCard title="Billing" value={billingLabel} subtitle="Current subscription" accent={billingAccent} />
        </div>
        <div className="grid gap-6 xl:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Insights</p>
                <h2 className="mt-3 text-2xl font-semibold text-white">Project health</h2>
              </div>
              <FolderOpen className="h-5 w-5 text-emerald-300" />
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-400">
              Keep projects aligned with RGIE/AREI compliance, review risk flags, and document critical updates in one dashboard.
            </p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Performance</p>
                <h2 className="mt-3 text-2xl font-semibold text-white">Model accuracy</h2>
              </div>
              <BarChart3 className="h-5 w-5 text-emerald-300" />
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-400">
              Review assistant reference quality, article coverage, and estimated response reliability across current sessions.
            </p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Action</p>
                <h2 className="mt-3 text-2xl font-semibold text-white">Recent project</h2>
              </div>
              <Sparkles className="h-5 w-5 text-emerald-300" />
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-400">
              Access the latest active engagement and jump into the AI assistant or document library.
            </p>
          </div>
        </div>
        <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Projects</p>
              <h2 className="mt-3 text-2xl font-semibold text-white">Recent initiatives</h2>
            </div>
            <Link href="/dashboard/projects" className="inline-flex items-center gap-2 text-sm font-medium text-emerald-300 hover:text-emerald-100">
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {loading ? (
              <div className="col-span-full rounded-3xl border border-white/10 bg-slate-950/70 p-5 text-slate-400">Loading projects...</div>
            ) : recentProjects.length === 0 ? (
              <div className="col-span-full rounded-3xl border border-white/10 bg-slate-950/70 p-5 text-slate-400">No recent projects yet.</div>
            ) : (
              recentProjects.map((project) => (
                <div key={project.id} className="rounded-3xl border border-white/10 bg-slate-950/70 p-5">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-semibold text-white">{project.title}</h3>
                      <p className="mt-2 text-sm text-slate-400">{project.description || "No description"}</p>
                    </div>
                    <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs uppercase tracking-[0.3em] text-emerald-300">{project.status}</span>
                  </div>
                  <p className="mt-4 text-xs uppercase tracking-[0.2em] text-slate-500">Updated {new Date(project.updated_at).toLocaleDateString()}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
