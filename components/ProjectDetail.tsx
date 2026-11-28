"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Network,
} from "lucide-react";
import { ProjectItem, projects } from "@/data/projects";
import { topographyNodeMap } from "@/data/topography";
import { ProjectSchematic } from "./ProjectSchematic";
import { InlineCodeText } from "./InlineCodeText";

interface ProjectDetailProps {
  project: ProjectItem;
}

const SECTIONS = [
  { id: "problem", code: "01", label: "Problem" },
  { id: "architecture", code: "02", label: "Architecture" },
  { id: "stack", code: "03", label: "Technical stack" },
  { id: "implementation", code: "04", label: "Implementation" },
  { id: "decisions", code: "05", label: "Engineering decisions" },
  { id: "results", code: "06", label: "Results" },
  { id: "limitations", code: "07", label: "Limitations" },
  { id: "future", code: "08", label: "Future work" },
];

export function ProjectDetail({ project }: ProjectDetailProps) {
  const [copied, setCopied] = useState(false);

  const idx = projects.findIndex((p) => p.slug === project.slug);
  const prev = idx > 0 ? projects[idx - 1] : null;
  const next = idx >= 0 && idx < projects.length - 1 ? projects[idx + 1] : null;

  const copySnippet = async () => {
    try {
      await navigator.clipboard.writeText(project.implementation.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="bg-[var(--fa-bg)] py-8 sm:py-12">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Left Documentation Sidebar */}
          <aside className="lg:col-span-3 lg:sticky lg:top-24">
            <div className="rounded-2xl border border-[var(--fa-border)] bg-[var(--fa-surface)] p-4 shadow-[var(--fa-shadow-sm)]">
              <div className="border-b border-[var(--fa-border)] pb-3">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-1.5 text-xs text-[var(--fa-fg2)] hover:text-[var(--fa-fg1)]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>All projects</span>
                </Link>
                <p className="mt-2.5 font-mono-tech text-[10px] uppercase text-[var(--fa-fg3)]">
                  Case Study {project.number} · {project.category}
                </p>
                <h2 className="mt-1 text-lg font-semibold text-[var(--fa-fg1)]">
                  {project.name}
                </h2>
              </div>

              <nav aria-label="Case study sections" className="mt-3 space-y-1">
                {SECTIONS.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-xs text-[var(--fa-fg2)] transition-colors hover:bg-[var(--fa-surface-muted)] hover:text-[var(--fa-fg1)]"
                  >
                    <span className="font-mono-tech text-[10px] text-[var(--fa-fg3)]">
                      {s.code}
                    </span>
                    <span>{s.label}</span>
                  </a>
                ))}
              </nav>

              <div className="mt-4 space-y-2 border-t border-[var(--fa-border)] pt-3">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-[var(--fa-border)] bg-[var(--fa-bg)] px-3 py-2 text-xs font-medium text-[var(--fa-fg1)] hover:border-[var(--fa-border-strong)]"
                >
                  <span>GitHub repository</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                {project.demoLabel && (
                  <div className="rounded-xl border border-[var(--fa-border)] bg-[var(--fa-bg)] px-3 py-2 text-xs text-[var(--fa-fg3)]">
                    {project.demoLabel}
                  </div>
                )}
              </div>
            </div>
          </aside>

          {/* Right Documentation Canvas */}
          <div className="space-y-6 lg:col-span-9">
            {/* Header Card */}
            <header className="rounded-2xl border border-[var(--fa-border)] bg-[var(--fa-surface)] p-6 shadow-[var(--fa-shadow-sm)] sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tech text-xs text-[var(--fa-fg3)]">
                <span>
                  Projects / PRJ-{project.number} · {project.year}
                </span>
                <span className="rounded-full bg-[var(--fa-chip)] px-2.5 py-0.5 text-[10px] text-[var(--fa-fg2)]">
                  {project.status}
                </span>
              </div>

              <h1 className="mt-4 text-3xl font-semibold tracking-tight text-[var(--fa-fg1)] sm:text-4xl">
                {project.name}: {project.subtitle}
              </h1>

              <p className="mt-3 text-base leading-relaxed text-[var(--fa-fg2)]">
                {project.shortDescription}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-1.5">
                {project.topographyIds.map((nodeId) => {
                  const node = topographyNodeMap[nodeId];
                  if (!node) return null;
                  return (
                    <Link
                      key={nodeId}
                      href={`/knowledge?node=${encodeURIComponent(nodeId)}`}
                      className="inline-flex items-center gap-1 rounded-lg border border-[var(--fa-border)] bg-[var(--fa-bg)] px-2.5 py-1 text-xs font-medium text-[var(--fa-fg1)] hover:border-[var(--fa-border-strong)]"
                    >
                      <Network className="h-3 w-3 text-[var(--fa-fg3)]" />
                      <span>{node.name}</span>
                    </Link>
                  );
                })}
              </div>
            </header>

            {/* Specification Sheet */}
            <div className="space-y-10 rounded-2xl border border-[var(--fa-border)] bg-[var(--fa-surface)] p-6 shadow-[var(--fa-shadow-sm)] sm:p-8">
              <section id="problem" className="scroll-mt-24">
                <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--fa-fg3)]">
                  01 · Problem
                </p>
                <h2 className="mt-1 text-2xl font-semibold text-[var(--fa-fg1)]">
                  Problem statement
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[var(--fa-fg2)]">
                  {project.problem}
                </p>
              </section>

              <section id="architecture" className="scroll-mt-24 border-t border-[var(--fa-border)] pt-8">
                <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--fa-fg3)]">
                  02 · Architecture
                </p>
                <h2 className="mt-1 text-2xl font-semibold text-[var(--fa-fg1)]">
                  System architecture
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[var(--fa-fg2)]">
                  <InlineCodeText text={project.architecture.summary} />
                </p>

                <div className="mt-5">
                  <ProjectSchematic
                    type={project.schematicType}
                    variant="case-study"
                  />
                </div>

                <div className="mt-5 divide-y divide-[var(--fa-border)] rounded-xl border border-[var(--fa-border)] bg-[var(--fa-bg)]">
                  {project.architecture.layers.map((layer) => (
                    <div
                      key={layer.name}
                      className="grid grid-cols-1 gap-2 p-4 sm:grid-cols-12 sm:gap-4"
                    >
                      <div className="sm:col-span-4">
                        <p className="font-mono-tech text-xs font-semibold text-[var(--fa-fg1)]">
                          {layer.name}
                        </p>
                        <p className="mt-0.5 font-mono-tech text-[11px] text-[var(--fa-fg3)]">
                          {layer.interfaces}
                        </p>
                      </div>
                      <p className="text-sm leading-relaxed text-[var(--fa-fg2)] sm:col-span-8">
                        <InlineCodeText text={layer.responsibility} />
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section id="stack" className="scroll-mt-24 border-t border-[var(--fa-border)] pt-8">
                <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--fa-fg3)]">
                  03 · Technical Stack
                </p>
                <h2 className="mt-1 text-2xl font-semibold text-[var(--fa-fg1)]">
                  Stack &amp; tooling
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {project.technicalStack.map((group) => (
                    <div
                      key={group.layer}
                      className="rounded-xl border border-[var(--fa-border)] bg-[var(--fa-bg)] p-4"
                    >
                      <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--fa-fg3)]">
                        {group.layer}
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {group.items.map((item) => (
                          <span
                            key={item}
                            className="rounded-md bg-[var(--fa-surface)] px-2 py-0.5 font-mono-tech text-xs text-[var(--fa-fg1)] border border-[var(--fa-border)]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section id="implementation" className="scroll-mt-24 border-t border-[var(--fa-border)] pt-8">
                <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--fa-fg3)]">
                  04 · Implementation
                </p>
                <h2 className="mt-1 text-2xl font-semibold text-[var(--fa-fg1)]">
                  Core mechanism excerpt
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[var(--fa-fg2)]">
                  <InlineCodeText text={project.implementation.summary} />
                </p>

                <div className="mt-4 overflow-hidden rounded-xl border border-[var(--fa-border)] bg-[var(--fa-bg)]">
                  <div className="flex items-center justify-between border-b border-[var(--fa-border)] px-4 py-2.5">
                    <span className="font-mono-tech text-xs text-[var(--fa-fg1)]">
                      {project.implementation.filename}
                    </span>
                    <button
                      type="button"
                      onClick={copySnippet}
                      className="inline-flex items-center gap-1 rounded-lg border border-[var(--fa-border)] bg-[var(--fa-surface)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--fa-fg2)] hover:text-[var(--fa-fg1)]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3 w-3 text-[#111111]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="overflow-x-auto p-4 font-mono-tech text-xs leading-relaxed text-[var(--fa-fg1)]">
                    <code>{project.implementation.code}</code>
                  </pre>
                </div>
              </section>

              <section id="decisions" className="scroll-mt-24 border-t border-[var(--fa-border)] pt-8">
                <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--fa-fg3)]">
                  05 · Engineering Decisions
                </p>
                <h2 className="mt-1 text-2xl font-semibold text-[var(--fa-fg1)]">
                  Tradeoffs &amp; rationale
                </h2>
                <div className="mt-4 space-y-4">
                  {project.engineeringDecisions.map((d, i) => (
                    <div
                      key={i}
                      className="rounded-xl border border-[var(--fa-border)] bg-[var(--fa-bg)] p-5"
                    >
                      <h3 className="text-base font-semibold text-[var(--fa-fg1)]">
                        <InlineCodeText text={d.decision} />
                      </h3>
                      <dl className="mt-3 grid grid-cols-1 gap-4 text-xs sm:grid-cols-3">
                        <div>
                          <dt className="font-mono-tech text-[10px] uppercase text-[var(--fa-fg3)]">
                            Alternatives
                          </dt>
                          <dd className="mt-1 text-[var(--fa-fg2)]">
                            <InlineCodeText text={d.alternatives} />
                          </dd>
                        </div>
                        <div>
                          <dt className="font-mono-tech text-[10px] uppercase text-[var(--fa-fg3)]">
                            Rationale
                          </dt>
                          <dd className="mt-1 text-[var(--fa-fg1)]">
                            <InlineCodeText text={d.rationale} />
                          </dd>
                        </div>
                        <div>
                          <dt className="font-mono-tech text-[10px] uppercase text-[var(--fa-fg3)]">
                            Accepted Tradeoff
                          </dt>
                          <dd className="mt-1 text-[var(--fa-fg2)]">
                            <InlineCodeText text={d.tradeoff} />
                          </dd>
                        </div>
                      </dl>
                    </div>
                  ))}
                </div>
              </section>

              <section id="results" className="scroll-mt-24 border-t border-[var(--fa-border)] pt-8">
                <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--fa-fg3)]">
                  06 · Results
                </p>
                <h2 className="mt-1 text-2xl font-semibold text-[var(--fa-fg1)]">
                  Observed characteristics
                </h2>

                <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-amber-300/60 bg-amber-50 p-3.5 text-xs text-amber-900 dark:border-amber-800/50 dark:bg-amber-950/40 dark:text-amber-200">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{project.results.disclaimer}</span>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {project.results.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl border border-[var(--fa-border)] bg-[var(--fa-bg)] p-4"
                    >
                      <p className="font-mono-tech text-[10px] uppercase text-[var(--fa-fg3)]">
                        {m.label}
                      </p>
                      <p className="mt-2 font-mono-tech text-sm font-semibold text-[var(--fa-fg1)]">
                        {m.value}
                      </p>
                      <p className="mt-1.5 text-xs text-[var(--fa-fg2)]">
                        {m.note}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section id="limitations" className="scroll-mt-24 border-t border-[var(--fa-border)] pt-8">
                <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--fa-fg3)]">
                  07 · Limitations
                </p>
                <h2 className="mt-1 text-2xl font-semibold text-[var(--fa-fg1)]">
                  Current constraints
                </h2>
                <ul className="mt-3 space-y-2">
                  {project.limitations.map((lim, i) => (
                    <li
                      key={i}
                      className="rounded-xl border border-[var(--fa-border)] bg-[var(--fa-bg)] px-4 py-3 text-sm text-[var(--fa-fg2)]"
                    >
                      {lim}
                    </li>
                  ))}
                </ul>
              </section>

              <section id="future" className="scroll-mt-24 border-t border-[var(--fa-border)] pt-8">
                <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--fa-fg3)]">
                  08 · Future Work
                </p>
                <h2 className="mt-1 text-2xl font-semibold text-[var(--fa-fg1)]">
                  Planned extensions
                </h2>
                <ul className="mt-3 space-y-2">
                  {project.futureWork.map((fw, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 rounded-xl border border-[var(--fa-border)] bg-[var(--fa-bg)] px-4 py-3 text-sm text-[var(--fa-fg1)]"
                    >
                      <ArrowRight className="mt-1 h-3.5 w-3.5 shrink-0 text-[var(--fa-fg3)]" />
                      <span>{fw}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Adjacent Case Study Links */}
              <div className="grid grid-cols-1 gap-3 border-t border-[var(--fa-border)] pt-6 sm:grid-cols-2">
                {prev ? (
                  <Link
                    href={`/projects/${prev.slug}`}
                    className="rounded-xl border border-[var(--fa-border)] bg-[var(--fa-bg)] p-4 transition-colors hover:border-[var(--fa-border-strong)]"
                  >
                    <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] uppercase text-[var(--fa-fg3)]">
                      <ArrowLeft className="h-3 w-3" /> Previous
                    </span>
                    <p className="mt-1 text-sm font-semibold text-[var(--fa-fg1)]">
                      {prev.number} · {prev.name}
                    </p>
                  </Link>
                ) : (
                  <div />
                )}

                {next && (
                  <Link
                    href={`/projects/${next.slug}`}
                    className="rounded-xl border border-[var(--fa-border)] bg-[var(--fa-bg)] p-4 sm:text-right transition-colors hover:border-[var(--fa-border-strong)]"
                  >
                    <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] uppercase text-[var(--fa-fg3)]">
                      Next <ArrowRight className="h-3 w-3" />
                    </span>
                    <p className="mt-1 text-sm font-semibold text-[var(--fa-fg1)]">
                      {next.number} · {next.name}
                    </p>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
