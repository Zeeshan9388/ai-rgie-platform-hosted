import Link from "next/link";
import { BookOpen, ClipboardList, ShieldCheck, Sparkles } from "lucide-react";
import { PublicShell } from "@/components/layouts/PublicShell";
import { FeatureCard } from "@/components/shared/FeatureCard";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { dashboardStats, featureCards } from "@/constants/mockData";

const iconMap = {
  assistant: Sparkles,
  documents: BookOpen,
  workspace: ClipboardList,
  billing: ShieldCheck,
};

export default function HomePage() {
  return (
    <PublicShell>
      <section className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div className="space-y-6">
          <div className="inline-flex rounded-full bg-emerald-500/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.28em] text-emerald-300">
            Premium AI SaaS Platform
          </div>
          <h1 className="max-w-3xl text-5xl font-semibold tracking-tight text-white sm:text-6xl">
            RGIE/AREI technical assistance with modern AI, OCR, and document workflow.
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-slate-300">
            Build compliance-ready electrical engineering deliverables faster with an AI assistant designed for RGIE/AREI regulations, PDF analysis, and subscription-ready enterprise usage.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/register" className="inline-flex items-center justify-center rounded-2xl bg-emerald-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300">
              Start free trial
            </Link>
            <Link href="/pricing" className="inline-flex items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-emerald-300 hover:text-emerald-300">
              View pricing
            </Link>
          </div>
        </div>

        <div className="grid gap-4 rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-slate-950/30">
          {dashboardStats.map((stat) => (
            <div key={stat.title} className="rounded-3xl bg-slate-950/70 p-5">
              <p className="text-sm uppercase tracking-[0.28em] text-slate-500">{stat.title}</p>
              <p className="mt-3 text-3xl font-semibold text-white">{stat.value}</p>
              <p className="mt-2 text-sm leading-6 text-slate-400">{stat.subtitle}</p>
              <p className="mt-4 text-xs uppercase tracking-[0.24em] text-emerald-300">{stat.accent}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-20 space-y-8">
        <SectionHeading title="Core capabilities" description="Designed for RGIE / AREI compliance and engineering teams." />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {featureCards.map((feature) => {
            const Icon = iconMap[feature.iconKey as keyof typeof iconMap];
            return (
              <FeatureCard
                key={feature.title}
                title={feature.title}
                description={feature.description}
                href={feature.href}
                ctaLabel={feature.ctaLabel}
                icon={<Icon className="h-5 w-5" />}
              />
            );
          })}
        </div>
      </section>
      
    </PublicShell>
  );
}
