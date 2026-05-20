import { DashboardShell } from "@/components/layouts/DashboardShell";
import { SectionHeading } from "@/components/shared/SectionHeading";

export default function AdminAnalyticsPage() {
  return (
    <DashboardShell>
      <div className="space-y-8">
        <SectionHeading title="Analytics" description="Usage and compliance insights." />
        <div className="grid gap-5 xl:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
            <p className="text-sm uppercase tracking-[0.28em] text-emerald-300">User growth</p>
            <p className="mt-4 text-3xl font-semibold text-white">+18%</p>
            <p className="mt-3 text-sm text-slate-400">Monthly growth across platform users and active projects.</p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
            <p className="text-sm uppercase tracking-[0.28em] text-emerald-300">Revenue</p>
            <p className="mt-4 text-3xl font-semibold text-white">$12.4k</p>
            <p className="mt-3 text-sm text-slate-400">Recurring revenue from paid subscriptions and enterprise onboarding.</p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
            <p className="text-sm uppercase tracking-[0.28em] text-emerald-300">AI usage</p>
            <p className="mt-4 text-3xl font-semibold text-white">4.8k</p>
            <p className="mt-3 text-sm text-slate-400">Questions handled by the assistant and documents analyzed this month.</p>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
