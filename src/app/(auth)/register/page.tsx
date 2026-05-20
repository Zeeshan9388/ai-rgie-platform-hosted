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

export default function RegisterPage() {
  const router = useRouter();
  const setUser = useAuthStore((state) => state.setUser);
  const [isLoading, setIsLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({ resolver: zodResolver(registerSchema) });

  const onSubmit = async (values: RegisterFormValues) => {
    setIsLoading(true);
    const response = await AuthService.signUp({
      fullName: values.fullName,
      company: values.company,
      email: values.email,
      password: values.password,
    });
    setIsLoading(false);

    if (!response) {
      return;
    }

    setUser(response.user, response.token || null);
    router.push("/dashboard");
  };

  return (
    <AuthShell title="Create your account" description="Start using the RGIE AI Platform for technical assistance, documents, and compliance workflows.">
      <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-200">Full name</label>
          <Input placeholder="Jane Doe" {...register("fullName")} />
          {errors.fullName ? <p className="text-xs text-destructive">{errors.fullName.message}</p> : null}
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-200">Company</label>
          <Input placeholder="Volt Studio" {...register("company")} />
          {errors.company ? <p className="text-xs text-destructive">{errors.company.message}</p> : null}
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-200">Email</label>
          <Input type="email" placeholder="you@example.com" {...register("email")} />
          {errors.email ? <p className="text-xs text-destructive">{errors.email.message}</p> : null}
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-200">Password</label>
          <Input type="password" placeholder="Create a password" {...register("password")} />
          {errors.password ? <p className="text-xs text-destructive">{errors.password.message}</p> : null}
        </div>
        <label className="flex items-center gap-3 text-sm text-slate-400">
          <input type="checkbox" className="h-4 w-4 rounded border-slate-600 bg-slate-900 text-emerald-400 focus:ring-emerald-300" {...register("terms")} />
          I agree to the <Link href="/terms" className="text-emerald-300 underline">terms of service</Link>.
        </label>
        {errors.terms ? <p className="text-xs text-destructive">{errors.terms.message}</p> : null}
        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? "Creating account..." : "Create account"}
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-400">
        Already have an account? <Link href="/login" className="text-white underline">Sign in</Link>.
      </p>
    </AuthShell>
  );
}
