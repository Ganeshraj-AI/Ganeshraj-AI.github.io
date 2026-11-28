import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { KnowledgeTopography } from "@/components/KnowledgeTopography";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: `Knowledge Map — ${profile.name}`,
  description:
    "Interactive knowledge graph connecting AI Systems, Computer Systems, Inference Engineering, Programming, Mathematical Foundations, and Infrastructure.",
};

export default function KnowledgePage() {
  return (
    <div className="flex h-[100dvh] flex-col overflow-hidden bg-[var(--fa-bg)] text-[var(--fa-fg1)]">
      <Navbar />
      <main className="relative flex-1 overflow-hidden">
        <KnowledgeTopography />
      </main>
    </div>
  );
}
