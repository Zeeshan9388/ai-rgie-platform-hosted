"use client";

import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import { DashboardShell } from "@/components/layouts/DashboardShell";
import { SectionHeading } from "@/components/shared/SectionHeading";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
);

interface InvoiceItem {
  id: string;
  stripe_invoice_id: string | null;
  amount: number;
  currency: string;
  status: string;
  invoice_date: string;
  due_date: string | null;
}

interface SubscriptionData {
  id: string;
  user_id: string;
  plan: string;
  status: string;
  current_period_end: string | null;
}

interface UsageData {
  conversation_tokens: number;
  documents_processed: number;
  images_analyzed: number;
  api_calls: number;
  storage_used: number;
}

export default function BillingPage() {
  const [subscription, setSubscription] = useState<SubscriptionData | null>(null);
  const [invoices, setInvoices] = useState<InvoiceItem[]>([]);
  const [usage, setUsage] = useState<UsageData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBilling = async () => {
      setLoading(true);

      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        setLoading(false);
        return;
      }

      try {
        const [subscriptionResult, invoiceResult, usageResult] =
          await Promise.all([
            supabase
              .from("subscriptions")
              .select("*")
              .eq("user_id", user.id)
              .single(),

            supabase
              .from("invoices")
              .select("*")
              .eq("user_id", user.id)
              .order("invoice_date", { ascending: false }),

            supabase
              .from("usage_stats")
              .select("*")
              .eq("user_id", user.id)
              .single(),
          ]);

        if (subscriptionResult.data) {
          setSubscription(subscriptionResult.data);
        }

        if (invoiceResult.data) {
          setInvoices(invoiceResult.data);
        }

        if (usageResult.data) {
          setUsage(usageResult.data);
        }
      } catch (err) {
        console.error("Billing load error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchBilling();
  }, []);

  return (
    <DashboardShell>
      <div className="space-y-8">
        <SectionHeading
          title="Billing"
          description="Plan, invoices, and payment overview."
        />

        <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
            <h2 className="text-2xl font-semibold text-white">
              Current plan
            </h2>

            <p className="mt-3 text-sm text-slate-400">
              Manage billing, subscriptions, and plan details for your
              workspace.
            </p>

            <div className="mt-8 rounded-3xl bg-slate-950/80 p-6">
              <p className="text-sm uppercase tracking-[0.28em] text-slate-500">
                Plan
              </p>

              <p className="mt-3 text-3xl font-semibold text-white">
                {loading
                  ? "Loading..."
                  : subscription?.plan || "Free"}
              </p>

              <p className="mt-2 text-sm text-slate-400">
                {subscription?.current_period_end
                  ? `Next renewal on ${new Date(
                      subscription.current_period_end
                    ).toLocaleDateString("en-US")}`
                  : "No active subscription"}
              </p>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5">
                <p className="text-sm uppercase tracking-[0.28em] text-slate-500">
                  Usage this month
                </p>

                <p className="mt-3 text-3xl font-semibold text-white">
                  {usage
                    ? `${usage.conversation_tokens} tokens`
                    : "—"}
                </p>

                <p className="mt-2 text-sm text-slate-400">
                  AI and document usage summary.
                </p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5">
                <p className="text-sm uppercase tracking-[0.28em] text-slate-500">
                  Storage
                </p>

                <p className="mt-3 text-3xl font-semibold text-white">
                  {usage
                    ? `${usage.storage_used} MB`
                    : "—"}
                </p>

                <p className="mt-2 text-sm text-slate-400">
                  Plan storage and document retention.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
            <p className="text-sm uppercase tracking-[0.28em] text-emerald-300">
              Invoice history
            </p>

            <div className="mt-6 space-y-4">
              {loading ? (
                <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-4 text-slate-400">
                  Loading invoices...
                </div>
              ) : invoices.length === 0 ? (
                <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-4 text-slate-400">
                  No invoices yet.
                </div>
              ) : (
                invoices.map((invoice) => (
                  <div
                    key={invoice.id}
                    className="rounded-3xl border border-white/10 bg-slate-950/70 p-4"
                  >
                    <div className="flex items-center justify-between gap-4 text-sm text-slate-300">
                      <p>
                        {new Date(
                          invoice.invoice_date
                        ).toLocaleDateString("en-US")}
                      </p>

                      <span className="text-emerald-300">
                        {invoice.currency.toUpperCase()}{" "}
                        {invoice.amount.toFixed(2)}
                      </span>
                    </div>

                    <p className="mt-2 text-xs text-slate-500">
                      {invoice.status}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}