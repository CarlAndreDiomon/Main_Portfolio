"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useTheme } from "../_providers/ThemeProvider";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";

const NAV_LINKS = [
  { href: "#hero", label: "Home" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#achievements", label: "Achievements" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const hero = useQuery(api.hero.get);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);

      const sections = NAV_LINKS.map((l) => l.href.slice(1));
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 140) {
          setActive(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 border-b border-(--border) bg-(--bg-primary) shadow-sm backdrop-blur-xl transition-all duration-300 ${
        scrolled ? "py-2" : "py-2.5"
      }`}
    >
      <div className="site-container home-container flex items-center justify-between gap-5">
        {/* Logo */}
        <Link href={'/admin'} className="shrink-0 text-base font-bold tracking-tight text-(--text-primary)">
          {hero?.name?.split(" ").slice(0, 2).join(" ") || "Carl Andre"}<span className="text-sky-600">.</span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-1 list-none m-0 p-0">
          {NAV_LINKS.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                className={`rounded-full px-3 py-2 text-xs font-medium transition-all duration-200 ${
                  active === href.slice(1)
                    ? "bg-sky-500/10 text-sky-700"
                    : "text-(--text-secondary) hover:bg-(--bg-secondary) hover:text-(--text-primary)"
                }`}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-2">
          {hero?.resumeUrl && (
            <a
              href={hero.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden min-h-9 items-center gap-2 rounded-lg border border-(--border) bg-(--bg-card) px-3 text-xs font-medium text-(--text-primary) transition-colors hover:border-sky-500/40 hover:text-sky-700 sm:inline-flex"
            >
              <svg aria-hidden="true" className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <path d="M14 2v6h6M8 13h8m-8 4h8" />
              </svg>
              Resume
            </a>
          )}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-(--border) bg-(--bg-card) text-(--text-secondary) transition-colors hover:text-(--text-primary)"
          >
            {theme === "dark" ? (
              <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
              </svg>
            ) : (
              <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.463.402.807a6.5 6.5 0 0 0 8.268 8.268c.344-.215.829-.003.803.397Z" />
              </svg>
            )}
          </button>

          <button
            type="button"
            className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 rounded-lg border border-(--border) bg-(--bg-card) lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span className="h-0.5 w-4 bg-(--text-primary)" />
            <span className="h-0.5 w-4 bg-(--text-primary)" />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="animate-fade-in flex flex-col gap-2 border-b border-(--border) bg-(--bg-primary) px-4 py-4 shadow-lg backdrop-blur-xl sm:px-6 sm:py-6 lg:hidden">
          {NAV_LINKS.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className={`min-h-11 rounded-lg px-4 py-2.5 text-sm font-medium transition-all ${
                active === href.slice(1)
                  ? "bg-sky-500/10 text-sky-700"
                  : "text-(--text-secondary) hover:bg-(--bg-secondary) hover:text-(--text-primary)"
              }`}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
          {hero?.resumeUrl && (
            <a
              href={hero.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-11 rounded-lg border border-(--border) px-4 py-2.5 text-sm font-medium text-(--text-primary)"
              onClick={() => setMenuOpen(false)}
            >
              Resume
            </a>
          )}
        </div>
      )}
    </nav>
  );
}
