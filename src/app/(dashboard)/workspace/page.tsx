import { DashboardShell } from "@/components/layouts/DashboardShell";
import { SectionHeading } from "@/components/shared/SectionHeading";

export default function WorkspacePage() {
  return (
    <DashboardShell>
      <div className="space-y-8">
        <SectionHeading title="Workspace" description="Project collaboration and document review." />
        <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
            <h2 className="text-2xl font-semibold text-white">Project workspace</h2>
            <p className="mt-4 text-sm leading-6 text-slate-400">
              Open a project workspace to manage conversations, file uploads, OCR results, and generated documents in a single pane.
            </p>
            <div className="mt-8 grid gap-4 rounded-3xl bg-slate-950/80 p-6">
              <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-5">
                <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Active conversation</p>
                <h3 className="mt-3 text-lg font-semibold text-white">RGIE compliance review</h3>
                <p className="mt-2 text-sm text-slate-400">Discuss cable sizing, earth fault protection, and evacuation route planning with higher context.</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-5">
                <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Files</p>
                <p className="mt-3 text-sm text-slate-400">Upload site plans, certificates, and inspection reports for OCR and AI analysis.</p>
              </div>
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
            <h2 className="text-2xl font-semibold text-white">Recent updates</h2>
            <div className="mt-6 space-y-4">
              <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-4">
                <p className="text-sm text-slate-400">New document uploaded: Electrical Design.pdf</p>
                <p className="mt-2 text-sm text-slate-300">OCR processing started and knowledge-base matching initiated.</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-4">
                <p className="text-sm text-slate-400">AI assistant generated draft compliance summary.</p>
                <p className="mt-2 text-sm text-slate-300">Reference article RGIE 22-07 included in the response.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
