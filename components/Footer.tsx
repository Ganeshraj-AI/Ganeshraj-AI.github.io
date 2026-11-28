import React from "react";
import Link from "next/link";
import { profile } from "@/data/profile";
import { BrandLogoMark } from "./Navbar";

export function Footer() {
  return (
    <footer className="border-t border-[#E5E5E5] bg-white py-14 text-sm">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <BrandLogoMark />
              <span className="text-sm font-bold tracking-tight text-[#111111]">
                {profile.name}.
              </span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#52525B]">
              {profile.identity} — {profile.subtitle}. Structured technical
              knowledge map, ML systems projects, and engineering case studies.
            </p>
            <p className="mt-3 font-mono-tech text-[11px] text-[#71717A]">
              {profile.location} · {profile.contact.email}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#71717A]">
              Navigation
            </p>
            <ul className="mt-3 space-y-2 text-[#52525B]">
              <li>
                <Link href="/" className="hover:text-[#111111]">
                  Overview
                </Link>
              </li>
              <li>
                <Link href="/knowledge" className="hover:text-[#111111]">
                  Knowledge Map
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-[#111111]">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/honors" className="hover:text-[#111111]">
                  Honors
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#71717A]">
              Connect
            </p>
            <ul className="mt-3 space-y-2 text-[#52525B]">
              <li>
                <Link href="/about" className="hover:text-[#111111]">
                  About
                </Link>
              </li>
              <li>
                <Link href="/about#contact" className="hover:text-[#111111]">
                  Contact
                </Link>
              </li>
              <li>
                <a
                  href={profile.contact.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#111111]"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={profile.contact.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#111111]"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#E5E5E5] pt-6 text-xs text-[#71717A] sm:flex-row sm:items-center">
          <p className="font-mono-tech text-[11px]">
            Ganesh Raj · AI &amp; ML Student · Mumbai, India
          </p>
          <p className="font-mono-tech text-[11px]">
            Building and learning in public.
          </p>
        </div>
      </div>
    </footer>
  );
}
