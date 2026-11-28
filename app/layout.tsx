import type { Metadata } from "next";
import { IBM_Plex_Mono, Plus_Jakarta_Sans, Silkscreen } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { profile } from "@/data/profile";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

const silkscreen = Silkscreen({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-pixel",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${profile.name} — ${profile.identity} | ${profile.subtitle}`,
  description:
    "Personal technical portfolio and knowledge topography of Ganesh Raj — an AI & ML student exploring AI systems engineering, computer architecture, inference pipelines, and the foundations behind modern AI systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${ibmPlexMono.variable} ${silkscreen.variable}`}
    >
      <body className="min-h-screen bg-[var(--fa-bg)] text-[var(--fa-fg1)] antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
