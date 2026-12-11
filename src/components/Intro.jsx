"use client";

import React, { useEffect, useLayoutEffect } from "react";

let firstMountAt = null;

const ROWS = ["Sojan", "O Nelson"];
const FIELDS = ["the web.", "mobile.", "connected devices.", "secure systems.", "production."];

const hide = () => document.documentElement.classList.add("no-intro");

/**
 * Loading intro on every full page load (open, reload, new tab). CSS drives it,
 * so it still ends if JavaScript is slow. Sequence: letters rise and widen, the
 * field line ticks through, a 0 to 100 counter runs, then an ink curtain and a
 * cobalt curtain lift away in columns. A click or any key skips it.
 */
const Intro = () => {
  // Moving between sections in the app (/ to /about/) remounts this component;
  // that must not replay the intro. React's dev mode mounts twice right away,
  // so only mounts more than a couple of seconds after the first one count.
  useLayoutEffect(() => {
    const now = Date.now();
    if (firstMountAt === null) firstMountAt = now;
    else if (now - firstMountAt > 2000) hide();
  }, []);

  useEffect(() => {
    const skip = () => hide();
    const done = setTimeout(hide, 3800);
    window.addEventListener("keydown", skip, { once: true });
    return () => {
      clearTimeout(done);
      window.removeEventListener("keydown", skip);
    };
  }, []);

  let n = 0;
  return (
    <div className="intro" aria-hidden="true" onClick={hide}>
      <div className="intro-shutter blue">{[0, 1, 2, 3, 4].map((i) => <span key={i} />)}</div>
      <div className="intro-shutter ink">{[0, 1, 2, 3, 4].map((i) => <span key={i} />)}</div>

      <div className="intro-content">
        <div className="intro-meta">
          <span>Bangalore, India</span>
          <span>Click to skip</span>
        </div>

        <div>
          <p className="intro-name">
            {ROWS.map((row) => (
              <span key={row} className="intro-row">
                {[...row].map((ch, i) => (
                  <span key={i} className="intro-ch" style={{ animationDelay: `${0.1 + n++ * 0.04}s` }}>
                    {ch === " " ? " " : ch}
                  </span>
                ))}
              </span>
            ))}
          </p>
          <p className="intro-tick">
            <span>Software for</span>
            <span className="intro-tick-win">
              <span className="intro-tick-list">
                {FIELDS.map((f) => <span key={f}>{f}</span>)}
              </span>
            </span>
          </p>
        </div>

        <div className="intro-foot">
          <div className="intro-bar"><i /></div>
          <p className="intro-count"><small>%</small></p>
        </div>
      </div>
    </div>
  );
};

export default Intro;
