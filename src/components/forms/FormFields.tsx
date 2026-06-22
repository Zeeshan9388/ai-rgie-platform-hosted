'use client'

import React from "react"
import { useFormContext } from "react-hook-form"
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "./FormComponents"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Checkbox } from "@/components/ui/checkbox"

interface TextFieldProps {
  name: string
  label: string
  placeholder?: string
  required?: boolean
  type?: string
  disabled?: boolean
}

export function TextField({ name, label, placeholder, required, type = "text", disabled }: TextFieldProps) {
  return (
    <FormField name={name}>
      {({ field, fieldState }) => (
        <FormItem>
          <FormLabel required={required}>{label}</FormLabel>
          <FormControl>
            <Input
              {...field}
              placeholder={placeholder}
              type={type}
              disabled={disabled}
              className={fieldState.error ? "border-red-500" : ""}
            />
          </FormControl>
          {fieldState.error && (
            <FormMessage error={fieldState.error.message} />
          )}
        </FormItem>
      )}
    </FormField>
  )
}

interface TextAreaFieldProps {
  name: string
  label: string
  placeholder?: string
  required?: boolean
  rows?: number
  disabled?: boolean
}

export function TextAreaField({ name, label, placeholder, required, rows = 4, disabled }: TextAreaFieldProps) {
  return (
    <FormField name={name}>
      {({ field, fieldState }) => (
        <FormItem>
          <FormLabel required={required}>{label}</FormLabel>
          <FormControl>
            <Textarea
              {...field}
              placeholder={placeholder}
              rows={rows}
              disabled={disabled}
              className={fieldState.error ? "border-red-500" : ""}
            />
          </FormControl>
          {fieldState.error && (
            <FormMessage error={fieldState.error.message} />
          )}
        </FormItem>
      )}
    </FormField>
  )
}

interface SelectFieldProps {
  name: string
  label: string
  placeholder?: string
  required?: boolean
  options: Array<{ value: string; label: string }>
  disabled?: boolean
}

export function SelectField({ name, label, placeholder, required, options, disabled }: SelectFieldProps) {
  return (
    <FormField name={name}>
      {({ field, fieldState }) => (
        <FormItem>
          <FormLabel required={required}>{label}</FormLabel>
          <FormControl>
            <Select value={field.value} onValueChange={field.onChange} disabled={disabled}>
              <SelectTrigger className={fieldState.error ? "border-red-500" : ""}>
                <SelectValue placeholder={placeholder} />
              </SelectTrigger>
              <SelectContent>
                {options.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormControl>
          {fieldState.error && (
            <FormMessage error={fieldState.error.message} />
          )}
        </FormItem>
      )}
    </FormField>
  )
}

interface SwitchFieldProps {
  name: string
  label: string
  description?: string
  disabled?: boolean
}

export function SwitchField({ name, label, description, disabled }: SwitchFieldProps) {
  return (
    <FormField name={name}>
      {({ field, fieldState }) => (
        <FormItem className="flex items-center justify-between space-y-0 rounded-lg border p-4">
          <div className="space-y-0.5">
            <FormLabel className="text-base">{label}</FormLabel>
            {description && <p className="text-sm text-muted-foreground">{description}</p>}
          </div>
          <FormControl>
            <Switch
              checked={field.value}
              onCheckedChange={field.onChange}
              disabled={disabled}
            />
          </FormControl>
        </FormItem>
      )}
    </FormField>
  )
}

interface CheckboxFieldProps {
  name: string
  label: React.ReactNode
  disabled?: boolean
}

export function CheckboxField({ name, label, disabled }: CheckboxFieldProps) {
  return (
    <FormField name={name}>
      {({ field, fieldState }) => (
        <FormItem className="flex flex-row items-center space-x-2 space-y-0">
          <FormControl>
            <Checkbox
              checked={field.value}
              onCheckedChange={field.onChange}
              disabled={disabled}
            />
          </FormControl>
          <FormLabel className="font-normal cursor-pointer">{label}</FormLabel>
          {fieldState.error && (
            <FormMessage error={fieldState.error.message} />
          )}
        </FormItem>
      )}
    </FormField>
  )
}
