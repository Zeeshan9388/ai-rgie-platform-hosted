import { DashboardShell } from "@/components/layouts/DashboardShell";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { AdminService } from "@/services/api/admin.service";

export default async function AdminKnowledgeBasePage() {
  const articles = await AdminService.listKnowledgeBase();

  return (
    <DashboardShell>
      <div className="space-y-8">
        <SectionHeading title="Knowledge base" description="Manage regulations, articles, and indexing quality." />
        <div className="grid gap-5 md:grid-cols-2">
          {articles.map((article) => (
            <div key={article.id} className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
              <p className="text-xs uppercase tracking-[0.28em] text-emerald-300">{article.category}</p>
              <h3 className="mt-4 text-xl font-semibold text-white">{article.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">{article.summary}</p>
              <p className="mt-4 text-xs uppercase tracking-[0.24em] text-slate-500">Article {article.articleNo}</p>
            </div>
          ))}
        </div>
      </div>
    </DashboardShell>
  );
}
