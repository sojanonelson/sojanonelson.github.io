"use client";

import React, { useEffect, useState } from "react";

// Season window: 1 Dec to 6 Jan. Outside it, nothing renders.
export const isChristmasSeason = (d = new Date()) => {
  const m = d.getMonth();
  return m === 11 || (m === 0 && d.getDate() <= 6);
};

export const useChristmas = () => {
  const [on, setOn] = useState(false);
  useEffect(() => setOn(isChristmasSeason()), []);
  return on;
};

// Colors for the click sparkle.
const LIGHT_COLORS = ["#ef4444", "#22c55e", "#facc15", "#3b82f6"];

// Small sparkle on click during the season. The cursor stays the normal system cursor.
export const ChristmasCursor = () => {
  const on = useChristmas();

  useEffect(() => {
    if (!on) return;
    const root = document.documentElement;
    root.classList.add("xmas");

    const SPARKS = ["❄", "✦", "★", "❅"];
    const onClick = (e) => {
      for (let i = 0; i < 5; i++) {
        const s = document.createElement("span");
        const angle = (Math.PI * 2 * i) / 5 + Math.random() * 0.6;
        s.className = "xmas-spark";
        s.textContent = SPARKS[i % SPARKS.length];
        s.style.left = `${e.clientX}px`;
        s.style.top = `${e.clientY}px`;
        s.style.color = LIGHT_COLORS[i % LIGHT_COLORS.length];
        s.style.setProperty("--dx", `${Math.cos(angle) * 22}px`);
        s.style.setProperty("--dy", `${Math.sin(angle) * 22}px`);
        document.body.appendChild(s);
        s.addEventListener("animationend", () => s.remove());
        setTimeout(() => s.remove(), 1000); // fallback when animation is off
      }
    };
    window.addEventListener("click", onClick);

    return () => {
      root.classList.remove("xmas");
      window.removeEventListener("click", onClick);
    };
  }, [on]);

  return null;
};
