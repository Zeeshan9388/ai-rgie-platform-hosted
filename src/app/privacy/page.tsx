import { PublicShell } from "@/components/layouts/PublicShell";

export default function PrivacyPage() {
  return (
    <PublicShell>
      <div className="mx-auto max-w-4xl space-y-8 py-12 text-slate-300">
        <h1 className="text-4xl font-semibold text-white">Privacy Policy</h1>
        <p className="text-base leading-8">
          RGIE AI Platform is committed to protecting your data. We only collect information necessary to deliver authentication, document processing, and usage analytics.
        </p>
        <div className="space-y-6 rounded-3xl border border-white/10 bg-slate-900/80 p-8">
          <h2 className="text-2xl font-semibold text-white">Information collection</h2>
          <p className="text-sm leading-7 text-slate-400">We collect account information, project metadata, and documents uploaded through the platform. Files are processed securely and stored for your workflows.</p>
        </div>
      </div>
    </PublicShell>
  );
}
