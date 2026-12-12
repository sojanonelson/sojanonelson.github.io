"use client";

import React, { useEffect } from "react";
import { usePathname } from "next/navigation";
import Home from "./Home";
import About from "./About";
import Project from "./Project";
import CareerRouteMap from "./CareerMap";
import Contact from "./Contact";
import Community from "./Community";
import { ChristmasCursor } from "./Christmas";
import Navbar from "./Navbar";
import Intro from "./Intro";
import AskAI from "./AskAI";

const PortfolioView = () => {
  // Deep links (/about/, /projects/ …) open the page at their section, both on
  // a full load and on client navigation (e.g. from /blog/). usePathname, not
  // window.location: on client navigation Next.js updates the browser URL only
  // after this effect runs. The loading intro does not block scrolling.
  const pathname = usePathname();
  useEffect(() => {
    const sectionId = pathname.replace(/^\/|\/$/g, "");
    if (!sectionId) return;
    const t = setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    }, 150);
    return () => clearTimeout(t);
  }, [pathname]);

  // Navbar: scroll within the page. Do not change the route or the URL path:
  // /projects/ etc. are separate Next.js routes, so router.push or
  // history.replaceState re-renders the route and Next.js resets the scroll
  // to the top, which made the links look broken. Section URLs canonicalise
  // to "/" for SEO, so keeping the current URL loses nothing.
  const go = (to) => {
    if (to === "home") window.scrollTo({ top: 0, behavior: "smooth" });
    else document.getElementById(to)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="site min-h-screen">
      <Intro />
      <a
        href="#projects"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:bg-[var(--ink)] focus:text-white focus:px-3 focus:py-2"
      >
        Skip to work
      </a>

      <Navbar go={go} />

      <main>
        <Home />
        <Project />
        <CareerRouteMap />
        <Community />
        <About />
        <Contact />
      </main>

      <footer className="border-t border-[var(--line)]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-8 flex flex-col sm:flex-row gap-3 justify-between text-sm text-[var(--muted)]">
          <p>© {new Date().getFullYear()} Sojan O Nelson. Built with Next.js.</p>
        </div>
      </footer>

      <ChristmasCursor />
      <AskAI />
    </div>
  );
};

export default PortfolioView;
