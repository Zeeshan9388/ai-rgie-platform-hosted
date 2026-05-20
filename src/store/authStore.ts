import { create } from "zustand";
import { persist } from "zustand/middleware";
import { UserProfile } from "@/types";
import { supabase } from "@/lib/supabase";

interface AuthState {
  user: UserProfile | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;

  // Actions
  setUser: (user: UserProfile | null, token?: string | null) => void;
  signOut: () => void;
  checkAuth: () => Promise<void>;
  initializeAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isLoading: false,
      isAuthenticated: false,

      setUser: (user, token = null) => {
        set({
          user,
          token,
          isAuthenticated: !!user && !!token,
        });

        if (token) {
          localStorage.setItem("supabase-auth-token", token);
        } else {
          localStorage.removeItem("supabase-auth-token");
        }
      },

      signOut: () => {
        set({
          user: null,
          token: null,
          isAuthenticated: false,
        });
        localStorage.removeItem("supabase-auth-token");
        localStorage.removeItem("user");
      },

      checkAuth: async () => {
        try {
          const {
            data: { user },
          } = await supabase.auth.getUser();

          if (user) {
            // Fetch user profile
            const { data, error } = await supabase
              .from("users")
              .select("*")
              .eq("id", user.id)
              .single();

            if (!error && data) {
              const { data: sessionData } = await supabase.auth.getSession();
              set({
                user: data as UserProfile,
                token: sessionData.session?.access_token || null,
                isAuthenticated: true,
              });
            }
          } else {
            set({
              user: null,
              token: null,
              isAuthenticated: false,
            });
          }
        } catch (error) {
          console.error("Check auth error:", error);
          set({
            user: null,
            token: null,
            isAuthenticated: false,
          });
        }
      },

      initializeAuth: async () => {
        set({ isLoading: true });
        try {
          // Check if token exists in localStorage
          const token = localStorage.getItem("supabase-auth-token");

          if (token) {
            // Verify token is still valid
            const {
              data: { user },
            } = await supabase.auth.getUser();

            if (user) {
              // Fetch user profile
              const { data, error } = await supabase
                .from("users")
                .select("*")
                .eq("id", user.id)
                .single();

              if (!error && data) {
                set({
                  user: data as UserProfile,
                  token,
                  isAuthenticated: true,
                });
              } else {
                // Token invalid, clear storage
                localStorage.removeItem("supabase-auth-token");
                set({
                  user: null,
                  token: null,
                  isAuthenticated: false,
                });
              }
            } else {
              // No user found, clear token
              localStorage.removeItem("supabase-auth-token");
              set({
                user: null,
                token: null,
                isAuthenticated: false,
              });
            }
          }
        } catch (error) {
          console.error("Initialize auth error:", error);
          localStorage.removeItem("supabase-auth-token");
          set({
            user: null,
            token: null,
            isAuthenticated: false,
          });
        } finally {
          set({ isLoading: false });
        }
      },
    }),
    {
      name: "auth-store",
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
