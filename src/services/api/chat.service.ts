import { supabase } from "@/lib/supabase";

interface ConversationSummary {
  id: string;
  title: string;
  lastMessage: string;
  updatedAt: string;
}

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  references: string[];
  createdAt: string;
}

const getCurrentUserId = async (): Promise<string> => {
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) {
    throw error || new Error("Authenticated user not found");
  }
  return data.user.id;
};

export const ChatService = {
  getRecentConversations: async (): Promise<ConversationSummary[]> => {
    try {
      const userId = await getCurrentUserId();
      const { data: conversations, error } = await supabase
        .from("conversations")
        .select("id, title, updated_at")
        .eq("user_id", userId)
        .order("updated_at", { ascending: false })
        .limit(50);

      if (error) throw error;

      return conversations?.map((conv) => ({
        id: conv.id,
        title: conv.title,
        lastMessage: "",
        updatedAt: new Date(conv.updated_at).toLocaleDateString("en-US"),
      })) || [];
    } catch (error) {
      console.error("Failed to fetch conversations:", error);
      return [];
    }
  },

  getMessagesForConversation: async (conversationId: string): Promise<ChatMessage[]> => {
    try {
      const { data: messages, error } = await supabase
        .from("messages")
        .select("id, role, content, references, created_at")
        .eq("conversation_id", conversationId)
        .order("created_at", { ascending: true });

      if (error) throw error;

      return messages?.map((msg) => ({
        id: msg.id,
        role: msg.role,
        content: msg.content,
        references: msg.references || [],
        createdAt: msg.created_at,
      })) || [];
    } catch (error) {
      console.error("Failed to fetch messages:", error);
      return [];
    }
  },

  createConversation: async (title: string): Promise<ConversationSummary | null> => {
    try {
      const userId = await getCurrentUserId();
      const { data: conversation, error } = await supabase
        .from("conversations")
        .insert([{ user_id: userId, title, updated_at: new Date().toISOString() }])
        .select()
        .single();

      if (error) throw error;

      return {
        id: conversation.id,
        title: conversation.title,
        lastMessage: "",
        updatedAt: new Date(conversation.updated_at).toLocaleDateString("en-US"),
      };
    } catch (error) {
      console.error("Failed to create conversation:", error);
      return null;
    }
  },

  addMessage: async (conversationId: string, role: "user" | "assistant", content: string, references?: string[]): Promise<ChatMessage | null> => {
    try {
      const userId = await getCurrentUserId();
      const { data: message, error } = await supabase
        .from("messages")
        .insert([
          {
            conversation_id: conversationId,
            user_id: userId,
            role,
            content,
            references: references || [],
            created_at: new Date().toISOString(),
          },
        ])
        .select()
        .single();

      if (error) throw error;

      return {
        id: message.id,
        role: message.role,
        content: message.content,
        references: message.references || [],
        createdAt: message.created_at,
      };
    } catch (error) {
      console.error("Failed to add message:", error);
      return null;
    }
  },

  deleteConversation: async (conversationId: string): Promise<boolean> => {
    try {
      const { error } = await supabase.from("conversations").delete().eq("id", conversationId);

      if (error) throw error;
      return true;
    } catch (error) {
      console.error("Failed to delete conversation:", error);
      return false;
    }
  },
};
