"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield,
  FileText,
  Globe,
  Activity,
  ChevronRight,
} from "lucide-react";
import { Translator } from "@/components/translator";
import { CollabChat } from "@/components/collab-chat";
import { AuditTrail } from "@/components/audit-trail";
import { useAuditLog } from "@/hooks/use-audit-log";
import { Badge } from "@/components/ui/badge";

type Tab = "translator" | "collab" | "audit";

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>("translator");
  const audit = useAuditLog();

  const tabs: { id: Tab; label: string; icon: React.ElementType; badge?: number }[] = [
    { id: "translator", label: "Translator", icon: FileText },
    { id: "collab", label: "Collab", icon: Globe },
    { id: "audit", label: "Audit Trail", icon: Activity, badge: audit.totalCount },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/20">
                <Shield className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="text-base font-bold text-white tracking-tight">
                  RegPM
                </h1>
                <p className="text-[10px] text-muted-foreground leading-none">
                  Regulatory Project Manager
                </p>
              </div>
            </div>

            {/* Tab Navigation */}
            <nav className="flex items-center bg-surface rounded-xl p-1 border border-border/50">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium transition-all duration-200 ${
                    activeTab === tab.id
                      ? "text-white"
                      : "text-muted-foreground hover:text-white"
                  }`}
                >
                  {activeTab === tab.id && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-surface-elevated border border-border rounded-lg"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                    />
                  )}
                  <span className="relative flex items-center gap-1.5">
                    <tab.icon className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">{tab.label}</span>
                    {tab.badge !== undefined && tab.badge > 0 && (
                      <span className="ml-0.5 min-w-[18px] h-[18px] flex items-center justify-center rounded-full bg-primary/20 text-primary text-[10px] font-bold px-1">
                        {tab.badge}
                      </span>
                    )}
                  </span>
                </button>
              ))}
            </nav>

            {/* Status Indicator */}
            <div className="hidden md:flex items-center gap-2">
              <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                AI Online
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Banner - Only on Translator tab with no output yet */}
      {activeTab === "translator" && (
        <div className="border-b border-border/50 bg-gradient-to-b from-primary/[0.03] to-transparent">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
            <div className="flex items-center gap-3 mb-2">
              <Badge variant="outline" className="text-[10px] gap-1">
                <Shield className="h-2.5 w-2.5" />
                Defense
              </Badge>
              <ChevronRight className="h-3 w-3 text-muted-foreground" />
              <Badge variant="outline" className="text-[10px] gap-1">
                <Activity className="h-2.5 w-2.5" />
                iGaming
              </Badge>
              <ChevronRight className="h-3 w-3 text-muted-foreground" />
              <Badge variant="outline" className="text-[10px] gap-1">
                <FileText className="h-2.5 w-2.5" />
                FinTech
              </Badge>
            </div>
            <h2 className="text-xl font-bold text-white mb-1">
              Compliance{" "}
              <span className="text-gradient">to Delivery</span>{" "}
              Bridge
            </h2>
            <p className="text-sm text-muted-foreground max-w-xl">
              Transform dense regulatory text into actionable Agile requirements.
              Powered by AI for ISO 27001, MGA, AML, and GDPR compliance workflows.
            </p>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <AnimatePresence mode="wait">
          {activeTab === "translator" && (
            <motion.div
              key="translator"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Translator onAuditEntry={audit.addEntry} />
            </motion.div>
          )}
          {activeTab === "collab" && (
            <motion.div
              key="collab"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <CollabChat onAuditEntry={audit.addEntry} />
            </motion.div>
          )}
          {activeTab === "audit" && (
            <motion.div
              key="audit"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <AuditTrail
                entries={audit.entries}
                totalCount={audit.totalCount}
                regulationCount={audit.regulationCount}
                translationCount={audit.translationCount}
                exportAsJson={audit.exportAsJson}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between text-[10px] text-muted-foreground">
            <span>RegPM v0.1.0 — Omni-Compliance Edition</span>
            <span>
              Built with Next.js + Claude AI — For demonstration purposes only
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
