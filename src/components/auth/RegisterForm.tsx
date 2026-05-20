'use client'

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { useState } from "react"
import { TextField, CheckboxField } from "@/components/forms/FormFields"
import { FormWrapper } from "@/components/forms/FormWrapper"
import Link from "next/link"

const registerSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string(),
  agreeToTerms: z.boolean().refine(val => val === true, {
    message: "You must agree to the terms and conditions",
  }),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
})

type RegisterFormData = z.infer<typeof registerSchema>

export function RegisterForm() {
  const [error, setError] = useState<string>("")
  const [isLoading, setIsLoading] = useState(false)
  
  const form = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
      agreeToTerms: false,
    },
  })

  const onSubmit = async (data: RegisterFormData) => {
    try {
      setIsLoading(true)
      setError("")
      // TODO: Implement registration API call
      console.log("Register attempt:", data)
      await new Promise(resolve => setTimeout(resolve, 1000))
      window.location.href = "/login"
    } catch (err) {
      setError("Registration failed. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      {error && (
        <div className="rounded-lg bg-red-500/10 border border-red-500/20 p-4 text-sm text-red-600 dark:text-red-400">
          {error}
        </div>
      )}
      
      <FormWrapper
        form={form}
        onSubmit={onSubmit}
        isSubmitting={isLoading}
        submitLabel="Create account"
      >
        <TextField
          name="fullName"
          label="Full name"
          placeholder="John Doe"
          required
        />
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
        <TextField
          name="confirmPassword"
          label="Confirm password"
          placeholder="••••••••"
          type="password"
          required
        />
        <CheckboxField
          name="agreeToTerms"
          label={
            <>
              I agree to the{" "}
              <Link href="/terms" className="text-emerald-400 hover:text-emerald-300">
                Terms of Service
              </Link>
              {" "}and{" "}
              <Link href="/privacy" className="text-emerald-400 hover:text-emerald-300">
                Privacy Policy
              </Link>
            </>
          }
        />
      </FormWrapper>

      <p className="text-center text-sm text-slate-400">
        Already have an account?{" "}
        <Link href="/login" className="text-emerald-400 hover:text-emerald-300 transition font-semibold">
          Sign in
        </Link>
      </p>
    </div>
  )
}
