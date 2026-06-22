"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { TextField } from "@/components/forms/FormFields";
import { FormWrapper } from "@/components/forms/FormWrapper";
import { useAuthStore } from "@/store/authStore";

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginFormData = z.infer<typeof loginSchema>;

interface UserProfile {
  id: string;
  email: string;
  full_name: string | null;
  company: string | null;
  avatar_url: string | null;
  role: string;
  plan: string;
  subscription_status: string;
  created_at: string;
  updated_at: string;
}

export function LoginForm() {
  const [error, setError] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { setUser } = useAuthStore();

  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginFormData) => {
  try {
    setIsLoading(true);
    setError("");

    const { data: authData, error: authError } =
      await supabase.auth.signInWithPassword({
        email: data.email,
        password: data.password,
      });

    if (authError) {
      setError(authError.message || "Invalid email or password");
      return;
    }

    if (!authData.user || !authData.session) {
      setError("Invalid email or password");
      return;
    }

    let profile: UserProfile | null = null;

    const { data: profileData, error: profileError } = await supabase
      .from("users")
      .select("*")
      .eq("id", authData.user.id)
      .maybeSingle();

    if (profileError) {
      console.error("Profile load error:", profileError.message);
    }

    if (profileData) {
      profile = profileData as UserProfile;
    }

    if (!profile) {
      const { data: fallbackProfile, error: fallbackError } = await supabase
        .from("users")
        .select("*")
        .eq("email", authData.user.email)
        .maybeSingle();

      if (fallbackError) {
        console.error("Fallback profile error:", fallbackError.message);
      }

      if (fallbackProfile) {
        profile = fallbackProfile as UserProfile;
      }
    }

    if (!profile) {
      const { data: createdProfile, error: createError } = await supabase
        .from("users")
        .insert({
          id: authData.user.id,
          email: authData.user.email,
          full_name:
            authData.user.user_metadata?.full_name ||
            authData.user.email?.split("@")[0] ||
            "User",
          company: authData.user.user_metadata?.company || null,
          avatar_url: null,
          role:
            authData.user.email === "muhammadzeeshanrashid01@gmail.com"
              ? "admin"
              : "user",
          plan: "free",
          subscription_status: "inactive",
        })
        .select("*")
        .single();

      if (createError) {
        setError(createError.message);
        return;
      }

      profile = createdProfile as UserProfile;
    }

    if (!profile) {
      setError("User profile not found.");
      return;
    }

  const token = authData.session.access_token;

document.cookie = `supabase-auth-token=${token}; path=/; max-age=604800; samesite=lax`;

localStorage.setItem("supabase-auth-token", token);

localStorage.setItem(
  "user",
  JSON.stringify(profile)
);

setUser(profile as any, token);

    if (profile.role === "admin") {
      router.push("/admin/analytics");
      return;
    }

    router.push("/dashboard");
  } catch (err) {
    setError("An error occurred during login");
    console.error("Login error:", err);
  } finally {
    setIsLoading(false);
  }
};

  return (
    <div className="space-y-6">
      {error && (
        <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-600 dark:text-red-400">
          {error}
        </div>
      )}

      <FormWrapper
        form={form}
        onSubmit={onSubmit}
        isSubmitting={isLoading}
        submitLabel="Sign in"
      >
        <TextField
          name="email"
          label="Email address"
          placeholder="you@example.com"
          type="email"
          required
        />

        <TextField
          name="password"
          label="Password"
          placeholder="••••••••"
          type="password"
          required
        />
      </FormWrapper>

      <div className="space-y-3 text-center text-sm">
        <Link
          href="/forgot-password"
          className="text-emerald-400 transition hover:text-emerald-300"
        >
          Forgot password?
        </Link>

        <p className="text-slate-400">
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            className="font-semibold text-emerald-400 transition hover:text-emerald-300"
          >
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}