"use client";

import React, { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge-enhanced";
import { Progress } from "@/components/ui/progress";
import { Download, Receipt } from "lucide-react";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
);

interface SubscriptionData {
  id: string;
  user_id: string;
  plan: string;
  status: string;
  current_period_end: string | null;
}

interface UsageData {
  documents_processed: number;
  projects_used: number;
  api_calls: number;
  documents_limit: number;
  projects_limit: number;
  api_calls_limit: number;
}

interface InvoiceItem {
  id: string;
  amount: number;
  currency: string;
  status: string;
  invoice_date: string;
  invoice_url: string | null;
}

export function BillingOverview() {
  const [subscription, setSubscription] = useState<SubscriptionData | null>(null);
  const [usage, setUsage] = useState<UsageData | null>(null);
  const [invoices, setInvoices] = useState<InvoiceItem[]>([]);
  const [loading, setLoading] = useState(true);

  const getUsagePercent = (used: number, limit: number) => {
    if (!limit || limit <= 0) return 0;
    return Math.min(Math.round((used / limit) * 100), 100);
  };

  useEffect(() => {
    const loadBilling = async () => {
      setLoading(true);

      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        setLoading(false);
        return;
      }

      const [subscriptionResult, usageResult, invoicesResult] =
        await Promise.all([
          supabase
            .from("subscriptions")
            .select("*")
            .eq("user_id", user.id)
            .maybeSingle(),

          supabase
            .from("usage_stats")
            .select("*")
            .eq("user_id", user.id)
            .maybeSingle(),

          supabase
            .from("invoices")
            .select("*")
            .eq("user_id", user.id)
            .order("invoice_date", { ascending: false }),
        ]);

      if (subscriptionResult.error) {
        console.error("Subscription load error:", subscriptionResult.error.message);
      }

      if (usageResult.error) {
        console.error("Usage load error:", usageResult.error.message);
      }

      if (invoicesResult.error) {
        console.error("Invoices load error:", invoicesResult.error.message);
      }

      setSubscription(subscriptionResult.data || null);
      setUsage(usageResult.data || null);
      setInvoices(invoicesResult.data || []);
      setLoading(false);
    };

    loadBilling();
  }, []);

  const usageCards = [
    {
      label: "Documents Used",
      value: usage?.documents_processed || 0,
      limit: usage?.documents_limit || 100,
    },
    {
      label: "Projects Used",
      value: usage?.projects_used || 0,
      limit: usage?.projects_limit || 5,
    },
    {
      label: "API Calls",
      value: usage?.api_calls || 0,
      limit: usage?.api_calls_limit || 50000,
    },
  ];

  return (
    <div className="space-y-6">
      <Card className="border-emerald-500/30 bg-gradient-to-r from-emerald-500/10 to-slate-900 p-6">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <h3 className="text-lg font-semibold">Current Plan</h3>

            <div className="flex items-center gap-3">
              <span className="text-3xl font-bold text-emerald-400">
                {loading ? "Loading..." : subscription?.plan || "Free"}
              </span>

              <Badge variant="success">
                {subscription?.status || "Active"}
              </Badge>
            </div>

            <p className="text-sm text-slate-400">
              Next billing:{" "}
              {subscription?.current_period_end
                ? new Date(subscription.current_period_end).toLocaleDateString("en-US")
                : "No active billing date"}
            </p>
          </div>

          <Button className="bg-emerald-500 hover:bg-emerald-600">
            Upgrade Plan
          </Button>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {usageCards.map((stat) => (
          <Card
            key={stat.label}
            className="border-white/10 bg-slate-800/30 p-4"
          >
            <p className="mb-3 text-sm text-slate-400">{stat.label}</p>

            <div className="space-y-2">
              <p className="font-semibold">
                {stat.value.toLocaleString("en-US")} /{" "}
                {stat.limit.toLocaleString("en-US")}
              </p>

              <Progress value={getUsagePercent(stat.value, stat.limit)} />

              <p className="text-xs text-slate-500">
                {getUsagePercent(stat.value, stat.limit)}% used
              </p>
            </div>
          </Card>
        ))}
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Billing History</h3>

        <div className="space-y-2">
          {loading ? (
            <Card className="border-white/5 bg-slate-800/20 p-4 text-slate-400">
              Loading billing history...
            </Card>
          ) : invoices.length === 0 ? (
            <Card className="border-white/5 bg-slate-800/20 p-4 text-slate-400">
              No invoices found.
            </Card>
          ) : (
            invoices.map((invoice) => (
              <Card
                key={invoice.id}
                className="flex items-center justify-between border-white/5 bg-slate-800/20 p-4"
              >
                <div className="flex items-center gap-3">
                  <Receipt className="text-slate-500" size={20} />

                  <div>
                    <p className="font-medium">
                      {new Date(invoice.invoice_date).toLocaleDateString("en-US")}
                    </p>

                    <p className="text-sm text-slate-400">
                      {invoice.currency.toUpperCase()}{" "}
                      {Number(invoice.amount).toFixed(2)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Badge variant="success" className="text-xs capitalize">
                    {invoice.status}
                  </Badge>

                  {invoice.invoice_url ? (
                    <a
                      href={invoice.invoice_url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button variant="ghost" size="sm">
                        <Download size={16} />
                      </Button>
                    </a>
                  ) : (
                    <Button variant="ghost" size="sm" disabled>
                      <Download size={16} />
                    </Button>
                  )}
                </div>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}