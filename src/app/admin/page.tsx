import { DashboardShell } from "@/components/layouts/DashboardShell";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { StatCard } from "@/components/shared/StatCard";

export default function AdminOverviewPage() {
  return (
    <DashboardShell>
      <div className="space-y-8">
        <SectionHeading title="Admin" description="Executive control center" />
        <div className="grid gap-4 lg:grid-cols-3">
          <StatCard title="Active Users" value="1.2k" subtitle="People using the platform" accent="40 new this month" />
          <StatCard title="Templates" value="42" subtitle="Available compliance templates" accent="Updated weekly" />
          <StatCard title="Knowledge Base" value="78" subtitle="Indexed RGIE / AREI articles" accent="Trusted by engineering teams" />
        </div>
        <div className="grid gap-4 xl:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
            <p className="text-sm uppercase tracking-[0.28em] text-emerald-300">Security</p>
            <h2 className="mt-4 text-2xl font-semibold text-white">Platform governance</h2>
            <p className="mt-3 text-sm leading-6 text-slate-400">Control user roles, manage subscription access, and author new compliance templates from the admin console.</p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
            <p className="text-sm uppercase tracking-[0.28em] text-slate-300">Analytics</p>
            <h2 className="mt-4 text-2xl font-semibold text-white">Usage insights</h2>
            <p className="mt-3 text-sm leading-6 text-slate-400">Monitor document uploads, AI assistant adoption, and regulatory knowledge-base search trends.</p>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
