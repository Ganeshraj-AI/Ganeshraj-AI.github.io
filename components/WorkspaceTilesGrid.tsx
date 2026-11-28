import React from "react";
import Link from "next/link";
import { ArrowRight, Compass, FolderGit2, Network } from "lucide-react";
import { topographyNodes } from "@/data/topography";

const WORKSPACE_TILES = [
  {
    num: "01",
    kicker: "INTERACTIVE GRAPH",
    title: "Knowledge Map",
    subtitle: `7 domains · ${topographyNodes.length} nodes`,
    href: "/knowledge",
    bgClass: "bg-white text-[#111111] border border-[#E5E5E5]",
    icon: Network,
  },
  {
    num: "02",
    kicker: "CASE STUDIES",
    title: "Projects",
    subtitle: "AI & ML builds",
    href: "/projects",
    bgClass: "bg-[#111111] text-white border border-[#111111]",
    icon: FolderGit2,
  },
  {
    num: "03",
    kicker: "BACKGROUND",
    title: "About",
    subtitle: "Journey & contact",
    href: "/about",
    bgClass: "bg-[#F4F4F5] text-[#111111] border border-[#E5E5E5]",
    icon: Compass,
  },
];

export function WorkspaceTilesGrid() {
  return (
    <section className="mx-auto max-w-[1280px] px-4 py-20 sm:px-6">
      <div>
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#71717A]">
          EXPLORE THE WORKSPACE
        </p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#111111] sm:text-4xl">
          Everything else in the portfolio.
        </h2>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
        {WORKSPACE_TILES.map((tile) => {
          const Icon = tile.icon;
          return (
            <Link
              key={tile.num}
              href={tile.href}
              className={`group flex min-h-[260px] flex-col justify-between rounded-2xl p-6 shadow-[var(--fa-shadow-sm)] transition-transform duration-200 hover:-translate-y-1 ${tile.bgClass}`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-current/15 bg-current/[0.04]">
                  <Icon className="h-7 w-7 stroke-[1.5]" />
                </div>
                <div className="text-right">
                  <div className="text-2xl font-medium tracking-tight">
                    {tile.num}
                  </div>
                  <div className="font-mono-tech text-[9px] uppercase tracking-wider opacity-75">
                    {tile.kicker}
                  </div>
                </div>
              </div>

              <div className="flex items-end justify-between gap-2 pt-8">
                <div>
                  <h3 className="text-xl font-semibold tracking-tight">
                    {tile.title}
                  </h3>
                  <p className="mt-0.5 text-xs opacity-75">{tile.subtitle}</p>
                </div>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-current/[0.08] transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
