const $ = (id) => document.getElementById(id);
const el = (tag, props = {}, ...kids) => {
  const n = Object.assign(document.createElement(tag), props);
  kids.flat(Infinity).forEach((k) => n.append(k));
  return n;
};

document.title = `${profile.name} | Portfolio`;
$("brand").textContent = profile.name;
$("name").textContent = profile.name;
$("role").textContent = profile.role;
$("summary").textContent = profile.summary;
$("availability").textContent = profile.availability;
$("contactText").textContent = profile.contactText;
$("footer").textContent = `\u00a9 ${new Date().getFullYear()} ${profile.name}. All rights reserved.`;

/* ---------- Portrait ---------- */
function showInitials() {
  const initials = profile.name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  $("portrait").replaceChildren(el("div", { className: "initials", textContent: initials, ariaLabel: profile.name }));
}
if (profile.photo) {
  const img = el("img", { src: profile.photo, alt: `Portrait of ${profile.name}` });
  img.addEventListener("error", showInitials);
  $("portrait").append(img);
} else {
  showInitials();
}

/* ---------- Hero buttons ---------- */
const docBtn = (kind, text, cls) => {
  const b = el("button", { className: cls, type: "button", textContent: text });
  b.dataset.doc = kind;
  return b;
};
$("actions").append(
  docBtn("cv", "View CV", "btn primary"),
  docBtn("resume", "View resume", "btn"),
  el("a", { className: "btn", href: "#projects", textContent: "See my projects" }),
  el("a", { className: "btn", href: "#contact", textContent: "Contact me" })
);

/* ---------- Skills rack ---------- */
profile.skills.forEach((s) => {
  const leds = el("span", { className: "leds", ariaHidden: "true" });
  for (let i = 1; i <= 5; i++) leds.append(el("span", { className: "led" + (i <= s.level ? " lit" : "") }));
  const unit = el("li", { className: "unit", tabIndex: 0, ariaLabel: `${s.name}, ${s.cat}, level ${s.level} of 5` },
    leds,
    el("span", { className: "unit-name", textContent: s.name }),
    el("span", { className: "unit-cat", textContent: s.cat }));
  const show = () => ($("rackHint").textContent = `${s.name}: ${s.level} of 5`);
  const reset = () => ($("rackHint").textContent = "Hover a unit");
  unit.addEventListener("mouseenter", show);
  unit.addEventListener("focus", show);
  unit.addEventListener("mouseleave", reset);
  unit.addEventListener("blur", reset);
  $("rack").append(unit);
});

/* ---------- Projects ---------- */
const categories = ["All", ...new Set(profile.projects.map((p) => p.category))];
let active = "All";
function renderProjects() {
  const list = $("projectList");
  list.replaceChildren();
  profile.projects.filter((p) => active === "All" || p.category === active).forEach((p) => {
    list.append(el("article", { className: "project" },
      el("h3", { textContent: p.title }),
      el("p", { textContent: p.description }),
      el("ul", { className: "tags" }, p.tech.map((t) => el("li", { textContent: t }))),
      el("div", { className: "project-links" }, p.links.map((l) => el("a", { href: l.url, textContent: l.label })))));
  });
}
function renderFilters() {
  const box = $("filters");
  box.replaceChildren();
  categories.forEach((c) => {
    const b = el("button", { className: "chip", type: "button", textContent: c });
    b.setAttribute("aria-pressed", String(c === active));
    b.addEventListener("click", () => { active = c; renderFilters(); renderProjects(); });
    box.append(b);
  });
}
renderFilters();
renderProjects();

/* ---------- Experience, education, contact list ---------- */
profile.experience.forEach((e) => {
  $("timeline").append(el("li", {},
    el("div", { className: "when", textContent: e.when }),
    el("h3", { textContent: e.title }),
    el("ul", {}, e.points.map((p) => el("li", { textContent: p })))));
});
profile.education.forEach((e) => {
  $("education-list").append(el("li", {}, el("strong", { textContent: e.title }), el("br"), el("span", { textContent: e.detail })));
});
/* ---------- Contact icons ---------- */
const ICONS = {
  email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
  discord: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.74 19.74 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.1 13.1 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.1.246.198.373.292a.077.077 0 0 1-.006.127 12.3 12.3 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>',
  github: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3.1-.3 6.4-1.5 6.4-7a5.4 5.4 0 0 0-1.5-3.8 5 5 0 0 0-.1-3.7s-1.2-.3-3.9 1.5a13.4 13.4 0 0 0-7 0C6.3 1.5 5.1 1.8 5.1 1.8a5 5 0 0 0-.1 3.7A5.4 5.4 0 0 0 3.5 9.3c0 5.4 3.3 6.6 6.4 7a3.4 3.4 0 0 0-.9 2.6V22"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>',
  link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>'
};

function contactItems() {
  const items = [
    { key: "email", label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { key: "phone", label: "Phone", value: profile.phone, href: "tel:" + profile.phone.replace(/[^\d+]/g, "") }
  ];
  if (profile.discord && profile.discord.username) {
    const d = profile.discord;
    items.push({ key: "discord", label: "Discord", value: d.username, href: d.url || "", external: !!d.url, copy: !d.url });
  }
  profile.contact.forEach((c) => {
    const key = ICONS[c.label.toLowerCase()] ? c.label.toLowerCase() : "link";
    items.push({ key, label: c.label, value: c.value, href: c.url, external: true });
  });
  return items;
}

function iconButton(item, info) {
  const text = `${item.label}: ${item.value}`;
  const node = item.href
    ? el("a", { href: item.href })
    : el("button", { type: "button" });
  if (item.external && item.href) { node.target = "_blank"; node.rel = "noopener"; }
  node.className = "icon-btn";
  node.title = text;
  node.setAttribute("aria-label", item.copy ? `${text} (tap to copy)` : text);
  node.innerHTML = ICONS[item.key];
  if (info) {
    const show = () => (info.textContent = item.copy ? `${text} (tap to copy)` : text);
    node.addEventListener("mouseenter", show);
    node.addEventListener("focus", show);
    node.addEventListener("click", show);
  }
  if (item.copy) {
    node.addEventListener("click", async () => {
      let msg;
      try { await navigator.clipboard.writeText(item.value); msg = `${item.label} username copied: ${item.value}`; }
      catch (e) { msg = `${text} (copy failed, type it in by hand)`; }
      if (info) info.textContent = msg;
    });
  }
  return node;
}
contactItems().forEach((it) => $("contactList").append(iconButton(it, $("contactInfo"))));

/* ---------- Contact form ---------- */
const form = $("contactForm");
const status = $("formStatus");
function setStatus(msg, kind) { status.textContent = msg; status.className = kind || ""; }

form.addEventListener("submit", async (ev) => {
  ev.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  if (data.website) return; // spam trap
  const name = data.name.trim(), email = data.email.trim(), message = data.message.trim();
  if (!name) return setStatus("Enter your name.", "err");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setStatus("Enter a valid email address.", "err");
  if (message.length < 10) return setStatus("Write a message of at least 10 characters.", "err");

  if (profile.formEndpoint) {
    setStatus("Sending...");
    try {
      const res = await fetch(profile.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email, message })
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("Message sent. Thank you.", "ok");
    } catch (err) {
      setStatus(`Could not send the message. Email me directly at ${profile.email}.`, "err");
    }
    return;
  }

  const subject = `Portfolio message from ${name}`;
  const body = `${message}\n\n${name}\n${email}`;
  window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  setStatus(`Your email app should open with the message ready to send. If nothing opens, email ${profile.email}.`, "ok");
});

/* ---------- Footer ---------- */
$("footBrand").textContent = profile.name;
$("footAbout").textContent = `${profile.role}. ${profile.availability}.`;
[["Skills", "#skills"], ["Projects", "#projects"], ["Experience", "#experience"], ["Education", "#education"], ["Contact", "#contact"]]
  .forEach(([t, h]) => $("footLinks").append(el("li", {}, el("a", { href: h, textContent: t }))));
contactItems().forEach((it) => $("footContact").append(iconButton(it, null)));

/* ---------- Dark mode toggle ---------- */
const root = document.documentElement;
const sysDark = matchMedia("(prefers-color-scheme: dark)");
const isDark = () => (root.dataset.theme ? root.dataset.theme === "dark" : sysDark.matches);
function syncThemeBtn() {
  const d = isDark();
  $("themeBtn").textContent = d ? "Light mode" : "Dark mode";
  $("themeBtn").setAttribute("aria-label", d ? "Switch to light mode" : "Switch to dark mode");
}
$("themeBtn").addEventListener("click", () => {
  const next = isDark() ? "light" : "dark";
  root.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch (e) {}
  syncThemeBtn();
  window.dispatchEvent(new Event("themechange"));
});
sysDark.addEventListener("change", () => { syncThemeBtn(); window.dispatchEvent(new Event("themechange")); });
syncThemeBtn();

/* ---------- CV and resume ---------- */
const contactLines = () => [
  profile.email,
  profile.phone,
  profile.discord && profile.discord.username ? `Discord: ${profile.discord.username}` : "",
  profile.location,
  ...profile.contact.map((c) => c.value)
].filter(Boolean);

function cvSec(title, ...kids) {
  return el("div", { className: "cv-sec" }, el("h2", { className: "cv-h", textContent: title }), kids);
}

/* CV: the full document */
function buildCV() {
  const doc = $("cvDoc");
  doc.className = "cv";
  doc.replaceChildren(
    el("div", { className: "cv-head" },
      el("div", { className: "cv-name", textContent: profile.name }),
      el("p", { className: "cv-role", textContent: profile.role }),
      el("p", { className: "cv-contact", textContent: contactLines().join("  |  ") })),
    cvSec("Profile", el("p", { textContent: profile.summary })),
    cvSec("Skills", el("p", { textContent: profile.skills.map((s) => s.name).join(", ") })),
    cvSec("Experience", profile.experience.map((e) =>
      el("div", { className: "cv-item" },
        el("div", { className: "cv-row" }, el("strong", { textContent: e.title }), el("span", { textContent: e.when })),
        el("ul", {}, e.points.map((p) => el("li", { textContent: p })))))),
    cvSec("Projects", profile.projects.map((p) =>
      el("div", { className: "cv-item" },
        el("div", { className: "cv-row" }, el("strong", { textContent: p.title }), el("span", { textContent: p.tech.join(", ") })),
        el("p", { textContent: p.description })))),
    cvSec("Education and certifications", profile.education.map((e) =>
      el("div", { className: "cv-item" },
        el("div", { className: "cv-row" }, el("strong", { textContent: e.title }), el("span", { textContent: e.detail })))))
  );
}

/* Resume: a shorter, two-column page */
function buildResume() {
  const doc = $("cvDoc");
  doc.className = "cv resume-doc";
  const side = el("div", { className: "res-side" },
    el("div", { className: "cv-name", textContent: profile.name }),
    el("p", { className: "cv-role", textContent: profile.role }),
    cvSec("Contact", el("ul", { className: "res-list" }, contactLines().map((t) => el("li", { textContent: t })))),
    cvSec("Skills", el("ul", { className: "res-list" }, profile.skills.map((s) => el("li", { textContent: s.name })))),
    cvSec("Education", profile.education.map((e) =>
      el("div", { className: "cv-item" }, el("strong", { textContent: e.title }), el("div", { className: "cv-sub", textContent: e.detail })))));
  const main = el("div", { className: "res-main" },
    cvSec("Summary", el("p", { textContent: profile.summary })),
    cvSec("Experience", profile.experience.map((e) =>
      el("div", { className: "cv-item" },
        el("div", { className: "cv-row" }, el("strong", { textContent: e.title }), el("span", { textContent: e.when })),
        el("ul", {}, e.points.slice(0, 3).map((p) => el("li", { textContent: p })))))),
    cvSec("Projects", profile.projects.map((p) =>
      el("div", { className: "cv-item" },
        el("strong", { textContent: p.title }),
        el("p", { textContent: p.description }),
        el("div", { className: "cv-sub", textContent: p.tech.join(", ") })))));
  doc.replaceChildren(side, main);
}

const dlg = $("cvDialog");
function openDoc(kind) {
  kind === "resume" ? buildResume() : buildCV();
  dlg.setAttribute("aria-label", kind === "resume" ? "Resume" : "Curriculum vitae");
  document.querySelectorAll(".doc-tabs [data-doc]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.doc === kind)));
  if (!dlg.open) dlg.showModal();
  dlg.querySelector(".cv-scroll").scrollTop = 0;
}
if (profile.cvFile) {
  $("cvFileLink").hidden = false;
  $("cvFileLink").href = profile.cvFile;
}
document.querySelectorAll("[data-doc]").forEach((b) => b.addEventListener("click", () => openDoc(b.dataset.doc)));
$("cvClose").addEventListener("click", () => dlg.close());
dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
$("cvPrint").addEventListener("click", () => {
  document.body.classList.add("printing-cv");
  window.print();
});
window.addEventListener("afterprint", () => document.body.classList.remove("printing-cv"));

/* ---------- Moving code background ---------- */
(function codeRain() {
  const cvs = $("bg"), ctx = cvs.getContext("2d");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const dark = matchMedia("(prefers-color-scheme: dark)");
  const SYM = "{}[]()<>/\\;:=+-*&|!?#$%^~01";
  const SNIPS = [
    "const nash = () => {};", "ping -c 4 10.0.0.1", "SELECT * FROM users;", "git commit -m \"ship it\"",
    "if (ok) { deploy(); }", "ssh admin@server", "sudo systemctl restart nginx", "for i in range(10):",
    "<div class=\"app\"></div>", "ipconfig /all", "npm run build", "200 OK", "try { } catch (e) { }",
    "int main(void) { return 0; }", "docker compose up -d", "while (true) { learn(); }"
  ];
  let W, H, cw, ch, cols, rows, streams, snips, colors, last = 0, raf = 0;

  const rand = (a, b) => a + Math.random() * (b - a);
  const glyphs = () => Array.from({ length: 40 }, () => SYM[(Math.random() * SYM.length) | 0]);
  function readColors() {
    const s = getComputedStyle(document.documentElement);
    colors = { trail: s.getPropertyValue("--signal").trim(), head: s.getPropertyValue("--led-on").trim(), snip: s.getPropertyValue("--muted").trim() };
  }
  function newStream(initial) {
    return { y: initial ? rand(-rows, rows) : rand(-rows * 0.6, 0), speed: rand(3, 9), len: Math.floor(rand(8, 22)), g: glyphs(), idle: Math.random() < 0.45 };
  }
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cvs.width = W * dpr; cvs.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const small = W < 700;
    cw = small ? 24 : 20; ch = small ? 22 : 20;
    cols = Math.ceil(W / cw); rows = Math.ceil(H / ch);
    streams = Array.from({ length: cols }, () => newStream(true));
    snips = Array.from({ length: small ? 5 : 10 }, () => ({
      text: SNIPS[(Math.random() * SNIPS.length) | 0], x: rand(0, W), y: rand(20, H - 20), speed: rand(10, 28), w: 0
    }));
    readColors();
    draw();
  }
  function step(dt) {
    streams.forEach((s, i) => {
      if (s.idle) { if (Math.random() < dt * 0.15) s.idle = false; else return; }
      s.y += s.speed * dt;
      if (s.y - s.len > rows) streams[i] = newStream(false);
    });
    snips.forEach((s) => {
      s.x += s.speed * dt;
      if (s.x > W + 10) { s.x = -(s.w || 200); s.y = rand(20, H - 20); s.text = SNIPS[(Math.random() * SNIPS.length) | 0]; s.w = 0; }
    });
  }
  function draw() {
    ctx.clearRect(0, 0, W, H);
    ctx.textBaseline = "top";
    ctx.font = `${ch - 5}px "IBM Plex Mono", ui-monospace, Menlo, Consolas, monospace`;
    streams.forEach((s, i) => {
      if (s.idle) return;
      const head = Math.floor(s.y);
      for (let k = 0; k < s.len; k++) {
        const row = head - k;
        if (row < 0 || row >= rows) continue;
        ctx.globalAlpha = k === 0 ? 0.95 : (1 - k / s.len) * 0.55;
        ctx.fillStyle = k === 0 ? colors.head : colors.trail;
        ctx.fillText(s.g[((row % 40) + 40) % 40], i * cw, row * ch);
      }
    });
    ctx.font = `14px "IBM Plex Mono", ui-monospace, Menlo, Consolas, monospace`;
    ctx.globalAlpha = 0.7;
    ctx.fillStyle = colors.snip;
    snips.forEach((s) => {
      if (!s.w) s.w = ctx.measureText(s.text).width;
      ctx.fillText(s.text, s.x, s.y);
    });
    ctx.globalAlpha = 1;
  }
  function frame(t) {
    raf = requestAnimationFrame(frame);
    if (t - last < 33) return; // about 30 frames per second
    const dt = Math.min((t - last) / 1000, 0.1);
    last = t;
    step(dt);
    draw();
  }
  function start() { if (!raf && !reduce.matches && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); } }
  function stop() { cancelAnimationFrame(raf); raf = 0; }

  let timer;
  addEventListener("resize", () => { clearTimeout(timer); timer = setTimeout(resize, 150); });
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
  reduce.addEventListener("change", () => { stop(); start(); });
  dark.addEventListener("change", () => { readColors(); draw(); });
  window.addEventListener("themechange", () => { readColors(); draw(); });
  resize();
  start();
})();
