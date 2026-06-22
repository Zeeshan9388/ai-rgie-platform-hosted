"use client";

import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import { DashboardShell } from "@/components/layouts/DashboardShell";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
);

interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  currency: string;
  duration: string;
  user_limit: number;
  token_limit: number;
  storage_limit: number;
  status: string;
  is_active: boolean;
  created_at: string;
}

export default function AdminSubscriptionsPage() {
  const [plans, setPlans] = useState<SubscriptionPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({
    name: "",
    price: "0",
    currency: "USD",
    duration: "monthly",
    user_limit: "1",
    token_limit: "10000",
    storage_limit: "100",
    status: "Active",
  });

  const loadPlans = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("subscription_plans")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setError(error.message);
    } else {
      setPlans(data || []);
    }

    setLoading(false);
  };

  useEffect(() => {
    loadPlans();
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setForm({
      name: "",
      price: "0",
      currency: "USD",
      duration: "monthly",
      user_limit: "1",
      token_limit: "10000",
      storage_limit: "100",
      status: "Active",
    });
  };

  const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!form.name.trim()) {
      setError("Plan name is required.");
      return;
    }

    const payload = {
      name: form.name.trim(),
      price: Number(form.price),
      currency: form.currency.trim().toUpperCase(),
      duration: form.duration,
      user_limit: Number(form.user_limit),
      token_limit: Number(form.token_limit),
      storage_limit: Number(form.storage_limit),
      status: form.status,
      is_active: form.status === "Active",
    };

    const result = editingId
      ? await supabase
          .from("subscription_plans")
          .update(payload)
          .eq("id", editingId)
          .select("*")
          .single()
      : await supabase
          .from("subscription_plans")
          .insert(payload)
          .select("*")
          .single();

    if (result.error) {
      setError(result.error.message);
      return;
    }

    resetForm();
    await loadPlans();
  };

  const handleEdit = (plan: SubscriptionPlan) => {
    setEditingId(plan.id);
    setForm({
      name: plan.name,
      price: String(plan.price),
      currency: plan.currency,
      duration: plan.duration,
      user_limit: String(plan.user_limit),
      token_limit: String(plan.token_limit),
      storage_limit: String(plan.storage_limit),
      status: plan.status,
    });
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase
      .from("subscription_plans")
      .delete()
      .eq("id", id);

    if (error) {
      setError(error.message);
      return;
    }

    await loadPlans();
  };

  const toggleStatus = async (plan: SubscriptionPlan) => {
    const newStatus = plan.is_active ? "Inactive" : "Active";

    const { error } = await supabase
      .from("subscription_plans")
      .update({
        is_active: !plan.is_active,
        status: newStatus,
      })
      .eq("id", plan.id);

    if (error) {
      setError(error.message);
      return;
    }

    await loadPlans();
  };

  return (
    <DashboardShell>
      <div className="space-y-8">
        <SectionHeading
          title="Subscriptions"
          description="Manage plan assignments, prices, limits, and status."
        />

        <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
          <h2 className="text-2xl font-semibold text-white">
            {editingId ? "Update subscription plan" : "Create subscription plan"}
          </h2>

          <form onSubmit={handleSave} className="mt-6 grid gap-4 md:grid-cols-4">
            <Input
              placeholder="Plan name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="border-white/10 bg-slate-950/70"
            />

            <Input
              placeholder="Price"
              type="number"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              className="border-white/10 bg-slate-950/70"
            />

            <Input
              placeholder="Currency"
              value={form.currency}
              onChange={(e) => setForm({ ...form, currency: e.target.value })}
              className="border-white/10 bg-slate-950/70"
            />

            <select
              value={form.duration}
              onChange={(e) => setForm({ ...form, duration: e.target.value })}
              className="rounded-md border border-white/10 bg-slate-950/70 px-3 py-2 text-sm text-white"
            >
              <option value="monthly">Monthly</option>
              <option value="yearly">Yearly</option>
              <option value="lifetime">Lifetime</option>
            </select>

            <Input
              placeholder="User limit"
              type="number"
              value={form.user_limit}
              onChange={(e) => setForm({ ...form, user_limit: e.target.value })}
              className="border-white/10 bg-slate-950/70"
            />

            <Input
              placeholder="Token limit"
              type="number"
              value={form.token_limit}
              onChange={(e) => setForm({ ...form, token_limit: e.target.value })}
              className="border-white/10 bg-slate-950/70"
            />

            <Input
              placeholder="Storage limit MB"
              type="number"
              value={form.storage_limit}
              onChange={(e) => setForm({ ...form, storage_limit: e.target.value })}
              className="border-white/10 bg-slate-950/70"
            />

            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
              className="rounded-md border border-white/10 bg-slate-950/70 px-3 py-2 text-sm text-white"
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
              <option value="Pending">Pending</option>
            </select>

            <div className="flex gap-3 md:col-span-4">
              <Button type="submit" className="bg-emerald-500 hover:bg-emerald-600">
                {editingId ? "Update Plan" : "Create Plan"}
              </Button>

              {editingId && (
                <Button type="button" variant="outline" onClick={resetForm}>
                  Cancel
                </Button>
              )}
            </div>
          </form>

          {error && <p className="mt-4 text-sm text-red-300">{error}</p>}
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {loading ? (
            <div className="col-span-full rounded-3xl border border-white/10 bg-slate-900/80 p-6 text-slate-400">
              Loading plans...
            </div>
          ) : plans.length === 0 ? (
            <div className="col-span-full rounded-3xl border border-white/10 bg-slate-900/80 p-6 text-slate-400">
              No subscription plans found.
            </div>
          ) : (
            plans.map((plan) => (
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

                <div className="mt-5 flex flex-wrap gap-2">
                  <Button size="sm" onClick={() => handleEdit(plan)}>
                    Edit
                  </Button>

                  <Button size="sm" variant="outline" onClick={() => toggleStatus(plan)}>
                    {plan.is_active ? "Deactivate" : "Activate"}
                  </Button>

                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => handleDelete(plan.id)}
                  >
                    Delete
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </DashboardShell>
  );
}