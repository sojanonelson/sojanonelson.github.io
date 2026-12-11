"use client";

import React, { useRef } from "react";
import { WidthHeading, ScrollFillLine } from "./Motion";

// Newest first. `kind` decides the marker: job, study or self-taught.
const timeline = [
  {
    when: "2025 – now",
    title: "Technology Designer",
    org: "Webyfy IoT Pvt Ltd",
    kind: "job",
    text: "I design and build IoT products end to end: the software that talks to sensors, the services behind it, and the cloud it reports to.",
  },
  {
    when: "2025",
    title: "Graduated, BCA",
    org: "East West College of Management, Bangalore",
    kind: "study",
    text: "Cloud Computing and Ethical Hacking. Coursework in network security, cloud infrastructure, web application security and cryptography.",
  },
  {
    when: "2023 – 2024",
    title: "Machine learning projects",
    org: "Academic research",
    kind: "self",
    text: "Built and compared KNN and K-Means models with scikit-learn and TensorFlow.",
  },
  {
    when: "2022 – 2024",
    title: "Full Stack Developer (remote)",
    org: "Fosoft Solutions",
    kind: "job",
    text: "Built web and mobile features with React and Node.js alongside my degree, and mentored the interns on code quality and secure patterns.",
  },
  {
    when: "2023",
    title: "Cyber security internship",
    org: "Internship, Jan – Mar",
    kind: "study",
    text: "Completed an internship with a cyber security firm.",
  },
  {
    when: "School",
    title: "Where it started",
    org: "Code Brother on YouTube",
    kind: "self",
    text: "Started a YouTube channel teaching ethical hacking, learned Python and pentesting on TryHackMe and Hack The Box, then moved into web development.",
  },
];

const MARK = {
  job: "accent-bg",
  study: "bg-[var(--ink)]",
  self: "bg-[var(--paper)] border-2 border-[var(--ink)]",
};

const CareerRouteMap = () => {
  const listRef = useRef(null);
  return (
  <section id="career" className="py-20 sm:py-28 border-t border-[var(--line)] bg-[var(--paper-2)] scroll-mt-20">
    <div className="mx-auto max-w-[1240px] px-5 sm:px-8 grid lg:grid-cols-12 gap-10">
      <div className="lg:col-span-4">
        <div className="lg:sticky lg:top-24">
          <WidthHeading className="text-[clamp(2rem,5vw,3.5rem)] font-extrabold leading-none tracking-tight">Experience</WidthHeading>
          <p className="mt-5 text-[var(--muted)] max-w-xs">
            From a school YouTube channel about hacking to designing IoT systems.
          </p>
          <ul className="mt-8 space-y-2 text-sm">
            <li className="flex items-center gap-3"><span className={`w-3 h-3 rounded-full ${MARK.job}`} />Work</li>
            <li className="flex items-center gap-3"><span className={`w-3 h-3 rounded-full ${MARK.study}`} />Study</li>
            <li className="flex items-center gap-3"><span className={`w-3 h-3 rounded-full ${MARK.self}`} />On my own</li>
          </ul>
        </div>
      </div>

      <ol ref={listRef} className="lg:col-span-8 relative">
        <span aria-hidden="true" className="absolute left-[5px] top-2 bottom-2 w-px bg-[var(--line)] sm:left-[149px]" />
        <ScrollFillLine targetRef={listRef} className="left-[5px] sm:left-[149px] top-2 bottom-2" />
        {timeline.map((t) => (
          <li key={t.title} className="relative grid sm:grid-cols-[130px_1fr] gap-x-10 gap-y-1 pl-8 sm:pl-0 pb-12 last:pb-0">
            <span
              aria-hidden="true"
              className={`absolute left-0 sm:left-[144px] top-[7px] w-3 h-3 rounded-full ${MARK[t.kind]}`}
            />
            <p className="text-sm font-semibold sm:text-right sm:pt-[3px] tabular-nums">{t.when}</p>
            <div className="sm:pl-0">
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight">{t.title}</h3>
              <p className="text-[var(--muted)]">{t.org}</p>
              <p className="mt-3 leading-relaxed max-w-xl">{t.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
  );
};

export default CareerRouteMap;
