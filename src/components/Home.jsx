"use client";

import React from "react";
import { FileText, Mail, Github, Linkedin, Youtube } from "lucide-react";
import { FaMedium } from "react-icons/fa";
import { Tilt } from "./Motion";
import { RESUME } from "./Navbar";

const SOCIALS = [
  { href: "https://github.com/sojanonelson", label: "GitHub", Icon: Github },
  { href: "https://linkedin.com/in/sojanonelson", label: "LinkedIn", Icon: Linkedin },
  { href: "https://medium.com/@sojanonelson", label: "Medium", Icon: FaMedium },
  { href: "https://www.youtube.com/@CodeBrotherIn", label: "YouTube", Icon: Youtube },
];

// Short, checkable facts. Each one is backed by something further down the page.
const FACTS = [
  { value: "Since 2022", label: "Shipping production software" },
  { value: "2", label: "Live client platforms, India and UK" },
  { value: "Web, mobile, IoT", label: "End to end, UI to device" },
  { value: "Security-first", label: "Pentesting background" },
];

const Home = () => (
  <section id="home" className="relative pt-24 sm:pt-28 pb-16 sm:pb-20 lg:min-h-[100svh] lg:flex lg:items-center overflow-hidden">
    <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-8 items-center">
        <div className="lg:col-span-7">
          <p className="text-sm text-[var(--muted)]">Software Engineer, Bangalore</p>

          <h1 className="hero-name rise mt-4 font-extrabold leading-[0.9] text-[clamp(2.6rem,6.4vw,5.6rem)] whitespace-nowrap">
            <span className="block">Sojan</span>
            <span className="block">O Nelson</span>
          </h1>

          <p className="mt-7 max-w-[36rem] text-[1.2rem] sm:text-[1.4rem] leading-snug font-medium tracking-tight">
            I architect and ship secure, production-grade software across web, mobile and IoT.
          </p>
          <p className="mt-4 max-w-[36rem] text-[var(--muted)] leading-relaxed">
            I own features from system design to deployment, review code with an attacker&rsquo;s eye, and
            mentor junior developers. My code runs live stores in India and the UK, and connected IoT products.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={RESUME}
              target="_blank"
              rel="noopener noreferrer"
              className="accent-bg text-white inline-flex flex-1 sm:flex-none justify-center items-center gap-2 rounded-full px-5 h-12 text-sm font-semibold whitespace-nowrap hover:brightness-110"
            >
              <FileText size={16} aria-hidden="true" /> View resume
            </a>
            <a
              href="mailto:sojanonelson54@gmail.com"
              className="inline-flex flex-1 sm:flex-none justify-center items-center gap-2 rounded-full px-5 h-12 text-sm font-semibold whitespace-nowrap border border-[var(--ink)] hover:bg-[var(--ink)] hover:text-white transition-colors"
            >
              <Mail size={16} aria-hidden="true" /> Email me
            </a>
            <ul className="flex w-full sm:w-auto items-center gap-1 sm:pl-1 text-[var(--muted)]">
              {SOCIALS.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid place-items-center w-11 h-11 rounded-full hover:text-[var(--ink)] hover:bg-white transition-colors">
                    <Icon size={20} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <figure className="lg:col-span-5 lg:col-start-8 lg:justify-self-end w-full max-w-[300px] sm:max-w-[360px]">
          <Tilt>
            {/* Accent block sits behind the photo in 3D space */}
            <span
              aria-hidden="true"
              className="accent-bg absolute inset-0 rounded-[2px]"
              style={{ transform: "translate3d(14px, 14px, -40px)" }}
            />
            <div className="portrait aspect-[4/5] w-full rounded-[2px]" style={{ transform: "translateZ(24px)" }}>
              <img src="/assets/profile-900.webp" alt="Portrait of Sojan O Nelson" width={900} height={900} fetchPriority="high" decoding="async" className="w-full h-full object-cover" />
            </div>
          </Tilt>
          <figcaption className="mt-5 text-sm text-[var(--muted)]">
            BCA in Cloud Computing and Ethical Hacking. Google DevFest 2025 and 2026.
          </figcaption>
        </figure>
      </div>

      <dl className="mt-14 lg:mt-16 grid grid-cols-2 lg:grid-cols-4 border-t border-[var(--ink)]">
        {FACTS.map((f, i) => (
          <div
            key={f.label}
            className={`flex flex-col-reverse pt-5 pb-1 pr-3 sm:pr-4 ${i % 2 === 1 ? "pl-3 sm:pl-4 border-l border-[var(--line)]" : ""} ${
              i >= 2 ? "mt-6 lg:mt-0" : ""
            } ${i === 2 ? "lg:pl-4 lg:border-l" : ""}`}
          >
            <dt className="text-[13px] sm:text-sm text-[var(--muted)] leading-snug">{f.label}</dt>
            <dd className="text-[1.05rem] min-[380px]:text-lg sm:text-2xl font-bold tracking-tight leading-tight mb-1">{f.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default Home;
