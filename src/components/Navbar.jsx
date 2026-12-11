"use client";

import React, { useEffect, useState } from "react";
import { Menu, X, FileText } from "lucide-react";
import { ScrollProgress } from "./Motion";

const NAV = [
  { to: "projects", label: "Work" },
  { to: "career", label: "Experience" },
  { to: "about", label: "Skills" },
  { to: "contact", label: "Contact" },
];

export const RESUME =
  "https://docs.google.com/document/d/1aMGu3FBezIBM2-T47pFsjeAevgu1P8yl/edit?usp=drivesdk&ouid=115256666664453497913&rtpof=true&sd=true";

// Which section is on screen, and has the page left the hero?
const useScrollState = () => {
  const [active, setActive] = useState("");
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setPastHero(window.scrollY > window.innerHeight * 0.45);
      const probe = window.innerHeight * 0.35;
      let current = "";
      for (const { to } of NAV) {
        const el = document.getElementById(to);
        if (el && el.getBoundingClientRect().top <= probe) current = to;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return { active, pastHero };
};

const Navbar = ({ go }) => {
  const { active, pastHero } = useScrollState();
  const [open, setOpen] = useState(false);

  // Close the mobile menu with Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const nav = (to) => {
    setOpen(false);
    go(to);
  };

  return (
    <header className="fixed top-3 inset-x-3 sm:top-4 sm:inset-x-6 z-50">
      <nav
        aria-label="Main"
        className={`nav-shell relative mx-auto max-w-[1180px] rounded-[28px] border transition-shadow duration-300 ${
          pastHero || open ? "nav-raised" : ""
        }`}
      >
        <div className="h-14 pl-2 pr-2 flex items-center justify-between gap-4">
          <button
            onClick={() => nav("home")}
            className="h-10 px-4 rounded-full font-semibold tracking-tight text-[15px] whitespace-nowrap"
            aria-label="Sojan O Nelson, back to top"
          >
            Sojan O Nelson
          </button>

          <ul className="hidden md:flex items-center gap-1 text-sm">
            {NAV.map((n) => {
              const on = active === n.to;
              return (
                <li key={n.to}>
                  <button
                    onClick={() => nav(n.to)}
                    aria-current={on ? "true" : undefined}
                    className={`relative px-4 py-2 rounded-full transition-colors ${
                      on ? "accent-tint font-semibold text-[var(--ink)]" : "text-[var(--muted)] hover:text-[var(--ink)]"
                    }`}
                  >
                    {n.label}
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={RESUME}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[var(--ink)] text-white px-4 h-10 text-sm font-semibold hover:opacity-90"
            >
              <FileText size={15} aria-hidden="true" /> Resume
            </a>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="md:hidden grid place-items-center w-10 h-10 rounded-full border border-[var(--line)]"
            >
              {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            </button>
          </div>
        </div>

        <div className="absolute left-6 right-6 bottom-0 overflow-hidden rounded-full">
          <ScrollProgress />
        </div>

        {open && (
          <div id="mobile-menu" className="md:hidden px-5 pb-6 pt-2 border-t border-[var(--line)]">
            <ul className="divide-y divide-[var(--line)]">
              {NAV.map((n) => (
                <li key={n.to}>
                  <button
                    onClick={() => nav(n.to)}
                    className={`wd-wide w-full text-left py-4 text-2xl font-extrabold tracking-tight ${
                      active === n.to ? "accent-t" : ""
                    }`}
                  >
                    {n.label}
                  </button>
                </li>
              ))}
            </ul>
            <a
              href={RESUME}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-[var(--ink)] text-white px-5 h-11 text-sm font-semibold"
            >
              <FileText size={15} aria-hidden="true" /> View resume
            </a>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
