import { supabase } from "@/lib/supabase";

export interface SignInPayload {
  email: string;
  password: string;
}

export interface SignUpPayload {
  fullName: string;
  company?: string;
  email: string;
  password: string;
}

export const AuthService = {
  signIn: async (payload: SignInPayload) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: payload.email,
      password: payload.password,
    });

    if (error) {
      console.error("Sign in error:", error.message);
      return null;
    }

    return data;
  },

  signUp: async (payload: SignUpPayload) => {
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
      console.error("Sign up error:", error.message);
      return null;
    }

    return data;
  },

  requestPasswordReset: async (email: string) => {
    const { data, error } = await supabase.auth.resetPasswordForEmail(
      email,
      {
        redirectTo: `${
          typeof window !== "undefined"
            ? window.location.origin
            : ""
        }/reset-password`,
      }
    );

    if (error) {
      console.error("Reset password email error:", error.message);

      return {
        success: false,
        message: error.message,
      };
    }

    return {
      success: true,
      data,
    };
  },

  resetPassword: async (password: string) => {
    const { data, error } = await supabase.auth.updateUser({
      password,
    });

    if (error) {
      console.error("Reset password error:", error.message);

      return {
        success: false,
        message: error.message,
      };
    }

    return {
      success: true,
      data,
    };
  },

  signOut: async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Sign out error:", error.message);

      return {
        success: false,
        message: error.message,
      };
    }

    localStorage.removeItem("supabase-auth-token");
    localStorage.removeItem("user");

    document.cookie =
      "supabase-auth-token=; path=/; max-age=0; samesite=lax";

    return {
      success: true,
    };
  },
};