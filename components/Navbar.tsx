"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Mail, Menu, X } from "lucide-react";
import { profile } from "@/data/profile";
import { GitHubIcon } from "./SocialIcons";

export function BrandLogoMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5 text-[#111111]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <circle cx="5" cy="12" r="2.2" />
      <circle cx="15" cy="6" r="2.2" />
      <circle cx="15" cy="18" r="2.2" />
      <circle cx="20" cy="12" r="2" />
      <path d="M7 11L13 7M7 13L13 17M17 7.5L19 10.2M17 16.5L19 13.8" />
    </svg>
  );
}

interface NavItem {
  id: string;
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: "overview", label: "Overview", href: "/" },
  { id: "knowledge", label: "Knowledge Map", href: "/knowledge" },
  { id: "projects", label: "Projects", href: "/projects" },
  { id: "honors", label: "Honors", href: "/honors" },
  { id: "about", label: "About", href: "/about" },
  { id: "contact", label: "Contact", href: "/about#contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [hash, setHash] = useState<string>("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const syncHash = () => setHash(window.location.hash || "");
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, [pathname]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const isActive = (item: NavItem) => {
    if (item.id === "overview") return pathname === "/";
    if (item.id === "knowledge") return pathname.startsWith("/knowledge");
    if (item.id === "projects") return pathname.startsWith("/projects");
    if (item.id === "honors") return pathname.startsWith("/honors");
    if (item.id === "contact") return pathname === "/about" && hash === "#contact";
    if (item.id === "about") return pathname === "/about" && hash !== "#contact";
    return false;
  };

  return (
    <header className="sticky top-0 z-50 h-16 border-b border-[#E5E5E5] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1400px] items-center justify-between gap-3 px-4 sm:px-6">
        {/* Left: Personal Branding */}
        <Link
          href="/"
          onClick={() => {
            setHash("");
            setMobileMenuOpen(false);
          }}
          className="flex shrink-0 items-center gap-2 focus:outline-none"
        >
          <BrandLogoMark />
          <span className="whitespace-nowrap text-[15px] font-bold tracking-tight text-[#111111]">
            {profile.name}.
          </span>
        </Link>

        {/* Center: Rounded Pill Navigation (Desktop lg+) */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center rounded-full border border-[#E5E5E5] bg-[#FAFAFA] p-1 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item);
            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => {
                  setHash(item.id === "contact" ? "#contact" : "");
                }}
                className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors ${
                  active
                    ? "bg-[#111111] text-white shadow-xs"
                    : "bg-transparent text-[#52525B] hover:bg-black/[0.04] hover:text-[#111111]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: GitHub + Email Me + Mobile Hamburger */}
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={profile.contact.github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-full border border-[#E5E5E5] bg-white px-3.5 text-xs font-medium text-[#111111] transition-colors hover:border-[#D4D4D8] hover:bg-[#F4F4F5]"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>

          <a
            href={`mailto:${profile.contact.email}`}
            className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-full bg-[#111111] px-3.5 text-xs font-medium text-white shadow-xs transition-colors hover:bg-[#27272A]"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>Email Me</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#E5E5E5] bg-white px-3 text-xs font-medium text-[#111111] lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
            <span>Menu</span>
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      {mobileMenuOpen && (
        <div className="border-b border-[#E5E5E5] bg-white px-4 py-4 shadow-[var(--fa-shadow-md)] lg:hidden">
          <div className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item);
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => {
                    setHash(item.id === "contact" ? "#contact" : "");
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? "bg-[#111111] text-white"
                      : "text-[#52525B] hover:bg-[#F4F4F5] hover:text-[#111111]"
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowRight className="h-3.5 w-3.5 opacity-70" />
                </Link>
              );
            })}
          </div>

          <div className="mt-4 flex items-center gap-2 border-t border-[#E5E5E5] pt-4 sm:hidden">
            <a
              href={profile.contact.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#E5E5E5] bg-white px-3.5 py-2 text-xs font-medium text-[#111111]"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>

            <a
              href={`mailto:${profile.contact.email}`}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#111111] px-3.5 py-2 text-xs font-medium text-white"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Email Me</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
