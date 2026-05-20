import { PublicShell } from "@/components/layouts/PublicShell";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ContactPage() {
  return (
    <PublicShell>
      <div className="mx-auto max-w-4xl space-y-10 py-12">
        <SectionHeading title="Contact" description="Reach out for enterprise onboarding, compliance support, and partnership." />
        <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-8">
            <p className="text-sm text-emerald-300 uppercase tracking-[0.28em]">Get support</p>
            <h2 className="mt-4 text-3xl font-semibold text-white">We’re ready to help you launch.</h2>
            <p className="mt-4 text-sm leading-6 text-slate-400">Send us a message and we’ll respond within one business day with information on onboarding and custom deployment.</p>
          </div>
          <form className="space-y-4 rounded-3xl border border-white/10 bg-slate-900/80 p-8">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-200">Name</label>
              <Input placeholder="Your name" />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-200">Email</label>
              <Input type="email" placeholder="you@example.com" />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-200">Message</label>
              <textarea className="min-h-[160px] w-full rounded-2xl border border-slate-700 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 outline-none" placeholder="Tell us about your project"></textarea>
            </div>
            <Button type="submit">Send message</Button>
          </form>
        </div>
      </div>
    </PublicShell>
  );
}
