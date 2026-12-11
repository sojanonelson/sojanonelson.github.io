"use client";

import React, { useLayoutEffect } from "react";

export const INTRO_KEY = "sn-intro-seen";

let firstMountAt = null;

/**
 * First-visit intro. Runs on CSS only, so it also ends if JavaScript is slow or off.
 * The name opens up from condensed to wide, a line draws under it,
 * then the panel lifts away to show the page. A script in <head> adds `no-intro`
 * to <html> for repeat visits in the same tab session, which hides it at once.
 */
const Intro = () => {
  // Before paint. First mount on this page load: play, unless it already played
  // in this tab. A later mount (moving from / to /about/) must not replay it.
  // React's dev mode mounts twice right away, so only mounts more than a
  // couple of seconds after the first one count as "later".
  useLayoutEffect(() => {
    const now = Date.now();
    const hide = () => document.documentElement.classList.add("no-intro");
    if (firstMountAt === null) {
      firstMountAt = now;
      try {
        if (sessionStorage.getItem(INTRO_KEY)) hide();
        else sessionStorage.setItem(INTRO_KEY, "1");
      } catch {
        /* storage blocked: the intro just plays again next time */
      }
    } else if (now - firstMountAt > 2000) {
      hide();
    }
  }, []);

  return (
    <div className="intro" aria-hidden="true">
      <div className="intro-inner">
        <p className="intro-name font-extrabold leading-none text-[clamp(2.4rem,9vw,7rem)]">Sojan O Nelson</p>
        <span className="intro-line accent-bg block h-[3px] mt-5" />
      </div>
    </div>
  );
};

export default Intro;
