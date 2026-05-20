'use client'

import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { TextField, SwitchField } from "@/components/forms/FormFields"
import { useForm } from "react-hook-form"
import { Save, Bell, Shield, Users } from "lucide-react"

export function SettingsPage() {
  const profileForm = useForm({
    defaultValues: {
      fullName: "John Doe",
      email: "john@example.com",
      company: "Acme Corp",
    },
  })

  const notificationForm = useForm({
    defaultValues: {
      emailNotifications: true,
      weeklyDigest: true,
      projectUpdates: true,
      documentReminders: false,
    },
  })

  const securityForm = useForm({
    defaultValues: {
      twoFactorEnabled: false,
      sessionTimeout: "30",
    },
  })

  return (
    <div className="grid gap-6 max-w-2xl">
      {/* Profile Settings */}
      <Card className="p-6 bg-slate-800/30 border-white/10">
        <div className="flex items-center gap-3 mb-6">
          <Users size={20} className="text-emerald-400" />
          <h3 className="text-lg font-semibold">Profile Settings</h3>
        </div>
        <form className="space-y-4">
          <TextField name="fullName" label="Full Name" />
          <TextField name="email" label="Email" type="email" />
          <TextField name="company" label="Company" />
          <Button className="bg-emerald-500 hover:bg-emerald-600 gap-2">
            <Save size={16} />
            Save Changes
          </Button>
        </form>
      </Card>

      {/* Notification Settings */}
      <Card className="p-6 bg-slate-800/30 border-white/10">
        <div className="flex items-center gap-3 mb-6">
          <Bell size={20} className="text-emerald-400" />
          <h3 className="text-lg font-semibold">Notifications</h3>
        </div>
        <form className="space-y-4">
          <SwitchField
            name="emailNotifications"
            label="Email Notifications"
            description="Receive important updates via email"
          />
          <SwitchField
            name="weeklyDigest"
            label="Weekly Digest"
            description="Get a summary of your account activity"
          />
          <SwitchField
            name="projectUpdates"
            label="Project Updates"
            description="Be notified about project changes"
          />
          <SwitchField
            name="documentReminders"
            label="Document Reminders"
            description="Reminders for pending document processing"
          />
          <Button className="bg-emerald-500 hover:bg-emerald-600 gap-2">
            <Save size={16} />
            Save Preferences
          </Button>
        </form>
      </Card>

      {/* Security Settings */}
      <Card className="p-6 bg-slate-800/30 border-white/10">
        <div className="flex items-center gap-3 mb-6">
          <Shield size={20} className="text-emerald-400" />
          <h3 className="text-lg font-semibold">Security</h3>
        </div>
        <div className="space-y-4">
          <SwitchField
            name="twoFactorEnabled"
            label="Two-Factor Authentication"
            description="Add an extra layer of security to your account"
          />
          <div>
            <label className="text-sm font-medium">Session Timeout (minutes)</label>
            <Input type="number" placeholder="30" className="mt-2 bg-slate-800/50 border-white/10" />
          </div>
          <Button className="bg-emerald-500 hover:bg-emerald-600 gap-2">
            <Save size={16} />
            Update Security
          </Button>
        </div>
      </Card>

      {/* Danger Zone */}
      <Card className="p-6 bg-red-500/10 border-red-500/30">
        <h3 className="text-lg font-semibold text-red-400 mb-4">Danger Zone</h3>
        <p className="text-sm text-slate-400 mb-4">
          These actions are permanent and cannot be undone.
        </p>
        <div className="flex gap-3">
          <Button variant="destructive" className="gap-2">
            Change Password
          </Button>
          <Button variant="destructive" className="gap-2">
            Delete Account
          </Button>
        </div>
      </Card>
    </div>
  )
}
