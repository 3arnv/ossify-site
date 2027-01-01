const TO = "https://docs.google.com/forms/d/e/1FAIpQLSd5p4R3c1npMeSf3936qxnD8LQGWRSgz7u8vMA6VyKGBTcInw/formResponse";
const $ = (q, at = document) => at.querySelector(q);
const asked = () => { try { return localStorage.ossifyAsked; } catch { return ""; } };
const note = () => { try { localStorage.ossifyAsked = "1"; } catch {} };

const fields = (extra) => `<label>Company<input name="company" autocomplete="organization" maxlength="200" required placeholder="Acme, or just me"></label><label>Work email, if you want help setting up<input name="email" type="email" autocomplete="email" maxlength="200"></label><p class="bad" role="alert" hidden></p><div class="lb"><button type="submit">Send</button>${extra}</div><p class="fine">Optional. Only we see it, and we never sell it. <a href="privacy.html#email">Privacy</a></p>`;

function wire(form, from, then) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const button = $("button[type=submit]", form), bad = $(".bad", form);
    button.disabled = true; bad.hidden = true;
    try {
      await fetch(TO, { method: "POST", mode: "no-cors", body: new URLSearchParams({ "entry.150683687": form.company.value.trim(), "entry.941935342": form.email.value.trim(), "entry.99820978": from }) });
      then();
    } catch { bad.textContent = "That did not send. Check your internet and try again."; bad.hidden = false; button.disabled = false; }
  });
}

function ask(title, from) {
  if (asked() || $(".lead")) return;
  note();
  const box = document.createElement("section");
  box.className = "lead";
  box.setAttribute("aria-label", "Where do you work?");
  box.innerHTML = `<form class="lf"><h2></h2><p>Where will you use Ossify?</p>${fields('<button type="button" class="nope">Skip</button>')}</form>`;
  $("h2", box).textContent = title;
  document.body.append(box);
  $(".nope", box).onclick = () => box.remove();
  box.addEventListener("keydown", (e) => e.key === "Escape" && box.remove());
  wire($("form", box), from, () => { $("form", box).innerHTML = "<h2>Thank you</h2><p>Your download is on its way too.</p>"; setTimeout(() => box.remove(), 4000); });
}

document.addEventListener("click", (e) => {
  const link = e.target.closest?.('a[href*="/releases/latest/download/"]');
  if (link && !link.href.endsWith("SHA256SUMS")) setTimeout(ask, 600, "Your download has started", link.href.split("/").pop());
  const code = e.target.closest?.(".code, .tabs");
  if (code && e.target.closest("button") && /install\.sh|tryossify\.com\/Dockerfile/.test(code.textContent)) setTimeout(ask, 600, "Copied", /Dockerfile/.test(code.textContent) ? "docker" : "install line");
});

const hello = $("#hello");
if (hello) {
  hello.innerHTML = fields("");
  wire(hello, "hello page", () => { hello.innerHTML = '<p class="lede">Thank you. Arnav reads every one of these.</p>'; });
}
