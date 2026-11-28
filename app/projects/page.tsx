import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { ProjectsIndex } from "@/components/ProjectsIndex";
import { Footer } from "@/components/Footer";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: `Projects — ${profile.name}`,
  description:
    "Engineering case studies across AI/ML evaluation, computer vision, lock-free systems IPC, and data pipelines.",
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-[var(--fa-bg)] text-[var(--fa-fg1)]">
      <Navbar />
      <main>
        <ProjectsIndex />
      </main>
      <Footer />
    </div>
  );
}
