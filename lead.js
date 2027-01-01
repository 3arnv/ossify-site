const TO = "https://docs.google.com/forms/d/e/1FAIpQLSd5p4R3c1npMeSf3936qxnD8LQGWRSgz7u8vMA6VyKGBTcInw/formResponse";
const ME = "https://www.linkedin.com/in/arnav-arvindkumar-65a77937b/";
const $ = (q, at = document) => at.querySelector(q);
let told = false;
const known = () => { try { return told || !!localStorage.ossifyCompany; } catch { return told; } };
const note = () => { told = true; try { localStorage.ossifyCompany = "1"; } catch {} };
const connect = `<ol class="li"><li>Open <a href="${ME}" target="_blank" rel="noopener">Arnav's LinkedIn</a>.</li><li>Press <b>Connect</b>. If you do not see it, press <b>More</b> first.</li><li>Add a note that you use Ossify, so he knows who you are.</li></ol>`;

const fields = (button) => `<label>Company<input name="company" autocomplete="organization" maxlength="200" required placeholder="No company? Write personal"></label><label>Work email (optional)<input name="email" type="email" autocomplete="email" maxlength="200"></label><p class="bad" role="alert" hidden></p><div class="lb"><button type="submit">${button}</button></div><p class="fine">Only we see this, and we never sell it. <a href="privacy.html#email">Privacy</a></p>`;

function wire(form, from, then) {
  form.company.addEventListener("input", () => form.company.setCustomValidity(form.company.value.trim() ? "" : "Write your company, or personal"));
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const button = $("button[type=submit]", form);
    button.disabled = true;
    try {
      await fetch(TO, { method: "POST", mode: "no-cors", signal: AbortSignal.timeout(4000), body: new URLSearchParams({ "entry.150683687": form.company.value.trim(), "entry.941935342": form.email.value.trim(), "entry.99820978": from }) });
      note();
    } catch { told = true; }
    then();
  });
}

function ask(button, from, go, after) {
  const box = document.createElement("dialog");
  box.className = "lead";
  box.setAttribute("aria-labelledby", "lead-title");
  box.innerHTML = `<button type="button" class="shut" aria-label="Close">&times;</button><form class="lf"><h2 id="lead-title">Who is using Ossify?</h2><p>The download is free, with no account and no card. We just want to know who is using it, so tell us your company first.</p>${fields(button)}</form>`;
  document.body.append(box);
  box.addEventListener("close", () => box.remove());
  $(".shut", box).onclick = () => box.close();
  wire($("form", box), from, () => {
    go();
    $("form", box).innerHTML = `<h2 id="lead-title">${after}</h2><p>Want help, or have an idea? Connect with Arnav, who built Ossify:</p>${connect}<div class="lb"><a class="lgo" href="${ME}" target="_blank" rel="noopener">Open LinkedIn</a></div>`;
  });
  box.showModal();
}

document.addEventListener("click", (e) => {
  if (known()) return;
  const link = e.target.closest?.('a[href*="/releases/latest/download/"]');
  if (link && !link.href.endsWith("SHA256SUMS")) {
    e.preventDefault(); e.stopPropagation();
    return ask("Download free", link.href.split("/").pop(), () => { location.href = link.href; }, "Your download has started");
  }
  const copy = e.target.closest?.("button.copy"), code = copy?.closest(".code, .tabs");
  if (code && /install\.sh|tryossify\.com\/Dockerfile/.test(code.textContent)) {
    e.preventDefault(); e.stopPropagation();
    ask("Copy the install line", /Dockerfile/.test(code.textContent) ? "docker" : "install line", () => copy.click(), "Copied. Paste it in your terminal");
  }
}, true);

const hello = $("#hello");
if (hello) {
  hello.innerHTML = fields("Send");
  wire(hello, "hello page", () => { hello.innerHTML = `<p class="lede">Thank you. You can also connect with Arnav:</p>${connect}`; });
}
