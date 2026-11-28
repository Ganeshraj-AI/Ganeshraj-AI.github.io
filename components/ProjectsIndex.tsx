"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Cpu, Database, Eye, Mic, Scale, Search, Terminal } from "lucide-react";
import { projects } from "@/data/projects";
import { ProjectSchematic } from "./ProjectSchematic";

const CATEGORIES = [
  "All",
  "AI / Machine Learning",
] as const;

const ASCII_HEADERS: Record<string, string> = {
  voice:
    "~~((16kHz))~~[queue.Queue]-->>--[SILERO VAD]-->>--[ONNX WAKE]-->>--[WHISPER]",
  eligibility:
    "[PROFILE]-->>--[RULE GATE]-->>--[14-DIM 1.0/0.5/0.0]-->>--[LR RANKER]-->>--[TOP-K]",
  retrieval:
    "::+==-::..::==+++**#%@@@%#**+=--::..::==+++**#%@@@%#**+=-::..::=+**#%@@@#",
  vision:
    "++**###%%@@@@@%#*++=--::..::--==++**##%%@@@@@%##*++=--::..::--==++**##%%@@",
  ringbuffer:
    "[00]===|===[01]===|===[02]===|===[03]===|===[04]===|===[05]===|===[06]===",
  pipeline:
    "-->>--==--[INGEST]--==-->>--[PARTITION]--==-->>--[PARQUET]--==-->>--[ASOF]",
};

export function ProjectsIndex() {
  const [query, setQuery] = useState("");
  const [category, setCategory] =
    useState<(typeof CATEGORIES)[number]>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (category !== "All" && p.category !== category) return false;
      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !p.subtitle.toLowerCase().includes(q) &&
        !p.shortDescription.toLowerCase().includes(q) &&
        !p.technologies.some((t) => t.toLowerCase().includes(q))
      ) {
        return false;
      }
      return true;
    });
  }, [category, query]);

  const getIcon = (type: string) => {
    if (type === "voice") return <Mic className="h-4 w-4" />;
    if (type === "eligibility") return <Scale className="h-4 w-4" />;
    if (type === "vision") return <Eye className="h-4 w-4" />;
    if (type === "ringbuffer") return <Cpu className="h-4 w-4" />;
    if (type === "pipeline") return <Database className="h-4 w-4" />;
    return <Terminal className="h-4 w-4" />;
  };

  return (
    <div className="bg-[var(--fa-bg)] py-14 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Centered Header + Search Card */}
        <div className="text-center">
          <h1 className="text-4xl font-semibold tracking-tight text-[var(--fa-fg1)] sm:text-5xl">
            Technical systems you can inspect.
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[var(--fa-fg2)] sm:text-base">
            Detailed technical case studies of systems I&apos;ve built — covering
            problem framing, architecture, engineering trade-offs, implementation
            detail, and honest limitations.
          </p>
        </div>

        {/* Search & Filter Card */}
        <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-[var(--fa-border)] bg-[var(--fa-surface)] p-5 shadow-[var(--fa-shadow-sm)]">
          <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-wider text-[var(--fa-fg3)]">
            <span>Find a project</span>
            <span>{filtered.length} matches</span>
          </div>

          <div className="mt-2.5 flex items-center gap-3 rounded-xl border border-[var(--fa-border)] bg-[var(--fa-bg)] px-3.5 py-2.5">
            <Search className="h-4 w-4 shrink-0 text-[var(--fa-fg3)]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Python, ONNX, Silero VAD, FastAPI, scikit-learn, React..."
              className="w-full bg-transparent text-sm text-[var(--fa-fg1)] placeholder:text-[var(--fa-fg3)] focus:outline-none"
            />
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  category === cat
                    ? "bg-[var(--fa-chip)] text-[var(--fa-fg1)] ring-1 ring-[var(--fa-border-strong)]"
                    : "text-[var(--fa-fg2)] hover:bg-[var(--fa-surface-muted)] hover:text-[var(--fa-fg1)]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filtered.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--fa-border)] bg-[var(--fa-surface)] shadow-[var(--fa-shadow-sm)] transition-transform duration-200 hover:-translate-y-1"
            >
              {/* Subtle ASCII top texture strip */}
              <div className="overflow-hidden border-b border-[var(--fa-border)] bg-[var(--fa-bg)] px-4 py-2 font-mono-tech text-[10px] tracking-widest text-[var(--fa-fg3)] opacity-60 whitespace-nowrap select-none">
                {ASCII_HEADERS[project.schematicType]}
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--fa-border)] bg-[var(--fa-bg)] text-[var(--fa-fg1)]">
                    {getIcon(project.schematicType)}
                  </div>
                  <div className="flex items-center gap-2 font-mono-tech text-[10px]">
                    <span className="rounded-full bg-[var(--fa-chip)] px-2.5 py-0.5 text-[var(--fa-fg2)]">
                      {project.category}
                    </span>
                    <span className="text-[var(--fa-fg3)]">{project.status}</span>
                  </div>
                </div>

                <h2 className="mt-4 text-2xl font-semibold tracking-tight text-[var(--fa-fg1)]">
                  {project.name}
                </h2>
                <p className="mt-0.5 text-sm font-medium text-[var(--fa-fg2)]">
                  {project.subtitle}
                </p>

                <div className="mt-4">
                  <ProjectSchematic type={project.schematicType} variant="card" />
                </div>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-[var(--fa-fg2)]">
                  {project.shortDescription}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-[var(--fa-chip)] px-2 py-0.5 font-mono-tech text-[11px] text-[var(--fa-fg1)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[var(--fa-border)] pt-4 text-xs font-medium text-[var(--fa-fg1)]">
                  <span>Open {project.name} case study</span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--fa-chip)] transition-transform group-hover:translate-x-0.5">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
