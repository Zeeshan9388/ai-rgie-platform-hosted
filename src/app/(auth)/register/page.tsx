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

const registerSchema = z.object({
  fullName: z.string().min(2, "Enter your full name."),
  company: z.string().min(2, "Enter your company name."),
  email: z.string().email("Enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters."),
  terms: z.boolean().refine((value) => value === true, {
    message: "You must accept the terms.",
  }),
});

type RegisterFormValues = z.infer<typeof registerSchema>;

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

export default function RegisterPage() {
  const router = useRouter();
  const setUser = useAuthStore((state) => state.setUser);
  const [isLoading, setIsLoading] = useState(false);
  const [registerError, setRegisterError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: "",
      company: "",
      email: "",
      password: "",
      terms: false,
    },
  });

  const onSubmit = async (values: RegisterFormValues) => {
    setIsLoading(true);
    setRegisterError(null);

    try {
      const { data: authData, error: authError } =
        await supabase.auth.signUp({
          email: values.email,
          password: values.password,
          options: {
            data: {
              full_name: values.fullName,
              company: values.company,
            },
          },
        });

      if (authError) {
        setRegisterError(authError.message || "Failed to create account.");
        return;
      }

      if (!authData.user) {
        setRegisterError("Failed to create account.");
        return;
      }

      const profilePayload = {
        id: authData.user.id,
        email: values.email,
        full_name: values.fullName,
        company: values.company,
        avatar_url: null,
        role:
          values.email === "muhammadzeeshanrashid01@gmail.com"
            ? "admin"
            : "user",
        plan: "free",
        subscription_status: "inactive",
        updated_at: new Date().toISOString(),
      };

      const { data: profileData, error: profileError } = await supabase
        .from("users")
        .upsert(profilePayload, { onConflict: "id" })
        .select("*")
        .single();

      if (profileError) {
        setRegisterError(profileError.message);
        return;
      }

      const { data: loginData, error: loginError } =
        await supabase.auth.signInWithPassword({
          email: values.email,
          password: values.password,
        });

      if (loginError || !loginData.session) {
        setRegisterError(
          loginError?.message ||
            "Account created. Please sign in manually."
        );
        router.push("/login");
        return;
      }

      const token = loginData.session.access_token;
      const profile = profileData as UserProfile;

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
      console.error("Register error:", error);
      setRegisterError("Failed to create account.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthShell
      title="Create your account"
      description="Start using the RGIE AI Platform for technical assistance, documents, and compliance workflows."
    >
      <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
        {registerError && (
          <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-300">
            {registerError}
          </div>
        )}

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-200">
            Full name
          </label>
          <Input placeholder="Jane Doe" {...register("fullName")} />
          {errors.fullName && (
            <p className="text-xs text-destructive">
              {errors.fullName.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-200">
            Company
          </label>
          <Input placeholder="Volt Studio" {...register("company")} />
          {errors.company && (
            <p className="text-xs text-destructive">
              {errors.company.message}
            </p>
          )}
        </div>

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
            placeholder="Create a password"
            {...register("password")}
          />
          {errors.password && (
            <p className="text-xs text-destructive">
              {errors.password.message}
            </p>
          )}
        </div>

        <label className="flex items-center gap-3 text-sm text-slate-400">
          <input
            type="checkbox"
            className="h-4 w-4 rounded border-slate-600 bg-slate-900 text-emerald-400 focus:ring-emerald-300"
            {...register("terms")}
          />
          I agree to the{" "}
          <Link href="/terms" className="text-emerald-300 underline">
            terms of service
          </Link>
          .
        </label>

        {errors.terms && (
          <p className="text-xs text-destructive">
            {errors.terms.message}
          </p>
        )}

        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? "Creating account..." : "Create account"}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-400">
        Already have an account?{" "}
        <Link href="/login" className="text-white underline">
          Sign in
        </Link>
        .
      </p>
    </AuthShell>
  );
}