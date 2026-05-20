'use client'

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { TextField } from "@/components/forms/FormFields"
import { FormWrapper } from "@/components/forms/FormWrapper"
import { useAuthStore } from "@/store/authStore"
import { AuthService } from "@/services/api/auth.service"
import Link from "next/link"

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
})

type LoginFormData = z.infer<typeof loginSchema>

export function LoginForm() {
  const [error, setError] = useState<string>("")
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const { setUser } = useAuthStore()
  
  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  })

  const onSubmit = async (data: LoginFormData) => {
    try {
      setIsLoading(true)
      setError("")

      // Sign in with Supabase
      const result = await AuthService.signIn({
        email: data.email,
        password: data.password,
      })

      if (!result) {
        setError("Invalid email or password")
        return
      }

      // Update auth store
      setUser(result.user, result.token)

      // Redirect to dashboard
      router.push("/dashboard")
    } catch (err) {
      setError("An error occurred during login")
      console.error("Login error:", err)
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
          className="text-emerald-400 hover:text-emerald-300 transition"
        >
          Forgot password?
        </Link>
        <p className="text-slate-400">
          Don't have an account?{" "}
          <Link href="/register" className="text-emerald-400 hover:text-emerald-300 transition font-semibold">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  )
}
