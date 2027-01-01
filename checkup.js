const IN = ["input", "message", "text", "prompt", "question", "ticket", "body", "content", "user", "email", "subject", "instruction", "query", "comment", "review"];
const OUT = ["output", "answer", "label", "category", "response", "completion", "reply", "result", "intent", "class", "tag", "topic"];
const SYS = ["system", "instructions", "system_prompt", "task"];

export function table(text) {
  const first = text.split("\n", 1)[0].replace(/"[^"]*"/g, "");
  const mark = [",", ";", "\t", "|"].sort((a, b) => first.split(b).length - first.split(a).length)[0];
  const rows = [];
  let row = [], cell = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c !== '"') cell += c;
      else if (text[i + 1] === '"') { cell += '"'; i++; }
      else quoted = false;
    } else if (c === '"' && !cell) quoted = true;
    else if (c === mark) { row.push(cell); cell = ""; }
    else if (c === "\n") { row.push(cell.replace(/\r$/, "")); rows.push(row); row = []; cell = ""; }
    else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  const [names, ...rest] = rows.filter((r) => r.some((c) => c.trim()));
  return rest.map((r) => Object.fromEntries((names || []).map((n, i) => [n.trim().toLowerCase(), r[i] ?? ""])));
}

const flat = (v) => typeof v === "string" ? v : Array.isArray(v) ? v.map((p) => p?.text ?? "").join("") : v == null ? "" : typeof v === "object" ? flat(v.content ?? v.text ?? v.choices?.[0]?.message ?? v.message) || JSON.stringify(v) : String(v);
const open = (v) => { if (typeof v === "string" && /^\s*[[{]/.test(v)) try { return JSON.parse(v); } catch {} return v; };
const pick = (r, names, not) => { const keys = Object.keys(r).filter((k) => k !== not); return names.map((n) => keys.find((k) => k.toLowerCase() === n)).find(Boolean) ?? names.map((n) => keys.find((k) => k.toLowerCase().includes(n))).find(Boolean); };

export function read(text, name = "") {
  text = text.replace(/^\uFEFF/, "");
  let items;
  if (/^\s*[[{]/.test(text)) {
    try { items = JSON.parse(text); if (!Array.isArray(items)) items = Object.values(items).find(Array.isArray) ?? [items]; }
    catch { items = text.split("\n").map(open).filter((x) => x && typeof x === "object"); }
  } else items = table(text);
  return items.map((r) => {
    let holder = r;
    for (const k of ["request", "request_body", "body", "input", "prompt", "messages"]) {
      const inner = open(holder?.[k]);
      if (Array.isArray(inner) && inner[0]?.role) holder = { ...holder, messages: inner };
      else if (inner?.messages) holder = inner;
    }
    if (Array.isArray(holder?.messages)) {
      const turns = [...holder.messages], last = turns.at(-1)?.role === "assistant" ? turns.pop() : null;
      const users = turns.filter((m) => m.role === "user");
      if (users.length !== 1) return null;
      return { system: flat(holder.system) || turns.filter((m) => m.role !== "user").map((m) => flat(m.content)).join("\n"), input: flat(users[0].content), output: flat(last ?? open(r.response ?? r.response_body ?? r.output ?? r.completion)) };
    }
    const a = pick(r, IN), b = pick(r, OUT, a), s = Object.keys(r).find((k) => SYS.includes(k.toLowerCase()));
    return a && b ? { system: s ? flat(r[s]) : "", input: flat(r[a]), output: flat(open(r[b])) } : null;
  }).filter((r) => r && r.input.trim() && r.output.trim());
}

const words = (t) => t.toLowerCase().normalize("NFKC").match(/[\p{L}\p{N}']+/gu) ?? [];
const grams = (t) => { const w = words(t); return [...new Set([...w, ...w.slice(1).map((x, i) => w[i] + " " + x)])]; };
const same = (y) => y.trim().replace(/^["'`*]+|["'`*.!]+$/g, "").toLowerCase();

function learn(rows) {
  const labels = new Map(), seen = new Map();
  for (const r of rows) {
    labels.set(r.y, (labels.get(r.y) ?? 0) + 1);
    for (const g of r.g) { if (!seen.has(g)) seen.set(g, new Map()); const m = seen.get(g); m.set(r.y, (m.get(r.y) ?? 0) + 1); }
  }
  const all = [...labels];
  return (g) => {
    const known = g.filter((x) => seen.has(x));
    if (known.length < g.length * 0.4) return [null, 0];
    const score = all.map(([y, n]) => known.reduce((s, x) => s + Math.log(((seen.get(x).get(y) ?? 0) + 0.1) / (n + 0.2)), Math.log(n / rows.length)));
    const order = score.map((s, i) => [s, i]).sort((a, b) => b[0] - a[0]);
    return [all[order[0][1]][0], (order[0][0] - (order[1]?.[0] ?? -99)) / Math.sqrt(known.length)];
  };
}

export function study(rows) {
  const total = rows.length, groups = new Map(), exact = new Set();
  let repeats = 0;
  for (const r of rows) {
    const key = JSON.stringify([r.system, r.input.trim()]);
    exact.has(key) ? repeats++ : exact.add(key);
    const s = r.system.replace(/\d+/g, "#").trim();
    if (!groups.has(s)) groups.set(s, new Map());
    groups.get(s).set(words(r.input).join(" "), r);
  }
  let tested = 0, answered = 0, right = 0, sorting = 0;
  for (const group of groups.values()) {
    const list = [...group.values()].map((r) => ({ g: grams(r.input), y: same(r.output) })).filter((r) => r.g.length);
    const kinds = new Set(list.map((r) => r.y));
    if (list.length < 100 || kinds.size < 2 || kinds.size > Math.max(30, list.length / 8)) { tested += list.length; continue; }
    let seed = 7;
    for (let i = list.length - 1; i; i--) { seed = (seed * 48271) % 2147483647; const j = seed % (i + 1); [list[i], list[j]] = [list[j], list[i]]; }
    const some = list.slice(0, 6000), held = [];
    for (let k = 0; k < 5; k++) { const guess = learn(some.filter((_, i) => i % 5 !== k)); some.forEach((r, i) => { if (i % 5 === k) { const [y, sure] = guess(r.g); held.push({ sure, good: y === r.y, half: Math.floor(i / 5) % 2 }); } }); }
    const tune = held.filter((h) => h.half === 0).sort((a, b) => b.sure - a.sure), test = held.filter((h) => h.half === 1);
    let limit = Infinity, good = 0;
    tune.forEach((h, i) => { good += h.good; if (i >= 9 && good / (i + 1) >= 0.95 && tune[i + 1]?.sure !== h.sure) limit = h.sure; });
    const kept = test.filter((h) => h.sure >= limit && h.sure > 0), scale = list.length / test.length;
    tested += list.length; sorting += list.length; answered += kept.length * scale; right += kept.filter((h) => h.good).length * scale;
  }
  return { total, repeats: repeats / total, sorting: tested ? sorting / tested : 0, share: tested ? answered / tested : 0, matched: answered ? right / answered : null };
}
