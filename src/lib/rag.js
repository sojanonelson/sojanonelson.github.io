// Client-side RAG over /llms.txt.
// The site is a static export (GitHub Pages), so retrieval runs in the browser:
// markdown -> heading-scoped chunks -> BM25 index -> extractive answer.
// Optional: set NEXT_PUBLIC_CHAT_API_URL to a proxy that holds the LLM key
// (contract: POST {question, context: string[]} -> {answer: string}).
// Never put an LLM API key in this client code.

const KB_URL = "/llms.txt";
const GEN_URL = process.env.NEXT_PUBLIC_CHAT_API_URL || "";

const STOP = new Set(
  "a an and are as at be by can do does for from has have he his how i in is it its me my of on or tell the this to was what when where which who why with you your about sojan sojans nelson please give show list built build made create done".split(" ")
);

// Query expansion: visitor wording -> words used in llms.txt
const SYNONYMS = {
  job: ["work", "experience", "designer", "developer"],
  work: ["experience", "career"],
  company: ["work", "experience"],
  career: ["experience", "work", "roadmap"],
  current: ["present"],
  now: ["present"],
  skill: ["stack", "competencies", "tools"],
  tech: ["stack", "competencies"],
  know: ["stack", "competencies"],
  language: ["javascript", "python", "stack"],
  email: ["contact", "mail"],
  reach: ["contact", "email"],
  hire: ["contact", "email", "linkedin"],
  phone: ["contact"],
  college: ["education", "degree", "bca"],
  study: ["education", "degree"],
  degree: ["education", "bca"],
  university: ["education"],
  hack: ["cybersecurity", "ethical", "penetration"],
  hacking: ["cybersecurity", "ethical", "penetration"],
  security: ["cybersecurity", "penetration", "vulnerability"],
  project: ["projects"],
  ai: ["machine", "learning", "tensorflow", "assistant"],
  ml: ["machine", "learning"],
  youtube: ["channel", "content", "creator"],
  certificate: ["certifications"],
  cv: ["resume"],
  location: ["india", "based"],
  live: ["based", "india"],
};

const stem = (w) =>
  w.length > 4 ? w.replace(/(ing|ed|es|s)$/, "") : w;

export function tokenize(text) {
  return (text.toLowerCase().match(/[a-z0-9.+#]+/g) || [])
    .map((w) => w.replace(/^\.+|\.+$/g, ""))
    .filter((w) => w.length > 1 && !STOP.has(w))
    .map(stem);
}

function expand(tokens) {
  const out = [...tokens];
  for (const t of tokens) for (const s of SYNONYMS[t] || []) out.push(stem(s));
  return out;
}

// Split markdown into chunks scoped by ##/###/#### headings, with a breadcrumb.
export function chunkMarkdown(md) {
  const chunks = [];
  const path = [];
  let cur = null;
  const flush = () => {
    if (cur && cur.lines.some((l) => l.trim() && l.trim() !== "---")) chunks.push(cur);
  };
  for (const raw of md.split(/\r?\n/)) {
    const h = raw.match(/^(#{1,4})\s+(.*)$/);
    if (h) {
      flush();
      const level = h[1].length;
      path.length = Math.max(0, level - 1);
      path[level - 1] = h[2].trim();
      cur = { title: path.filter(Boolean).slice(1).join(" › ") || path[0], lines: [] };
      continue;
    }
    if (!cur) cur = { title: "Overview", lines: [] };
    cur.lines.push(raw);
  }
  flush();

  // Section summaries: one chunk per top-level section that lists its
  // sub-sections, so broad questions ("what projects?") get an overview.
  const groups = new Map();
  for (const c of chunks) {
    const i = c.title.indexOf(" › ");
    if (i < 0) continue;
    const top = c.title.slice(0, i);
    const sub = c.title.slice(i + 3).split(" › ").pop();
    const body = c.lines.map((l) => l.trim()).filter((l) => l && l !== "---");
    const first = body.find((l) => !/^- \*\*URL\*\*/.test(l)) || "";
    if (!groups.has(top)) groups.set(top, []);
    groups.get(top).push(`- **${sub}**: ${first.replace(/^- /, "")}`);
  }
  for (const [title, lines] of groups) chunks.push({ title, lines, summary: true });

  return chunks.map((c, id) => {
    const lines = c.lines.filter((l) => l.trim() && l.trim() !== "---");
    // The chunk's own heading counts three times (a strong signal); parent
    // headings count once, so broad words like "projects" favour the summary.
    const parts = c.title.split(" › ");
    const own = tokenize(parts.pop());
    const tokens = [...own, ...own, ...own, ...tokenize(parts.join(" ")), ...tokenize(lines.join(" "))];
    return { id, title: c.title, lines, tokens, summary: !!c.summary };
  });
}

export function buildIndex(chunks) {
  const df = new Map();
  for (const c of chunks) for (const t of new Set(c.tokens)) df.set(t, (df.get(t) || 0) + 1);
  const avgLen = chunks.reduce((s, c) => s + c.tokens.length, 0) / (chunks.length || 1);
  const tf = chunks.map((c) => {
    const m = new Map();
    for (const t of c.tokens) m.set(t, (m.get(t) || 0) + 1);
    return m;
  });
  return { chunks, df, avgLen, tf, N: chunks.length };
}

// BM25 (k1 = 1.2, b = 0.75)
export function retrieve(index, query, k = 3) {
  const q = [...new Set(expand(tokenize(query)))];
  if (!q.length) return [];
  const { chunks, df, avgLen, tf, N } = index;
  return chunks
    .map((c, i) => {
      // Summaries are long by design: do not apply the length penalty to them.
      const len = c.summary ? avgLen : c.tokens.length;
      let score = 0;
      for (const t of q) {
        const f = tf[i].get(t);
        if (!f) continue;
        const idf = Math.log(1 + (N - df.get(t) + 0.5) / (df.get(t) + 0.5));
        score += idf * ((f * 2.2) / (f + 1.2 * (0.25 + 0.75 * (len / avgLen))));
      }
      return { chunk: c, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, k);
}

// Pick the lines of a chunk that best match the query; keep document order.
function extract(chunk, qTokens, max = 7) {
  if (chunk.lines.length <= max) return chunk.lines;
  const q = new Set(qTokens);
  const scored = chunk.lines.map((l, i) => ({
    i,
    s: tokenize(l).filter((t) => q.has(t)).length + (i === 0 ? 0.5 : 0),
  }));
  const keep = new Set(scored.sort((a, b) => b.s - a.s).slice(0, max).map((x) => x.i));
  return chunk.lines.filter((_, i) => keep.has(i));
}

const MIN_SCORE = 0.5;

export function answerExtractive(index, query) {
  const hits = retrieve(index, query, 3);
  if (!hits.length || hits[0].score < MIN_SCORE) {
    return {
      text:
        "I could not find that in Sojan's profile. Try asking about projects, skills, work experience, education or how to get in touch.",
      sources: [],
    };
  }
  const qTokens = expand(tokenize(query));
  // Keep the second hit only when it is nearly as relevant as the first.
  // A section summary already covers its sub-sections, so it stands alone.
  const used = hits[0].chunk.summary
    ? [hits[0]]
    : hits.filter((h, i) => i === 0 || h.score >= hits[0].score * 0.85).slice(0, 2);
  const text = used
    .map((h) => `**${h.chunk.title}**\n${extract(h.chunk, qTokens, h.chunk.summary ? 12 : 7).join("\n")}`)
    .join("\n\n");
  return { text, sources: used.map((h) => h.chunk.title) };
}

let indexPromise = null;
export function loadIndex() {
  if (!indexPromise) {
    indexPromise = fetch(KB_URL)
      .then((r) => {
        if (!r.ok) throw new Error(`Knowledge base ${r.status}`);
        return r.text();
      })
      .then((md) => buildIndex(chunkMarkdown(md)))
      .catch((e) => {
        indexPromise = null; // allow retry on next question
        throw e;
      });
  }
  return indexPromise;
}

export async function ask(query) {
  const index = await loadIndex();
  if (/^\s*(hi|hello|hey|yo|hola)\b[!. ]*$/i.test(query)) {
    return {
      text: "Hi! I can answer questions about Sojan's projects, skills, experience, education and contact details.",
      sources: [],
    };
  }
  if (GEN_URL) {
    try {
      const ctx = retrieve(index, query, 4).map((h) => `## ${h.chunk.title}\n${h.chunk.lines.join("\n")}`);
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 15000);
      const res = await fetch(GEN_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: query.slice(0, 500), context: ctx }),
        signal: ctrl.signal,
      });
      clearTimeout(timer);
      if (res.ok) {
        const data = await res.json();
        if (typeof data.answer === "string" && data.answer.trim()) {
          return { text: data.answer, sources: ctx.map((c) => c.split("\n")[0].slice(3)) };
        }
      }
    } catch {
      // Fall through to the extractive answer.
    }
  }
  return answerExtractive(index, query);
}
