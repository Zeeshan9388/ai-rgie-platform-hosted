import { SubscriptionPlan } from "@/types";
import { supabase } from "@/lib/supabase";

export const TemplateService = {
  listTemplates: async (category?: string) => {
    try {
      let query = supabase
        .from("templates")
        .select("id, title, category, description")
        .eq("published", true);

      if (category) {
        query = query.eq("category", category);
      }

      const { data: templates, error } = await query.order("created_at", { ascending: false });

      if (error) throw error;

      return templates?.map((template) => ({
        id: template.id,
        title: template.title,
        category: template.category,
        description: template.description,
      })) || [];
    } catch (error) {
      console.error("Failed to fetch templates:", error);
      return [];
    }
  },

  getTemplateContent: async (templateId: string) => {
    try {
      const { data: template, error } = await supabase
        .from("templates")
        .select("id, title, category, description, content, created_at")
        .eq("id", templateId)
        .single();

      if (error) throw error;

      return {
        id: template.id,
        title: template.title,
        category: template.category,
        description: template.description,
        content: template.content,
        createdAt: template.created_at,
      };
    } catch (error) {
      console.error("Failed to fetch template content:", error);
      return null;
    }
  },

  createTemplate: async (template: {
    title: string;
    category: string;
    description: string;
    content: string;
  }) => {
    try {
      const { data: newTemplate, error } = await supabase
        .from("templates")
        .insert([
          {
            title: template.title,
            category: template.category,
            description: template.description,
            content: template.content,
            published: true,
            created_at: new Date().toISOString(),
          },
        ])
        .select()
        .single();

      if (error) throw error;

      return {
        id: newTemplate.id,
        title: newTemplate.title,
        category: newTemplate.category,
        description: newTemplate.description,
      };
    } catch (error) {
      console.error("Failed to create template:", error);
      return null;
    }
  },

  listPlans: async (): Promise<SubscriptionPlan[]> => {
    try {
      const { data: plans, error } = await supabase
        .from("subscription_plans")
        .select("id, name, price_monthly, price_yearly, description, features")
        .eq("active", true)
        .order("price_monthly", { ascending: true });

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

  deleteTemplate: async (templateId: string): Promise<boolean> => {
    try {
      const { error } = await supabase.from("templates").delete().eq("id", templateId);

      if (error) throw error;
      return true;
    } catch (error) {
      console.error("Failed to delete template:", error);
      return false;
    }
  },
};
