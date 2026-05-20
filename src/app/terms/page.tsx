import { PublicShell } from "@/components/layouts/PublicShell";

export default function TermsPage() {
  return (
    <PublicShell>
      <div className="mx-auto max-w-4xl space-y-8 py-12 text-slate-300">
        <h1 className="text-4xl font-semibold text-white">Terms of Service</h1>
        <p className="text-base leading-8">
          Use of the RGIE AI Platform is governed by our terms and conditions. The platform is designed for enterprise-level compliance assistance and example workflows.
        </p>
        <div className="space-y-6 rounded-3xl border border-white/10 bg-slate-900/80 p-8">
          <h2 className="text-2xl font-semibold text-white">Use of service</h2>
          <p className="text-sm leading-7 text-slate-400">You agree to use the platform for lawful engineering workflows, data processing, and document analysis in accordance with RGIE/AREI requirements.</p>
        </div>
      </div>
    </PublicShell>
  );
}
