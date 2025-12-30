import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Avery Quinn — Filmmaker & AI Storyteller",
  description:
    "Official portfolio for filmmaker Avery Quinn, exploring the frontier of AI-driven cinema through visionary storytelling.",
  openGraph: {
    title: "Avery Quinn — Filmmaker & AI Storyteller",
    description:
      "Discover the films, process, and philosophy behind Avery Quinn's fusion of cinema and artificial intelligence.",
    url: "https://agentic-28a0eda5.vercel.app",
    type: "website",
    siteName: "Avery Quinn — Filmmaker & AI Storyteller",
  },
  twitter: {
    card: "summary_large_image",
    title: "Avery Quinn — Filmmaker & AI Storyteller",
    description:
      "Filmmaker exploring new visual languages with artificial intelligence, narrative design, and cinematic craft.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
