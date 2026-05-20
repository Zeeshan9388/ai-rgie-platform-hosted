import { supabase } from "@/lib/supabase";
import { UserProfile } from "@/types";
import toast from "react-hot-toast";

export interface SignInPayload {
  email: string;
  password: string;
}

export interface SignUpPayload {
  fullName: string;
  company: string;
  email: string;
  password: string;
}

export const AuthService = {
  signIn: async (payload: SignInPayload) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: payload.email,
        password: payload.password,
      });

      if (error) {
        toast.error(error.message);
        return null;
      }

      if (!data.user) {
        toast.error("Sign in failed");
        return null;
      }

      // Fetch user profile
      const profile = await AuthService.getUserProfile(data.user.id);

      if (!profile) {
        toast.error("Failed to load user profile");
        return null;
      }

      const token = data.session?.access_token;

      if (token) {
        document.cookie = `supabase-auth-token=${token}; path=/; max-age=604800; samesite=lax`;
        localStorage.setItem("supabase-auth-token", token);
      }

      toast.success(`Welcome back, ${profile.full_name || "User"}!`);

      return {
        user: profile,
        token,
      };
    } catch (error) {
      toast.error("Sign in failed");
      console.error("Sign in error:", error);
      return null;
    }
  },

  signUp: async (payload: SignUpPayload) => {
    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: payload.email,
          password: payload.password,
          full_name: payload.fullName,
          company: payload.company || null,
        }),
      });

      if (!response.ok) {
        const errorResponse = await response.json();
        toast.error(errorResponse.error || "Failed to create account");
        return null;
      }

      const result = await response.json();
      if (!result.user) {
        toast.error("Failed to create account");
        return null;
      }

      // Sign in after successful signup
      const { data, error } = await supabase.auth.signInWithPassword({
        email: payload.email,
        password: payload.password,
      });

      if (error || !data.user) {
        toast.error(error?.message || "Sign in after signup failed");
        return null;
      }

      const profile = await AuthService.getUserProfile(data.user.id);
      if (!profile) {
        toast.error("Failed to load user profile");
        return null;
      }

      const token = data.session?.access_token;
      if (token) {
        document.cookie = `supabase-auth-token=${token}; path=/; max-age=604800; samesite=lax`;
        localStorage.setItem("supabase-auth-token", token);
      }

      toast.success("Account created successfully");
      return {
        user: profile,
        token,
      };
    } catch (error) {
      toast.error("Sign up failed");
      console.error("Sign up error:", error);
      return null;
    }
  },

  requestPasswordReset: async (email: string) => {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${typeof window !== "undefined" ? window.location.origin : ""}/reset-password`,
      });

      if (error) {
        toast.error(error.message);
        return { success: false, message: error.message };
      }

      toast.success(`Password reset link sent to ${email}`);

      return {
        success: true,
        message: `Password reset link sent to ${email}`,
      };
    } catch (error) {
      toast.error("Failed to send reset email");
      console.error("Password reset error:", error);
      return { success: false, message: "Failed to send reset email" };
    }
  },

  resetPassword: async (password: string) => {
    try {
      const { error } = await supabase.auth.updateUser({
        password,
      });

      if (error) {
        toast.error(error.message);
        return { success: false, message: error.message };
      }

      toast.success("Password updated successfully");

      return {
        success: true,
        message: "Password updated successfully.",
      };
    } catch (error) {
      toast.error("Failed to reset password");
      console.error("Reset password error:", error);
      return { success: false, message: "Failed to reset password" };
    }
  },

  /**
   * Get user profile from database
   */
  getUserProfile: async (userId: string): Promise<UserProfile | null> => {
    try {
      const { data, error } = await supabase
        .from("users")
        .select("*")
        .eq("id", userId)
        .single();

      if (error) {
        console.error("Failed to fetch user profile:", error);
        return null;
      }

      return data as UserProfile;
    } catch (error) {
      console.error("Get user profile error:", error);
      return null;
    }
  },

  /**
   * Update user profile
   */
  updateUserProfile: async (
    userId: string,
    updates: Partial<UserProfile>
  ): Promise<UserProfile | null> => {
    try {
      const { data, error } = await supabase
        .from("users")
        .update(updates)
        .eq("id", userId)
        .select()
        .single();

      if (error) {
        toast.error("Failed to update profile");
        return null;
      }

      toast.success("Profile updated successfully");
      return data as UserProfile;
    } catch (error) {
      toast.error("Profile update failed");
      console.error("Update profile error:", error);
      return null;
    }
  },

  /**
   * Sign out user
   */
  signOut: async () => {
    try {
      const { error } = await supabase.auth.signOut();

      if (error) {
        toast.error(error.message);
        return { success: false, message: error.message };
      }

      document.cookie = "supabase-auth-token=; path=/; max-age=0; samesite=lax";
      localStorage.removeItem("supabase-auth-token");
      toast.success("Signed out successfully");
      return { success: true, message: "Signed out successfully" };
    } catch (error) {
      toast.error("Sign out failed");
      console.error("Sign out error:", error);
      return { success: false, message: "Sign out failed" };
    }
  },
};