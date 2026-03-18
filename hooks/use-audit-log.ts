"use client";

import { useState, useCallback } from "react";

export interface AuditEntry {
  id: string;
  timestamp: Date;
  type: "regulation" | "translation";
  sourceContent: string;
  outputContent: string;
  metadata?: {
    riskLevel?: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
    sourceLanguage?: string;
    regulationType?: string;
  };
}

export function useAuditLog() {
  const [entries, setEntries] = useState<AuditEntry[]>([]);

  const addEntry = useCallback((entry: Omit<AuditEntry, "id" | "timestamp">) => {
    const newEntry: AuditEntry = {
      ...entry,
      id: crypto.randomUUID(),
      timestamp: new Date(),
    };
    setEntries((prev) => [newEntry, ...prev]);
  }, []);

  const exportAsJson = useCallback(() => {
    const data = {
      exportDate: new Date().toISOString(),
      application: "RegPM - Regulatory Project Manager",
      totalEntries: entries.length,
      regulationTranslations: entries.filter((e) => e.type === "regulation").length,
      chatTranslations: entries.filter((e) => e.type === "translation").length,
      entries: entries.map((e) => ({
        ...e,
        timestamp: e.timestamp.toISOString(),
      })),
    };
    return JSON.stringify(data, null, 2);
  }, [entries]);

  const regulationCount = entries.filter((e) => e.type === "regulation").length;
  const translationCount = entries.filter((e) => e.type === "translation").length;

  return {
    entries,
    addEntry,
    exportAsJson,
    totalCount: entries.length,
    regulationCount,
    translationCount,
  };
}
