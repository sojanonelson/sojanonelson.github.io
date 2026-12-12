"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, FileText } from "lucide-react";
import { ScrollProgress } from "./Motion";

const NAV = [
  { to: "projects", label: "Work" },
  { to: "career", label: "Experience" },
  { to: "about", label: "Skills" },
  { to: "contact", label: "Contact" },
];

// Resume served from public/ as PDF so browsers show it in a new tab.
// (public/sojanonelson.docx is the editable source; re-export the PDF after edits.)
export const RESUME = "/sojanonelson.pdf";

// Which section is on screen, and has the page left the hero?
const useScrollState = () => {
  const [active, setActive] = useState("");
  const [pastHero, setPastHero] = useState(false);

  // IntersectionObserver instead of a scroll handler: reading
  // getBoundingClientRect on every scroll forced a layout (reflow) per frame.
  useEffect(() => {
    // Active link = the last nav section whose top is above 35% of the viewport.
    // Watch a thin band at that line and every page section (Home and
    // Community too): the section under the line decides, and non-nav
    // sections map to the nav section before them. Tracking what is under the
    // line, rather than what has "passed", stays correct on instant jumps
    // (Home/End keys), where an element going from above to below the
    // viewport produces no observer callback.
    const sections = [...document.querySelectorAll("main > section[id]")];
    const navIds = new Set(NAV.map((n) => n.to));
    const under = new Set();
    const activeObs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) under.add(e.target.id);
          else under.delete(e.target.id);
        }
        const idx = sections.findIndex((s) => under.has(s.id));
        if (idx < 0) return; // line is over the footer: keep the last value
        const nav = sections.slice(0, idx + 1).reverse().find((s) => navIds.has(s.id));
        setActive(nav ? nav.id : "");
      },
      { rootMargin: "-35% 0px -64% 0px" }
    );
    sections.forEach((el) => activeObs.observe(el));

    // Past the hero = scrollY > 45% of the viewport height. A 1px marker at
    // 45vh from the page top leaves the viewport at exactly that point.
    const marker = document.createElement("div");
    marker.setAttribute("aria-hidden", "true");
    marker.style.cssText = "position:absolute;top:45vh;left:0;width:1px;height:1px;visibility:hidden;pointer-events:none";
    document.body.appendChild(marker);
    const heroObs = new IntersectionObserver(([e]) =>
      setPastHero(!e.isIntersecting && e.boundingClientRect.top < 0)
    );
    heroObs.observe(marker);

    return () => {
      activeObs.disconnect();
      heroObs.disconnect();
      marker.remove();
    };
  }, []);

  return { active, pastHero };
};

// page: which page renders the navbar. "blog" marks the Blog link as current.
const Navbar = ({ go, page = "home" }) => {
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
            <li>
              <Link
                href="/blog/"
                aria-current={page === "blog" ? "page" : undefined}
                className={`relative inline-block px-4 py-2 rounded-full transition-colors ${
                  page === "blog" ? "accent-tint font-semibold text-[var(--ink)]" : "text-[var(--muted)] hover:text-[var(--ink)]"
                }`}
              >
                Blog
              </Link>
            </li>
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
              <li>
                <Link
                  href="/blog/"
                  onClick={() => setOpen(false)}
                  aria-current={page === "blog" ? "page" : undefined}
                  className={`wd-wide block w-full text-left py-4 text-2xl font-extrabold tracking-tight ${
                    page === "blog" ? "accent-t" : ""
                  }`}
                >
                  Blog
                </Link>
              </li>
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
