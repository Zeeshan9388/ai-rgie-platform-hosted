'use client'

import React, { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Send, Plus, Settings, UploadCloud, Mic, Volume2 } from "lucide-react"
import { Badge } from "@/components/ui/badge-enhanced"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: string | Date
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
  messages?: Message[]
  onSendMessage?: (message: string) => Promise<{ content: string; sources?: string[] } | void>
}

export function ChatInterface({ messages: externalMessages, onSendMessage }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>(
    externalMessages && externalMessages.length > 0
      ? externalMessages
      : [
          {
            id: "1",
            role: "assistant",
            content:
              "Hello! I'm your RGIE/AREI technical assistant. I can help you with electrical code questions, compliance guidance, document analysis, and more. How can I assist you today?",
            timestamp: new Date(),
          },
        ]
  )
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [attachedFiles, setAttachedFiles] = useState<string[]>([])
  const [voiceMode, setVoiceMode] = useState<"off" | "listening">("off")
  const [speechSupported, setSpeechSupported] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const recognitionRef = useRef<any>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (externalMessages && externalMessages.length > 0) {
      setMessages(externalMessages)
    }
  }, [externalMessages])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  useEffect(() => {
    if (typeof window === "undefined") {
      setSpeechSupported(false)
      return
    }

    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition

    if (!SpeechRecognition) {
      setSpeechSupported(false)
      return
    }

    const recognition = new SpeechRecognition()
    recognition.continuous = false
    recognition.interimResults = false
    recognition.lang = "en-US"

    recognition.onresult = (event: any) => {
      const transcript = event.results?.[0]?.[0]?.transcript
      if (transcript) {
        setInput(transcript)
      }
      setVoiceMode("off")
    }

    recognition.onerror = (event: any) => {
      const message = event.error
        ? `Voice transcription failed: ${event.error}`
        : "Voice transcription failed."
      setError(message)
      setVoiceMode("off")
    }

    recognition.onend = () => {
      setVoiceMode("off")
    }

    recognition.onspeechend = () => {
      recognition.stop()
      setVoiceMode("off")
    }

    recognitionRef.current = recognition
    setSpeechSupported(true)

    return () => {
      recognition.stop?.()
      recognitionRef.current = null
    }
  }, [])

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
        const assistantResponse = await onSendMessage(input)
        if (assistantResponse && assistantResponse.content) {
          const assistantMessage: Message = {
            id: `msg-${Date.now()}-resp`,
            role: "assistant",
            content: assistantResponse.content,
            timestamp: new Date(),
            sources: assistantResponse.sources || [],
          }
          setMessages((prev) => [...prev, assistantMessage])
        }
      } else {
        const assistantMessage: Message = {
          id: `msg-${Date.now()}-resp`,
          role: "assistant",
          content:
            "I've received your message. In a production environment, this would be processed by the AI backend.",
          timestamp: new Date(),
          sources: ["RGIE 22-07", "AREI 52-12"],
        }
        setMessages((prev) => [...prev, assistantMessage])
      }
    } catch (error) {
      console.error("Assistant send error:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleFileInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || [])
    setAttachedFiles(files.map((file) => file.name))
  }

  const handleVoiceToggle = () => {
    if (!speechSupported) {
      setError("Voice transcription is not supported in this browser.")
      return
    }

    if (voiceMode === "listening") {
      recognitionRef.current?.stop()
      setVoiceMode("off")
      return
    }

    setError(null)
    setVoiceMode("listening")
    recognitionRef.current?.start()
  }

  return (
    <div className="flex flex-col h-full gap-0">
      <div className="border-b border-white/10 bg-slate-950/80 p-4">
        <div className="flex flex-col gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-emerald-300">Conversation tools</p>
            <h3 className="text-lg font-semibold text-white mt-2">Voice and file placeholders</h3>
            <p className="text-sm text-slate-400 mt-1">Use attachments or voice mode to simulate a polished AI agent workflow.</p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:justify-center sm:items-center">
            <Button
              onClick={() => fileInputRef.current?.click()}
              variant="outline"
              className="gap-2 text-slate-200 border-slate-700 hover:bg-slate-900/80 flex-1 sm:flex-none"
            >
              <UploadCloud size={16} /> Attach file
            </Button>
            <Button
              onClick={handleVoiceToggle}
              variant="outline"
              className="gap-2 text-slate-200 border-slate-700 hover:bg-slate-900/80 flex-1 sm:flex-none"
            >
              <Mic size={16} /> {voiceMode === "listening" ? "Stop voice" : "Voice input"}
            </Button>
            <Button variant="outline" className="gap-2 text-slate-200 border-slate-700 hover:bg-slate-900/80 flex-1 sm:flex-none">
              <Volume2 size={16} /> Text to speech
            </Button>
          </div>
        </div>
      </div>

      <input ref={fileInputRef} type="file" className="hidden" multiple onChange={handleFileInputChange} />

      {attachedFiles.length > 0 && (
        <div className="border-b border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-slate-300">
          Attached files: {attachedFiles.join(", ")}
        </div>
      )}

      <ScrollArea className="flex-1" ref={scrollRef}>
        <div className="space-y-4 p-6">
          {messages.map((message) => (
            <div key={message.id} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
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
                  {new Date(message.timestamp).toLocaleTimeString("en-US", {
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true,
                  })}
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
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:gap-2">
          <Input
            placeholder="Ask me anything about electrical code, compliance, documents..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSend()}
            disabled={isLoading}
            className="bg-slate-800/50 border-white/10 flex-1"
          />
          <Button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            size="icon"
            className="bg-emerald-500 hover:bg-emerald-600 flex-shrink-0 h-10 w-10"
          >
            <Send size={18} />
          </Button>
        </div>
        {error && (
          <div className="mt-3 rounded-xl border border-red-500/20 bg-red-500/10 px-3 py-2 text-sm text-red-200">
            {error}
          </div>
        )}
      </div>
    </div>
  )
}
