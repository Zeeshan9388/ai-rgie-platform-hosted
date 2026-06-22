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
      if (
        error.status === 400 &&
        /email.*confirm/i.test(error.message || "")
      ) {
        toast.error("Please confirm your email address before signing in.");
      } else {
        toast.error(error.message || "Invalid login credentials");
      }

      return null;
    }

    if (!data.user) {
      toast.error("Sign in failed");
      return null;
    }

    // GET PROFILE
    let profile = await AuthService.getUserProfile(data.user.id);

    // FALLBACK EMAIL SEARCH
    if (!profile) {
      const { data: fallbackProfile } = await supabase
        .from("users")
        .select("*")
        .eq("email", data.user.email)
        .maybeSingle();

      profile = fallbackProfile;
    }

    if (!profile) {
      toast.error("Failed to load user profile");
      return null;
    }

    const token = data.session?.access_token;

    // SAVE TOKEN
    if (token) {
      document.cookie = `supabase-auth-token=${token}; path=/; max-age=604800; samesite=lax`;

      localStorage.setItem(
        "supabase-auth-token",
        token
      );
    }

    // SAVE USER
    localStorage.setItem(
      "user",
      JSON.stringify(profile)
    );

    toast.success(
      `Welcome back, ${profile.full_name || "User"}!`
    );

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
    const { data, error } = await supabase.auth.signUp({
      email: payload.email,
      password: payload.password,
      options: {
        data: {
          full_name: payload.fullName,
          company: payload.company || null,
        },
      },
    });

    if (error) {
      toast.error(error.message || "Failed to create account");
      return null;
    }

    if (!data.user) {
      toast.error("Failed to create account");
      return null;
    }

    // CREATE USER PROFILE
    const { data: profile, error: profileError } = await supabase
      .from("users")
      .insert({
        id: data.user.id,
        email: payload.email,
        full_name: payload.fullName,
        company: payload.company || null,
        avatar_url: null,
        role:
          payload.email === "muhammadzeeshanrashid01@gmail.com"
            ? "admin"
            : "user",
        plan: "free",
        subscription_status: "inactive",
      })
      .select("*")
      .single();

    if (profileError) {
      toast.error(profileError.message || "Failed to create profile");
      return null;
    }

    // AUTO LOGIN
    const { data: loginData, error: loginError } =
      await supabase.auth.signInWithPassword({
        email: payload.email,
        password: payload.password,
      });

    if (loginError || !loginData.user) {
      toast.error(loginError?.message || "Login after signup failed");
      return null;
    }

    const token = loginData.session?.access_token;

    if (token) {
      document.cookie = `supabase-auth-token=${token}; path=/; max-age=604800; samesite=lax`;

      localStorage.setItem(
        "supabase-auth-token",
        token
      );
    }

    localStorage.setItem(
      "user",
      JSON.stringify(profile)
    );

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
      .maybeSingle();

    if (error) {
      console.error("Failed to fetch user profile:", error);
      toast.error(error.message || "Failed to fetch user profile");
      return null;
    }

    if (!data) {
      toast.error("User profile not found in public.users table");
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