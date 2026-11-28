import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--fa-bg)] text-[var(--fa-fg1)]">
      <Navbar />
      <main className="flex flex-1 items-center justify-center px-4 py-24">
        <div className="max-w-md rounded-2xl border border-[var(--fa-border)] bg-[var(--fa-surface)] p-8 text-center shadow-[var(--fa-shadow-sm)]">
          <p className="font-mono-tech text-xs uppercase tracking-widest text-[var(--fa-fg3)]">
            404 · Not Indexed
          </p>
          <h1 className="mt-3 text-3xl font-semibold text-[var(--fa-fg1)]">
            Page not found
          </h1>
          <p className="mt-2 text-sm text-[var(--fa-fg2)]">
            This route does not exist in the portfolio workspace.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[var(--fa-fg1)] px-5 py-2.5 text-xs font-medium text-[var(--fa-surface)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
