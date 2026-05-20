import { DashboardShell } from "@/components/layouts/DashboardShell";
import { SectionHeading } from "@/components/shared/SectionHeading";

export default function AIAssistantPage() {
  return (
    <DashboardShell>
      <div className="space-y-8">
        <SectionHeading title="AI Assistant" description="Technical conversation and RGIE/AREI reference engine." />
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
            <div className="space-y-4">
              <div className="rounded-3xl bg-slate-950/80 p-5 text-sm text-slate-300">
                <p><span className="font-semibold text-white">Assistant:</span> Please upload the project site plan or certificate so I can reference the correct RGIE article.</p>
              </div>
              <div className="rounded-3xl bg-slate-950/80 p-5 text-sm text-slate-300">
                <p><span className="font-semibold text-white">You:</span> I need exact article references for transformer room protections.</p>
              </div>
            </div>
            <div className="mt-6 flex items-center gap-3 rounded-3xl border border-white/10 bg-slate-950/80 p-4">
              <input className="flex-1 rounded-2xl border border-slate-700 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 outline-none" placeholder="Ask the assistant a question" />
              <button className="rounded-2xl bg-emerald-400 px-5 py-3 text-sm font-semibold text-slate-950">Send</button>
            </div>
          </div>
          <aside className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
            <p className="text-sm uppercase tracking-[0.28em] text-emerald-300">Context panel</p>
            <div className="mt-5 space-y-4 text-sm text-slate-400">
              <div className="rounded-3xl bg-slate-950/80 p-4">
                <p className="font-semibold text-white">Latest document</p>
                <p className="mt-2">Transformer room design guideline.pdf</p>
              </div>
              <div className="rounded-3xl bg-slate-950/80 p-4">
                <p className="font-semibold text-white">Reference</p>
                <p className="mt-2">RGIE 22-07, AREI 52-12</p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </DashboardShell>
  );
}
