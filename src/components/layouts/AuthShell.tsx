import Link from "next/link";
import { ReactNode } from "react";
import { Button } from "@/components/ui/button";

interface AuthShellProps {
  children: ReactNode;
  title: string;
  description: string;
}

export function AuthShell({ children, title, description }: AuthShellProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-10 text-slate-100">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-slate-900/95 p-8 shadow-2xl shadow-slate-950/30 backdrop-blur-sm sm:p-10">
        <div className="mb-8 flex flex-col gap-3 text-center">
          <div className="inline-flex rounded-full bg-slate-800 px-4 py-2 text-xs uppercase tracking-[0.24em] text-slate-300">
            RGIE AI SaaS
          </div>
          <div>
            <h1 className="text-3xl font-semibold text-white">{title}</h1>
            <p className="mt-3 text-sm leading-6 text-slate-400">{description}</p>
          </div>
        </div>

        {children}

        <div className="mt-8 text-center text-sm text-slate-400">
          <p>
            Need help? <Link href="/contact" className="text-white underline">Contact our team</Link>.
          </p>
        </div>
      </div>
    </div>
  );
}
