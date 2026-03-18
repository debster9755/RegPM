"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  Zap,
  Copy,
  Check,
  Download,
  Loader2,
  Shield,
  Gamepad2,
  AlertTriangle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MOCK_DATA } from "@/lib/mock-data";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { AuditEntry } from "@/hooks/use-audit-log";

interface TranslatorProps {
  onAuditEntry: (entry: Omit<AuditEntry, "id" | "timestamp">) => void;
}

export function Translator({ onAuditEntry }: TranslatorProps) {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  const wordCount = input.trim() ? input.trim().split(/\s+/).length : 0;

  const handleGenerate = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setError("");
    setOutput("");

    try {
      const response = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: input }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to translate");
      }

      setOutput(data.output);

      // Detect risk level from output
      let riskLevel: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL" = "MEDIUM";
      const lower = data.output.toLowerCase();
      if (lower.includes("critical")) riskLevel = "CRITICAL";
      else if (lower.includes("high")) riskLevel = "HIGH";
      else if (lower.includes("low")) riskLevel = "LOW";

      onAuditEntry({
        type: "regulation",
        sourceContent: input.substring(0, 200) + (input.length > 200 ? "..." : ""),
        outputContent: data.output,
        metadata: { riskLevel },
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExportJson = () => {
    const blob = new Blob(
      [
        JSON.stringify(
          {
            source: "RegPM Regulation-to-Requirement Translator",
            timestamp: new Date().toISOString(),
            input,
            output,
          },
          null,
          2
        ),
      ],
      { type: "application/json" }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `regpm-requirements-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const fillMockData = (text: string) => {
    setInput(text);
    setOutput("");
    setError("");
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
      {/* Input Panel */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Card className="h-full flex flex-col">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-base">
                <FileText className="h-4 w-4 text-primary" />
                Regulatory Input
              </CardTitle>
              <span className="text-xs text-muted-foreground font-mono">
                {wordCount.toLocaleString()} / 5,000 words
              </span>
            </div>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col gap-4">
            <textarea
              className="flex-1 min-h-[280px] w-full rounded-lg bg-background border border-border px-4 py-3 text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 resize-none font-sans transition-all"
              placeholder="Paste your regulatory text here (ISO 27001, MGA mandate, AML regulation...)"
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                setError("");
              }}
            />

            {/* Quick Fill Buttons */}
            <div className="space-y-2">
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                Quick Fill Demo Data
              </p>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => fillMockData(MOCK_DATA.iso27001.text)}
                  className="gap-1.5"
                >
                  <Shield className="h-3 w-3 text-primary" />
                  ISO 27001
                  <Badge variant="default" className="ml-1 text-[10px] px-1.5 py-0">
                    Defense
                  </Badge>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => fillMockData(MOCK_DATA.mgaAml.text)}
                  className="gap-1.5"
                >
                  <Gamepad2 className="h-3 w-3 text-accent" />
                  MGA AML
                  <Badge variant="accent" className="ml-1 text-[10px] px-1.5 py-0">
                    iGaming
                  </Badge>
                </Button>
              </div>
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 text-sm text-danger bg-danger/10 border border-danger/20 rounded-lg px-3 py-2"
              >
                <AlertTriangle className="h-4 w-4 shrink-0" />
                {error}
              </motion.div>
            )}

            <Button
              onClick={handleGenerate}
              disabled={!input.trim() || loading || wordCount > 5000}
              className="w-full"
              size="lg"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Analyzing Compliance Requirements...
                </>
              ) : (
                <>
                  <Zap className="h-4 w-4" />
                  Generate Requirements
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      </motion.div>

      {/* Output Panel */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
      >
        <Card className="h-full flex flex-col">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-base">
                <Zap className="h-4 w-4 text-accent" />
                Generated Requirements
              </CardTitle>
              {output && (
                <div className="flex gap-1.5">
                  <Button variant="ghost" size="sm" onClick={handleCopy}>
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-accent" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </Button>
                  <Button variant="ghost" size="sm" onClick={handleExportJson}>
                    <Download className="h-3.5 w-3.5" />
                  </Button>
                </div>
              )}
            </div>
          </CardHeader>
          <CardContent className="flex-1 overflow-auto">
            <AnimatePresence mode="wait">
              {loading ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-4 pt-4"
                >
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="space-y-2">
                      <div className="h-4 w-32 bg-surface-elevated rounded animate-pulse" />
                      <div className="h-3 w-full bg-surface-elevated rounded animate-pulse" />
                      <div className="h-3 w-3/4 bg-surface-elevated rounded animate-pulse" />
                    </div>
                  ))}
                </motion.div>
              ) : output ? (
                <motion.div
                  key="output"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="markdown-output prose prose-invert max-w-none"
                >
                  <div className="mb-3">
                    <Badge variant="warning" className="text-[10px]">
                      AI-Generated Draft — Requires Human Review
                    </Badge>
                  </div>
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {output}
                  </ReactMarkdown>
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col items-center justify-center h-full min-h-[280px] text-center"
                >
                  <div className="w-16 h-16 rounded-2xl bg-surface-elevated flex items-center justify-center mb-4">
                    <FileText className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <p className="text-sm text-muted-foreground max-w-[250px]">
                    Paste regulatory text and click Generate to create structured Agile requirements
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
