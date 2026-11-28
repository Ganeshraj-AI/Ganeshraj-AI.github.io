"use client";

import React from "react";

interface DomainCard {
  id: string;
  title: string;
  bgColor: string;
  items: string[];
  bottomLabel: string;
}

const domainCards: DomainCard[] = [
  {
    id: "systems-engineering",
    title: "Systems Engineering",
    bgColor: "#EFE0DF",
    items: [
      "Operating systems & concurrency",
      "System design & distributed systems",
      "Reliability, performance & deployment",
    ],
    bottomLabel: "OS · DISTRIBUTED · DEPLOYMENT",
  },
  {
    id: "ml-engineering",
    title: "ML Engineering",
    bgColor: "#DCE3D5",
    items: [
      "Model development & training",
      "Evaluation & metric design",
      "Data pipelines & MLOps basics",
    ],
    bottomLabel: "MODELS · TRAINING · MLOPS",
  },
  {
    id: "ai-engineering",
    title: "AI Engineering",
    bgColor: "#F2E9C9",
    items: [
      "LLMs & modern AI models",
      "Inference & model serving",
      "AI application development & APIs",
    ],
    bottomLabel: "LLMS · INFERENCE · APPS",
  },
  {
    id: "mathematics-for-ml",
    title: "Mathematics for ML",
    bgColor: "#D8E4F0",
    items: [
      "Linear algebra & matrix methods",
      "Probability & statistical modeling",
      "Optimization & gradient methods",
    ],
    bottomLabel: "ALGEBRA · PROBABILITY · OPTIMIZATION",
  },
];

function DomainIllustration({ id }: { id: string }) {
  if (id === "systems-engineering") {
    return (
      <svg
        viewBox="0 0 220 76"
        className="h-[72px] w-full"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M22 38 H66 M66 38 L94 20 H136 M66 38 L94 56 H136 M136 20 L164 38 M136 56 L164 38 H198"
          stroke="rgba(24,24,27,0.35)"
          strokeWidth="1.25"
        />
        <rect
          x="14"
          y="30"
          width="16"
          height="16"
          rx="3"
          fill="rgba(255,255,255,0.65)"
          stroke="#18181B"
          strokeWidth="1.2"
        />
        <circle cx="66" cy="38" r="4" fill="#F97316" />
        <rect
          x="96"
          y="13"
          width="38"
          height="14"
          rx="3"
          fill="rgba(255,255,255,0.65)"
          stroke="#18181B"
          strokeWidth="1.2"
        />
        <rect
          x="96"
          y="49"
          width="38"
          height="14"
          rx="3"
          fill="rgba(255,255,255,0.65)"
          stroke="#18181B"
          strokeWidth="1.2"
        />
        <circle cx="164" cy="38" r="4" fill="#18181B" />
        <rect
          x="190"
          y="30"
          width="16"
          height="16"
          rx="3"
          fill="rgba(255,255,255,0.65)"
          stroke="#18181B"
          strokeWidth="1.2"
        />
      </svg>
    );
  }

  if (id === "ml-engineering") {
    return (
      <svg
        viewBox="0 0 220 76"
        className="h-[72px] w-full"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M52 38 H78 M122 38 H148"
          stroke="rgba(24,24,27,0.38)"
          strokeWidth="1.25"
        />
        <path
          d="M170 22 C170 10, 100 10, 100 22"
          stroke="rgba(24,24,27,0.28)"
          strokeWidth="1.15"
          strokeDasharray="3 3"
        />
        <rect
          x="14"
          y="24"
          width="38"
          height="28"
          rx="4"
          fill="rgba(255,255,255,0.65)"
          stroke="#18181B"
          strokeWidth="1.2"
        />
        <rect
          x="78"
          y="20"
          width="44"
          height="36"
          rx="4"
          fill="rgba(255,255,255,0.8)"
          stroke="#18181B"
          strokeWidth="1.2"
        />
        <circle cx="100" cy="38" r="4.5" fill="#F97316" />
        <rect
          x="148"
          y="24"
          width="58"
          height="28"
          rx="4"
          fill="rgba(255,255,255,0.65)"
          stroke="#18181B"
          strokeWidth="1.2"
        />
        <line x1="22" y1="35" x2="44" y2="35" stroke="rgba(24,24,27,0.4)" strokeWidth="1.2" />
        <line x1="22" y1="41" x2="38" y2="41" stroke="rgba(24,24,27,0.4)" strokeWidth="1.2" />
        <line x1="158" y1="35" x2="194" y2="35" stroke="rgba(24,24,27,0.4)" strokeWidth="1.2" />
        <line x1="158" y1="41" x2="184" y2="41" stroke="rgba(24,24,27,0.4)" strokeWidth="1.2" />
      </svg>
    );
  }

  if (id === "ai-engineering") {
    return (
      <svg
        viewBox="0 0 220 76"
        className="h-[72px] w-full"
        fill="none"
        aria-hidden="true"
      >
        {/* Neural network connections */}
        <path
          d="M36 18 L92 16 M36 18 L92 38 M36 18 L92 60 M36 38 L92 16 M36 38 L92 38 M36 38 L92 60 M36 58 L92 16 M36 58 L92 38 M36 58 L92 60"
          stroke="rgba(24,24,27,0.22)"
          strokeWidth="1"
        />
        <path
          d="M92 16 L146 28 M92 38 L146 28 M92 60 L146 48 M92 38 L146 48 M146 28 L192 38 M146 48 L192 38"
          stroke="rgba(24,24,27,0.28)"
          strokeWidth="1.1"
        />
        {/* Input layer */}
        <circle cx="36" cy="18" r="4" fill="rgba(255,255,255,0.85)" stroke="#18181B" strokeWidth="1.2" />
        <circle cx="36" cy="38" r="4" fill="rgba(255,255,255,0.85)" stroke="#18181B" strokeWidth="1.2" />
        <circle cx="36" cy="58" r="4" fill="rgba(255,255,255,0.85)" stroke="#18181B" strokeWidth="1.2" />
        {/* Hidden layer */}
        <circle cx="92" cy="16" r="4" fill="rgba(255,255,255,0.85)" stroke="#18181B" strokeWidth="1.2" />
        <circle cx="92" cy="38" r="4.5" fill="#F97316" />
        <circle cx="92" cy="60" r="4" fill="rgba(255,255,255,0.85)" stroke="#18181B" strokeWidth="1.2" />
        {/* Projection layer */}
        <circle cx="146" cy="28" r="4" fill="rgba(255,255,255,0.85)" stroke="#18181B" strokeWidth="1.2" />
        <circle cx="146" cy="48" r="4" fill="rgba(255,255,255,0.85)" stroke="#18181B" strokeWidth="1.2" />
        {/* Output node */}
        <circle cx="192" cy="38" r="4.5" fill="#18181B" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 220 76"
      className="h-[72px] w-full"
      fill="none"
      aria-hidden="true"
    >
      {/* Coordinate axes */}
      <line x1="22" y1="60" x2="202" y2="60" stroke="rgba(24,24,27,0.35)" strokeWidth="1.15" />
      <line x1="30" y1="10" x2="30" y2="66" stroke="rgba(24,24,27,0.35)" strokeWidth="1.15" />
      {/* Subtle reference grid lines */}
      <line x1="30" y1="36" x2="196" y2="36" stroke="rgba(24,24,27,0.12)" strokeWidth="1" strokeDasharray="3 3" />
      <line x1="114" y1="14" x2="114" y2="60" stroke="rgba(24,24,27,0.12)" strokeWidth="1" strokeDasharray="3 3" />
      {/* Convex optimization / distribution curve */}
      <path
        d="M36 16 C64 58, 128 58, 194 18"
        stroke="#18181B"
        strokeWidth="1.5"
        fill="none"
      />
      {/* Tangent line */}
      <line x1="78" y1="53" x2="146" y2="45" stroke="rgba(24,24,27,0.45)" strokeWidth="1.1" />
      {/* Minimum / optimum point */}
      <circle cx="114" cy="49" r="4" fill="#F97316" />
      <circle cx="62" cy="36" r="3" fill="rgba(255,255,255,0.9)" stroke="#18181B" strokeWidth="1.2" />
    </svg>
  );
}

export function TrackCardsGrid() {
  return (
    <section className="mx-auto max-w-[1340px] px-4 py-16 sm:px-6 sm:py-20">
      <div className="mb-8">
        <p className="inline-flex items-center gap-2 font-mono-tech text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--fa-fg3)]">
          <span className="h-1.5 w-1.5 rounded-[1px] bg-orange-500" />
          <span>TARGETING DOMAIN</span>
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#18181B] sm:text-3xl">
          AI Systems Engineering
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {domainCards.map((card) => (
          <article
            key={card.id}
            style={{ backgroundColor: card.bgColor }}
            className="flex h-full flex-col justify-between rounded-2xl border border-black/[0.07] p-6 shadow-[0_2px_10px_rgba(24,24,27,0.03)]"
          >
            <div>
              <div className="rounded-xl border border-black/[0.06] bg-white/45 px-3 py-2.5">
                <DomainIllustration id={card.id} />
              </div>

              <h3 className="mt-5 text-xl font-semibold tracking-tight text-[#18181B]">
                {card.title}
              </h3>

              <ul className="mt-3.5 space-y-2 text-[13.5px] leading-relaxed text-[#18181B]/80">
                {card.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-orange-600/80" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-black/[0.08] pt-3.5">
              <p className="font-mono-tech text-[10px] font-medium uppercase tracking-[0.14em] text-[#18181B]/65">
                {card.bottomLabel}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
