"use client";

import { useEffect, useState } from "react";
import { DashboardShell } from "@/components/layouts/DashboardShell";
import { SectionHeading } from "@/components/shared/SectionHeading";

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
  plan: string;
  status: string;
  current_period_end: string | null;
}

export default function BillingPage() {
  const [subscription, setSubscription] = useState<SubscriptionData | null>(null);
  const [invoices, setInvoices] = useState<InvoiceItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBilling = async () => {
      const token = localStorage.getItem("supabase-auth-token");
      if (!token) {
        setLoading(false);
        return;
      }

      const [subResponse, invoiceResponse] = await Promise.all([
        fetch("/api/user/subscription", {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch("/api/user/invoices", {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);

      if (subResponse.ok) {
        const subscriptionData = await subResponse.json();
        if (subscriptionData) {
          setSubscription({
            id: subscriptionData.id,
            plan: subscriptionData.plan,
            status: subscriptionData.status,
            current_period_end: subscriptionData.current_period_end,
          });
        }
      }

      if (invoiceResponse.ok) {
        const invoicesData = await invoiceResponse.json();
        setInvoices(invoicesData || []);
      }

      setLoading(false);
    };

    fetchBilling();
  }, []);

  return (
    <DashboardShell>
      <div className="space-y-8">
        <SectionHeading title="Billing" description="Plan, invoices, and payment overview." />
        <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
            <h2 className="text-2xl font-semibold text-white">Current plan</h2>
            <p className="mt-3 text-sm text-slate-400">Manage billing, subscriptions, and plan details for your workspace.</p>
            <div className="mt-8 rounded-3xl bg-slate-950/80 p-6">
              <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Plan</p>
              <p className="mt-3 text-3xl font-semibold text-white">{loading ? "Loading..." : subscription?.plan || "Free"}</p>
              <p className="mt-2 text-sm text-slate-400">
                {subscription?.current_period_end
                  ? `Next renewal on ${new Date(subscription.current_period_end).toLocaleDateString()}`
                  : "No active subscription"}
              </p>
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
            <p className="text-sm uppercase tracking-[0.28em] text-emerald-300">Invoice history</p>
            <div className="mt-6 space-y-4">
              {loading ? (
                <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-4 text-slate-400">Loading invoices...</div>
              ) : invoices.length === 0 ? (
                <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-4 text-slate-400">No invoices yet.</div>
              ) : (
                invoices.map((invoice) => (
                  <div key={invoice.id} className="rounded-3xl border border-white/10 bg-slate-950/70 p-4">
                    <div className="flex items-center justify-between gap-4 text-sm text-slate-300">
                      <p>{new Date(invoice.invoice_date).toLocaleDateString()}</p>
                      <span className="text-emerald-300">{invoice.currency.toUpperCase()} {invoice.amount.toFixed(2)}</span>
                    </div>
                    <p className="mt-2 text-xs text-slate-500">{invoice.status}</p>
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
