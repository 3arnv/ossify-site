const TO = "";
const $ = (q, at = document) => at.querySelector(q);
const done = () => { try { return localStorage.ossifyLead; } catch { return ""; } };

async function send(form, from) {
  const body = new URLSearchParams({ email: $("[name=email]", form).value.trim(), company: $("[name=company]", form).value.trim(), from });
  await fetch(TO, { method: "POST", mode: "no-cors", body });
  try { localStorage.ossifyLead = "1"; } catch {}
}

const fields = (button) => `<label>Email<input name="email" type="email" required autocomplete="email" maxlength="200"></label><label>Company (optional)<input name="company" autocomplete="organization" maxlength="200"></label><p class="fine">We use this to see who uses Ossify and to ask how it went. We do not sell or share it. <a href="privacy.html#email">Privacy</a></p><p class="bad" role="alert" hidden></p><div class="lb"><button type="submit">${button}</button></div>`;

function wire(form, from, then) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const button = $("button[type=submit]", form), bad = $(".bad", form);
    button.disabled = true; bad.hidden = true;
    try { await send(form, from); then(); }
    catch { bad.textContent = "That did not send. Check your internet and try again."; bad.hidden = false; }
    button.disabled = false;
  });
}

if (TO) document.addEventListener("click", (e) => {
  const link = e.target.closest?.('a[href*="/releases/latest/download/"]');
  if (!link || done()) return;
  e.preventDefault();
  const box = document.createElement("dialog");
  box.className = "lead";
  box.setAttribute("aria-label", "Before you download");
  box.innerHTML = `<form class="lf"><h2>Where should we say hi?</h2>${fields("Download")}</form>`;
  document.body.append(box);
  box.addEventListener("close", () => box.remove());
  wire($("form", box), "download " + link.href.split("/").pop(), () => { box.close(); location.href = link.href; });
  box.showModal();
}, true);

const hello = $("#hello");
if (hello && TO) {
  hello.innerHTML = fields("Send");
  wire(hello, "hello", () => { hello.innerHTML = "<p class=\"lede\">Thank you. Arnav reads every one of these.</p>"; });
}
