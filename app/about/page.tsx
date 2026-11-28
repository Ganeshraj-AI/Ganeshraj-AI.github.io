import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { AboutWorkspace } from "@/components/AboutWorkspace";
import { Footer } from "@/components/Footer";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: `About — ${profile.name}`,
  description:
    "About Ganesh Raj — AI & ML student at Pillai College (Autonomous), Pillai University. Academic background, technical interests, engineering approach, learning journey, and contact details.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[var(--fa-bg)] text-[var(--fa-fg1)]">
      <Navbar />
      <main>
        <AboutWorkspace />
      </main>
      <Footer />
    </div>
  );
}
