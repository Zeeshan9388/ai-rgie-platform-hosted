"use client";

import React, { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import { Button } from "@/components/ui/button";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
);

interface PricingPlan {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  duration: string;
  user_limit: number;
  token_limit: number;
  storage_limit: number;
  status: string;
  features: string[];
  highlighted?: boolean;
  popular?: boolean;
  cta_label?: string;
  is_active?: boolean;
}

interface PricingPageProps {
  onSelectPlan?: (planId: string) => void;
}

export function PricingPage({ onSelectPlan }: PricingPageProps) {
  const [plans, setPlans] = useState<PricingPlan[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPlans = async () => {
      setLoading(true);

      const { data, error } = await supabase
        .from("subscription_plans")
        .select("*")
        .eq("is_active", true)
        .order("price", { ascending: true });

      if (error) {
        console.error("Failed to load plans:", error.message);
        setLoading(false);
        return;
      }

      const formattedPlans: PricingPlan[] = (data || []).map((plan: any) => ({
        id: plan.id,
        name: plan.name,
        description: plan.description || "",
        price: Number(plan.price || 0),
        currency: plan.currency || "USD",
        duration: plan.duration || "monthly",
        user_limit: Number(plan.user_limit || 0),
        token_limit: Number(plan.token_limit || 0),
        storage_limit: Number(plan.storage_limit || 0),
        status: plan.status || "Active",
        features: Array.isArray(plan.features) ? plan.features : [],
        highlighted: Boolean(plan.highlighted),
        popular: Boolean(plan.popular),
        cta_label: plan.cta_label || "Get Started",
        is_active: Boolean(plan.is_active),
      }));

      setPlans(formattedPlans);
      setLoading(false);
    };

    loadPlans();
  }, []);

  return (
    <div className="space-y-12">
      <div className="mx-auto max-w-3xl space-y-4 text-center">
        <h1 className="text-4xl font-bold">
          Simple, transparent pricing
        </h1>

        <p className="text-xl text-slate-400">
          Choose the perfect plan for your team. Always flexible to scale.
        </p>
      </div>

      {loading ? (
        <div className="text-center text-slate-400">
          Loading plans...
        </div>
      ) : plans.length === 0 ? (
        <div className="text-center text-slate-400">
          No pricing plans available.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className="rounded-3xl border border-white/10 bg-slate-900/80 p-6"
            >
              <p className="text-sm uppercase tracking-[0.28em] text-emerald-300">
                {plan.name}
              </p>

              <p className="mt-4 text-3xl font-semibold text-white">
                {plan.currency} {plan.price}
              </p>

              <div className="mt-4 space-y-2 text-sm text-slate-400">
                <p>Duration: {plan.duration}</p>
                <p>Users: {plan.user_limit}</p>
                <p>Tokens: {plan.token_limit}</p>
                <p>Storage: {plan.storage_limit} MB</p>
                <p>Status: {plan.status}</p>
              </div>

              <div className="mt-5">
                <Button
                  onClick={() => onSelectPlan?.(plan.id)}
                  disabled={!plan.is_active}
                  className="bg-emerald-500 hover:bg-emerald-600"
                >
                  {plan.is_active ? plan.cta_label || "Get Started" : "Coming Soon"}
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mx-auto max-w-3xl space-y-4 rounded-lg border border-white/10 bg-slate-800/20 p-8 text-center">
        <h3 className="text-lg font-semibold">
          All plans include:
        </h3>

        <div className="grid grid-cols-2 gap-4 text-sm text-slate-300 md:grid-cols-4">
          <div>99.9% Uptime SLA</div>
          <div>Data Encryption</div>
          <div>API Access</div>
          <div>Regular Backups</div>
        </div>
      </div>
    </div>
  );
}