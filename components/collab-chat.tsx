"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Globe,
  Send,
  Loader2,
  User,
  Bot,
  AlertTriangle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MOCK_DATA } from "@/lib/mock-data";
import type { AuditEntry } from "@/hooks/use-audit-log";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  isOriginal?: boolean;
}

interface CollabChatProps {
  onAuditEntry: (entry: Omit<AuditEntry, "id" | "timestamp">) => void;
}

export function CollabChat({ onAuditEntry }: CollabChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (text?: string) => {
    const messageText = text || input;
    if (!messageText.trim() || loading) return;

    setInput("");
    setError("");

    const userMsg: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: messageText,
      timestamp: new Date(),
      isOriginal: true,
    };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: messageText }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Translation failed");
      }

      const botMsg: ChatMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: data.translation,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMsg]);

      onAuditEntry({
        type: "translation",
        sourceContent: messageText,
        outputContent: data.translation,
        metadata: { sourceLanguage: "auto-detected" },
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Translation failed");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const formatTime = (date: Date) =>
    date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="flex flex-col h-[calc(100vh-260px)] min-h-[500px]">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-base">
              <Globe className="h-4 w-4 text-primary" />
              Global Team Collaboration
            </CardTitle>
            <Badge variant="outline" className="text-[10px]">
              Auto-detect &rarr; English
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground">
            Type in any language — AI standardizes to professional English for audit-ready logs
          </p>
        </CardHeader>

        <CardContent className="flex-1 flex flex-col overflow-hidden gap-3">
          {/* Message Area */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto space-y-3 pr-1"
          >
            {messages.length === 0 && (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <div className="w-16 h-16 rounded-2xl bg-surface-elevated flex items-center justify-center mb-4">
                  <Globe className="h-8 w-8 text-muted-foreground" />
                </div>
                <p className="text-sm text-muted-foreground max-w-[300px]">
                  Send a message in any language. RegPM will translate it to professional English for your project log.
                </p>
              </div>
            )}

            <AnimatePresence>
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`flex gap-3 ${
                    msg.role === "assistant" ? "pl-2" : ""
                  }`}
                >
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                      msg.role === "user"
                        ? "bg-primary/20"
                        : "bg-accent/20"
                    }`}
                  >
                    {msg.role === "user" ? (
                      <User className="h-3.5 w-3.5 text-primary" />
                    ) : (
                      <Bot className="h-3.5 w-3.5 text-accent" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-medium text-white">
                        {msg.role === "user" ? "Team Member" : "RegPM"}
                      </span>
                      <span className="text-[10px] text-muted-foreground">
                        {formatTime(msg.timestamp)}
                      </span>
                      {msg.role === "user" && (
                        <Badge variant="outline" className="text-[9px] px-1.5 py-0">
                          Original
                        </Badge>
                      )}
                      {msg.role === "assistant" && (
                        <Badge variant="accent" className="text-[9px] px-1.5 py-0">
                          Standardized EN
                        </Badge>
                      )}
                    </div>
                    <div
                      className={`text-sm rounded-lg px-3 py-2 ${
                        msg.role === "user"
                          ? "bg-surface-elevated text-slate-300"
                          : "bg-accent/5 border border-accent/20 text-white"
                      }`}
                    >
                      {msg.content}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {loading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex gap-3 pl-2"
              >
                <div className="w-7 h-7 rounded-lg bg-accent/20 flex items-center justify-center shrink-0">
                  <Loader2 className="h-3.5 w-3.5 text-accent animate-spin" />
                </div>
                <div className="flex items-center text-xs text-muted-foreground">
                  Translating...
                </div>
              </motion.div>
            )}
          </div>

          {error && (
            <div className="flex items-center gap-2 text-sm text-danger bg-danger/10 border border-danger/20 rounded-lg px-3 py-2">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              {error}
            </div>
          )}

          {/* Quick Fill */}
          <div className="flex flex-wrap gap-1.5">
            <span className="text-[10px] text-muted-foreground uppercase tracking-wider mr-1 self-center">
              Quick fill:
            </span>
            {[MOCK_DATA.chatLatvian, MOCK_DATA.chatFrench, MOCK_DATA.chatSpanish].map(
              (mock) => (
                <Button
                  key={mock.flag}
                  variant="ghost"
                  size="sm"
                  onClick={() => handleSend(mock.text)}
                  disabled={loading}
                  className="text-xs h-7 px-2"
                >
                  <span className="font-mono text-[10px] bg-surface-elevated px-1 rounded mr-1">
                    {mock.flag}
                  </span>
                  {mock.label}
                </Button>
              )
            )}
          </div>

          {/* Input */}
          <div className="flex gap-2">
            <input
              type="text"
              className="flex-1 h-10 rounded-lg bg-background border border-border px-4 text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all"
              placeholder="Type your update in any language..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={loading}
            />
            <Button
              onClick={() => handleSend()}
              disabled={!input.trim() || loading}
              size="icon"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
