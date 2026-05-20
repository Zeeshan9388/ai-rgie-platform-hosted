"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import Link from "next/link";
import { AuthShell } from "@/components/layouts/AuthShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AuthService } from "@/services/auth/auth.service";
import { useAuthStore } from "@/store/authStore";

const loginSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters."),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const setUser = useAuthStore((state) => state.setUser);
  const [isLoading, setIsLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "user@mzrsoftware.com",
      password: "user1234",
    },
  });

  const onSubmit = async (values: LoginFormValues) => {
    setIsLoading(true);

    const response = await AuthService.signIn(values);

    setIsLoading(false);

    if (!response) {
      return;
    }

    setUser(response.user, response.token || null);

    // ADMIN REDIRECT
    if (response.user.role === "admin") {
      router.push("/admin/analytics");
      return;
    }

    // USER REDIRECT
    router.push("/dashboard");
  };

  return (
    <AuthShell title="Welcome back" description="Sign in to continue managing projects, documents, and AI workflows.">
      <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-200">Email</label>
          <Input type="email" placeholder="you@example.com" {...register("email")} />
          {errors.email ? <p className="text-xs text-destructive">{errors.email.message}</p> : null}
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-200">Password</label>
          <Input type="password" placeholder="********" {...register("password")} />
          {errors.password ? <p className="text-xs text-destructive">{errors.password.message}</p> : null}
        </div>
        <div className="flex items-center justify-between text-sm text-slate-400">
          <label className="inline-flex items-center gap-2">
            <input type="checkbox" className="h-4 w-4 rounded border-slate-600 bg-slate-900 text-emerald-400 focus:ring-emerald-300" />
            Remember me
          </label>
          <Link href="/forgot-password" className="text-emerald-300 hover:text-emerald-100">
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
          <strong>Admin:</strong> admin@mzrsoftware.com / admin123
        </li>
        <li>
          <strong>User:</strong> user@mzrsoftware.com / user1234
        </li>
      </ul>
      <p className="mt-4 text-center text-sm text-slate-400">
        New to the platform? <Link href="/register" className="text-white underline">Create an account</Link>.
      </p>
    </AuthShell>
  );
}
