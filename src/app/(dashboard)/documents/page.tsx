"use client";

import { useEffect, useState } from "react";
import { DashboardShell } from "@/components/layouts/DashboardShell";
import { SectionHeading } from "@/components/shared/SectionHeading";

interface DocumentItem {
  id: string;
  title: string;
  file_name: string;
  file_type: string;
  ocr_status: string;
  updated_at: string;
}

export default function DocumentsPage() {
  const [documents, setDocuments] = useState<DocumentItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDocuments = async () => {
      const token = localStorage.getItem("supabase-auth-token");
      if (!token) {
        setLoading(false);
        return;
      }

      const response = await fetch("/api/user/documents", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        console.error("Failed to load documents");
        setLoading(false);
        return;
      }

      const data = await response.json();
      setDocuments(data || []);
      setLoading(false);
    };

    fetchDocuments();
  }, []);

  return (
    <DashboardShell>
      <div className="space-y-8">
        <SectionHeading title="Documents" description="Manage uploads, OCR status, and generated files." />
        <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-emerald-300">Upload</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">File intelligence</h2>
            </div>
            <button className="rounded-2xl bg-emerald-400 px-5 py-3 text-sm font-semibold text-slate-950">Upload document</button>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {loading ? (
              <div className="col-span-full rounded-3xl border border-white/10 bg-slate-950/70 p-5 text-slate-400">Loading documents...</div>
            ) : documents.length === 0 ? (
              <div className="col-span-full rounded-3xl border border-white/10 bg-slate-950/70 p-5 text-slate-400">No documents uploaded yet.</div>
            ) : (
              documents.map((doc) => (
                <div key={doc.id} className="rounded-3xl border border-white/10 bg-slate-950/70 p-5">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-semibold text-white">{doc.title}</h3>
                      <p className="mt-2 text-sm text-slate-400">File name: {doc.file_name}</p>
                    </div>
                    <span className="rounded-full bg-slate-800 px-3 py-1 text-xs uppercase tracking-[0.28em] text-slate-300">{doc.file_type}</span>
                  </div>
                  <p className="mt-4 text-sm text-slate-400">OCR status: <span className="font-semibold text-white">{doc.ocr_status}</span></p>
                  <p className="mt-2 text-xs uppercase tracking-[0.24em] text-slate-500">Updated {new Date(doc.updated_at).toLocaleDateString()}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
