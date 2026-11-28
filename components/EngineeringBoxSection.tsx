import React from "react";
import Link from "next/link";
import { profile } from "@/data/profile";

const portfolioContents = [
  {
    num: "01",
    title: "Knowledge Map",
    description: "Domains, concepts & connections",
  },
  {
    num: "02",
    title: "ML Projects",
    description: "Built & documented",
  },
  {
    num: "03",
    title: "Case Studies",
    description: "Architecture & engineering decisions",
  },
  {
    num: "04",
    title: "Systems Study",
    description: "Computer systems & OS fundamentals",
  },
  {
    num: "05",
    title: "ML Mathematics",
    description: "Foundations & intuition",
  },
];

export function EngineeringBoxSection() {
  return (
    <section className="border-y border-[var(--fa-border)] bg-[var(--fa-box-bg)] py-20 sm:py-24">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
        {/* Left Editorial Text (unchanged) */}
        <div className="space-y-5 lg:col-span-6">
          {profile.engineeringBox.paragraphs.map((p, idx) => (
            <p
              key={idx}
              className="max-w-lg text-base leading-relaxed text-[var(--fa-fg1)]/90 sm:text-lg"
            >
              {p}
            </p>
          ))}

          <div className="flex flex-wrap items-center gap-6 pt-3">
            {profile.engineeringBox.links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-[var(--fa-fg1)] underline decoration-[var(--fa-border-strong)] underline-offset-4 transition-colors hover:decoration-[var(--fa-fg1)]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Right Editorial Portfolio Index */}
        <div className="lg:col-span-6">
          <div className="mx-auto max-w-[500px] rounded-2xl border border-[#DED4C4] bg-[#FCF9F3] p-6 shadow-[0_6px_24px_rgba(68,52,35,0.05)] sm:p-8">
            <div className="border-b border-[#E7DFD2] pb-3.5">
              <p className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.2em] text-[#8C6A4A]">
                CONTENTS OF THE PORTFOLIO
              </p>
            </div>

            <ol className="divide-y divide-[#E7DFD2]">
              {portfolioContents.map((item) => (
                <li
                  key={item.num}
                  className="flex items-baseline gap-5 py-4 first:pt-4 last:pb-1"
                >
                  <span className="w-6 shrink-0 font-mono-tech text-xs font-medium tracking-wider text-[#8C6A4A]">
                    {item.num}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[15px] font-semibold tracking-tight text-[#1C1917]">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-[13.5px] italic text-[#57534E]">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
