"use client";

import { useEffect, useRef, useState } from "react";
import { Send, Bot, User, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { GlassCard } from "@/components/ui/glass-card";
import { useAppStore } from "@/store/use-app-store";
import { cn } from "@/lib/utils";
import type { Borrower } from "@/types";

interface RecoveryChatProps {
  borrower: Borrower;
}

export function RecoveryChat({ borrower }: RecoveryChatProps) {
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { chatMessages, isChatLoading, addChatMessage, setChatLoading } = useAppStore();
  const messages = chatMessages[borrower.id] ?? [];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isChatLoading]);

  const handleSend = async () => {
    if (!input.trim() || isChatLoading) return;

    const userMessage = {
      id: `msg_${Date.now()}`,
      role: "user" as const,
      content: input.trim(),
      timestamp: new Date().toISOString(),
    };

    addChatMessage(borrower.id, userMessage);
    setInput("");
    setChatLoading(true);

    try {
      const history = [...messages, userMessage].map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          borrowerId: borrower.id,
          message: userMessage.content,
          history,
        }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error ?? "Failed to get response");

      addChatMessage(borrower.id, {
        id: `msg_${Date.now()}_ai`,
        role: "assistant",
        content: data.reply,
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      addChatMessage(borrower.id, {
        id: `msg_${Date.now()}_err`,
        role: "assistant",
        content:
          error instanceof Error
            ? `Sorry, I encountered an error: ${error.message}`
            : "Sorry, something went wrong. Please try again.",
        timestamp: new Date().toISOString(),
      });
    } finally {
      setChatLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <GlassCard className="flex h-[520px] flex-col">
      <div className="border-b border-white/10 px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600">
            <Bot className="h-4 w-4 text-white" />
          </div>
          <div>
            <h3 className="font-semibold">AI Recovery Chat</h3>
            <p className="text-xs text-white/40">Memory-aware collections agent</p>
          </div>
        </div>
      </div>

      <ScrollArea className="flex-1 px-5 py-4">
        {messages.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center gap-3 py-12 text-center">
            <Bot className="h-10 w-10 text-white/20" />
            <p className="max-w-xs text-sm text-white/40">
              Start a recovery conversation with {borrower.name.split(" ")[0]}. The AI
              agent will reference past interactions and memories.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={cn(
                  "flex gap-3",
                  msg.role === "user" ? "flex-row-reverse" : "flex-row"
                )}
              >
                <Avatar className="h-8 w-8 shrink-0">
                  <AvatarFallback
                    className={cn(
                      "text-xs",
                      msg.role === "assistant"
                        ? "bg-indigo-500/20 text-indigo-300"
                        : "bg-white/10 text-white/70"
                    )}
                  >
                    {msg.role === "assistant" ? (
                      <Bot className="h-4 w-4" />
                    ) : (
                      <User className="h-4 w-4" />
                    )}
                  </AvatarFallback>
                </Avatar>
                <div
                  className={cn(
                    "max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
                    msg.role === "assistant"
                      ? "rounded-tl-sm bg-white/[0.06] text-white/90"
                      : "rounded-tr-sm bg-indigo-600/30 text-white"
                  )}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {isChatLoading && (
              <div className="flex items-center gap-2 text-sm text-white/40">
                <Loader2 className="h-4 w-4 animate-spin" />
                Agent is thinking...
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </ScrollArea>

      <div className="border-t border-white/10 p-4">
        <div className="flex gap-2">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={`Message ${borrower.name.split(" ")[0]}...`}
            className="min-h-[44px] max-h-24 resize-none border-white/10 bg-white/5 text-white placeholder:text-white/30"
            rows={1}
          />
          <Button
            onClick={handleSend}
            disabled={!input.trim() || isChatLoading}
            className="shrink-0 bg-indigo-600 hover:bg-indigo-500"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </GlassCard>
  );
}
