import { DashboardShell } from "@/components/layouts/DashboardShell";
import { SectionHeading } from "@/components/shared/SectionHeading";
import AIAssistant from "@/components/ai/AIAssistant";

export default function AIAssistantPage() {
  return (
    <DashboardShell>
      <div className="space-y-8">
        <SectionHeading title="AI Assistant" description="Technical conversation and RGIE/AREI reference engine." />
        <AIAssistant />
      </div>
    </DashboardShell>
  );
}
