'use client'

import { PublicShell } from "@/components/layouts/PublicShell"
import { PricingPage } from "@/components/billing/PricingPage"
import { plans } from "@/constants/mockData"

export default function PricingPageComponent() {
  return (
    <PublicShell>
      <PricingPage plans={plans as any} />
    </PublicShell>
  )
}
