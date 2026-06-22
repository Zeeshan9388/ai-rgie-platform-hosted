import { PublicShell } from "@/components/layouts/PublicShell";
import { PricingPage } from "@/components/billing/PricingPage";

export default function PricingPageRoute() {
  return (
    <PublicShell>
      <div className="mx-auto max-w-6xl py-12">
        <PricingPage />
      </div>
    </PublicShell>
  );
}
