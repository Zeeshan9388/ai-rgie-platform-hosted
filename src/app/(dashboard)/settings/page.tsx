import { DashboardShell } from "@/components/layouts/DashboardShell";
import { SectionHeading } from "@/components/shared/SectionHeading";

export default function SettingsPage() {
  return (
    <DashboardShell>
      <div className="space-y-8">
        <SectionHeading title="Settings" description="Profile, security, and integrations." />
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
            <h2 className="text-2xl font-semibold text-white">Profile</h2>
            <p className="mt-3 text-sm text-slate-400">Update your name, company, and contact information for account management.</p>
            <div className="mt-6 space-y-4">
              <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-4">
                <p className="text-sm text-slate-400">Name</p>
                <p className="mt-1 text-base text-white">Julien Vanden</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-4">
                <p className="text-sm text-slate-400">Company</p>
                <p className="mt-1 text-base text-white">Volt Studio</p>
              </div>
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
            <h2 className="text-2xl font-semibold text-white">Security</h2>
            <p className="mt-3 text-sm text-slate-400">Manage passwords and account access preferences.</p>
            <div className="mt-6 space-y-4">
              <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-4">
                <p className="text-sm text-slate-400">Two-factor authentication</p>
                <p className="mt-1 text-base text-white">Enabled</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-4">
                <p className="text-sm text-slate-400">API integration</p>
                <p className="mt-1 text-base text-white">Stripe, Supabase (coming soon)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
