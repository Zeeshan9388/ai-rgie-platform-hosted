import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface StatCardProps {
  title: string;
  value: string;
  subtitle: string;
  accent?: string;
}

export function StatCard({ title, value, subtitle, accent }: StatCardProps) {
  return (
    <Card className="rounded-3xl border-white/10 bg-slate-950/90 p-5 shadow-xl shadow-slate-950/20">
      <CardHeader className="px-0 pb-2">
        <CardTitle className="text-sm uppercase tracking-[0.28em] text-slate-500">{title}</CardTitle>
      </CardHeader>
      <CardContent className="px-0 pt-0">
        <p className="text-4xl font-semibold text-white">{value}</p>
        <p className="mt-3 text-sm leading-6 text-slate-400">{subtitle}</p>
        {accent ? <div className="mt-4 text-xs uppercase tracking-[0.2em] text-emerald-300">{accent}</div> : null}
      </CardContent>
    </Card>
  );
}
