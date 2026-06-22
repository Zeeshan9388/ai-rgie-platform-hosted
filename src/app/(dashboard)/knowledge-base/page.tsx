"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { DashboardShell } from "@/components/layouts/DashboardShell";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { supabase } from "@/lib/supabase";

interface KnowledgeBaseArticle {
  id: string;
  title: string;
  article_no: string | null;
  category: string | null;
  summary: string | null;
  content: string | null;
  published: boolean;
  created_at: string;
}

export default function KnowledgeBasePage() {
  const [articles, setArticles] = useState<KnowledgeBaseArticle[]>([]);
  const [selectedArticle, setSelectedArticle] =
    useState<KnowledgeBaseArticle | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadArticles = async () => {
      setLoading(true);

      const { data, error } = await supabase
        .from("knowledge_base_articles")
        .select("*")
        .eq("published", true)
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Failed to load knowledge base:", error.message);
        setLoading(false);
        return;
      }

      setArticles(data || []);
      setLoading(false);
    };

    loadArticles();
  }, []);

  return (
    <DashboardShell>
      <div className="space-y-8">
        <SectionHeading
          title="Knowledge Base"
          description="Browse active regulations, articles, categories, and detailed knowledge content."
        />

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {loading ? (
            <div className="col-span-full rounded-3xl border border-white/10 bg-slate-900/80 p-6 text-slate-400">
              Loading articles...
            </div>
          ) : articles.length === 0 ? (
            <div className="col-span-full rounded-3xl border border-white/10 bg-slate-900/80 p-6 text-slate-400">
              No active articles found.
            </div>
          ) : (
            articles.map((article) => (
              <div
                key={article.id}
                className="rounded-3xl border border-white/10 bg-slate-900/80 p-6"
              >
                <p className="text-xs uppercase tracking-[0.28em] text-emerald-300">
                  {article.category || "General"}
                </p>

                <h3 className="mt-4 text-xl font-semibold text-white">
                  {article.title}
                </h3>

                <p className="mt-3 text-xs uppercase tracking-[0.24em] text-slate-500">
                  Article No: {article.article_no || "-"}
                </p>

                <p className="mt-4 text-sm leading-6 text-slate-400">
                  {article.summary || "No summary available."}
                </p>

                <Button
                  onClick={() => setSelectedArticle(article)}
                  className="mt-5 bg-emerald-500 hover:bg-emerald-600"
                >
                  More
                </Button>
              </div>
            ))
          )}
        </div>

        {selectedArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4">
            <div className="max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/10 bg-slate-950 p-6 shadow-2xl">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-emerald-300">
                    {selectedArticle.category || "General"}
                  </p>

                  <h2 className="mt-4 text-2xl font-semibold text-white">
                    {selectedArticle.title}
                  </h2>
                </div>

                <button
                  onClick={() => setSelectedArticle(null)}
                  className="rounded-full border border-white/10 p-2 text-slate-300 hover:bg-white/10"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="mt-6 space-y-5">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
                    Article No
                  </p>
                  <p className="mt-2 text-sm text-slate-300">
                    {selectedArticle.article_no || "-"}
                  </p>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
                    Category
                  </p>
                  <p className="mt-2 text-sm text-slate-300">
                    {selectedArticle.category || "General"}
                  </p>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
                    Summary
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    {selectedArticle.summary || "No summary available."}
                  </p>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
                    Full Content
                  </p>
                  <p className="mt-2 whitespace-pre-line text-sm leading-7 text-slate-300">
                    {selectedArticle.content || "No content available."}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex justify-end">
                <Button
                  variant="outline"
                  onClick={() => setSelectedArticle(null)}
                >
                  Close
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardShell>
  );
}