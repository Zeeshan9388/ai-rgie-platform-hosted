"use client";

import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import { ChatInterface, ConversationSidebar } from "@/components/chat/ChatInterface";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
);

interface ConversationItem {
  id: string;
  user_id: string;
  title: string;
  updated_at: string;
  created_at?: string;
}

interface Message {
  id: string;
  conversation_id?: string;
  user_id?: string | null;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  references?: string[];
  sources?: string[];
}

export default function AIAssistant() {
  const [conversations, setConversations] = useState<ConversationItem[]>([]);
  const [selectedConversationId, setSelectedConversationId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getCurrentUser = async () => {
    const { data, error } = await supabase.auth.getUser();

    if (error || !data.user) {
      setError("Please sign in first.");
      return null;
    }

    return data.user;
  };

  const loadConversations = async () => {
    setLoading(true);
    setError(null);

    const user = await getCurrentUser();
    if (!user) {
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from("conversations")
      .select("*")
      .eq("user_id", user.id)
      .order("updated_at", { ascending: false });

    if (error) {
      console.error("Unable to load conversations:", error.message);
      setError(error.message);
      setLoading(false);
      return;
    }

    setConversations(data || []);

    if (data && data.length > 0) {
      setSelectedConversationId(data[0].id);
    }

    setLoading(false);
  };

  const loadMessages = async (conversationId: string) => {
    setLoading(true);
    setError(null);

    const user = await getCurrentUser();
    if (!user) {
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from("messages")
      .select("*")
      .eq("conversation_id", conversationId)
      .order("created_at", { ascending: true });

    if (error) {
      console.error("Unable to load messages:", error.message);
      setError(error.message);
      setLoading(false);
      return;
    }

    setMessages(
      (data || []).map((message: any) => ({
        id: message.id,
        conversation_id: message.conversation_id,
        user_id: message.user_id,
        role: message.role,
        content: message.content,
        timestamp: message.created_at || message.timestamp || new Date().toISOString(),
        references: message.references || [],
        sources: message.references || [],
      }))
    );

    setLoading(false);
  };

  useEffect(() => {
    loadConversations();
  }, []);

  useEffect(() => {
    if (selectedConversationId) {
      loadMessages(selectedConversationId);
    } else {
      setMessages([]);
    }
  }, [selectedConversationId]);

  const createConversation = async () => {
    setError(null);

    const user = await getCurrentUser();
    if (!user) return null;

    const { data, error } = await supabase
      .from("conversations")
      .insert({
        user_id: user.id,
        title: "New AI conversation",
      })
      .select("*")
      .single();

    if (error) {
      console.error("Unable to create conversation:", error.message);
      setError(error.message);
      return null;
    }

    setConversations((prev) => [data, ...prev]);
    setSelectedConversationId(data.id);
    return data.id as string;
  };

  const handleSendMessage = async (prompt: string) => {
    setError(null);

    let conversationId = selectedConversationId;

    if (!conversationId) {
      conversationId = await createConversation();
      if (!conversationId) throw new Error("Conversation creation failed");
    }

    setSending(true);

    try {
      const user = await getCurrentUser();
      if (!user) throw new Error("Missing user");

      const userMessage = {
        conversation_id: conversationId,
        user_id: user.id,
        role: "user",
        content: prompt,
      };

      const assistantMessage = {
        conversation_id: conversationId,
        user_id: user.id,
        role: "assistant",
        content:
          "AI API is not connected yet. Your message has been saved in Supabase successfully.",
        references: [],
      };

      const { data: insertedMessages, error: messageError } = await supabase
        .from("messages")
        .insert([userMessage, assistantMessage])
        .select("*");

      if (messageError) {
        console.error("Message save error:", messageError.message);
        throw new Error(messageError.message);
      }

      await supabase
        .from("conversations")
        .update({
          updated_at: new Date().toISOString(),
        })
        .eq("id", conversationId)
        .eq("user_id", user.id);

      await loadMessages(conversationId);
      await loadConversations();

      const assistant = insertedMessages?.find((item: any) => item.role === "assistant");

      return {
        content: assistant?.content || assistantMessage.content,
        sources: [],
      };
    } catch (err) {
      console.error(err);
      setError("AI assistant failed to answer your question.");
      throw err;
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[0.35fr_0.65fr] h-auto xl:h-[600px]">
      <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-4 sm:p-6 flex flex-col h-auto xl:h-full">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 pb-4 border-b border-white/10">
          <div className="flex-1 min-w-0">
            <p className="text-xs sm:text-sm uppercase tracking-[0.28em] text-emerald-300">
              Conversations
            </p>
            <h2 className="mt-2 text-lg sm:text-xl font-semibold text-white truncate">AI sessions</h2>
          </div>

          <Button onClick={createConversation} className="bg-emerald-500 hover:bg-emerald-600 flex-shrink-0 whitespace-nowrap">
            New
          </Button>
        </div>

        {loading ? (
          <div className="flex-1 flex items-center justify-center min-h-[200px] xl:min-h-0">
            <div className="text-slate-400 text-center">
              <Spinner size="sm" /> 
              <p className="mt-2 text-sm">Loading conversations...</p>
            </div>
          </div>
        ) : (
          <div className="flex-1 overflow-hidden">
            <ConversationSidebar
              conversations={conversations.map((conversation) => ({
                id: conversation.id,
                title: conversation.title,
                date: new Date(conversation.updated_at).toLocaleDateString("en-US"),
              }))}
              selectedId={selectedConversationId ?? undefined}
              onSelect={setSelectedConversationId}
              onNew={createConversation}
            />
          </div>
        )}
      </div>

      <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-4 sm:p-6 flex flex-col h-auto xl:h-full">
        <div className="pb-4 border-b border-white/10">
          <p className="text-xs sm:text-sm uppercase tracking-[0.28em] text-emerald-300">
            AI assistant
          </p>
          <h2 className="text-lg sm:text-2xl font-semibold text-white mt-2">
            Ask questions, review code, and analyze documents
          </h2>
          <p className="text-xs sm:text-sm leading-6 text-slate-400 mt-2">
            Use the AI assistant to answer RGIE/AREI questions, review uploaded
            documents, and persist responses into your conversation history.
          </p>
        </div>

        {error && (
          <div className="mt-4 rounded-3xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-300">
            {error}
          </div>
        )}

        <div className="h-[560px]">
          <ChatInterface
            messages={messages.length > 0 ? messages : undefined}
            onSendMessage={handleSendMessage}
          />
        </div>
      </div>
    </div>
  );
}