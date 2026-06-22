import { KnowledgeBaseArticle, SubscriptionPlan } from "@/types";

interface MockProject {
  id: string;
  title: string;
  description: string;
  status: string;
  updatedAt: string;
}

interface MockDocument {
  id: string;
  title: string;
  fileType: string;
  userName: string;
  ocrStatus: string;
  updatedAt: string;
}

export const dashboardStats = [
  { title: "Active Projects", value: "18", subtitle: "Projects in progress", accent: "6 new this week" },
  { title: "AI Sessions", value: "1.4k", subtitle: "Total assistant conversations", accent: "75% engagement" },
  { title: "Documents", value: "264", subtitle: "Files uploaded and indexed", accent: "23 OCR completed" },
  { title: "Usage", value: "92%", subtitle: "Monthly plan utilization", accent: "On track for renewal" },
];

export const featureCards = [
  {
    title: "AI Technical Assistance",
    description: "Answer electrical code questions, provide RGIE/AREI references, and produce professional compliance guidance.",
    href: "/ai-assistant",
    ctaLabel: "Open assistant",
    iconKey: "assistant",
  },
  {
    title: "Document Intelligence",
    description: "Upload PDFs and images, analyze content with OCR, and query scanned installations and certificates.",
    href: "/documents",
    ctaLabel: "Manage documents",
    iconKey: "documents",
  },
  {
    title: "Project Workspace",
    description: "Organize projects, conversations, files, and generated templates within a secure client workspace.",
    href: "/projects",
    ctaLabel: "View projects",
    iconKey: "workspace",
  },
  {
    title: "Subscription Control",
    description: "Review plan usage, invoices, billing cycles, and Stripe-ready upgrade flows in one place.",
    href: "/billing",
    ctaLabel: "Manage billing",
    iconKey: "billing",
  },
];

export const projects: MockProject[] = [
  { id: "proj-01", title: "Factory Safety Upgrade", description: "RGIE compliance review for production line systems.", status: "active", updatedAt: "Today" },
  { id: "proj-02", title: "Residential PV Audit", description: "Site evaluation and protection design for rooftop solar.", status: "paused", updatedAt: "May 16" },
  { id: "proj-03", title: "EV Charger Installation", description: "Demand analysis and earthing plan for charging stations.", status: "active", updatedAt: "May 13" },
];

export const documents: MockDocument[] = [
  { id: "doc-01", title: "Site Plan.pdf", fileType: "PDF", userName: "Julien D.", ocrStatus: "complete", updatedAt: "Apr 18" },
  { id: "doc-02", title: "Cable Schedule.jpg", fileType: "Image", userName: "Anya S.", ocrStatus: "pending", updatedAt: "Apr 20" },
  { id: "doc-03", title: "Regulatory Notes.docx", fileType: "Doc", userName: "Pierre V.", ocrStatus: "complete", updatedAt: "May 12" },
];

export const knowledgeBase: KnowledgeBaseArticle[] = [
  { id: "kb-01", title: "Earthing and Bonding", articleNo: "RGIE 22-07", category: "Safety", summary: "Rules for earth connection and protective conductors.", createdAt: "2025-11-08" },
  { id: "kb-02", title: "Overcurrent Protection", articleNo: "AREI 52-12", category: "Protection", summary: "Circuit breaker sizing and selective coordination guidelines.", createdAt: "2025-10-02" },
];

export const plans: SubscriptionPlan[] = [
  { id: "plan-basic", name: "Professional", priceMonthly: 79, priceYearly: 790, description: "Core AI assistance, document upload, and project workspace.", features: ["5 projects", "100 document uploads", "AI assistant", "Basic reporting"] },
  { id: "plan-growth", name: "Business", priceMonthly: 149, priceYearly: 1490, description: "Advanced templates, OCR workflows, and growth-ready collaboration.", features: ["20 projects", "500 document uploads", "Priority support", "Analytics"] },
  { id: "plan-enterprise", name: "Enterprise", priceMonthly: 299, priceYearly: 2990, description: "Unlimited projects, dedicated onboarding, and admin controls.", features: ["Unlimited projects", "Advanced compliance", "Admin console", "Custom integrations"] },
];
