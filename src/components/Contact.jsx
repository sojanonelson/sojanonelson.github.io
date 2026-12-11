"use client";

import React, { useState } from "react";
import { Copy, Check } from "lucide-react";

const EMAIL = "sojanonelson54@gmail.com";

const LINKS = [
  { href: "https://linkedin.com/in/sojanonelson", label: "LinkedIn" },
  { href: "https://github.com/sojanonelson", label: "GitHub" },
  { href: "https://medium.com/@sojanonelson", label: "Medium" },
  { href: "https://www.youtube.com/@CodeBrotherIn", label: "YouTube" },
  { href: "https://instagram.com/sojaaannn", label: "Instagram" },
];

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section id="contact" className="accent-bg text-white py-24 sm:py-32 scroll-mt-20">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <h2 className="wd-wide text-[clamp(2.4rem,7vw,5.5rem)] font-extrabold leading-[0.95] tracking-tight max-w-4xl">
          Hiring, or have a project in mind?
        </h2>
        <p className="mt-6 text-lg sm:text-xl max-w-xl text-white/85">
          I am open to full-time roles, freelance projects and security reviews. Email is the fastest way to reach me.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${EMAIL}`}
            className="bg-white text-[var(--ink)] rounded-full px-6 py-3.5 font-semibold text-base sm:text-lg hover:bg-[var(--ink)] hover:text-white transition-colors break-all"
          >
            {EMAIL}
          </a>
          <button
            onClick={copy}
            className="inline-flex items-center gap-2 rounded-full border border-white/70 px-5 h-12 font-semibold hover:bg-white/10"
          >
            {copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
            <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
          </button>
        </div>

        <ul className="mt-12 flex flex-wrap gap-x-6 sm:gap-x-8 gap-y-1 text-lg">
          {LINKS.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block py-2.5 underline underline-offset-4 decoration-white/40 hover:decoration-white"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Contact;
