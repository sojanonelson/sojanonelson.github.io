"use client";

import React, { useEffect, useRef, useState } from "react";
import { Sparkles, X, ArrowUp } from "lucide-react";
import { ask, loadIndex } from "../lib/rag";

const SUGGESTIONS = [
  "Where does he work now?",
  "What projects has he built?",
  "What is his tech stack?",
  "How can I contact him?",
];

// Minimal, safe markdown: **bold**, [text](url), `code`, "- " bullets.
// React escapes all text; links accept only http(s) and mailto.
function Inline({ text }) {
  const parts = [];
  const re = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)|`([^`]+)`|\*([^*]+)\*/g;
  let last = 0;
  let m;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const k = m.index;
    if (m[1]) parts.push(<strong key={k}>{m[1]}</strong>);
    else if (m[2]) {
      const ok = /^(https?:|mailto:)/i.test(m[3]);
      parts.push(
        ok ? (
          <a key={k} href={m[3]} target="_blank" rel="noopener noreferrer" className="underline accent-t">
            {m[2]}
          </a>
        ) : (
          m[2]
        )
      );
    } else if (m[4]) parts.push(<code key={k} className="text-[12px] bg-[var(--paper-2)] px-1 rounded">{m[4]}</code>);
    else if (m[5]) parts.push(<em key={k}>{m[5]}</em>);
    last = re.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

function Rich({ text }) {
  return (
    <div className="space-y-1">
      {text.split("\n").map((line, i) => {
        if (!line.trim()) return <div key={i} className="h-2" />;
        const b = line.match(/^(\s*)- (.*)$/);
        if (b)
          return (
            <div key={i} className="flex gap-2" style={{ paddingLeft: b[1].length ? 14 : 0 }}>
              <span aria-hidden="true" className="text-[var(--muted)]">•</span>
              <span className="min-w-0 break-words"><Inline text={b[2]} /></span>
            </div>
          );
        return <p key={i} className="break-words"><Inline text={line} /></p>;
      })}
    </div>
  );
}

const AskAI = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [msgs, setMsgs] = useState([
    { role: "ai", text: "Hi! Ask me anything about Sojan: projects, skills, experience or how to reach him." },
  ]);
  const inputRef = useRef(null);
  const logRef = useRef(null);
  const btnRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    loadIndex().catch(() => {}); // warm the index
    inputRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, busy]);

  const send = async (q) => {
    const question = q.trim().slice(0, 500);
    if (!question || busy) return;
    setInput("");
    setMsgs((m) => [...m, { role: "user", text: question }]);
    setBusy(true);
    try {
      const res = await ask(question);
      setMsgs((m) => [...m, { role: "ai", text: res.text, sources: res.sources }]);
    } catch {
      setMsgs((m) => [...m, { role: "ai", text: "Sorry, I could not load Sojan's profile. Please try again." }]);
    } finally {
      setBusy(false);
    }
  };

  const showSuggestions = msgs.length === 1 && !busy;

  return (
    <>
      {open && (
        <section
          role="dialog"
          aria-label="Ask AI about Sojan"
          className="askai-panel fixed z-[60] right-3 left-3 bottom-24 sm:left-auto sm:right-6 sm:w-[380px] flex flex-col rounded-[24px] border border-[var(--line)] bg-white text-[var(--ink)] shadow-2xl overflow-hidden"
          style={{ height: "min(560px, calc(100dvh - 180px))" }}
        >
          <header className="flex items-center justify-between gap-3 px-4 h-14 border-b border-[var(--line)]">
            <div className="flex items-center gap-2 min-w-0">
              <span className="grid place-items-center w-8 h-8 rounded-full accent-bg text-white shrink-0">
                <Sparkles size={15} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="font-semibold text-sm leading-tight">Ask about Sojan</p>
                <p className="text-[11px] text-[var(--muted)] leading-tight">Answers from his profile</p>
              </div>
            </div>
            <button
              onClick={() => {
                setOpen(false);
                btnRef.current?.focus();
              }}
              className="grid place-items-center w-9 h-9 rounded-full hover:bg-[var(--paper)]"
              aria-label="Close chat"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </header>

          <div ref={logRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3 text-[14px] leading-relaxed" aria-live="polite">
            {msgs.map((m, i) =>
              m.role === "user" ? (
                <div key={i} className="flex justify-end">
                  <p className="max-w-[85%] rounded-[18px] rounded-br-md bg-[var(--ink)] text-white px-3.5 py-2 break-words">{m.text}</p>
                </div>
              ) : (
                <div key={i} className="max-w-[92%]">
                  <div className="rounded-[18px] rounded-bl-md bg-[var(--paper)] px-3.5 py-2.5">
                    <Rich text={m.text} />
                  </div>
                  {m.sources?.length > 0 && (
                    <p className="mt-1 px-1 text-[11px] text-[var(--muted)]">Source: {m.sources.join(" · ")}</p>
                  )}
                </div>
              )
            )}
            {busy && (
              <div className="askai-dots inline-flex gap-1 rounded-[18px] bg-[var(--paper)] px-4 py-3" aria-label="Thinking">
                <span /><span /><span />
              </div>
            )}
            {showSuggestions && (
              <div className="flex flex-wrap gap-2 pt-1">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    className="text-[13px] rounded-full border border-[var(--line)] px-3 py-1.5 hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-center gap-2 p-3 border-t border-[var(--line)]"
          >
            <label htmlFor="askai-input" className="sr-only">Your question</label>
            <input
              id="askai-input"
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={500}
              autoComplete="off"
              placeholder="Ask a question…"
              className="flex-1 min-w-0 h-11 rounded-full bg-[var(--paper)] px-4 text-[14px] outline-none focus:ring-2 focus:ring-[var(--accent)]"
            />
            <button
              type="submit"
              disabled={!input.trim() || busy}
              className="grid place-items-center w-11 h-11 rounded-full bg-[var(--ink)] text-white disabled:opacity-40"
              aria-label="Send question"
            >
              <ArrowUp size={18} aria-hidden="true" />
            </button>
          </form>
        </section>
      )}

      <button
        ref={btnRef}
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? "Close AI chat" : "Ask AI about Sojan"}
        className="askai-fab fixed z-[60] right-4 bottom-4 sm:right-6 sm:bottom-6 grid place-items-center w-14 h-14 rounded-full accent-bg text-white shadow-xl hover:scale-105 transition-transform"
      >
        {open ? <X size={22} aria-hidden="true" /> : <Sparkles size={22} aria-hidden="true" />}
      </button>
    </>
  );
};

export default AskAI;
