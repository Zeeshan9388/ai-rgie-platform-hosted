"use client";

import Link from "next/link";

const heroMetrics = [
  {
    label: "Précision RGIE",
    value: "99.8%",
    description: "Conformité garantie",
  },
  {
    label: "Temps moyen",
    value: "2 min",
    description: "pour générer un rapport",
  },
  {
    label: "Projets actifs",
    value: "12",
    description: "dans votre dernier cycle",
  },
  {
    label: "Réponses IA",
    value: "1,240",
    description: "depuis votre dernier login",
  },
];

export function DashboardHero() {
  return (
    <section className="rounded-[2rem] border border-white/10 bg-gradient-to-r from-slate-950/90 via-slate-900/90 to-slate-950/90 p-8 shadow-2xl shadow-slate-950/30">
      <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-center">
        <div className="max-w-2xl">
          <span className="inline-flex rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.32em] text-emerald-300">
            RGIE Compliance
          </span>
          <h1 className="mt-5 text-4xl font-semibold leading-tight text-white sm:text-5xl">
            Gagnez en productivité sur vos projets électriques.
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
            Centralisez vos diagnostics, vos documents et votre assistant RGIE dans un tableau de bord unique.
            Suivez l’avancement, contrôlez la conformité et lancez de nouveaux projets en quelques clics.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/projects"
              className="inline-flex items-center justify-center rounded-2xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-xl shadow-emerald-500/20 transition hover:bg-emerald-400"
            >
              Créer un projet
            </Link>
            <Link
              href="/ai-assistant"
              className="inline-flex items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-white transition hover:border-emerald-300 hover:text-emerald-200"
            >
              Ouvrir l’assistant
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {heroMetrics.map((metric) => (
            <div key={metric.label} className="rounded-3xl border border-white/10 bg-slate-950/80 p-5 shadow-xl shadow-slate-950/20">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">{metric.label}</p>
              <p className="mt-4 text-3xl font-semibold text-white">{metric.value}</p>
              <p className="mt-2 text-sm leading-6 text-slate-400">{metric.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
