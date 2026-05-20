import { DashboardShell } from "@/components/layouts/DashboardShell";
import { SectionHeading } from "@/components/shared/SectionHeading";

export default function AdminSubscriptionsPage() {
  const subscriptionPlans = [
    { name: "Professional", users: 30, status: "Active" },
    { name: "Business", users: 12, status: "Pending" },
    { name: "Enterprise", users: 4, status: "Active" },
  ];

  return (
    <DashboardShell>
      <div className="space-y-8">
        <SectionHeading title="Subscriptions" description="Manage plan assignments and usage limits." />
        <div className="grid gap-4 md:grid-cols-3">
          {subscriptionPlans.map((plan) => (
            <div key={plan.name} className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
              <p className="text-sm uppercase tracking-[0.28em] text-emerald-300">{plan.name}</p>
              <p className="mt-4 text-3xl font-semibold text-white">{plan.users} users</p>
              <p className="mt-3 text-sm text-slate-400">Status: {plan.status}</p>
            </div>
          ))}
        </div>
      </div>
    </DashboardShell>
  );
}
