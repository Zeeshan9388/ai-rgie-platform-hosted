'use client'

import { PublicShell } from "@/components/layouts/PublicShell"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Phone, MapPin } from "lucide-react"

export default function ContactPage() {
  return (
    <PublicShell>
      <div className="space-y-12 py-12">
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold">Get in touch</h1>
          <p className="text-xl text-slate-400">
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>

        {/* Contact Info and Form */}
        <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-6">
            {[
              {
                icon: <Mail size={24} />,
                label: "Email",
                value: "support@rgieai.com",
                description: "We'll get back to you within 24 hours",
              },
              {
                icon: <Phone size={24} />,
                label: "Phone",
                value: "+1 (555) 123-4567",
                description: "Available 9am-5pm EST, Mon-Fri",
              },
              {
                icon: <MapPin size={24} />,
                label: "Office",
                value: "San Francisco, CA",
                description: "Visit us at our headquarters",
              },
            ].map((item, i) => (
              <Card key={i} className="p-6 bg-slate-800/30 border-white/10">
                <div className="flex gap-4">
                  <div className="text-emerald-400">{item.icon}</div>
                  <div className="space-y-1">
                    <h3 className="font-semibold">{item.label}</h3>
                    <p className="text-slate-300">{item.value}</p>
                    <p className="text-sm text-slate-500">{item.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Contact Form */}
          <Card className="p-6 bg-slate-800/30 border-white/10">
            <form className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Name</label>
                <Input placeholder="Your name" className="bg-slate-900/50 border-white/10" />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Email</label>
                <Input type="email" placeholder="you@example.com" className="bg-slate-900/50 border-white/10" />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Subject</label>
                <Input placeholder="How can we help?" className="bg-slate-900/50 border-white/10" />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Message</label>
                <Textarea placeholder="Tell us more..." rows={4} className="bg-slate-900/50 border-white/10" />
              </div>
              <Button className="w-full bg-emerald-500 hover:bg-emerald-600">Send Message</Button>
            </form>
          </Card>
        </div>
      </div>
    </PublicShell>
  )
}
