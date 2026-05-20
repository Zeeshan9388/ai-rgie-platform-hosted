'use client'

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { useState } from "react"
import { TextField } from "@/components/forms/FormFields"
import { FormWrapper } from "@/components/forms/FormWrapper"
import Link from "next/link"

const resetPasswordSchema = z.object({
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
})

type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>

export function ResetPasswordForm() {
  const [error, setError] = useState<string>("")
  const [success, setSuccess] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  
  const form = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  })

  const onSubmit = async (data: ResetPasswordFormData) => {
    try {
      setIsLoading(true)
      setError("")
      // TODO: Implement reset password API call
      console.log("Reset password attempt:", data)
      await new Promise(resolve => setTimeout(resolve, 1000))
      setSuccess(true)
    } catch (err) {
      setError("Failed to reset password. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  if (success) {
    return (
      <div className="space-y-6 text-center">
        <div className="rounded-lg bg-emerald-500/10 border border-emerald-500/20 p-4 space-y-2">
          <h3 className="font-semibold text-emerald-600 dark:text-emerald-400">Password reset successful</h3>
          <p className="text-sm text-emerald-600/80 dark:text-emerald-400/80">
            Your password has been reset. You can now sign in with your new password.
          </p>
        </div>
        <Link
          href="/login"
          className="inline-block text-emerald-400 hover:text-emerald-300 transition font-semibold"
        >
          Sign in to your account
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold">Create new password</h2>
        <p className="text-slate-400">
          Enter a strong password to secure your account.
        </p>
      </div>

      {error && (
        <div className="rounded-lg bg-red-500/10 border border-red-500/20 p-4 text-sm text-red-600 dark:text-red-400">
          {error}
        </div>
      )}
      
      <FormWrapper
        form={form}
        onSubmit={onSubmit}
        isSubmitting={isLoading}
        submitLabel="Reset password"
      >
        <TextField
          name="password"
          label="New password"
          placeholder="••••••••"
          type="password"
          required
        />
        <TextField
          name="confirmPassword"
          label="Confirm password"
          placeholder="••••••••"
          type="password"
          required
        />
      </FormWrapper>
    </div>
  )
}
