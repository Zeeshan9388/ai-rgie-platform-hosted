'use client'

import { FormEvent, ChangeEvent, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge-enhanced";
import { Upload, Download } from "lucide-react";

interface TemplateDefinition {
  id: string;
  title: string;
  description: string;
  category: string;
}

interface TemplateGeneratorProps {
  template: TemplateDefinition;
}

export default function TemplateGenerator({ template }: TemplateGeneratorProps) {
  const [companyName, setCompanyName] = useState("");
  const [address, setAddress] = useState("");
  const [vatNumber, setVatNumber] = useState("");
  const [logoFile, setLogoFile] = useState<string | null>(null);
  const [signatureFile, setSignatureFile] = useState<string | null>(null);
  const [generated, setGenerated] = useState<string | null>(null);
  const logoInputRef = useRef<HTMLInputElement>(null);
  const signatureInputRef = useRef<HTMLInputElement>(null);

  const handleGenerate = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setGenerated(
      `Template: ${template.title}\n\nCompany name: ${companyName || "[Company name]"}\nAddress: ${address || "[Address]"}\nVAT number: ${vatNumber || "[VAT number]"}\n\nThis draft document is prepared as a compliance-ready ${template.title} for Belgian RGIE/AREI workflows. Add site details, evacuation routes, and technical observations in the project workspace.`
    );
  };

  const handleLogoChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setLogoFile(file.name);
    }
  };

  const handleSignatureChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSignatureFile(file.name);
    }
  };

  const statusBadge = useMemo(() => {
    if (generated) {
      return <Badge className="bg-emerald-500 text-slate-950">Generated</Badge>;
    }
    return <Badge className="bg-slate-800 text-slate-300">Draft</Badge>;
  }, [generated]);

  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-emerald-300">Template builder</p>
            <h2 className="mt-2 text-3xl font-semibold text-white">{template.title}</h2>
            <p className="mt-2 text-sm text-slate-400">{template.description}</p>
          </div>
          <div className="flex items-center gap-3">{statusBadge}</div>
        </div>

        <form onSubmit={handleGenerate} className="mt-8 grid gap-4 lg:grid-cols-[1fr_1fr]">
          <Input value={companyName} onChange={(event) => setCompanyName(event.target.value)} placeholder="Company name" className="bg-slate-950/70 border-white/10" />
          <Input value={vatNumber} onChange={(event) => setVatNumber(event.target.value)} placeholder="VAT number" className="bg-slate-950/70 border-white/10" />
          <Textarea value={address} onChange={(event) => setAddress(event.target.value)} placeholder="Company address" className="bg-slate-950/70 border-white/10 lg:col-span-2" />

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
            <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-4">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm text-slate-300">Logo upload</p>
                <Button onClick={() => logoInputRef.current?.click()} size="sm" className="bg-emerald-500 hover:bg-emerald-600 gap-2">
                  <Upload size={16} />
                  Browse
                </Button>
              </div>
              <p className="mt-3 text-xs text-slate-500">{logoFile || "No logo selected"}</p>
              <input ref={logoInputRef} type="file" className="hidden" accept="image/*" onChange={handleLogoChange} />
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-4">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm text-slate-300">Signature upload</p>
                <Button onClick={() => signatureInputRef.current?.click()} size="sm" className="bg-emerald-500 hover:bg-emerald-600 gap-2">
                  <Upload size={16} />
                  Browse
                </Button>
              </div>
              <p className="mt-3 text-xs text-slate-500">{signatureFile || "No signature selected"}</p>
              <input ref={signatureInputRef} type="file" className="hidden" accept="image/*" onChange={handleSignatureChange} />
            </div>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-3">
            <Button type="submit" className="w-full bg-emerald-500 hover:bg-emerald-600">
              Generate document draft
            </Button>
            {generated && (
              <Button type="button" className="w-full border border-emerald-500 bg-slate-950/60 text-emerald-300 hover:bg-slate-900/80 gap-2">
                <Download size={16} /> Export placeholder PDF
              </Button>
            )}
          </div>
        </form>
      </div>

      {generated && (
        <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Generated output</p>
              <h3 className="mt-2 text-xl font-semibold text-white">Preview</h3>
            </div>
            <Badge className="bg-emerald-500 text-slate-950">Preview ready</Badge>
          </div>
          <div className="mt-6 rounded-3xl border border-white/10 bg-slate-900/70 p-5 text-slate-300 whitespace-pre-line text-sm">
            {generated}
          </div>
        </div>
      )}
    </div>
  )
}
