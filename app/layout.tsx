import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RegPM — Regulatory Project Manager",
  description:
    "AI-powered compliance-to-delivery bridge for Defense and iGaming industries. Translate regulations into Agile requirements and standardize multilingual team collaboration.",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-background font-sans">{children}</body>
    </html>
  );
}
