import { DashboardShell } from "@/components/layouts/DashboardShell";
import TemplateGenerator from "@/components/dashboard/TemplateGenerator";
import { SectionHeading } from "@/components/shared/SectionHeading";

type TemplateDef = { id: string; title: string; description: string; category: string };
const templates: Record<string, TemplateDef> = {
  "tmpl-01": {
    id: "tmpl-01",
    title: "External Influences Form",
    description: "Structured form for safety checks and external influences analysis.",
    category: "Safety",
  },
  "tmpl-02": {
    id: "tmpl-02",
    title: "Emergency Evacuation Routes",
    description: "A formal evacuation route plan template for Belgian compliance.",
    category: "Compliance",
  },
  "tmpl-03": {
    id: "tmpl-03",
    title: "Difficult Locations Classification",
    description: "Capture site-specific classifications for complex electrical locations.",
    category: "Technical",
  },
};

export default function TemplateDetailPage({ params }: { params: { templateId: string } }) {
  const template = templates[params.templateId];

  if (!template) {
    return (
      <DashboardShell>
        <div className="space-y-6 rounded-3xl border border-white/10 bg-slate-900/80 p-6 text-slate-300">
          <p className="text-lg font-semibold text-white">Template not found</p>
          <p>Choose a valid template from the list to begin document generation.</p>
        </div>
      </DashboardShell>
    );
  }

  return (
    <DashboardShell>
      <div className="space-y-8">
        <SectionHeading title={template.title} description={template.description} />
        <TemplateGenerator template={template} />
      </div>
    </DashboardShell>
  );
}
