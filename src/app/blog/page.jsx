"use client";

// Blog placeholder. The earlier feed fetched posts from a localhost API, so it
// never worked on the live site; it remains in git history (before this change)
// for when the blog API is ready.
import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowUpRight, PenLine } from "lucide-react";
import Navbar from "../../components/Navbar";
import AskAI from "../../components/AskAI";

const TOPICS = ["AI & RAG", "Web Engineering", "Security", "IoT", "Architecture"];

export default function BlogPage() {
  const router = useRouter();
  // Section links go back to the portfolio; /projects/ etc. open at their section.
  // scroll: false stops Next.js resetting to the top after the portfolio's own
  // deep-link scroll has started (that reset cancels it).
  const go = (to) => {
    if (to === "home") router.push("/");
    else router.push(`/${to}/`, { scroll: false });
  };

  return (
    <div className="site min-h-screen flex flex-col">
      <Navbar go={go} page="blog" />

      <main className="flex-1 flex items-center">
        <section className="mx-auto w-full max-w-[1240px] px-5 sm:px-8 pt-32 pb-20 sm:pt-36">
          <p className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white px-3 py-1.5 text-sm text-[var(--muted)]">
            <span className="relative flex w-2 h-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full rounded-full accent-bg opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex w-2 h-2 rounded-full accent-bg" />
            </span>
            Under development
          </p>

          <h1 className="wd-wide mt-6 text-[clamp(2.6rem,7vw,5.5rem)] font-extrabold leading-[0.95] tracking-tight max-w-4xl">
            The blog is <span className="accent-t">being built.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg text-[var(--muted)] leading-relaxed">
            I am writing engineering notes on what I build and break: secure web apps, AI and RAG, and connected
            devices. The first posts are coming soon.
          </p>

          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Planned topics">
            {TOPICS.map((t) => (
              <li key={t} className="rounded-full border border-[var(--line)] bg-white px-3.5 py-1.5 text-sm">
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] text-white px-5 h-11 text-sm font-semibold hover:opacity-90"
            >
              <ArrowLeft size={16} aria-hidden="true" /> Back to portfolio
            </Link>
            <a
              href="https://medium.com/@sojanonelson"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--ink)] px-5 h-11 text-sm font-semibold hover:bg-white"
            >
              <PenLine size={16} aria-hidden="true" /> Read me on Medium
              <ArrowUpRight size={15} aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--line)]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-8 text-sm text-[var(--muted)]">
          <p>© {new Date().getFullYear()} Sojan O Nelson. Built with Next.js.</p>
        </div>
      </footer>

      <AskAI />
    </div>
  );
}
