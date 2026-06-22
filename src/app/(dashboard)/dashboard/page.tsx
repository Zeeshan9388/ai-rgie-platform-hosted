"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, BarChart3, FolderOpen, Sparkles } from "lucide-react";
import { DashboardShell } from "@/components/layouts/DashboardShell";
import { WelcomeMessage } from "@/components/dashboard/WelcomeMessage";
import { DashboardHero } from "@/components/dashboard/DashboardHero";
import { StatCard } from "@/components/shared/StatCard";
import { supabase } from "@/lib/supabase";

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
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const {
          data: { user },
          error: userError,
        } = await supabase.auth.getUser();

        if (userError || !user) {
          setLoading(false);
          return;
        }

        const userId = user.id;

        const [
          projectsCountResult,
          documentsCountResult,
          conversationsCountResult,
          recentProjectsResult,
          subscriptionResult,
        ] = await Promise.all([
          supabase
            .from("projects")
            .select("id", { count: "exact", head: true })
            .eq("user_id", userId),

          supabase
            .from("documents")
            .select("id", { count: "exact", head: true })
            .eq("user_id", userId),

          supabase
            .from("conversations")
            .select("id", { count: "exact", head: true })
            .eq("user_id", userId),

          supabase
            .from("projects")
            .select("id, title, description, status, updated_at")
            .eq("user_id", userId)
            .order("updated_at", { ascending: false })
            .limit(5),

          supabase
            .from("subscriptions")
            .select("status, plan")
            .eq("user_id", userId)
            .maybeSingle(),
        ]);

        setDashboard({
          stats: {
            projects: projectsCountResult.count || 0,
            documents: documentsCountResult.count || 0,
            conversations: conversationsCountResult.count || 0,
          },
          recentProjects: recentProjectsResult.data || [],
          subscription: subscriptionResult.data
            ? {
                status: subscriptionResult.data.status || "active",
                plan: subscriptionResult.data.plan || "Free",
              }
            : null,
        });
      } catch (error) {
        console.error("Failed to fetch dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  const stats = dashboard?.stats;
  const recentProjects = dashboard?.recentProjects || [];
  const billingLabel = dashboard?.subscription?.plan || "Free";
  const billingAccent = dashboard?.subscription
    ? `Status: ${dashboard.subscription.status}`
    : "Free tier";

  const filteredProjects = recentProjects.filter((project) => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return true;
    return (
      project.title.toLowerCase().includes(query) ||
      (project.description?.toLowerCase() ?? "").includes(query)
    );
  });

  return (
    <DashboardShell onSearch={setSearchQuery}>
      <div className="space-y-8">
        <WelcomeMessage />
        <DashboardHero />

        <div className="grid gap-4 xl:grid-cols-[1.35fr_0.65fr]">
          <div className="grid gap-4 sm:grid-cols-2">
            <StatCard
              title="Projects"
              value={loading ? "—" : stats?.projects.toString() || "0"}
              subtitle="Actifs actuellement"
              accent="Suivi en temps réel"
            />
            <StatCard
              title="Sessions IA"
              value={loading ? "—" : stats?.conversations.toString() || "0"}
              subtitle="Interactions ce mois"
              accent="Temps de réponse optimisé"
            />
            <StatCard
              title="Documents"
              value={loading ? "—" : stats?.documents.toString() || "0"}
              subtitle="Chargés et indexés"
              accent="Recherche instantanée"
            />
            <StatCard
              title="Abonnement"
              value={billingLabel}
              subtitle="Plan actuel"
              accent={billingAccent}
            />
          </div>

          <div className="grid gap-4">
            <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-xl shadow-slate-950/10">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.28em] text-slate-500">
                    Vision
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold text-white">
                    Priorités du mois
                  </h2>
                </div>
                <Sparkles className="h-5 w-5 text-emerald-300" />
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-400">
                Respectez vos échéances RGIE en vérifiant les documents de projet,
                en relançant l’assistant et en mettant à jour le statut de conformité.
              </p>
              <div className="mt-5 space-y-3">
                <div className="rounded-3xl bg-slate-950/80 p-4 text-sm text-slate-300">
                  Vérifier le dernier projet électrique
                </div>
                <div className="rounded-3xl bg-slate-950/80 p-4 text-sm text-slate-300">
                  Importer un plan ou un document
                </div>
                <div className="rounded-3xl bg-slate-950/80 p-4 text-sm text-slate-300">
                  Lancer l’analyse IA RGIE
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-xl shadow-slate-950/10">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.28em] text-slate-500">
                    Synthèse
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold text-white">
                    Plan d’action
                  </h2>
                </div>
                <FolderOpen className="h-5 w-5 text-emerald-300" />
              </div>
              <div className="mt-5 grid gap-3">
                <div className="rounded-3xl bg-slate-950/80 p-4 text-sm text-slate-300">
                  Aucun signal critique détecté.
                </div>
                <div className="rounded-3xl bg-slate-950/80 p-4 text-sm text-slate-300">
                  Carte RGIE à jour pour 8 projets.
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-4 xl:grid-cols-[1.35fr_0.65fr]">
          <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-xl shadow-slate-950/10">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-slate-500">
                  Projets
                </p>
                <h2 className="mt-2 text-2xl font-semibold text-white">
                  Initiatives récentes
                </h2>
              </div>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-sm font-medium text-emerald-300 hover:text-emerald-100"
              >
                Voir tout <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-6 space-y-4">
              {loading ? (
                <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-6 text-slate-400">
                  Chargement des projets...
                </div>
              ) : filteredProjects.length === 0 ? (
                <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-6 text-slate-400">
                  Aucun projet récent.
                </div>
              ) : (
                filteredProjects.map((project) => (
                  <div
                    key={project.id}
                    className="rounded-3xl border border-white/10 bg-slate-950/70 p-5"
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-white">
                          {project.title}
                        </h3>
                        <p className="mt-2 text-sm text-slate-400">
                          {project.description || "Pas de description"}
                        </p>
                      </div>
                      <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs uppercase tracking-[0.3em] text-emerald-300">
                        {project.status}
                      </span>
                    </div>
                    <p className="mt-4 text-xs uppercase tracking-[0.2em] text-slate-500">
                      Mis à jour{" "}
                      {new Date(project.updated_at).toLocaleDateString("en-US")}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-xl shadow-slate-950/10">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-slate-500">
                  Activité
                </p>
                <h2 className="mt-2 text-2xl font-semibold text-white">
                  Dernières actions
                </h2>
              </div>
              <BarChart3 className="h-5 w-5 text-emerald-300" />
            </div>
            <div className="mt-6 space-y-4 text-sm text-slate-300">
              <div className="rounded-3xl bg-slate-950/80 p-4">
                Analyse IA du projet “Centre commercial” terminée.
              </div>
              <div className="rounded-3xl bg-slate-950/80 p-4">
                Nouveau document RGIE importé pour “Résidence Verte”.
              </div>
              <div className="rounded-3xl bg-slate-950/80 p-4">
                Mise à jour du statut de conformité sur 3 projets.
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}