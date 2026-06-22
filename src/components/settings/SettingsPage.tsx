'use client'

import React, { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { TextField, SwitchField } from "@/components/forms/FormFields"
import { useForm } from "react-hook-form"
import { Save, Bell, Shield, Users, AlertCircle } from "lucide-react"
import { useAuthStore } from "@/store/authStore"

interface SettingsFormData {
  fullName: string
  email: string
  company: string
  emailNotifications: boolean
  weeklyDigest: boolean
  projectUpdates: boolean
  documentReminders: boolean
  twoFactorEnabled: boolean
  sessionTimeout: string
}

export function SettingsPage() {
  const { user } = useAuthStore()
  const [savedMessage, setSavedMessage] = useState("")
  const [error, setError] = useState("")

  const profileForm = useForm<SettingsFormData>({
    defaultValues: {
      fullName: user?.full_name || "John Doe",
      email: user?.email || "john@example.com",
      company: user?.company || "Acme Corp",
    },
  })

  const notificationForm = useForm<SettingsFormData>({
    defaultValues: {
      emailNotifications: true,
      weeklyDigest: true,
      projectUpdates: true,
      documentReminders: false,
    },
  })

  const securityForm = useForm<SettingsFormData>({
    defaultValues: {
      twoFactorEnabled: false,
      sessionTimeout: "30",
    },
  })

  // Update form when user changes
  useEffect(() => {
    if (user) {
      profileForm.reset({
        fullName: user.full_name || "User",
        email: user.email || "",
        company: user.company || "",
      })
    }
  }, [user, profileForm])

  const handleProfileSave = async (data: SettingsFormData) => {
    try {
      setError("")
      setSavedMessage("Profile updated successfully!")
      setTimeout(() => setSavedMessage(""), 3000)
      // Here you would call your API to save profile changes
    } catch (err) {
      setError("Failed to save profile settings")
    }
  }

  const handleNotificationSave = async (data: SettingsFormData) => {
    try {
      setError("")
      setSavedMessage("Notification preferences saved!")
      setTimeout(() => setSavedMessage(""), 3000)
      // Here you would call your API to save notification settings
    } catch (err) {
      setError("Failed to save notification settings")
    }
  }

  const handleSecuritySave = async (data: SettingsFormData) => {
    try {
      setError("")
      setSavedMessage("Security settings updated!")
      setTimeout(() => setSavedMessage(""), 3000)
      // Here you would call your API to save security settings
    } catch (err) {
      setError("Failed to save security settings")
    }
  }

  return (
    <div className="grid gap-6 max-w-2xl">
      {/* Header with "Manage Settings" */}
      <div className="mb-4">
        <h2 className="text-xl sm:text-2xl font-bold text-emerald-400">Manage Settings</h2>
        <p className="text-slate-300 text-sm mt-1">Update your account preferences and configuration</p>
      </div>

      {/* Success/Error Messages */}
      {savedMessage && (
        <div className="p-3 sm:p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-sm flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-400 flex-shrink-0"></div>
          <span className="break-words">{savedMessage}</span>
        </div>
      )}

      {error && (
        <div className="p-3 sm:p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-300 text-sm flex items-center gap-2">
          <AlertCircle size={16} className="flex-shrink-0" />
          <span className="break-words">{error}</span>
        </div>
      )}

      {/* Profile Settings */}
      <Card className="p-4 sm:p-6 bg-slate-800/30 border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-6">
          <Users size={20} className="text-emerald-400 flex-shrink-0" />
          <h3 className="text-lg font-semibold text-white">Profile Settings</h3>
        </div>
        <form onSubmit={profileForm.handleSubmit(handleProfileSave)} className="space-y-4">
          <div>
            <label className="text-sm font-medium text-slate-200">Full Name</label>
            <Input
              {...profileForm.register("fullName")}
              className="mt-2 bg-slate-800/50 border-white/10 text-slate-100 placeholder:text-slate-500 text-base"
              placeholder="Your full name"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-200">Email</label>
            <Input
              {...profileForm.register("email")}
              type="email"
              className="mt-2 bg-slate-800/50 border-white/10 text-slate-100 placeholder:text-slate-500 text-base"
              placeholder="your.email@example.com"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-200">Company</label>
            <Input
              {...profileForm.register("company")}
              className="mt-2 bg-slate-800/50 border-white/10 text-slate-100 placeholder:text-slate-500 text-base"
              placeholder="Your company name"
            />
          </div>
          <Button type="submit" className="bg-emerald-500 hover:bg-emerald-600 gap-2 w-full text-slate-950 font-semibold">
            <Save size={16} />
            Save Changes
          </Button>
        </form>
      </Card>

      {/* Notification Settings */}
      <Card className="p-4 sm:p-6 bg-slate-800/30 border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-6">
          <Bell size={20} className="text-emerald-400 flex-shrink-0" />
          <h3 className="text-lg font-semibold text-white">Notifications</h3>
        </div>
        <form onSubmit={notificationForm.handleSubmit(handleNotificationSave)} className="space-y-3">
          <div className="space-y-3">
            <label className="flex items-start gap-3 cursor-pointer p-3 rounded-lg hover:bg-white/5 transition">
              <input
                type="checkbox"
                {...notificationForm.register("emailNotifications")}
                className="w-4 h-4 rounded border-white/20 bg-slate-700 flex-shrink-0 mt-0.5"
              />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-slate-200">Email Notifications</div>
                <div className="text-xs text-slate-400">Receive important updates via email</div>
              </div>
            </label>
            <label className="flex items-start gap-3 cursor-pointer p-3 rounded-lg hover:bg-white/5 transition">
              <input
                type="checkbox"
                {...notificationForm.register("weeklyDigest")}
                className="w-4 h-4 rounded border-white/20 bg-slate-700 flex-shrink-0 mt-0.5"
              />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-slate-200">Weekly Digest</div>
                <div className="text-xs text-slate-400">Get a summary of your account activity</div>
              </div>
            </label>
            <label className="flex items-start gap-3 cursor-pointer p-3 rounded-lg hover:bg-white/5 transition">
              <input
                type="checkbox"
                {...notificationForm.register("projectUpdates")}
                className="w-4 h-4 rounded border-white/20 bg-slate-700 flex-shrink-0 mt-0.5"
              />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-slate-200">Project Updates</div>
                <div className="text-xs text-slate-400">Be notified about project changes</div>
              </div>
            </label>
            <label className="flex items-start gap-3 cursor-pointer p-3 rounded-lg hover:bg-white/5 transition">
              <input
                type="checkbox"
                {...notificationForm.register("documentReminders")}
                className="w-4 h-4 rounded border-white/20 bg-slate-700 flex-shrink-0 mt-0.5"
              />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-slate-200">Document Reminders</div>
                <div className="text-xs text-slate-400">Reminders for pending document processing</div>
              </div>
            </label>
          </div>
          <Button type="submit" className="bg-emerald-500 hover:bg-emerald-600 gap-2 w-full text-slate-950 font-semibold">
            <Save size={16} />
            Save Preferences
          </Button>
        </form>
      </Card>

      {/* Security Settings */}
      <Card className="p-4 sm:p-6 bg-slate-800/30 border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-6">
          <Shield size={20} className="text-emerald-400 flex-shrink-0" />
          <h3 className="text-lg font-semibold text-white">Security</h3>
        </div>
        <form onSubmit={securityForm.handleSubmit(handleSecuritySave)} className="space-y-4">
          <label className="flex items-start gap-3 cursor-pointer p-3 rounded-lg hover:bg-white/5 transition">
            <input
              type="checkbox"
              {...securityForm.register("twoFactorEnabled")}
              className="w-4 h-4 rounded border-white/20 bg-slate-700 flex-shrink-0 mt-0.5"
            />
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-slate-200">Two-Factor Authentication</div>
              <div className="text-xs text-slate-400">Add an extra layer of security to your account</div>
            </div>
          </label>
          <div>
            <label className="text-sm font-medium text-slate-200">Session Timeout (minutes)</label>
            <Input
              type="number"
              {...securityForm.register("sessionTimeout")}
              className="mt-2 bg-slate-800/50 border-white/10 text-slate-100 placeholder:text-slate-500 text-base"
              placeholder="30"
            />
          </div>
          <Button type="submit" className="bg-emerald-500 hover:bg-emerald-600 gap-2 w-full text-slate-950 font-semibold">
            <Save size={16} />
            Update Security
          </Button>
        </form>
      </Card>

      {/* Danger Zone */}
      <Card className="p-4 sm:p-6 bg-red-500/10 border-red-500/30">
        <h3 className="text-lg font-semibold text-red-400 mb-4">Danger Zone</h3>
        <p className="text-sm text-slate-300 mb-4">
          These actions are permanent and cannot be undone.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <Button variant="destructive" className="gap-2 flex-1 text-sm sm:text-base">
            Change Password
          </Button>
          <Button variant="destructive" className="gap-2 flex-1 text-sm sm:text-base">
            Delete Account
          </Button>
        </div>
      </Card>
    </div>
  )
}
