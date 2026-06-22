import { InvoiceItem, SubscriptionPlan } from "@/types";
import { supabase } from "@/lib/supabase";

export const BillingService = {
  getPlans: async (): Promise<SubscriptionPlan[]> => {
    try {
      const { data: plans, error } = await supabase
        .from("subscription_plans")
        .select("id, name, price_monthly, price_yearly, description, features")
        .eq("active", true);

      if (error) throw error;

      return plans?.map((plan) => ({
        id: plan.id,
        name: plan.name,
        priceMonthly: plan.price_monthly,
        priceYearly: plan.price_yearly,
        description: plan.description,
        features: plan.features || [],
      })) || [];
    } catch (error) {
      console.error("Failed to fetch subscription plans:", error);
      return [];
    }
  },

  getInvoices: async (userId?: string): Promise<InvoiceItem[]> => {
    try {
      let query = supabase
        .from("invoices")
        .select("id, date, amount, status");

      if (userId) {
        query = query.eq("user_id", userId);
      } else {
        const { data: { user }, error: authError } = await supabase.auth.getUser();
        if (authError || !user) throw authError;
        query = query.eq("user_id", user.id);
      }

      const { data: invoices, error } = await query
        .order("invoice_date", { ascending: false })
        .select("id, user_id, stripe_invoice_id, amount, currency, status, invoice_date, due_date, created_at, updated_at");

      if (error) throw error;

      return invoices?.map((invoice) => ({
        id: invoice.id,
        user_id: invoice.user_id,
        stripe_invoice_id: invoice.stripe_invoice_id,
        amount: invoice.amount,
        currency: invoice.currency || "usd",
        status: invoice.status,
        invoice_date: invoice.invoice_date || invoice.created_at,
        due_date: invoice.due_date || null,
        created_at: invoice.created_at,
        updated_at: invoice.updated_at,
      })) || [];
    } catch (error) {
      console.error("Failed to fetch invoices:", error);
      return [];
    }
  },

  getCurrentPlan: async (userId?: string): Promise<SubscriptionPlan | null> => {
    try {
      if (!userId) {
        const { data: { user }, error: authError } = await supabase.auth.getUser();
        if (authError || !user) throw authError;
        userId = user.id;
      }

      const { data: subscription, error } = await supabase
        .from("subscriptions")
        .select("plan, plan_id, subscription_plans(id, name, price_monthly, price_yearly, description, features)")
        .eq("user_id", userId)
        .eq("status", "active")
        .single();

      if (error || !subscription) throw error;

      const plan: any = subscription.subscription_plans;
      if (plan) {
        return {
          id: plan.id,
          name: plan.name,
          priceMonthly: plan.price_monthly,
          priceYearly: plan.price_yearly,
          description: plan.description,
          features: plan.features || [],
        };
      }

      return {
        id: subscription.plan || "free",
        name: subscription.plan || "Free",
        priceMonthly: 0,
        priceYearly: 0,
        description: "",
        features: [],
      };
    } catch (error) {
      console.error("Failed to fetch current plan:", error);
      return null;
    }
  },

  updatePlan: async (planId: string, userId?: string): Promise<boolean> => {
    try {
      if (!userId) {
        const { data: { user }, error: authError } = await supabase.auth.getUser();
        if (authError || !user) throw authError;
        userId = user.id;
      }

      const { data: plan, error: planError } = await supabase
        .from("subscription_plans")
        .select("name")
        .eq("id", planId)
        .single();

      if (planError || !plan) throw planError;

      const { error } = await supabase
        .from("subscriptions")
        .update({ plan_id: planId, plan: plan.name, updated_at: new Date().toISOString() })
        .eq("user_id", userId)
        .eq("status", "active");

      if (error) throw error;
      return true;
    } catch (error) {
      console.error("Failed to update plan:", error);
      return false;
    }
  },
};
