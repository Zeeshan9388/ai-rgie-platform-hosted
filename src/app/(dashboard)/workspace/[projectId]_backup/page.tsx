import Link from "next/link";
import { DashboardShell } from "@/components/layouts/DashboardShell";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";

type PageProps = {
  params: Promise<{
    projectId: string;
  }>;
};

export async function generateStaticParams() {
  return [
    { projectId: "demo" },
  ];
}

export default async function ProjectWorkspacePage({ params }: PageProps) {
  const { projectId } = await params;

  return (
    <DashboardShell>
      <div className="space-y-8">
        <SectionHeading
          title="Project workspace"
          description="Project collaboration, AI chat, and document review in one place."
        />

        <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-slate-500">
                  Project ID
                </p>
                <h2 className="mt-2 text-2xl font-semibold text-white">
                  {projectId}
                </h2>
              </div>

              <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs uppercase tracking-[0.28em] text-emerald-300">
                Active
              </span>
            </div>

            <div className="mt-6 space-y-4 text-slate-300">
              <p>
                This workspace highlights the project document pipeline,
                conversation history, OCR workflows, and template generation
                placeholders.
              </p>

              <div className="rounded-3xl bg-slate-950/70 p-4">
                <p className="text-sm uppercase tracking-[0.28em] text-slate-400">
                  Status
                </p>
                <p className="mt-2 text-sm text-slate-300">
                  Ready for document upload and RGIE/AREI review.
                </p>
              </div>

              <div className="rounded-3xl bg-slate-950/70 p-4">
                <p className="text-sm uppercase tracking-[0.28em] text-slate-400">
                  Latest action
                </p>
                <p className="mt-2 text-sm text-slate-300">
                  File upload queued for OCR processing.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
            <h2 className="text-2xl font-semibold text-white">
              Quick actions
            </h2>

            <div className="mt-6 grid gap-4">
              <Button asChild className="w-full bg-emerald-500 hover:bg-emerald-600">
                <Link href="/ai-assistant">Open AI assistant</Link>
              </Button>

              <Button
                asChild
                variant="outline"
                className="w-full border-emerald-500/20 text-emerald-300 hover:bg-slate-950/80"
              >
                <Link href="/documents">View project documents</Link>
              </Button>

              <Button
                asChild
                variant="outline"
                className="w-full border-emerald-500/20 text-emerald-300 hover:bg-slate-950/80"
              >
                <Link href="/templates">Generate compliance templates</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}