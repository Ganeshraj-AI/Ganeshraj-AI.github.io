import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { HonorsSection } from "@/components/HonorsSection";
import { Footer } from "@/components/Footer";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: `Honors & Achievements — ${profile.name}`,
  description:
    "Academic progression, hackathon achievements, research recognition, and committee leadership of Ganesh Raj.",
};

export default function HonorsPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#111111]">
      <Navbar />
      <main>
        <HonorsSection />
      </main>
      <Footer />
    </div>
  );
}
