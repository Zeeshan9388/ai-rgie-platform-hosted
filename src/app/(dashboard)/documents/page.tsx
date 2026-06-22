"use client";

import { useEffect, useRef, useState } from "react";
import { DashboardShell } from "@/components/layouts/DashboardShell";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/lib/supabase";

interface DocumentItem {
  id: string;
  title: string;
  file_name: string;
  file_type: string;
  file_size?: number;
  file_path?: string;
  file_url?: string;
  ocr_status: string;
  updated_at: string;
  created_at?: string;
  user_id?: string;
}

export default function DocumentsPage() {
  const [documents, setDocuments] = useState<DocumentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [filter, setFilter] = useState("");
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchDocuments = async () => {
    setLoading(true);
    setError(null);

    const { data: sessionData } = await supabase.auth.getSession();
    const userId = sessionData.session?.user?.id;

    if (!userId) {
      setDocuments([]);
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from("documents")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    if (error) {
      setError(error.message);
      setDocuments([]);
      setLoading(false);
      return;
    }

    setDocuments(data || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = Array.from(e.target.files || []);

    if (!files.length) return;

    setUploading(true);
    setError(null);

    try {
      const { data: sessionData } = await supabase.auth.getSession();
      const userId = sessionData.session?.user?.id;

      if (!userId) {
        setError("Please login first.");
        setUploading(false);
        return;
      }

      for (const file of files) {
        const fileExt = file.name.split(".").pop();

        const { data: insertedDoc, error: insertError } = await supabase
          .from("documents")
.insert({
  user_id: userId,
  title: file.name,
  file_name: file.name,
  file_type: fileExt?.toUpperCase() || file.type || "FILE",
  ocr_status: "Pending",
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
})
          .select("*")
          .single();

        if (insertError) {
          setError(insertError.message);
          continue;
        }

        setDocuments((prev) => [insertedDoc, ...prev]);
      }

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch (error: any) {
      setError(error?.message || "Something went wrong during upload.");
    } finally {
      setUploading(false);
    }
  };

  const filteredDocuments = documents.filter((doc) =>
    [
      doc.title || "",
      doc.file_name || "",
      doc.file_type || "",
      doc.ocr_status || "",
    ]
      .join(" ")
      .toLowerCase()
      .includes(filter.toLowerCase())
  );

  return (
    <DashboardShell>
      <div className="space-y-8">
        <SectionHeading
          title="Documents"
          description="Manage uploads, OCR status, and generated files."
        />

        <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-emerald-300">
                Upload
              </p>

              <h2 className="mt-2 text-2xl font-semibold text-white">
                File intelligence
              </h2>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Input
                value={filter}
                onChange={(event) => setFilter(event.target.value)}
                placeholder="Search files, OCR status, or type..."
                className="border-white/10 bg-slate-950/70"
              />

              <Button
                onClick={handleUploadClick}
                disabled={uploading}
                className="bg-emerald-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-500"
              >
                {uploading ? "Saving..." : "Add document"}
              </Button>
            </div>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            multiple
            onChange={handleFileChange}
            className="hidden"
            accept=".pdf,.jpg,.jpeg,.png,.doc,.docx,.txt"
            disabled={uploading}
          />

          {error && (
            <div className="mt-4 rounded-2xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-300">
              {error}
            </div>
          )}

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {loading ? (
              <div className="col-span-full flex items-center gap-3 rounded-3xl border border-white/10 bg-slate-950/70 p-5 text-slate-400">
                <Spinner size="sm" />
                Loading documents...
              </div>
            ) : filteredDocuments.length === 0 ? (
              <div className="col-span-full rounded-3xl border border-white/10 bg-slate-950/70 p-5 text-slate-400">
                No documents found.
              </div>
            ) : (
              filteredDocuments.map((doc) => (
                <div
                  key={doc.id}
                  className="rounded-3xl border border-white/10 bg-slate-950/70 p-5 transition hover:bg-slate-950/90"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-semibold text-white">
                        {doc.title || doc.file_name || "Untitled Document"}
                      </h3>

                      <p className="mt-2 text-sm text-slate-400">
                        File name: {doc.file_name || "N/A"}
                      </p>
                    </div>

                    <span className="rounded-full bg-slate-800 px-3 py-1 text-xs uppercase tracking-[0.28em] text-slate-300">
                      {doc.file_type || "FILE"}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                      {doc.ocr_status || "Pending"}
                    </span>

                    <span className="text-xs uppercase tracking-[0.24em] text-slate-500">
                      Updated{" "}
                      {doc.updated_at
                        ? new Date(doc.updated_at).toLocaleDateString("en-US")
                        : "N/A"}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}