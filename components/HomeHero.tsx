"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BookOpen } from "lucide-react";
import { profile } from "@/data/profile";

export function HomeHero() {
  const { hero, marqueeRows } = profile;

  return (
    <section className="relative overflow-hidden bg-[var(--fa-bg)] pt-12 pb-14 sm:pt-20 sm:pb-20">
      {/* Lighter Subtle Engineering Grid & Faint Architectural Lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-paper-grid opacity-35 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_45%,black_30%,transparent_100%)]"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 1400 640"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.28] [mask-image:radial-gradient(ellipse_78%_68%_at_50%_45%,black_25%,transparent_100%)]"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M140 120 H410 L460 170 H940 L990 120 H1260"
          stroke="rgba(24,24,27,0.05)"
          strokeWidth="1"
        />
        <path
          d="M180 510 H440 L490 460 H910 L960 510 H1220"
          stroke="rgba(24,24,27,0.05)"
          strokeWidth="1"
        />
        <circle cx="410" cy="120" r="2" fill="rgba(24,24,27,0.08)" />
        <circle cx="990" cy="120" r="2" fill="rgba(24,24,27,0.08)" />
        <circle cx="440" cy="510" r="2" fill="rgba(24,24,27,0.08)" />
        <circle cx="960" cy="510" r="2" fill="rgba(24,24,27,0.08)" />
      </svg>

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6">
        {/* Ambient Edge Artifacts (Desktop lg+, perimeter floating cards) */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block"
        >
          {/* Top-Left: Profile Photograph Card (~18% larger, prominent) */}
          <div className="absolute left-2 top-0 w-[262px] -rotate-3 rounded-xl border border-[var(--fa-border-strong)]/65 bg-[var(--fa-surface)] p-3 shadow-[0_12px_32px_rgba(24,24,27,0.07)]">
            <div className="relative aspect-[5/4] w-full overflow-hidden rounded-lg bg-[var(--fa-surface-muted)]">
              <Image
                src="/images/ganesh-raj.jpg"
                alt="Ganesh Raj"
                fill
                sizes="262px"
                priority
                className="object-cover object-top"
              />
            </div>
            <div className="mt-2.5 flex items-center gap-2 border-t border-[var(--fa-border)] pt-2 px-0.5">
              <span className="h-1.5 w-1.5 shrink-0 rounded-[1px] bg-orange-500" />
              <p className="font-mono-tech text-[9.5px] font-medium uppercase tracking-[0.12em] text-[var(--fa-fg2)]">
                GANESH RAJ · AI SYSTEMS ENGINEERING
              </p>
            </div>
          </div>

          {/* Lower-Left: AI Systems & Architecture Note Card */}
          <div className="absolute left-4 bottom-2 w-56 rotate-2 rounded-xl border border-[var(--fa-border)] bg-[var(--fa-surface)] p-3.5 shadow-[0_8px_24px_rgba(24,24,27,0.05)] opacity-95">
            <div className="flex items-center justify-between font-mono-tech text-[9px] uppercase tracking-wider text-[var(--fa-fg3)]">
              <span>{hero.artifacts.topLeftNoteCode}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
            </div>
            <p className="mt-1.5 text-xs font-semibold text-[var(--fa-fg1)]">
              {hero.artifacts.topLeftBookTitle}
            </p>

            {/* Miniature Layer-Graph Illustration */}
            <div className="mt-2.5 rounded-lg border border-[var(--fa-border)] bg-[var(--fa-bg)]/70 px-2.5 py-2">
              <svg viewBox="0 0 180 42" className="h-8 w-full" fill="none">
                <path
                  d="M18 12 L64 21 M18 30 L64 21 M64 21 L114 10 M64 21 L114 32 M114 10 L162 21 M114 32 L162 21"
                  stroke="rgba(24,24,27,0.22)"
                  strokeWidth="1.1"
                />
                <circle cx="18" cy="12" r="3" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.2" />
                <circle cx="18" cy="30" r="3" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.2" />
                <circle cx="64" cy="21" r="3.5" fill="#F97316" />
                <circle cx="114" cy="10" r="3" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.2" />
                <circle cx="114" cy="32" r="3" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.2" />
                <circle cx="162" cy="21" r="3.2" fill="#18181B" />
              </svg>
              <div className="mt-1 flex items-center justify-between font-mono-tech text-[8px] uppercase tracking-wider text-[var(--fa-fg3)]">
                <span>INPUT</span>
                <span>COMPUTE</span>
                <span>SYSTEM</span>
              </div>
            </div>
          </div>

          {/* Top-Right: CARD 01 — AI ENGINEERING */}
          <div className="absolute right-3 top-0 w-64 rotate-2 rounded-xl border border-[var(--fa-border)] bg-[var(--fa-surface)] p-4 shadow-[0_8px_24px_rgba(24,24,27,0.05)]">
            <p className="font-mono-tech text-[9.5px] font-medium uppercase tracking-wider text-orange-600">
              AI ENGINEERING
            </p>
            <p className="mt-1 text-sm font-semibold text-[var(--fa-fg1)]">
              From Models to Production
            </p>
            <p className="mt-1.5 text-[11.5px] leading-relaxed text-[var(--fa-fg2)]">
              Building intelligent applications through data pipelines, model
              development, evaluation, inference, APIs, and deployment.
            </p>

            {/* Minimal Pipeline Notebook Diagram */}
            <div className="mt-3 flex items-center justify-between rounded-lg border border-[var(--fa-border)] bg-[var(--fa-bg)]/70 px-2.5 py-2 font-mono-tech text-[8.5px] tracking-wider text-[var(--fa-fg2)]">
              <span className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full border border-[#18181B]" />
                DATA
              </span>
              <span className="text-[var(--fa-fg3)]">→</span>
              <span className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                MODEL
              </span>
              <span className="text-[var(--fa-fg3)]">→</span>
              <span>INF</span>
              <span className="text-[var(--fa-fg3)]">→</span>
              <span className="flex items-center gap-1">
                API
                <span className="h-1.5 w-1.5 rounded-full bg-[#18181B]" />
              </span>
            </div>

            <p className="mt-2.5 font-mono-tech text-[9px] uppercase tracking-wider text-[var(--fa-fg3)]">
              DATA · ML · INFERENCE · DEPLOYMENT
            </p>
          </div>

          {/* Bottom-Right: CARD 02 — SYSTEMS & SOFTWARE */}
          <div className="absolute right-2 bottom-2 w-64 -rotate-2 rounded-xl border border-[var(--fa-border)] bg-[var(--fa-surface)] p-4 shadow-[0_8px_24px_rgba(24,24,27,0.05)]">
            <p className="font-mono-tech text-[9.5px] font-medium uppercase tracking-wider text-orange-600">
              SYSTEMS &amp; SOFTWARE
            </p>
            <p className="mt-1 text-sm font-semibold text-[var(--fa-fg1)]">
              Engineering Reliable AI Systems
            </p>
            <p className="mt-1.5 text-[11.5px] leading-relaxed text-[var(--fa-fg2)]">
              Exploring how software architecture, operating systems,
              distributed systems, databases, and infrastructure work together
              to power intelligent applications.
            </p>

            {/* Minimal Connected Layers Notebook Diagram */}
            <div className="mt-3 space-y-1 rounded-lg border border-[var(--fa-border)] bg-[var(--fa-bg)]/70 p-2 font-mono-tech text-[8.5px] uppercase tracking-wider text-[var(--fa-fg2)]">
              <div className="flex items-center justify-between rounded border border-[var(--fa-border)] bg-[var(--fa-surface)] px-2 py-1">
                <span>APPLICATION</span>
                <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
              </div>
              <div className="mx-auto h-1 w-px bg-[var(--fa-border-strong)]" />
              <div className="flex items-center justify-between rounded border border-[var(--fa-border)] bg-[var(--fa-surface)] px-2 py-1">
                <span>SOFTWARE</span>
                <span className="h-1.5 w-1.5 rounded-full border border-[#18181B]" />
              </div>
              <div className="mx-auto h-1 w-px bg-[var(--fa-border-strong)]" />
              <div className="flex items-center justify-between rounded border border-[var(--fa-border)] bg-[var(--fa-surface)] px-2 py-1">
                <span>INFRASTRUCTURE</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#18181B]" />
              </div>
            </div>

            <p className="mt-2.5 font-mono-tech text-[9px] uppercase tracking-wider text-[var(--fa-fg3)]">
              SOFTWARE · SYSTEMS · INFRASTRUCTURE
            </p>
          </div>
        </div>

        {/* Center Editorial Stack */}
        <div className="relative z-10 mx-auto flex max-w-[540px] flex-col items-center py-12 text-center sm:py-24">
          {/* Eyebrow */}
          <p className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--fa-fg3)]">
            AI SYSTEMS <span className="text-orange-500">·</span> ML ENGINEERING{" "}
            <span className="text-orange-500">·</span> COMPUTER SYSTEMS
          </p>

          {/* Personal Wordmark Centerpiece */}
          <h1 className="mt-5 text-[52px] font-semibold leading-[0.98] tracking-[-0.045em] text-[#18181B] sm:text-[74px] lg:text-[88px]">
            <span>Ganesh </span>
            <span className="font-medium">Raj</span>
            <span className="text-orange-500">.</span>
          </h1>

          {/* Subtle typographic signature rule */}
          <div
            aria-hidden="true"
            className="mt-4 h-[2px] w-9 rounded-full bg-orange-500/85"
          />

          {/* Tagline */}
          <p className="mt-5 text-xl font-medium leading-snug tracking-[-0.025em] text-[#18181B] sm:text-2xl lg:text-[26px]">
            Engineering Intelligent Systems.
          </p>

          {/* Supporting Copy */}
          <div className="mt-4 max-w-[490px] space-y-2.5 text-[15px] leading-[1.68] text-[var(--fa-fg2)] sm:text-[16.5px]">
            <p>
              Exploring the intersection of Artificial Intelligence, Machine
              Learning, Software Engineering, and Computer Systems.
            </p>
            <p className="text-sm text-[var(--fa-fg3)] sm:text-[15px]">
              From developing intelligent models to building the software
              infrastructure that powers them.
            </p>
          </div>

          {/* Centered Dual CTAs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/knowledge"
              className="inline-flex items-center gap-2.5 rounded-xl bg-[#18181B] px-6 py-3.5 text-sm font-medium text-white shadow-[var(--fa-shadow-sm)] transition-transform hover:-translate-y-0.5"
            >
              <span>Explore Knowledge</span>
              <ArrowRight className="h-4 w-4 text-orange-400" />
            </Link>

            <Link
              href="/projects"
              className="inline-flex items-center gap-2.5 rounded-xl border border-[var(--fa-border)] bg-[var(--fa-surface)] px-5 py-3 text-sm font-medium text-[var(--fa-fg2)] shadow-[var(--fa-shadow-sm)] transition-colors hover:border-[var(--fa-border-strong)] hover:text-[#18181B]"
            >
              <BookOpen className="h-3.5 w-3.5 text-orange-600" />
              <span>View Projects</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Subtle Technical Concepts Marquee */}
      <div className="relative mt-10 border-t border-[var(--fa-border)] pt-10">
        <p className="mb-6 text-center font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[var(--fa-fg3)]">
          AREAS OF ENGINEERING &amp; RESEARCH
        </p>

        <div className="space-y-3 overflow-hidden">
          {marqueeRows.map((row, rIdx) => (
            <div key={rIdx} className="relative flex overflow-hidden">
              <div
                className="flex shrink-0 items-center gap-6 pr-6 animate-fa-marquee"
                style={{
                  animationDirection: rIdx === 1 ? "reverse" : "normal",
                }}
              >
                {[...row, ...row].map((item, idx) => (
                  <div
                    key={`${item.label}-${idx}`}
                    className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[var(--fa-border)] bg-[var(--fa-surface)] px-4 py-1.5 text-xs text-[var(--fa-fg1)] shadow-[var(--fa-shadow-sm)]"
                  >
                    <span className="font-mono-tech text-[10px] text-[var(--fa-fg3)]">
                      {item.category}
                    </span>
                    <span className="font-medium">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
