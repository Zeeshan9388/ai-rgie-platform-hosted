'use client'

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { useState } from "react"
import { TextField } from "@/components/forms/FormFields"
import { FormWrapper } from "@/components/forms/FormWrapper"
import Link from "next/link"

const forgotPasswordSchema = z.object({
  email: z.string().email("Invalid email address"),
})

type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>

export function ForgotPasswordForm() {
  const [error, setError] = useState<string>("")
  const [success, setSuccess] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  
  const form = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  })

  const onSubmit = async (data: ForgotPasswordFormData) => {
    try {
      setIsLoading(true)
      setError("")
      // TODO: Implement forgot password API call
      console.log("Forgot password attempt:", data)
      await new Promise(resolve => setTimeout(resolve, 1000))
      setSuccess(true)
    } catch (err) {
      setError("Failed to send reset email. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  if (success) {
    return (
      <div className="space-y-6 text-center">
        <div className="rounded-lg bg-emerald-500/10 border border-emerald-500/20 p-4 space-y-2">
          <h3 className="font-semibold text-emerald-600 dark:text-emerald-400">Check your email</h3>
          <p className="text-sm text-emerald-600/80 dark:text-emerald-400/80">
            We've sent a password reset link to your email address. Click the link to continue.
          </p>
        </div>
        <Link
          href="/login"
          className="inline-block text-emerald-400 hover:text-emerald-300 transition font-semibold"
        >
          Back to sign in
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold">Reset password</h2>
        <p className="text-slate-400">
          Enter your email address and we'll send you a link to reset your password.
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
        submitLabel="Send reset link"
      >
        <TextField
          name="email"
          label="Email address"
          placeholder="you@example.com"
          type="email"
          required
        />
      </FormWrapper>

      <Link
        href="/login"
        className="block text-center text-emerald-400 hover:text-emerald-300 transition"
      >
        Back to sign in
      </Link>
    </div>
  )
}
