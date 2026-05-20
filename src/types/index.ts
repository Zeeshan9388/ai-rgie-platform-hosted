export type UserRole = "user" | "admin";
export type PlanType = "free" | "professional" | "business" | "enterprise";
export type SubscriptionStatus = "active" | "canceled" | "past_due" | "unpaid";
export type ProjectStatus = "active" | "paused" | "completed" | "archived";
export type DocumentStatus = "pending" | "processing" | "complete" | "failed";
export type MessageRole = "user" | "assistant" | "system";
export type InvoiceStatus = "draft" | "sent" | "paid" | "failed" | "voided";

export interface UserProfile {
  id: string;
  email: string;
  full_name: string | null;
  company: string | null;
  avatar_url: string | null;
  role: UserRole;
  plan: PlanType;
  subscription_status: SubscriptionStatus;
  created_at: string;
  updated_at: string;
}

export interface Project {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  status: ProjectStatus;
  created_at: string;
  updated_at: string;
}

export interface DocumentItem {
  id: string;
  user_id: string;
  project_id: string | null;
  title: string;
  file_name: string;
  file_path: string;
  file_type: "pdf" | "image" | "word" | "text" | "other";
  file_size: number | null;
  ocr_status: DocumentStatus;
  extracted_text: string | null;
  created_at: string;
  updated_at: string;
}

export interface Conversation {
  id: string;
  user_id: string;
  title: string;
  model: string;
  created_at: string;
  updated_at: string;
}

export interface Message {
  id: string;
  conversation_id: string;
  user_id: string;
  role: MessageRole;
  content: string;
  references: string[];
  tokens_used: number;
  created_at: string;
}

export interface Subscription {
  id: string;
  user_id: string;
  plan: PlanType;
  status: SubscriptionStatus;
  stripe_customer_id: string | null;
  stripe_subscription_id: string | null;
  current_period_start: string | null;
  current_period_end: string | null;
  cancel_at_period_end: boolean;
  created_at: string;
  updated_at: string;
}

export interface Usage {
  id: string;
  user_id: string;
  conversation_tokens: number;
  documents_processed: number;
  images_analyzed: number;
  api_calls: number;
  storage_used: number;
  month_year: string;
  created_at: string;
  updated_at: string;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  priceMonthly: number;
  priceYearly: number;
  description: string;
  features: string[];
}

export interface KnowledgeBaseArticle {
  id: string;
  title: string;
  articleNo: string;
  category: string;
  summary: string;
  createdAt: string;
}

export interface InvoiceItem {
  id: string;
  user_id: string;
  stripe_invoice_id: string | null;
  amount: number;
  currency: string;
  status: InvoiceStatus;
  invoice_date: string;
  due_date: string | null;
  created_at: string;
  updated_at: string;
}

export interface Template {
  id: string;
  name: string;
  description: string | null;
  category: "evacuation" | "electrical" | "compliance" | "general";
  form_schema: Record<string, any>;
  is_public: boolean;
  created_by: string | null;
  created_at: string;
  updated_at: string;
}

export interface GeneratedDocument {
  id: string;
  user_id: string;
  project_id: string | null;
  template_id: string | null;
  title: string;
  file_path: string;
  form_data: Record<string, any>;
  status: "pending" | "generating" | "completed" | "failed";
  created_at: string;
  updated_at: string;
}
