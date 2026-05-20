"use client";

import { useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { AuthShell } from "@/components/layouts/AuthShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AuthService } from "@/services/auth/auth.service";

const resetRequestSchema = z.object({
  email: z.string().email("Enter a valid email"),
});

type ResetRequestFormValues = z.infer<typeof resetRequestSchema>;

export default function ForgotPasswordPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetRequestFormValues>({ resolver: zodResolver(resetRequestSchema) });

  const onSubmit = async (values: ResetRequestFormValues) => {
    setIsLoading(true);
    await AuthService.requestPasswordReset(values.email);
    setIsLoading(false);
    setSuccess(true);
  };

  return (
    <AuthShell title="Forgot password" description="Enter your email and we’ll send a secure reset link.">
      <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-200">Email</label>
          <Input type="email" placeholder="you@example.com" {...register("email")} />
          {errors.email ? <p className="text-xs text-destructive">{errors.email.message}</p> : null}
        </div>
        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? "Sending reset link..." : "Send reset link"}
        </Button>
      </form>
      {success ? <p className="mt-4 text-sm text-emerald-300">A reset link has been sent to your email.</p> : null}
    </AuthShell>
  );
}
