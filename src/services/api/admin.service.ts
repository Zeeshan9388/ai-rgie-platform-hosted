import "server-only";

import { KnowledgeBaseArticle, UserProfile } from "@/types";
import { supabaseAdmin } from "@/lib/supabase-admin";

const logSupabaseError = (message: string, error: any) => {
  console.error(message, {
    message: error?.message,
    details: error?.details,
    hint: error?.hint,
    code: error?.code,
  });
};

export const AdminService = {
  listUsers: async (limit: number = 50): Promise<UserProfile[]> => {
    try {
      const { data: users, error } = await supabaseAdmin
        .from("users")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(limit);

      if (error) {
        logSupabaseError("Failed to fetch users:", error);
        return [];
      }

      return (
        users?.map((user: any) => ({
          id: user.id,
          email: user.email || "",
          full_name: user.full_name || "",
          company: user.company || "",
          avatar_url: user.avatar_url || "",
          role: user.role || "user",
          plan: user.plan || "free",
          subscription_status: user.subscription_status || "inactive",
          created_at: user.created_at || "",
          updated_at: user.updated_at || "",
        })) || []
      );
    } catch (error: any) {
      logSupabaseError("Failed to fetch users:", error);
      return [];
    }
  },

  listKnowledgeBase: async (
    limit: number = 100
  ): Promise<KnowledgeBaseArticle[]> => {
    try {
      const { data: articles, error } = await supabaseAdmin
        .from("knowledge_base_articles")
        .select("*")
        .eq("published", true)
        .order("created_at", { ascending: false })
        .limit(limit);

      if (error) {
        logSupabaseError("Failed to fetch knowledge base articles:", error);
        return [];
      }

      return (
        articles?.map((article: any) => ({
          id: article.id,
          title: article.title || "",
          articleNo: article.article_no || "",
          category: article.category || "",
          summary: article.summary || "",
          createdAt: article.created_at || "",
        })) || []
      );
    } catch (error: any) {
      logSupabaseError("Failed to fetch knowledge base articles:", error);
      return [];
    }
  },

  createKnowledgeBaseArticle: async (article: {
    title: string;
    articleNo: string;
    category: string;
    summary: string;
    content: string;
  }): Promise<KnowledgeBaseArticle | null> => {
    try {
      const { data: newArticle, error } = await supabaseAdmin
        .from("knowledge_base_articles")
        .insert({
          title: article.title,
          article_no: article.articleNo,
          category: article.category,
          summary: article.summary,
          content: article.content,
          published: true,
          created_at: new Date().toISOString(),
        })
        .select("*")
        .single();

      if (error) {
        logSupabaseError("Failed to create knowledge base article:", error);
        return null;
      }

      return {
        id: newArticle.id,
        title: newArticle.title,
        articleNo: newArticle.article_no,
        category: newArticle.category,
        summary: newArticle.summary,
        createdAt: newArticle.created_at,
      };
    } catch (error: any) {
      logSupabaseError("Failed to create knowledge base article:", error);
      return null;
    }
  },

  updateUserRole: async (userId: string, role: string): Promise<boolean> => {
    try {
      const { error } = await supabaseAdmin
        .from("users")
        .update({
          role,
          updated_at: new Date().toISOString(),
        })
        .eq("id", userId);

      if (error) {
        logSupabaseError("Failed to update user role:", error);
        return false;
      }

      return true;
    } catch (error: any) {
      logSupabaseError("Failed to update user role:", error);
      return false;
    }
  },

  deleteUser: async (userId: string): Promise<boolean> => {
    try {
      const { error: authError } =
        await supabaseAdmin.auth.admin.deleteUser(userId);

      if (authError) {
        logSupabaseError("Failed to delete auth user:", authError);
        return false;
      }

      await supabaseAdmin.from("users").delete().eq("id", userId);

      return true;
    } catch (error: any) {
      logSupabaseError("Failed to delete user:", error);
      return false;
    }
  },
};