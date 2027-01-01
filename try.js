const $ = (id) => document.getElementById(id);
let model;
const load = () => model ??= import("./media/bank-demo.js?v=36");
const nice = (label) => { const t = label.replace(/_/g, " ").replace(/\?$/, ""); return t[0].toUpperCase() + t.slice(1); };
const show = (who, lab, why, cls) => { $("who").textContent = who; $("lab").textContent = lab; $("why").textContent = why; $("said").className = "said " + cls; };
let turn = 0;
async function run() {
  const text = $("msg").value.trim(), mine = ++turn;
  if (!text) return show("Ready when you are", "Pick an example or type your own", "It sorts bank questions into a topic. It does not chat or write replies.", "");
  if (text.split(/\s+/).length < 3) return show("Keep going", "Type a full question", "For example: I lost my card yesterday.", "");
  try {
    if (!model) show("One moment", "Loading the model", "About 640 KB, once.", "");
    const { answer } = await load();
    if (mine !== turn) return;
    answer(text);
    const began = performance.now();
    let label;
    for (let i = 0; i < 25; i++) label = answer(text);
    const ms = Math.max(0.01, (performance.now() - began) / 25);
    if (label) show("Sorted here, in this topic", nice(label), `Took ${ms < 1 ? ms.toFixed(2) : ms.toFixed(1)} ms on your device. No AI call, no cost.`, "yes");
    else show("Not sure, so it does not guess", "Goes to your big AI", "This demo only knows bank questions, like cards, payments, transfers and PINs. Anything it is unsure of is passed on.", "no");
  } catch {
    model = undefined;
    show("That did not load", "Check your connection", "Then press the button again.", "no");
  }
}
if ($("ask")) {
  let wait;
  $("ask").addEventListener("submit", (e) => { e.preventDefault(); run(); });
  $("msg").addEventListener("input", () => { clearTimeout(wait); wait = setTimeout(run, 250); });
  $("msg").addEventListener("focus", () => load().catch(() => { model = undefined; }), { once: true });
  $("egs").addEventListener("click", (e) => { if (e.target.tagName === "BUTTON") { $("msg").value = e.target.textContent; run(); } });
}
const tabs = [...document.querySelectorAll('[role="tab"]')];
if (tabs.length) {
  const pick = (tab, focus) => {
    for (const t of tabs) {
      const on = t === tab;
      t.setAttribute("aria-selected", on);
      t.tabIndex = on ? 0 : -1;
      $(t.getAttribute("aria-controls")).hidden = !on;
    }
    if (focus) tab.focus();
    dispatchEvent(new Event("resize"));
  };
  const from = () => tabs.find((t) => t.hash === location.hash);
  pick(from() || tabs[0]);
  tabs.forEach((t, i) => {
    t.addEventListener("click", (e) => { e.preventDefault(); pick(t); });
    t.addEventListener("keydown", (e) => {
      const to = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (to !== undefined) { e.preventDefault(); pick(tabs[(to + tabs.length) % tabs.length], true); }
      if (e.key === " ") { e.preventDefault(); pick(t); }
    });
  });
  addEventListener("hashchange", () => { const t = from(); if (t) { pick(t); $("test").scrollIntoView(); } });
}
