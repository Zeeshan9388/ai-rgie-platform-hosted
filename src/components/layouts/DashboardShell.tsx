import { ReactNode } from "react";
import { DashboardSidebar } from "@/components/layouts/DashboardSidebar";
import { DashboardTopbar } from "@/components/layouts/DashboardTopbar";
import { Footer } from "./Footer";

interface DashboardShellProps {
  children: ReactNode;
}

export function DashboardShell({ children }: DashboardShellProps) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-[1600px] gap-6 px-4 py-6 lg:px-8">
        <DashboardSidebar />
        <div className="flex min-h-screen flex-1 flex-col gap-6 overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-slate-950/30 backdrop-blur-xl">
          <DashboardTopbar />
          <div className="flex-1 overflow-hidden">{children}</div>
           <Footer/>
        </div>
      </div>
    </div>
  );
}
