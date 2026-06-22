"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { AuthShell } from "@/components/layouts/AuthShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuthStore } from "@/store/authStore";

const loginSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters."),
});

type LoginFormValues = z.infer<typeof loginSchema>;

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

export default function LoginPage() {
  const router = useRouter();
  const setUser = useAuthStore((state) => state.setUser);
  const [isLoading, setIsLoading] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "shaikhmuhammadzeeshanrashid07@gmail.com",
      password: "shaikhmuhammadzeeshanrashid07",
    },
  });

  const onSubmit = async (values: LoginFormValues) => {
    setIsLoading(true);
    setLoginError(null);

    try {
      const { data: authData, error: authError } =
        await supabase.auth.signInWithPassword({
          email: values.email,
          password: values.password,
        });

      if (authError) {
        setLoginError(authError.message || "Invalid email or password.");
        return;
      }

      if (!authData.user || !authData.session) {
        setLoginError("Invalid email or password.");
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
        const { data: fallbackProfile } = await supabase
          .from("users")
          .select("*")
          .eq("email", authData.user.email)
          .maybeSingle();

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
          setLoginError(createError.message);
          return;
        }

        profile = createdProfile as UserProfile;
      }

      if (!profile) {
        setLoginError("User profile not found.");
        return;
      }

      const token = authData.session.access_token;

      document.cookie = `supabase-auth-token=${token}; path=/; max-age=604800; samesite=lax`;
      localStorage.setItem("supabase-auth-token", token);
      localStorage.setItem("user", JSON.stringify(profile));

      setUser(profile as any, token);

      if (profile.role === "admin") {
        router.push("/admin/analytics");
        return;
      }

      router.push("/dashboard");
    } catch (error) {
      console.error("Login error:", error);
      setLoginError("Login failed.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthShell
      title="Welcome back"
      description="Sign in to continue managing projects, documents, and AI workflows."
    >
      <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
        {loginError && (
          <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-300">
            {loginError}
          </div>
        )}

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-200">
            Email
          </label>
          <Input
            type="email"
            placeholder="you@example.com"
            {...register("email")}
          />
          {errors.email && (
            <p className="text-xs text-destructive">
              {errors.email.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-200">
            Password
          </label>
          <Input
            type="password"
            placeholder="********"
            {...register("password")}
          />
          {errors.password && (
            <p className="text-xs text-destructive">
              {errors.password.message}
            </p>
          )}
        </div>

        <div className="flex items-center justify-between text-sm text-slate-400">
          <label className="inline-flex items-center gap-2">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-slate-600 bg-slate-900 text-emerald-400 focus:ring-emerald-300"
            />
            Remember me
          </label>

          <Link
            href="/forgot-password"
            className="text-emerald-300 hover:text-emerald-100"
          >
            Forgot password?
          </Link>
        </div>

        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? "Signing in..." : "Sign in"}
        </Button>
      </form>

      <p className="text-center text-sm text-slate-400">
        Temporary credentials:
      </p>

      <ul className="mt-2 space-y-2 text-sm text-slate-400">
        <li>
          <strong>Admin:</strong> muhammadzeeshanrashid01@gmail.com / Admin@123456
        </li>
        <li>
          <strong>User:</strong> shaikhmuhammadzeeshanrashid07@gmail.com / shaikhmuhammadzeeshanrashid07
        </li>
      </ul>

      <p className="mt-4 text-center text-sm text-slate-400">
        New to the platform?{" "}
        <Link href="/register" className="text-white underline">
          Create an account
        </Link>
        .
      </p>
    </AuthShell>
  );
}