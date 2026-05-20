'use client'

import React from "react"
import { FormProvider, SubmitHandler, UseFormReturn } from "react-hook-form"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

interface FormWrapperProps<T extends Record<string, any>> {
  children: React.ReactNode
  form: UseFormReturn<T>
  onSubmit: SubmitHandler<T>
  isSubmitting?: boolean
  submitLabel?: string
  cancelLabel?: string
  onCancel?: () => void
  className?: string
  submitButtonClassName?: string
}

export function FormWrapper<T extends Record<string, any>>({
  children,
  form,
  onSubmit,
  isSubmitting = false,
  submitLabel = "Submit",
  cancelLabel = "Cancel",
  onCancel,
  className = "",
  submitButtonClassName = "",
}: FormWrapperProps<T>) {
  return (
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className={`space-y-6 ${className}`}>
        {children}
        <div className="flex gap-3 justify-end">
          {onCancel && (
            <Button type="button" variant="outline" onClick={onCancel} disabled={isSubmitting}>
              {cancelLabel}
            </Button>
          )}
          <Button
            type="submit"
            disabled={isSubmitting}
            className={submitButtonClassName}
          >
            {isSubmitting && <Spinner size="sm" className="mr-2" />}
            {submitLabel}
          </Button>
        </div>
      </form>
    </FormProvider>
  )
}
