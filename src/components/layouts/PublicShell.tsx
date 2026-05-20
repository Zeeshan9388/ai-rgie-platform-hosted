import Link from "next/link";
import { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Footer } from "./Footer";

interface PublicShellProps {
  children: ReactNode;
}

export function PublicShell({ children }: PublicShellProps) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-white/10 bg-slate-950/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
          <Link href="/" className="text-xl font-semibold tracking-tight text-white">
            RGIE AI Platform
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/pricing" className="text-sm text-slate-300 transition hover:text-white">
              Pricing
            </Link>
            <Link href="/contact" className="text-sm text-slate-300 transition hover:text-white">
              Contact
            </Link>
            <Link href="/login">
              <Button variant="secondary" size="sm">
                Sign In
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto flex min-h-[calc(100vh-96px)] max-w-7xl flex-col px-6 py-10 lg:px-8">
        {children}
      </main>
      <Footer/>
    </div>
  );
}
