import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { content, defaultLang } from "@/content";

const { profile } = content[defaultLang];

export const metadata: Metadata = {
  title: `${profile.name} · ${profile.occupation}`,
  description: `${profile.occupation} — a career story. ${profile.oneWord}.`,
};

export const viewport: Viewport = {
  themeColor: "#0d1117",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
