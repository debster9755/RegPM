"use client";

import { motion } from "framer-motion";
import {
  Download,
  FileText,
  Globe,
  Clock,
  Activity,
  Shield,
  AlertTriangle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { AuditEntry } from "@/hooks/use-audit-log";

interface AuditTrailProps {
  entries: AuditEntry[];
  totalCount: number;
  regulationCount: number;
  translationCount: number;
  exportAsJson: () => string;
}

export function AuditTrail({
  entries,
  totalCount,
  regulationCount,
  translationCount,
  exportAsJson,
}: AuditTrailProps) {
  const handleExport = () => {
    const json = exportAsJson();
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `regpm-audit-trail-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const formatTime = (date: Date) =>
    date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

  const getRiskBadge = (level?: string) => {
    switch (level) {
      case "CRITICAL":
        return <Badge variant="danger">CRITICAL</Badge>;
      case "HIGH":
        return <Badge variant="danger">HIGH</Badge>;
      case "MEDIUM":
        return <Badge variant="warning">MEDIUM</Badge>;
      case "LOW":
        return <Badge variant="accent">LOW</Badge>;
      default:
        return null;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Metrics */}
      <div className="grid grid-cols-3 gap-4">
        {[
          {
            label: "Total Actions",
            value: totalCount,
            icon: Activity,
            color: "text-primary",
            bg: "bg-primary/10",
          },
          {
            label: "Regulations",
            value: regulationCount,
            icon: Shield,
            color: "text-accent",
            bg: "bg-accent/10",
          },
          {
            label: "Translations",
            value: translationCount,
            icon: Globe,
            color: "text-warning",
            bg: "bg-warning/10",
          },
        ].map((metric, i) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="glow-blue">
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <div className={`w-9 h-9 rounded-lg ${metric.bg} flex items-center justify-center`}>
                    <metric.icon className={`h-4 w-4 ${metric.color}`} />
                  </div>
                  <span className="text-3xl font-bold text-white tabular-nums">
                    {metric.value}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">{metric.label}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Export Button */}
      <div className="flex justify-end">
        <Button
          variant="secondary"
          onClick={handleExport}
          disabled={entries.length === 0}
          className="gap-2"
        >
          <Download className="h-4 w-4" />
          Export Audit Trail (JSON)
        </Button>
      </div>

      {/* Timeline */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <Clock className="h-4 w-4 text-primary" />
            Activity Timeline
          </CardTitle>
        </CardHeader>
        <CardContent>
          {entries.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="w-16 h-16 rounded-2xl bg-surface-elevated flex items-center justify-center mb-4">
                <Activity className="h-8 w-8 text-muted-foreground" />
              </div>
              <p className="text-sm text-muted-foreground max-w-[280px]">
                Your compliance audit trail will appear here as you use the Translator and Collab tools.
              </p>
            </div>
          ) : (
            <div className="space-y-1">
              {entries.map((entry, index) => (
                <motion.div
                  key={entry.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-start gap-3 p-3 rounded-lg hover:bg-surface-elevated/50 transition-colors group"
                >
                  {/* Timeline dot */}
                  <div className="flex flex-col items-center mt-1">
                    <div
                      className={`w-2.5 h-2.5 rounded-full ${
                        entry.type === "regulation"
                          ? "bg-primary"
                          : "bg-accent"
                      }`}
                    />
                    {index < entries.length - 1 && (
                      <div className="w-px h-full bg-border mt-1" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="text-xs font-mono text-muted-foreground">
                        {formatTime(entry.timestamp)}
                      </span>
                      <Badge
                        variant={entry.type === "regulation" ? "default" : "accent"}
                        className="text-[10px]"
                      >
                        {entry.type === "regulation" ? (
                          <><FileText className="h-2.5 w-2.5 mr-1" /> Regulation</>
                        ) : (
                          <><Globe className="h-2.5 w-2.5 mr-1" /> Translation</>
                        )}
                      </Badge>
                      {entry.metadata?.riskLevel &&
                        getRiskBadge(entry.metadata.riskLevel)}
                    </div>
                    <p className="text-sm text-slate-300 truncate">
                      {entry.sourceContent}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Disclaimer */}
      {entries.length > 0 && (
        <div className="flex items-start gap-2 text-[11px] text-muted-foreground bg-warning/5 border border-warning/10 rounded-lg px-3 py-2">
          <AlertTriangle className="h-3.5 w-3.5 text-warning shrink-0 mt-0.5" />
          <span>
            All entries are AI-generated drafts. This audit trail is for demonstration purposes.
            Production use requires human-in-the-loop verification and compliance officer sign-off.
          </span>
        </div>
      )}
    </motion.div>
  );
}
