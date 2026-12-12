"use client";

import React from "react";
import { WidthHeading } from "./Motion";

import {
  SiNodedotjs, SiExpress, SiPython, SiOpenapiinitiative, SiJsonwebtokens,
  SiReact, SiNextdotjs, SiTailwindcss, SiFramer, SiFigma,
  SiKalilinux, SiOwasp, SiBurpsuite, SiMetasploit, SiWireshark,
  SiMongodb, SiPostgresql, SiMysql, SiFirebase,
  SiAmazonwebservices, SiGit, SiDocker, SiLinux, SiVercel, SiRender,
  SiScikitlearn, SiTensorflow,
} from "react-icons/si";
import { Boxes, ShieldAlert, Radar, Cpu, Radio, ArrowUpRight } from "lucide-react";

// name, logo, brand color (darkened where the official color is too light on white)
const sk = (name, Icon, color = "var(--ink)") => ({ name, Icon, color });

// Grouped the way the work actually splits, strongest areas first.
const STACK = [
  {
    area: "Architecture and backend",
    note: "APIs, auth and data models that stay easy to change.",
    items: [
      sk("Node.js", SiNodedotjs, "#5FA04E"),
      sk("Express", SiExpress),
      sk("Python", SiPython, "#3776AB"),
      sk("REST API design", SiOpenapiinitiative, "#6BA539"),
      sk("JWT and session auth", SiJsonwebtokens),
      sk("Microservices", Boxes, "#7C3AED"),
    ],
  },
  {
    area: "Frontend and mobile",
    note: "Fast, accessible interfaces on web and phone.",
    items: [
      sk("React", SiReact, "#0EA5C6"),
      sk("Next.js", SiNextdotjs),
      sk("React Native", SiReact, "#0EA5C6"),
      sk("Tailwind CSS", SiTailwindcss, "#06B6D4"),
      sk("Framer Motion", SiFramer, "#0055FF"),
      sk("Figma", SiFigma, "#F24E1E"),
    ],
  },
  {
    area: "Application security",
    note: "Testing my own systems the way an attacker would.",
    items: [
      sk("Penetration testing", SiKalilinux, "#367BF0"),
      sk("Threat modelling", ShieldAlert, "#DC2626"),
      sk("OWASP Top 10", SiOwasp),
      sk("Burp Suite", SiBurpsuite, "#FF6633"),
      sk("Nmap", Radar, "#0E7490"),
      sk("Metasploit", SiMetasploit, "#2596CD"),
      sk("Wireshark", SiWireshark, "#1679A7"),
    ],
  },
  {
    area: "Data",
    note: "Choosing the store that fits the access pattern.",
    items: [
      sk("MongoDB", SiMongodb, "#47A248"),
      sk("PostgreSQL", SiPostgresql, "#4169E1"),
      sk("MySQL", SiMysql, "#4479A1"),
      sk("Firebase", SiFirebase, "#DD8C00"),
    ],
  },
  {
    area: "Cloud and delivery",
    note: "From a branch to production, on the cloud.",
    items: [
      sk("AWS", SiAmazonwebservices, "#FF9900"),
      sk("Git", SiGit, "#F05032"),
      sk("Docker", SiDocker, "#2496ED"),
      sk("Linux", SiLinux),
      sk("Vercel", SiVercel),
      sk("Render", SiRender),
    ],
  },
  {
    area: "IoT and ML",
    note: "Software that talks to devices, and models that learn from them.",
    items: [
      sk("IoT system design", Cpu, "#0F766E"),
      sk("Sensor integration", Radio, "#0F766E"),
      sk("scikit-learn", SiScikitlearn, "#F7931E"),
      sk("TensorFlow", SiTensorflow, "#FF6F00"),
    ],
  },
];

const About = () => (
  <section id="about" className="py-20 sm:py-28 border-t border-[var(--line)] scroll-mt-20">
    <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[var(--ink)] pb-4 mb-4">
        <WidthHeading className="text-[clamp(2rem,5vw,3.5rem)] font-extrabold leading-none tracking-tight">Skills</WidthHeading>
        <p className="text-[var(--muted)] max-w-sm text-[15px]">The stack I use to take a product from idea to production.</p>
      </div>

      <dl>
        {STACK.map((s) => (
          <div key={s.area} className="grid md:grid-cols-12 gap-x-8 gap-y-2 py-7 border-b border-[var(--line)]">
            <dt className="md:col-span-4">
              <span className="block text-xl font-bold tracking-tight">{s.area}</span>
              <span className="block mt-1 text-sm text-[var(--muted)]">{s.note}</span>
            </dt>
            <dd className="md:col-span-8 flex flex-wrap gap-2 md:pt-1">
              {s.items.map(({ name, Icon, color }) => (
                <span
                  key={name}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white pl-2.5 pr-3.5 py-1.5 text-sm hover:border-[var(--ink)] transition-colors"
                >
                  <Icon size={16} aria-hidden="true" style={{ color }} className="shrink-0" />
                  {name}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-16 grid lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-6">
          <h3 className="text-2xl font-bold tracking-tight">Education</h3>
          <p className="mt-4 text-lg font-medium">BCA in Cloud Computing and Ethical Hacking</p>
          <p className="text-[var(--muted)]">East West College of Management, Bangalore, 2022 – 2025</p>
        </div>
        <div className="lg:col-span-6">
          <h3 className="text-2xl font-bold tracking-tight">Practice record</h3>
          <p className="mt-4 text-[var(--muted)]">My live TryHackMe profile.</p>
          <iframe
            title="TryHackMe public profile badge"
            src="https://tryhackme.com/api/v2/badges/public-profile?userPublicId=112534"
            className="mt-4 w-full max-w-md h-[110px] border-0"
            loading="lazy"
          />
          <a
            href="https://tryhackme.com/p/Anubisx"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold accent-t hover:underline underline-offset-4"
          >
            View full profile on TryHackMe
            <ArrowUpRight size={15} aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default About;
