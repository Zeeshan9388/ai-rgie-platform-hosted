'use client'

import { PublicShell } from "@/components/layouts/PublicShell"
import { Card } from "@/components/ui/card"

export default function PrivacyPage() {
  return (
    <PublicShell>
      <div className="max-w-4xl mx-auto space-y-8 py-12">
        <div className="space-y-4">
          <h1 className="text-4xl font-bold">Privacy Policy</h1>
          <p className="text-slate-400">Last updated: May 20, 2024</p>
        </div>

        <Card className="p-8 bg-slate-800/30 border-white/10 space-y-6 text-slate-300">
          <section className="space-y-3">
            <h2 className="text-2xl font-semibold text-white">1. Introduction</h2>
            <p>
              RGIE AI Platform ("we", "our", or "us") operates the Platform. This page informs you of our policies regarding the collection, use, and disclosure of personal data when you use our service and the choices you have associated with that data.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-semibold text-white">2. Information Collection and Use</h2>
            <p>We collect several different types of information for various purposes to provide and improve our service:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Personal Data: We may ask for certain personally identifiable information (name, email address, etc.)</li>
              <li>Usage Data: We may collect information about how you access and use our service</li>
              <li>Device Data: We may collect technical information about your device</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-semibold text-white">3. Security of Data</h2>
            <p>
              The security of your data is important to us but remember that no method of transmission over the Internet or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your Personal Data, we cannot guarantee its absolute security.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-semibold text-white">4. Changes to This Privacy Policy</h2>
            <p>
              We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date at the top.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-semibold text-white">5. Contact Us</h2>
            <p>If you have any questions about this Privacy Policy, please contact us at privacy@rgieai.com</p>
          </section>
        </Card>
      </div>
    </PublicShell>
  )
}
