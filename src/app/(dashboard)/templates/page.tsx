import Link from "next/link";
import { DashboardShell } from "@/components/layouts/DashboardShell";
import { SectionHeading } from "@/components/shared/SectionHeading";

export default function TemplatesPage() {
  const templates = [
    { id: "tmpl-01", title: "External Influences Form", category: "Safety" },
    { id: "tmpl-02", title: "Emergency Evacuation Routes", category: "Compliance" },
    { id: "tmpl-03", title: "Difficult Locations Classification", category: "Technical" },
  ];

  return (
    <DashboardShell>
      <div className="space-y-8">
        <SectionHeading title="Templates" description="Generate reusable Belgian document packages." />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {templates.map((template) => (
            <div key={template.id} className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
              <p className="text-xs uppercase tracking-[0.28em] text-emerald-300">{template.category}</p>
              <h3 className="mt-4 text-xl font-semibold text-white">{template.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">Draft a compliant form with company data, regulatory notes, and PDF export ready output.</p>
              <Link href={`/templates/${template.id}`} className="mt-6 inline-flex text-sm font-medium text-emerald-300 hover:text-emerald-100">
                Open template
              </Link>
            </div>
          ))}
        </div>
      </div>
    </DashboardShell>
  );
}
