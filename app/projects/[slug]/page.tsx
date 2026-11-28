import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { ProjectDetail } from "@/components/ProjectDetail";
import { Footer } from "@/components/Footer";
import { projectMap, projects } from "@/data/projects";
import { profile } from "@/data/profile";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projectMap[slug];
  if (!project) return { title: `Not Found — ${profile.name}` };
  return {
    title: `${project.name} — Case Study | ${profile.name}`,
    description: project.shortDescription,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projectMap[slug];
  if (!project) notFound();

  return (
    <div className="min-h-screen bg-[var(--fa-bg)] text-[var(--fa-fg1)]">
      <Navbar />
      <main>
        <ProjectDetail project={project} />
      </main>
      <Footer />
    </div>
  );
}
