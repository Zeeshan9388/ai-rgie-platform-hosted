"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import { DashboardShell } from "@/components/layouts/DashboardShell";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
);

interface ProjectItem {
  id: string;
  title: string;
  description: string | null;
  status: string | null;
  user_id: string;
  created_at: string;
  updated_at: string;
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [error, setError] = useState<string | null>(null);

  const loadProjects = async () => {
    setLoading(true);
    setError(null);

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      setError("Please sign in to view projects.");
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .eq("user_id", user.id)
      .order("updated_at", { ascending: false });

    if (error) {
      console.error("Failed to load projects:", error.message);
      setError(error.message);
      setLoading(false);
      return;
    }

    setProjects(data || []);
    setLoading(false);
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const handleCreateProject = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!newTitle.trim()) {
      setError("Please enter a project title.");
      return;
    }

    setCreating(true);

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      setError("Please sign in to create a project.");
      setCreating(false);
      return;
    }

    const { data, error } = await supabase
      .from("projects")
      .insert({
        user_id: user.id,
        title: newTitle.trim(),
        description: newDescription.trim() || null,
        status: "active",
      })
      .select("*")
      .single();

    if (error) {
      console.error("Create project error:", error.message);
      setError(error.message);
      setCreating(false);
      return;
    }

    setProjects((prev) => [data, ...prev]);
    setNewTitle("");
    setNewDescription("");
    setCreating(false);
  };

  return (
    <DashboardShell>
      <div className="space-y-8">
        <SectionHeading
          title="Projects"
          description="Manage all active and archived workspaces."
        />

        <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
          <h2 className="text-2xl font-semibold text-white">
            Create a new project
          </h2>

          <p className="mt-2 text-sm text-slate-400">
            Capture project details, then open a workspace to manage
            conversations, uploads, and AI summaries.
          </p>

          <form
            className="mt-6 grid gap-4 md:grid-cols-[1fr_0.9fr]"
            onSubmit={handleCreateProject}
          >
            <Input
              value={newTitle}
              onChange={(event) => setNewTitle(event.target.value)}
              placeholder="Project title"
              className="border-white/10 bg-slate-950/70"
            />

            <Textarea
              value={newDescription}
              onChange={(event) => setNewDescription(event.target.value)}
              placeholder="Project description"
              className="border-white/10 bg-slate-950/70"
            />

            <div className="flex flex-col gap-3 md:col-span-full sm:flex-row sm:items-center sm:justify-between">
              <div className="text-sm text-slate-400">
                Create a workspace for files, AI conversations, and generated
                templates.
              </div>

              <Button
                type="submit"
                disabled={creating}
                className="bg-emerald-500 hover:bg-emerald-600"
              >
                {creating ? "Creating project..." : "Create project"}
              </Button>
            </div>
          </form>

          {error && <p className="mt-3 text-sm text-red-300">{error}</p>}
        </div>

        <div className="grid gap-4 xl:grid-cols-3">
          {loading ? (
            <div className="col-span-full rounded-3xl border border-white/10 bg-slate-900/80 p-6 text-slate-400">
              Loading projects...
            </div>
          ) : projects.length === 0 ? (
            <div className="col-span-full rounded-3xl border border-white/10 bg-slate-900/80 p-6 text-slate-400">
              No projects found.
            </div>
          ) : (
            projects.map((project) => (
              <div
                key={project.id}
                className="rounded-3xl border border-white/10 bg-slate-900/80 p-6"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-semibold text-white">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-sm text-slate-400">
                      {project.description || "No description provided."}
                    </p>
                  </div>

                  <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs uppercase tracking-[0.3em] text-emerald-300">
                    {project.status || "active"}
                  </span>
                </div>

                <p className="mt-5 text-sm text-slate-500">
                  Updated{" "}
                  {project.updated_at
                    ? new Date(project.updated_at).toLocaleDateString("en-US")
                    : "-"}
                </p>

                <Link
                  href={`/dashboard/workspace/${project.id}`}
                  className="mt-5 inline-flex text-sm font-medium text-emerald-300 hover:text-emerald-100"
                >
                  Open workspace
                </Link>
              </div>
            ))
          )}
        </div>
      </div>
    </DashboardShell>
  );
}