'use client'

import React, { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Send, Plus, Settings } from "lucide-react"
import { Badge } from "@/components/ui/badge-enhanced"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
  sources?: string[]
}

interface ConversationSidebarProps {
  conversations: Array<{ id: string; title: string; date: string }>
  selectedId?: string
  onSelect: (id: string) => void
  onNew: () => void
}

export function ConversationSidebar({ conversations, selectedId, onSelect, onNew }: ConversationSidebarProps) {
  return (
    <div className="flex flex-col h-full border-r border-white/10 bg-slate-900/50">
      <div className="p-4 border-b border-white/10">
        <Button onClick={onNew} className="w-full gap-2 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300">
          <Plus size={18} />
          New conversation
        </Button>
      </div>

      <ScrollArea className="flex-1">
        <div className="space-y-2 p-4">
          {conversations.map((conv) => (
            <button
              key={conv.id}
              onClick={() => onSelect(conv.id)}
              className={`w-full text-left px-3 py-2 rounded-lg transition ${
                selectedId === conv.id
                  ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                  : "text-slate-300 hover:bg-white/5"
              }`}
            >
              <p className="text-sm font-medium truncate">{conv.title}</p>
              <p className="text-xs text-slate-500 mt-1">{conv.date}</p>
            </button>
          ))}
        </div>
      </ScrollArea>

      <div className="p-4 border-t border-white/10">
        <Button variant="ghost" className="w-full gap-2 justify-start text-slate-400 hover:text-white">
          <Settings size={18} />
          Settings
        </Button>
      </div>
    </div>
  )
}

interface ChatInterfaceProps {
  onSendMessage?: (message: string) => Promise<void>
}

export function ChatInterface({ onSendMessage }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Hello! I'm your RGIE/AREI technical assistant. I can help you with electrical code questions, compliance guidance, document analysis, and more. How can I assist you today?",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const handleSend = async () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: `msg-${Date.now()}`,
      role: "user",
      content: input,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    try {
      if (onSendMessage) {
        await onSendMessage(input)
      }

      // Simulate assistant response
      setTimeout(() => {
        const assistantMessage: Message = {
          id: `msg-${Date.now()}-resp`,
          role: "assistant",
          content: "I've received your message. In a production environment, this would be processed by the AI backend.",
          timestamp: new Date(),
          sources: ["RGIE 22-07", "AREI 52-12"],
        }
        setMessages((prev) => [...prev, assistantMessage])
        setIsLoading(false)
      }, 1000)
    } catch (error) {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex flex-col h-full">
      <ScrollArea className="flex-1" ref={scrollRef}>
        <div className="space-y-4 p-6">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-md lg:max-w-2xl px-4 py-3 rounded-lg ${
                  message.role === "user"
                    ? "bg-emerald-500/20 text-emerald-100 rounded-br-none"
                    : "bg-slate-800/50 text-slate-100 rounded-bl-none"
                }`}
              >
                <p className="text-sm leading-6">{message.content}</p>
                {message.sources && message.sources.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1">
                    {message.sources.map((source) => (
                      <Badge key={source} variant="secondary" className="text-xs">
                        {source}
                      </Badge>
                    ))}
                  </div>
                )}
                <p className="text-xs text-slate-400 mt-2">
                  {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </p>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-slate-800/50 px-4 py-3 rounded-lg">
                <Spinner size="sm" />
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      <div className="border-t border-white/10 p-4 bg-slate-900/50">
        <div className="flex gap-2">
          <Input
            placeholder="Ask me anything about electrical code, compliance, documents..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSend()}
            disabled={isLoading}
            className="bg-slate-800/50 border-white/10"
          />
          <Button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            size="icon"
            className="bg-emerald-500 hover:bg-emerald-600"
          >
            <Send size={18} />
          </Button>
        </div>
      </div>
    </div>
  )
}
