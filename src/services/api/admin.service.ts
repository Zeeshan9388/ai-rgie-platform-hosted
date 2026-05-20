import { KnowledgeBaseArticle, UserProfile } from "@/types";
import { supabase } from "@/lib/supabase";

export const AdminService = {
  listUsers: async (limit: number = 50): Promise<UserProfile[]> => {
    try {
      const { data: users, error } = await supabase
        .from("users")
        .select("id, email, full_name, company, avatar_url, role, plan, subscription_status, created_at, updated_at")
        .limit(limit)
        .order("created_at", { ascending: false });

      if (error) throw error;

      return users?.map((user) => ({
        id: user.id,
        email: user.email,
        full_name: user.full_name,
        company: user.company,
        avatar_url: user.avatar_url,
        role: user.role,
        plan: user.plan,
        subscription_status: user.subscription_status,
        created_at: user.created_at,
        updated_at: user.updated_at,
      })) || [];
    } catch (error) {
      console.error("Failed to fetch users:", error);
      return [];
    }
  },

  listKnowledgeBase: async (limit: number = 100): Promise<KnowledgeBaseArticle[]> => {
    try {
      const { data: articles, error } = await supabase
        .from("knowledge_base_articles")
        .select("id, title, article_no, category, summary, created_at")
        .eq("published", true)
        .limit(limit)
        .order("created_at", { ascending: false });

      if (error) throw error;

      return articles?.map((article) => ({
        id: article.id,
        title: article.title,
        articleNo: article.article_no,
        category: article.category,
        summary: article.summary,
        createdAt: article.created_at,
      })) || [];
    } catch (error) {
      console.error("Failed to fetch knowledge base articles:", error);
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
      const { data: newArticle, error } = await supabase
        .from("knowledge_base_articles")
        .insert([
          {
            title: article.title,
            article_no: article.articleNo,
            category: article.category,
            summary: article.summary,
            content: article.content,
            published: true,
            created_at: new Date().toISOString(),
          },
        ])
        .select()
        .single();

      if (error) throw error;

      return {
        id: newArticle.id,
        title: newArticle.title,
        articleNo: newArticle.article_no,
        category: newArticle.category,
        summary: newArticle.summary,
        createdAt: newArticle.created_at,
      };
    } catch (error) {
      console.error("Failed to create knowledge base article:", error);
      return null;
    }
  },

  updateUserRole: async (userId: string, role: string): Promise<boolean> => {
    try {
      const { error } = await supabase
        .from("users")
        .update({ role, updated_at: new Date().toISOString() })
        .eq("id", userId);

      if (error) throw error;
      return true;
    } catch (error) {
      console.error("Failed to update user role:", error);
      return false;
    }
  },

  deleteUser: async (userId: string): Promise<boolean> => {
    try {
      const { error } = await supabase.auth.admin.deleteUser(userId);

      if (error) throw error;
      return true;
    } catch (error) {
      console.error("Failed to delete user:", error);
      return false;
    }
  },
};
