"use client";

import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ScrollTilt, WidthHeading } from "./Motion";

const clientWork = [
  {
    name: "Persona Gifts",
    image: "/assets/project/PersonaGifts.webp",
    summary:
      "UK store for personalised gifts and prints. Customers design their own product before they order it.",
    stack: ["React", "Node.js", "MongoDB", "Stripe"],
    link: "https://personagifts.co.uk",
  },
  {
    name: "Kasavu Aalayam",
    image: "/assets/project/Ecom.webp",
    summary:
      "Online store for traditional and contemporary Indian ethnic wear, with worldwide shipping and secure checkout.",
    stack: ["React", "Node.js", "MongoDB"],
    link: "https://www.kasavuaalayam.com",
  },
];

const personal = [
  {
    name: "ChordBeats",
    image: "/assets/project/chordbeat.webp",
    summary: "Browser music studio for making beats with virtual instruments.",
    stack: ["React", "Express", "MongoDB"],
    link: "https://chordbeat.vercel.app",
  },
  {
    name: "Lunchify",
    image: "/assets/project/Lunchify.webp",
    summary: "Lunch ordering for teams and institutions.",
    stack: ["React", "Node.js", "MongoDB"],
  },
  {
    name: "Voice assistant",
    image: "/assets/project/Lara.webp",
    summary: "Desktop assistant that opens apps and sets reminders by voice.",
    stack: ["Python", "TensorFlow", "Eel"],
  },
  {
    name: "Online learning platform",
    image: "/assets/project/OnlineLearn.webp",
    summary: "Courses with video streaming and quizzes.",
    stack: ["React", "Node.js", "Firebase"],
  },
  {
    name: "Spotify clone",
    image: "/assets/project/spotify.webp",
    summary: "Playlists, search and playback on the Spotify API.",
    stack: ["MERN", "Spotify API"],
  },
  {
    name: "Earlier portfolio",
    image: "/assets/project/Portfolio.webp",
    summary: "The site before this one.",
    stack: ["React", "CSS"],
    link: "https://sojanonelson.github.io/myportfolio",
  },
];

const SectionHead = ({ title, note }) => (
  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[var(--ink)] pb-4 mb-10">
    <WidthHeading className="text-[clamp(2rem,5vw,3.5rem)] font-extrabold leading-none tracking-tight">{title}</WidthHeading>
    {note && <p className="text-[var(--muted)] max-w-sm text-[15px]">{note}</p>}
  </div>
);

const ClientCase = ({ p, flip }) => (
  <article className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-center">
    <ScrollTilt className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
    <a
      href={p.link}
      target="_blank"
      rel="noopener noreferrer"
      className="group block overflow-hidden bg-[var(--paper-2)] border border-[var(--line)] shadow-[0_30px_60px_-30px_rgb(15_18_25/0.45)]"
      aria-label={`Open ${p.name}`}
    >
      <img
        src={p.image}
        alt={`${p.name} home page`}
        width={1400}
        height={670}
        loading="lazy"
        decoding="async"
        className="w-full aspect-[16/10] object-cover object-top transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none"
      />
    </a>
    </ScrollTilt>
    <div className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
      <h3 className="text-3xl sm:text-4xl font-bold tracking-tight">{p.name}</h3>
      <p className="mt-4 text-lg leading-relaxed text-[var(--muted)] max-w-md">{p.summary}</p>
      <p className="mt-4 text-sm">{p.stack.join(", ")}</p>
      <a
        href={p.link}
        target="_blank"
        rel="noopener noreferrer"
        className="accent-t mt-4 inline-flex items-center gap-1 py-2.5 font-semibold underline underline-offset-4 decoration-2 break-all"
      >
        {p.link.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
        <ArrowUpRight size={18} aria-hidden="true" />
      </a>
    </div>
  </article>
);

const Project = () => {
  const [active, setActive] = useState(0);
  const current = personal[active];

  return (
    <section id="projects" className="py-20 sm:py-28 border-t border-[var(--line)] scroll-mt-20">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <SectionHead title="Client work" note="Live stores I built end to end, from design to deployment." />
        <div className="space-y-20">
          {clientWork.map((p, i) => (
            <ClientCase key={p.name} p={p} flip={i % 2 === 1} />
          ))}
        </div>

        <div className="mt-28">
          <SectionHead title="Side projects" note="Things I built to learn something new." />
          <div className="grid lg:grid-cols-12 gap-10">
            <ul className="lg:col-span-7 border-t border-[var(--line)]">
              {personal.map((p, i) => {
                const Row = p.link ? "a" : "div";
                const rowProps = p.link
                  ? { href: p.link, target: "_blank", rel: "noopener noreferrer" }
                  : { tabIndex: 0 };
                return (
                  <li key={p.name} className="border-b border-[var(--line)]">
                    <Row
                      {...rowProps}
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      className="group grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 py-5 outline-none"
                    >
                      <span
                        className={`text-xl sm:text-2xl font-bold tracking-tight transition-colors ${
                          active === i ? "accent-t" : ""
                        }`}
                      >
                        {p.name}
                      </span>
                      <span className="text-sm text-[var(--muted)] self-center text-right">
                        {p.link ? (
                          <span className="inline-flex items-center gap-1">
                            Live <ArrowUpRight size={15} aria-hidden="true" />
                          </span>
                        ) : (
                          "Not deployed"
                        )}
                      </span>
                      <span className="text-[var(--muted)] col-span-2">{p.summary}</span>
                      <span className="text-sm col-span-2">{p.stack.join(", ")}</span>
                    </Row>
                  </li>
                );
              })}
            </ul>

            <div className="hidden lg:block lg:col-span-5">
              <div className="sticky top-24">
                <div className="border border-[var(--line)] bg-[var(--paper-2)] overflow-hidden">
                  <img
                    key={current.image}
                    src={current.image}
                    alt={`${current.name} screenshot`}
                    width={1400}
                    height={670}
                    loading="lazy"
                    decoding="async"
                    className="w-full aspect-[4/3] object-cover object-top"
                  />
                </div>
                <p className="mt-3 text-sm text-[var(--muted)]">{current.name}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Project;
