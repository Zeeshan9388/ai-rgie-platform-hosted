import Link from "next/link";
import { ReactNode } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface FeatureCardProps {
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
  icon: ReactNode;
}

export function FeatureCard({ title, description, ctaLabel, href, icon }: FeatureCardProps) {
  return (
    <Card className="border-white/10 bg-slate-900/80 p-6 transition hover:-translate-y-1 hover:border-white/20 hover:bg-slate-900/95">
      <CardHeader className="px-0 pb-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-slate-800 text-emerald-300">{icon}</div>
        <CardTitle className="mt-4 text-xl text-white">{title}</CardTitle>
      </CardHeader>
      <CardContent className="px-0 pt-0">
        <p className="text-sm leading-6 text-slate-400">{description}</p>
        <Link href={href} className="mt-6 inline-flex text-sm font-medium text-emerald-300 hover:text-emerald-100">
          {ctaLabel}
        </Link>
      </CardContent>
    </Card>
  );
}
