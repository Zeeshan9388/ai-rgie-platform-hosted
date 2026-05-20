import Link from "next/link";
import { PublicShell } from "@/components/layouts/PublicShell";
import { SectionHeading } from "@/components/shared/SectionHeading";

const plans = [
  { id: "professional", name: "Professional", monthly: 79, yearly: 790, description: "Core AI assistance and document indexing for small teams." },
  { id: "business", name: "Business", monthly: 149, yearly: 1490, description: "Advanced workflows, OCR, and admin reporting." },
  { id: "enterprise", name: "Enterprise", monthly: 299, yearly: 2990, description: "Unlimited projects, custom integrations, and dedicated support." },
];

export default function PricingPage() {
  return (
    <PublicShell>
      <div className="mx-auto max-w-6xl space-y-8 py-12">
        <SectionHeading title="Pricing" description="Choose the plan that fits your engineering team." />
        <div className="grid gap-5 md:grid-cols-3">
          {plans.map((plan) => (
            <div key={plan.id} className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
              <p className="text-sm uppercase tracking-[0.28em] text-emerald-300">{plan.name}</p>
              <p className="mt-4 text-4xl font-semibold text-white">${plan.monthly}</p>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Monthly</p>
              <p className="mt-4 text-sm leading-6 text-slate-400">{plan.description}</p>
              <Link href="/register" className="mt-6 inline-flex rounded-2xl bg-emerald-400 px-4 py-3 text-sm font-semibold text-slate-950">
                Get started
              </Link>
            </div>
          ))}
        </div>
      </div>
    </PublicShell>
  );
}
