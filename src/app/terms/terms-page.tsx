'use client'

import { PublicShell } from "@/components/layouts/PublicShell"
import { Card } from "@/components/ui/card"

export default function TermsPage() {
  return (
    <PublicShell>
      <div className="max-w-4xl mx-auto space-y-8 py-12">
        <div className="space-y-4">
          <h1 className="text-4xl font-bold">Terms of Service</h1>
          <p className="text-slate-400">Last updated: May 20, 2024</p>
        </div>

        <Card className="p-8 bg-slate-800/30 border-white/10 space-y-6 text-slate-300">
          <section className="space-y-3">
            <h2 className="text-2xl font-semibold text-white">1. Agreement to Terms</h2>
            <p>
              By accessing and using the RGIE AI Platform, you accept and agree to be bound by the terms and provision of this agreement.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-semibold text-white">2. Use License</h2>
            <p>
              Permission is granted to temporarily download one copy of the materials (information or software) on RGIE AI Platform for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Modify or copy the materials</li>
              <li>Use the materials for any commercial purpose or for any public display</li>
              <li>Attempt to decompile or reverse engineer any software contained on the Platform</li>
              <li>Remove any copyright or other proprietary notations from the materials</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-semibold text-white">3. Disclaimer</h2>
            <p>
              The materials on RGIE AI Platform's website are provided on an 'as is' basis. RGIE AI Platform makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-semibold text-white">4. Limitations</h2>
            <p>
              In no event shall RGIE AI Platform or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on RGIE AI Platform's website.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-semibold text-white">5. Accuracy of Materials</h2>
            <p>
              The materials appearing on RGIE AI Platform could include technical, typographical, or photographic errors. RGIE AI Platform does not warrant that any of the materials on its website are accurate, complete, or current. RGIE AI Platform may make changes to the materials contained on its website at any time without notice.
            </p>
          </section>
        </Card>
      </div>
    </PublicShell>
  )
}
