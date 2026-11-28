"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Layers,
  Mail,
  MapPin,
  Send,
  GraduationCap,
} from "lucide-react";
import { profile } from "@/data/profile";
import { education } from "@/data/education";
import { skills, SkillStatus } from "@/data/skills";
import { projectMap } from "@/data/projects";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

const SKILL_DOMAINS: { id: string; label: string }[] = [
  { id: "all", label: "All Domains" },
  { id: "programming", label: "Programming & CS" },
  { id: "mathematics", label: "Mathematics" },
  { id: "ai-ml", label: "AI & ML" },
  { id: "systems", label: "Computer Systems" },
  { id: "ai-systems", label: "AI Inference" },
  { id: "data-backend", label: "Data & Backend" },
  { id: "infrastructure", label: "Infrastructure" },
];

const SKILL_STATUS_STYLE: Record<SkillStatus, string> = {
  Applied: "border-[#111111] bg-[#111111] text-white",
  Practicing: "border-[#D4D4D8] bg-[#F4F4F5] text-[#111111]",
  Learning: "border-[#E5E5E5] bg-white text-[#52525B]",
  Exploring: "border-[#E5E5E5] bg-[#FAFAFA] text-[#71717A]",
};

export function AboutWorkspace() {
  const [copied, setCopied] = useState(false);
  const [showResumeNote, setShowResumeNote] = useState(false);
  const [skillDomain, setSkillDomain] = useState("all");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sentDraft, setSentDraft] = useState(false);
  const [error, setError] = useState("");

  const filteredSkills = useMemo(() => {
    if (skillDomain === "all") return skills;
    return skills.filter((s) => s.domain === skillDomain);
  }, [skillDomain]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please complete all fields.");
      return;
    }
    setError("");
    const subject = encodeURIComponent(`Portfolio Note from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${profile.contact.email}?subject=${subject}&body=${body}`;
    setSentDraft(true);
  };

  return (
    <div className="bg-[var(--fa-bg)] py-14 sm:py-20">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        {/* Identity Header with Portrait */}
        <header className="rounded-2xl border border-[var(--fa-border)] bg-[var(--fa-surface)] p-6 shadow-[var(--fa-shadow-sm)] sm:p-10">
          <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:gap-10">
            {/* Portrait */}
            <div className="shrink-0">
              <div className="relative h-32 w-32 overflow-hidden rounded-2xl border-2 border-[var(--fa-border-strong)] shadow-[var(--fa-shadow-md)] sm:h-40 sm:w-40">
                <Image
                  src="/images/ganesh-raj.jpg"
                  alt="Ganesh Raj"
                  width={160}
                  height={160}
                  priority
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>

            {/* Identity Text */}
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-3 font-mono-tech text-xs text-[var(--fa-fg3)]">
                <span className="rounded-full bg-[var(--fa-chip)] px-2.5 py-0.5 text-[var(--fa-fg1)]">
                  AI & ML Student
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  {profile.location}
                </span>
              </div>

              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-[var(--fa-fg1)] sm:text-5xl">
                {profile.name}
              </h1>
              <p className="mt-2 text-lg font-medium text-[var(--fa-fg2)]">
                {profile.subtitle}
              </p>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--fa-fg2)]">
                I&apos;m an Artificial Intelligence and Machine Learning student interested
                in understanding how intelligent systems are designed, developed and
                deployed. My interests span machine learning, computer architecture,
                systems programming, AI infrastructure and the engineering foundations
                behind modern AI systems.
              </p>

              <p className="mt-3 text-sm leading-relaxed text-[var(--fa-fg3)] italic">
                Exploring the intersection of artificial intelligence, computer systems
                and infrastructure — from mathematical foundations and model architectures
                to memory hierarchies, inference pipelines and deployment.
              </p>
            </div>
          </div>
        </header>

        {/* Education Section */}
        <section className="mt-8">
          <div className="rounded-2xl border border-[var(--fa-border)] bg-[var(--fa-surface)] p-6 shadow-[var(--fa-shadow-sm)]">
            <div className="flex items-center gap-2 border-b border-[var(--fa-border)] pb-3">
              <GraduationCap className="h-4 w-4 text-[var(--fa-fg2)]" />
              <h2 className="text-base font-semibold text-[var(--fa-fg1)]">Education</h2>
            </div>
            <div className="mt-5 space-y-5">
              {education.map((edu) => (
                <div key={edu.id} className="flex flex-col gap-1 sm:flex-row sm:items-start sm:gap-6">
                  <div className="shrink-0 font-mono-tech text-[11px] uppercase text-[var(--fa-fg3)] sm:w-28 sm:pt-0.5">
                    {edu.status}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-[var(--fa-fg1)]">
                      {edu.degree} — {edu.field}
                    </p>
                    <p className="mt-0.5 text-sm text-[var(--fa-fg2)]">
                      {edu.institution}
                    </p>
                    <p className="font-mono-tech text-[11px] text-[var(--fa-fg3)]">
                      {edu.location}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {edu.highlights.map((h) => (
                        <span
                          key={h}
                          className="rounded-md border border-[var(--fa-border)] bg-[var(--fa-bg)] px-2 py-0.5 font-mono-tech text-[10px] text-[var(--fa-fg2)]"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Background + Journey Grid */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Background & Philosophy */}
          <div className="space-y-4 lg:col-span-6">
            {[
              {
                label: "Academic background",
                text: profile.about.academicBackground,
              },
              {
                label: "Technical interests",
                text: profile.about.technicalInterests,
              },
              {
                label: "Engineering approach",
                text: profile.about.engineeringPhilosophy,
              },
              {
                label: "Current focus",
                text: profile.about.currentFocus,
              },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-[var(--fa-border)] bg-[var(--fa-surface)] p-6 shadow-[var(--fa-shadow-sm)]"
              >
                <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--fa-fg3)]">
                  {item.label}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--fa-fg2)] sm:text-base">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          {/* Right: Chronological Journey */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-[var(--fa-border)] bg-[var(--fa-surface)] p-6 shadow-[var(--fa-shadow-sm)]">
              <div className="flex items-center justify-between border-b border-[var(--fa-border)] pb-3">
                <h2 className="text-lg font-semibold text-[var(--fa-fg1)]">
                  Learning journey
                </h2>
                <span className="font-mono-tech text-[10px] uppercase text-[var(--fa-fg3)]">
                  {profile.about.journey.length} phases
                </span>
              </div>

              <ol className="mt-6 space-y-6 border-l border-[var(--fa-border-strong)] pl-5">
                {profile.about.journey.map((step) => (
                  <li key={step.id} className="relative">
                    <span
                      className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[var(--fa-fg1)] bg-[var(--fa-surface)]"
                      aria-hidden="true"
                    />
                    <div className="flex flex-wrap items-center gap-2 font-mono-tech text-[11px] text-[var(--fa-fg3)]">
                      <span className="text-[var(--fa-fg1)]">{step.period}</span>
                      <span>·</span>
                      <span>{step.phase}</span>
                    </div>
                    <h3 className="mt-1 text-base font-semibold text-[var(--fa-fg1)]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--fa-fg2)]">
                      {step.description}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {step.topics.map((t) => (
                        <span
                          key={t}
                          className="rounded-md bg-[var(--fa-bg)] px-2 py-0.5 font-mono-tech text-[10px] text-[var(--fa-fg2)] border border-[var(--fa-border)]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        {/* Technical Skills Ecosystem */}
        <section className="mt-10 rounded-2xl border border-[var(--fa-border)] bg-[var(--fa-surface)] p-6 shadow-[var(--fa-shadow-sm)] sm:p-8">
          <div className="flex flex-col gap-4 border-b border-[var(--fa-border)] pb-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-wider text-[var(--fa-fg3)]">
                <Layers className="h-3.5 w-3.5" />
                <span>Technical Skills Ecosystem ({skills.length})</span>
              </div>
              <h2 className="mt-1 text-2xl font-semibold text-[var(--fa-fg1)]">
                Evidence-indexed proficiency map
              </h2>
              <p className="mt-1 text-xs text-[var(--fa-fg2)]">
                Each skill carries an honest stage label — exploring topics are never marked as applied without project or coursework evidence.
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5 font-mono-tech text-[10px]">
              {(["Applied", "Practicing", "Learning", "Exploring"] as SkillStatus[]).map((st) => (
                <span
                  key={st}
                  className={`rounded-full border px-2.5 py-0.5 ${SKILL_STATUS_STYLE[st]}`}
                >
                  {st}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {SKILL_DOMAINS.map((dom) => {
              const count =
                dom.id === "all"
                  ? skills.length
                  : skills.filter((s) => s.domain === dom.id).length;
              return (
                <button
                  key={dom.id}
                  type="button"
                  onClick={() => setSkillDomain(dom.id)}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                    skillDomain === dom.id
                      ? "bg-[var(--fa-chip)] text-[var(--fa-fg1)] ring-1 ring-[var(--fa-border-strong)]"
                      : "text-[var(--fa-fg2)] hover:bg-[var(--fa-surface-muted)]"
                  }`}
                >
                  {dom.label} ({count})
                </button>
              );
            })}
          </div>

          <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredSkills.map((skill) => (
              <div
                key={skill.id}
                className="flex flex-col justify-between rounded-xl border border-[var(--fa-border)] bg-[var(--fa-bg)] p-3.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-sm font-medium text-[var(--fa-fg1)]">
                    {skill.name}
                  </span>
                  <span
                    className={`shrink-0 rounded-full border px-2 py-0.5 font-mono-tech text-[10px] ${SKILL_STATUS_STYLE[skill.status]}`}
                  >
                    {skill.status}
                  </span>
                </div>

                {(skill.note || skill.relatedProjectSlugs.length > 0) && (
                  <div className="mt-2 flex flex-wrap items-center gap-1.5">
                    {skill.relatedProjectSlugs.map((slug) => {
                      const proj = projectMap[slug];
                      if (!proj) return null;
                      return (
                        <Link
                          key={slug}
                          href={`/projects/${slug}`}
                          className="rounded-md border border-[var(--fa-border)] bg-[var(--fa-surface)] px-2 py-0.5 font-mono-tech text-[10px] text-[var(--fa-fg1)] hover:border-[var(--fa-border-strong)]"
                        >
                          {proj.name}
                        </Link>
                      );
                    })}
                    {skill.note && (
                      <span className="text-[11px] text-[var(--fa-fg3)]">
                        {skill.note}
                      </span>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          className="mt-10 scroll-mt-24 rounded-2xl border border-[var(--fa-border)] bg-[var(--fa-surface)] p-6 shadow-[var(--fa-shadow-sm)] sm:p-8"
        >
          <div className="border-b border-[var(--fa-border)] pb-4">
            <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--fa-fg3)]">
              Contact
            </p>
            <h2 className="mt-1 text-2xl font-semibold text-[var(--fa-fg1)]">
              Get in touch
            </h2>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Direct Links */}
            <div className="space-y-3 lg:col-span-5">
              <div className="flex items-center justify-between rounded-xl border border-[var(--fa-border)] bg-[var(--fa-bg)] p-3.5">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="h-4 w-4 shrink-0 text-[var(--fa-fg2)]" />
                  <div className="min-w-0">
                    <p className="font-mono-tech text-[10px] uppercase text-[var(--fa-fg3)]">
                      Email
                    </p>
                    <p className="truncate font-mono-tech text-xs text-[var(--fa-fg1)]">
                      {profile.contact.email}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[var(--fa-border)] bg-[var(--fa-surface)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--fa-fg1)] hover:bg-[var(--fa-surface-muted)]"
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

              <a
                href={profile.contact.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-[var(--fa-border)] bg-[var(--fa-bg)] p-3.5 hover:border-[var(--fa-border-strong)]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <GitHubIcon className="h-4 w-4 shrink-0 text-[var(--fa-fg2)]" />
                  <div className="min-w-0">
                    <p className="font-mono-tech text-[10px] uppercase text-[var(--fa-fg3)]">
                      GitHub
                    </p>
                    <p className="truncate font-mono-tech text-xs text-[var(--fa-fg1)]">
                      {profile.contact.github.label}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--fa-fg3)]" />
              </a>

              <a
                href={profile.contact.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-[var(--fa-border)] bg-[var(--fa-bg)] p-3.5 hover:border-[var(--fa-border-strong)]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <LinkedInIcon className="h-4 w-4 shrink-0 text-[var(--fa-fg2)]" />
                  <div className="min-w-0">
                    <p className="font-mono-tech text-[10px] uppercase text-[var(--fa-fg3)]">
                      LinkedIn
                    </p>
                    <p className="truncate font-mono-tech text-xs text-[var(--fa-fg1)]">
                      {profile.contact.linkedin.label}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--fa-fg3)]" />
              </a>

              <button
                type="button"
                onClick={() => setShowResumeNote((v) => !v)}
                className="flex w-full items-center justify-between rounded-xl border border-[var(--fa-border)] bg-[var(--fa-bg)] p-3.5 text-left hover:border-[var(--fa-border-strong)]"
              >
                <div className="flex items-center gap-2.5">
                  <FileText className="h-4 w-4 text-[var(--fa-fg2)]" />
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase text-[var(--fa-fg3)]">
                      Resume / CV
                    </p>
                    <p className="text-xs font-medium text-[var(--fa-fg1)]">
                      Available on request
                    </p>
                  </div>
                </div>
                <span className="font-mono-tech text-[10px] text-[var(--fa-fg3)]">
                  {showResumeNote ? "Hide" : "Info"}
                </span>
              </button>

              {showResumeNote && (
                <p className="rounded-xl border border-[var(--fa-border)] bg-[var(--fa-bg)] p-3 text-xs leading-relaxed text-[var(--fa-fg2)]">
                  {profile.contact.resumeNote}
                </p>
              )}
            </div>

            {/* Mailto Draft Form */}
            <div className="lg:col-span-7">
              {sentDraft ? (
                <div className="rounded-xl border border-[var(--fa-border)] bg-[var(--fa-bg)] p-5">
                  <p className="font-mono-tech text-xs font-semibold uppercase text-[var(--fa-fg1)]">
                    Email draft opened
                  </p>
                  <p className="mt-2 text-sm text-[var(--fa-fg2)]">
                    Your default email client has been opened with a pre-filled draft to{" "}
                    <a
                      href={`mailto:${profile.contact.email}`}
                      className="underline text-[var(--fa-fg1)]"
                    >
                      {profile.contact.email}
                    </a>
                    . If it didn&apos;t launch automatically, copy the address on the left or message via LinkedIn.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSentDraft(false);
                      setName("");
                      setEmail("");
                      setMessage("");
                    }}
                    className="mt-4 rounded-xl bg-[var(--fa-fg1)] px-4 py-2 text-xs font-medium text-[var(--fa-surface)]"
                  >
                    Compose another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3" noValidate>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Name"
                      className="rounded-xl border border-[var(--fa-border)] bg-[var(--fa-bg)] px-3.5 py-2.5 text-sm text-[var(--fa-fg1)] placeholder:text-[var(--fa-fg3)] focus:border-[var(--fa-border-strong)] focus:outline-none"
                    />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email"
                      className="rounded-xl border border-[var(--fa-border)] bg-[var(--fa-bg)] px-3.5 py-2.5 text-sm text-[var(--fa-fg1)] placeholder:text-[var(--fa-fg3)] focus:border-[var(--fa-border-strong)] focus:outline-none"
                    />
                  </div>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write a note..."
                    className="w-full rounded-xl border border-[var(--fa-border)] bg-[var(--fa-bg)] px-3.5 py-2.5 text-sm text-[var(--fa-fg1)] placeholder:text-[var(--fa-fg3)] focus:border-[var(--fa-border-strong)] focus:outline-none"
                  />
                  {error && <p className="text-xs text-red-600">{error}</p>}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-xl bg-[var(--fa-fg1)] px-5 py-2.5 text-xs font-medium text-[var(--fa-surface)]"
                    >
                      <span>Open email draft</span>
                      <Send className="h-3.5 w-3.5" />
                    </button>
                    <span className="font-mono-tech text-[10px] text-[var(--fa-fg3)]">
                      Opens mailto: {profile.contact.email}
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
