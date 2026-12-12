"use client";

import React, { useState } from "react";
import { Youtube } from "lucide-react";
import { WidthHeading, ScrollTilt } from "./Motion";

// Put the official DevFest logo file here to replace the text mark below.
const DEVFEST_LOGO = "/assets/events/devfest-logo.png";
const GOOGLE_COLORS = ["#4285F4", "#EA4335", "#FBBC04", "#34A853"];

const EVENTS = [
  { year: "2026", text: "Attended Google DevFest 2026, the Google Developer Groups conference on web, Android, cloud and AI." },
  { year: "2025", text: "Attended Google DevFest 2025, with talks and hands-on sessions from Google Developer Experts and the community." },
];

/** Official logo if the file exists, otherwise a clean text mark in Google's four colors. */
const DevFestMark = () => {
  const [failed, setFailed] = useState(false);
  return (
    <div className="flex items-center gap-4">
      {failed ? (
        <div>
          <p className="text-3xl font-extrabold tracking-tight leading-none">DevFest</p>
          <div className="mt-2 flex h-1.5 w-28 overflow-hidden rounded-full" aria-hidden="true">
            {GOOGLE_COLORS.map((c) => (
              <span key={c} className="flex-1" style={{ background: c }} />
            ))}
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-3">
          <img
            src={DEVFEST_LOGO}
            alt="Google Developer Groups logo"
            width={313}
            height={152}
            loading="lazy"
            className="h-9 w-auto"
            onError={() => setFailed(true)}
          />
          <span className="text-3xl font-extrabold tracking-tight leading-none">DevFest</span>
        </div>
      )}
    </div>
  );
};

const Community = () => (
  <section id="community" className="py-20 sm:py-28 border-t border-[var(--line)] scroll-mt-20">
    <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[var(--ink)] pb-4 mb-10">
        <WidthHeading className="text-[clamp(2rem,5vw,3.5rem)] font-extrabold leading-none tracking-tight">Community</WidthHeading>
        <p className="text-[var(--muted)] max-w-sm text-[15px]">Where I learn from other engineers, and where I teach.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {EVENTS.map((e) => (
          <ScrollTilt key={e.year}>
            <article className="h-full bg-white border border-[var(--line)] p-7 sm:p-8">
              <DevFestMark />
              <h3 className="mt-8 text-xl font-bold tracking-tight">Google DevFest {e.year}</h3>
              <p className="mt-1 text-sm text-[var(--muted)]">Google Developer Groups</p>
              <p className="mt-4 leading-relaxed">{e.text}</p>
            </article>
          </ScrollTilt>
        ))}
      </div>

      <a
        href="https://www.youtube.com/@CodeBrotherIn"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 flex flex-col sm:flex-row sm:items-center gap-4 border border-[var(--line)] p-7 sm:p-8 hover:border-[var(--ink)] transition-colors"
      >
        <Youtube size={28} className="text-[#FF0000] shrink-0" aria-hidden="true" />
        <div>
          <p className="text-xl font-bold tracking-tight">Code Brother on YouTube</p>
          <p className="mt-1 text-[var(--muted)]">My channel teaching ethical hacking, started while I was still at school.</p>
        </div>
        <span className="sm:ml-auto accent-t font-semibold underline underline-offset-4 decoration-2">Watch the channel</span>
      </a>
    </div>
  </section>
);

export default Community;
