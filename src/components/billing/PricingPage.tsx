'use client'

import React from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge-enhanced"
import { CheckCircle2 } from "lucide-react"

interface PricingPlan {
  id: string
  name: string
  description: string
  price: number
  period: "month" | "year"
  features: string[]
  highlighted?: boolean
  ctaLabel?: string
  popular?: boolean
}

interface PricingPageProps {
  plans?: PricingPlan[]
  onSelectPlan?: (planId: string) => void
}

export function PricingPage({ plans = [], onSelectPlan }: PricingPageProps) {
  const defaultPlans: PricingPlan[] = [
    {
      id: "professional",
      name: "Professional",
      description: "Perfect for individual professionals",
      price: 79,
      period: "month",
      features: [
        "5 active projects",
        "100 document uploads/month",
        "AI assistant unlimited queries",
        "Basic OCR processing",
        "Email support",
        "Monthly usage reports",
      ],
      ctaLabel: "Start free trial",
    },
    {
      id: "business",
      name: "Business",
      description: "For growing teams",
      price: 149,
      period: "month",
      features: [
        "20 active projects",
        "500 document uploads/month",
        "AI assistant with priority",
        "Advanced OCR & document workflows",
        "Priority email & chat support",
        "Advanced analytics & reporting",
        "Team collaboration tools",
        "Custom templates",
      ],
      popular: true,
      ctaLabel: "Start free trial",
    },
    {
      id: "enterprise",
      name: "Enterprise",
      description: "For large organizations",
      price: 299,
      period: "month",
      features: [
        "Unlimited projects",
        "Unlimited document uploads",
        "AI assistant with SSO",
        "White-label options",
        "24/7 phone & dedicated support",
        "Custom integrations",
        "Advanced security & compliance",
        "Admin console & user management",
        "SLA guarantee",
      ],
      highlighted: true,
      ctaLabel: "Contact sales",
    },
  ]

  const plansToShow = plans.length > 0 ? plans : defaultPlans

  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold">Simple, transparent pricing</h1>
        <p className="text-xl text-slate-400">
          Choose the perfect plan for your team. Always flexible to scale.
        </p>
      </div>

      {/* Plans Grid */}
      <div className="grid gap-6 md:grid-cols-3">
        {plansToShow.map((plan) => (
          <Card
            key={plan.id}
            className={`relative p-8 flex flex-col transition-all ${
              plan.highlighted
                ? "md:scale-105 bg-gradient-to-br from-emerald-500/10 to-slate-900 border-emerald-500/30 shadow-lg shadow-emerald-500/20"
                : plan.popular
                  ? "ring-2 ring-emerald-500/50 bg-slate-800/50"
                  : "bg-slate-800/30"
            }`}
          >
            {plan.popular && (
              <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-500 text-white">
                Most Popular
              </Badge>
            )}

            <div className="space-y-4 flex-1">
              <div>
                <h3 className="text-2xl font-bold">{plan.name}</h3>
                <p className="text-sm text-slate-400 mt-2">{plan.description}</p>
              </div>

              <div className="space-y-1">
                <div className="text-4xl font-bold">
                  ${plan.price}
                  <span className="text-lg text-slate-400 font-normal">/{plan.period}</span>
                </div>
              </div>

              <Button
                onClick={() => onSelectPlan?.(plan.id)}
                className={`w-full ${
                  plan.highlighted
                    ? "bg-emerald-500 hover:bg-emerald-600"
                    : plan.popular
                      ? "bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30"
                      : ""
                }`}
              >
                {plan.ctaLabel || "Get started"}
              </Button>
            </div>

            <div className="space-y-3 pt-8 border-t border-white/10">
              {plan.features.map((feature) => (
                <div key={feature} className="flex items-start gap-3">
                  <CheckCircle2 className="text-emerald-500 shrink-0 mt-0.5" size={18} />
                  <span className="text-sm text-slate-300">{feature}</span>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>

      {/* FAQ or Additional Info */}
      <div className="max-w-3xl mx-auto p-8 bg-slate-800/20 border border-white/10 rounded-lg text-center space-y-4">
        <h3 className="font-semibold text-lg">All plans include:</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-slate-300">
          <div>99.9% Uptime SLA</div>
          <div>Data Encryption</div>
          <div>API Access</div>
          <div>Regular Backups</div>
        </div>
      </div>
    </div>
  )
}
