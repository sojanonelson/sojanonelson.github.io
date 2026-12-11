"use client";

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";

/**
 * Screenshot that tips back in 3D and stands up as it scrolls into view.
 */
export const ScrollTilt = ({ children, className = "" }) => {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center 55%"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });
  const rotateX = useTransform(p, [0, 1], [28, 0]);
  const scale = useTransform(p, [0, 1], [0.88, 1]);
  const y = useTransform(p, [0, 1], [60, 0]);
  const opacity = useTransform(p, [0, 0.6], [0.35, 1]);

  return (
    <div ref={ref} className={className} style={{ perspective: 1200 }}>
      <motion.div
        style={reduce ? undefined : { rotateX, scale, y, opacity, transformOrigin: "50% 100%" }}
      >
        {children}
      </motion.div>
    </div>
  );
};

/**
 * Section heading whose letters widen from condensed to wide as it reaches the middle of the screen.
 */
export const WidthHeading = ({ children, className = "", as = "h2" }) => {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 40%"] });
  const wdth = useTransform(scrollYProgress, [0, 1], [62, 125]);
  const fontVariationSettings = useTransform(wdth, (w) => `"wdth" ${w.toFixed(1)}`);
  const Tag = motion[as];

  return (
    <Tag ref={ref} className={className} style={reduce ? { fontVariationSettings: '"wdth" 125' } : { fontVariationSettings }}>
      {children}
    </Tag>
  );
};

/**
 * Card that leans toward the mouse in 3D. Pointer only; does nothing on touch or with reduced motion.
 */
export const Tilt = ({ children, className = "", max = 9 }) => {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-max, max]), { stiffness: 160, damping: 18 });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [max, -max]), { stiffness: 160, damping: 18 });
  const glareX = useTransform(mx, [-0.5, 0.5], ["0%", "100%"]);
  const glareY = useTransform(my, [-0.5, 0.5], ["0%", "100%"]);
  const glare = useTransform(
    [glareX, glareY],
    ([x, y]) => `radial-gradient(circle at ${x} ${y}, rgb(255 255 255 / 0.28), transparent 55%)`
  );

  const onMove = (e) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div style={{ perspective: 900 }} className={className}>
      <motion.div
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative"
      >
        {children}
        {!reduce && (
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ background: glare }}
          />
        )}
      </motion.div>
    </div>
  );
};

/**
 * Thin bar showing how far down the page you are.
 */
export const ScrollProgress = ({ className = "" }) => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });
  return (
    <motion.span
      aria-hidden="true"
      className={`accent-bg block h-[2px] origin-left ${className}`}
      style={{ scaleX }}
    />
  );
};

/**
 * Vertical line that fills in as the user scrolls through a list.
 */
export const ScrollFillLine = ({ targetRef, className = "" }) => {
  const { scrollYProgress } = useScroll({ target: targetRef, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 140, damping: 26 });
  return (
    <motion.span
      aria-hidden="true"
      className={`accent-bg absolute w-[2px] origin-top ${className}`}
      style={{ scaleY }}
    />
  );
};
