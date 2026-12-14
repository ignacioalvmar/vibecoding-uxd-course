import type { Metadata } from "next";
import type { ReactNode } from "react";
import "../design-system/tokens.css";
import "../design-system/components/bundle.css";
import "./site.css";
import { ThemeToggle } from "@/components/vc";

export const metadata: Metadata = {
  title: { default: "Vibecoding for UX Designers", template: "%s / Vibecoding for UX Designers" },
  description: "An open course by Prof. Dr. Ignacio Alvarez, HCIS Lab, Technische Hochschule Ingolstadt.",
  metadataBase: new URL("https://vibecoding.hcis.ai"),
};

// Applies the stored or system theme before first paint, so dark mode never flashes light.
const themeScript = `try{var t=localStorage.getItem('vc-theme');if(!t)t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="vc-root">
        <a className="skip" href="#main">Skip to content</a>
        <header className="site-head">
          <a className="site-brand" href="/">Vibecoding for UX Designers</a>
          <nav className="site-nav" aria-label="Main">
            <a href="/">Syllabus</a>
            <a href="/units/03">Unit 03</a>
            <a href="/verify/VCUX-2026-0417-7F3A">Verify</a>
            <ThemeToggle />
          </nav>
        </header>
        <main id="main" className="site-main">{children}</main>
        <footer className="site-foot">
          <span>Prof. Dr. Ignacio Alvarez, HCIS Lab, Technische Hochschule Ingolstadt</span>
          <span><a href="/legal">Legal notice</a></span>
        </footer>
      </body>
    </html>
  );
}
