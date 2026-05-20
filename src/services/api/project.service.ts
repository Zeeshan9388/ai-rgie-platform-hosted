import { supabase } from "@/lib/supabase";
import { Project, ProjectStatus } from "@/types";
import toast from "react-hot-toast";

export const ProjectService = {
  /**
   * Get all projects for a user
   */
  list: async (userId: string): Promise<Project[]> => {
    try {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .eq("user_id", userId)
        .order("updated_at", { ascending: false });

      if (error) {
        console.error("Failed to fetch projects:", error);
        return [];
      }

      return (data || []) as Project[];
    } catch (error) {
      console.error("Get projects error:", error);
      return [];
    }
  },

  /**
   * Get single project by ID
   */
  getProject: async (projectId: string): Promise<Project | null> => {
    try {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .eq("id", projectId)
        .single();

      if (error) {
        console.error("Failed to fetch project:", error);
        return null;
      }

      return data as Project;
    } catch (error) {
      console.error("Get project error:", error);
      return null;
    }
  },

  /**
   * Create new project
   */
  create: async (
    userId: string,
    title: string,
    description?: string
  ): Promise<Project | null> => {
    try {
      const { data, error } = await supabase
        .from("projects")
        .insert({
          user_id: userId,
          title,
          description: description || null,
          status: "active",
        })
        .select()
        .single();

      if (error) {
        toast.error("Failed to create project");
        return null;
      }

      toast.success("Project created successfully");
      return data as Project;
    } catch (error) {
      toast.error("Failed to create project");
      console.error("Create project error:", error);
      return null;
    }
  },

  /**
   * Update project
   */
  update: async (
    projectId: string,
    updates: Partial<Project>
  ): Promise<Project | null> => {
    try {
      const { data, error } = await supabase
        .from("projects")
        .update(updates)
        .eq("id", projectId)
        .select()
        .single();

      if (error) {
        toast.error("Failed to update project");
        return null;
      }

      toast.success("Project updated successfully");
      return data as Project;
    } catch (error) {
      toast.error("Failed to update project");
      console.error("Update project error:", error);
      return null;
    }
  },

  /**
   * Delete project
   */
  delete: async (projectId: string): Promise<boolean> => {
    try {
      const { error } = await supabase
        .from("projects")
        .delete()
        .eq("id", projectId);

      if (error) {
        toast.error("Failed to delete project");
        return false;
      }

      toast.success("Project deleted successfully");
      return true;
    } catch (error) {
      toast.error("Failed to delete project");
      console.error("Delete project error:", error);
      return false;
    }
  },

  /**
   * Update project status
   */
  updateStatus: async (
    projectId: string,
    status: ProjectStatus
  ): Promise<boolean> => {
    try {
      const { error } = await supabase
        .from("projects")
        .update({ status })
        .eq("id", projectId);

      if (error) {
        toast.error("Failed to update project status");
        return false;
      }

      return true;
    } catch (error) {
      console.error("Update project status error:", error);
      return false;
    }
  },
};
