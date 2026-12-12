"use client";

import React, { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import axios from "axios";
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
  const router = useRouter();
  const pathname = usePathname();
  const [viewCount, setViewCount] = useState(null);

  // Visit counter (existing backend on Render)
  useEffect(() => {
    const run = async () => {
      try {
        await axios.post("https://myportfolio-8gej.onrender.com/increment");
        const res = await axios.get("https://myportfolio-8gej.onrender.com/count");
        setViewCount(res.data.count);
      } catch (error) {
        console.error("Error fetching or incrementing view count:", error);
      }
    };
    run();
  }, []);

  // /about/, /projects/ … scroll to their section
  useEffect(() => {
    const sectionId = pathname.replace(/^\/|\/$/g, "");
    if (sectionId) {
      const t = setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
      }, 100);
      return () => clearTimeout(t);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  const go = (to) => router.push(to === "home" ? "/" : `/${to}`);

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
          {viewCount !== null && <p>{viewCount.toLocaleString()} visits so far</p>}
        </div>
      </footer>

      <ChristmasCursor />
      <AskAI />
    </div>
  );
};

export default PortfolioView;
