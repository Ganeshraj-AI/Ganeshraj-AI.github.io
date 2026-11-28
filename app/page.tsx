import React from "react";
import { Navbar } from "@/components/Navbar";
import { HomeHero } from "@/components/HomeHero";
import { TrackCardsGrid } from "@/components/TrackCardsGrid";
import { EngineeringBoxSection } from "@/components/EngineeringBoxSection";
import { WorkspaceTilesGrid } from "@/components/WorkspaceTilesGrid";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[var(--fa-bg)] text-[var(--fa-fg1)]">
      <Navbar />
      <main>
        <HomeHero />
        <TrackCardsGrid />
        <EngineeringBoxSection />
        <WorkspaceTilesGrid />
      </main>
      <Footer />
    </div>
  );
}
