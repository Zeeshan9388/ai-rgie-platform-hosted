"use client";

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

interface KnowledgeBaseArticle {
  id: string;
  title: string;
  article_no: string;
  category: string;
  summary: string;
  content: string;
  published: boolean;
  created_at: string;
}

export default function AdminKnowledgeBasePage() {
  const [articles, setArticles] = useState<KnowledgeBaseArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({
    title: "",
    article_no: "",
    category: "",
    summary: "",
    content: "",
    published: true,
  });

  const loadArticles = async () => {
    setLoading(true);
    setError(null);

    const { data, error } = await supabase
      .from("knowledge_base_articles")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    setArticles(data || []);
    setLoading(false);
  };

  useEffect(() => {
    loadArticles();
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setForm({
      title: "",
      article_no: "",
      category: "",
      summary: "",
      content: "",
      published: true,
    });
  };

  const handleSave = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!form.title.trim()) {
      setError("Title is required.");
      return;
    }

    const payload = {
      title: form.title.trim(),
      article_no: form.article_no.trim(),
      category: form.category.trim(),
      summary: form.summary.trim(),
      content: form.content.trim(),
      published: form.published,
      updated_at: new Date().toISOString(),
    };

    const result = editingId
      ? await supabase
          .from("knowledge_base_articles")
          .update(payload)
          .eq("id", editingId)
          .select("*")
          .single()
      : await supabase
          .from("knowledge_base_articles")
          .insert(payload)
          .select("*")
          .single();

    if (result.error) {
      setError(result.error.message);
      return;
    }

    resetForm();
    await loadArticles();
  };

  const handleEdit = (article: KnowledgeBaseArticle) => {
    setEditingId(article.id);
    setForm({
      title: article.title || "",
      article_no: article.article_no || "",
      category: article.category || "",
      summary: article.summary || "",
      content: article.content || "",
      published: article.published,
    });
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase
      .from("knowledge_base_articles")
      .delete()
      .eq("id", id);

    if (error) {
      setError(error.message);
      return;
    }

    await loadArticles();
  };

  const togglePublished = async (article: KnowledgeBaseArticle) => {
    const { error } = await supabase
      .from("knowledge_base_articles")
      .update({
        published: !article.published,
        updated_at: new Date().toISOString(),
      })
      .eq("id", article.id);

    if (error) {
      setError(error.message);
      return;
    }

    await loadArticles();
  };

  return (
    <DashboardShell>
      <div className="space-y-8">
        <SectionHeading
          title="Knowledge base"
          description="Manage regulations, articles, and indexing quality."
        />

        <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
          <h2 className="text-2xl font-semibold text-white">
            {editingId ? "Update article" : "Create article"}
          </h2>

          <form onSubmit={handleSave} className="mt-6 grid gap-4 md:grid-cols-2">
            <Input
              placeholder="Article title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="border-white/10 bg-slate-950/70"
            />

            <Input
              placeholder="Article no"
              value={form.article_no}
              onChange={(e) => setForm({ ...form, article_no: e.target.value })}
              className="border-white/10 bg-slate-950/70"
            />

            <Input
              placeholder="Category"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="border-white/10 bg-slate-950/70"
            />

            <select
              value={form.published ? "true" : "false"}
              onChange={(e) =>
                setForm({ ...form, published: e.target.value === "true" })
              }
              className="rounded-md border border-white/10 bg-slate-950/70 px-3 py-2 text-sm text-white"
            >
              <option value="true">Published</option>
              <option value="false">Draft</option>
            </select>

            <Textarea
              placeholder="Summary"
              value={form.summary}
              onChange={(e) => setForm({ ...form, summary: e.target.value })}
              className="border-white/10 bg-slate-950/70 md:col-span-2"
            />

            <Textarea
              placeholder="Full content"
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              className="min-h-36 border-white/10 bg-slate-950/70 md:col-span-2"
            />

            <div className="flex gap-3 md:col-span-2">
              <Button type="submit" className="bg-emerald-500 hover:bg-emerald-600">
                {editingId ? "Update Article" : "Create Article"}
              </Button>

              {editingId && (
                <Button type="button" variant="outline" onClick={resetForm}>
                  Cancel
                </Button>
              )}
            </div>
          </form>

          {error && <p className="mt-4 text-sm text-red-300">{error}</p>}
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {loading ? (
            <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 text-slate-400 md:col-span-2">
              Loading articles...
            </div>
          ) : articles.length === 0 ? (
            <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 text-slate-400 md:col-span-2">
              No articles found.
            </div>
          ) : (
            articles.map((article) => (
              <div
                key={article.id}
                className="rounded-3xl border border-white/10 bg-slate-900/80 p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-emerald-300">
                      {article.category || "General"}
                    </p>

                    <h3 className="mt-4 text-xl font-semibold text-white">
                      {article.title}
                    </h3>
                  </div>

                  <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs uppercase tracking-[0.22em] text-emerald-300">
                    {article.published ? "Published" : "Draft"}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-6 text-slate-400">
                  {article.summary || "No summary provided."}
                </p>

                <p className="mt-4 text-xs uppercase tracking-[0.24em] text-slate-500">
                  Article {article.article_no || "-"}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  <Button size="sm" onClick={() => handleEdit(article)}>
                    Edit
                  </Button>

                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => togglePublished(article)}
                  >
                    {article.published ? "Move to Draft" : "Publish"}
                  </Button>

                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => handleDelete(article.id)}
                  >
                    Delete
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </DashboardShell>
  );
}