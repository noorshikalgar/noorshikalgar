/* Lineage · renders content.js into the page. No dependencies. */
(() => {
  "use strict";
  const S = window.SITE;
  if (!S) return;
  document.documentElement.classList.add("js");

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const slug = (v) => String(v).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } }
  };
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const NOW_YEAR = new Date().getFullYear();

  /* Lucide icons (ISC) and the X mark (simple-icons, CC0) */
  const ICON = {
    github: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/></svg>',
    email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    resume: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>',
    external: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3"/></svg>'
  };

  const L = S.links || {};
  const linkList = [
    L.github && { k: "github", label: "GitHub", href: L.github, handle: L.github.replace(/^https?:\/\/(www\.)?/, "") },
    L.linkedin && { k: "linkedin", label: "LinkedIn", href: L.linkedin, handle: "linkedin.com/in/" + (L.linkedin.split("/in/")[1] || "").replace(/\/$/, "").replace(/-[0-9a-z]{6,}$/, "") },
    L.x && { k: "x", label: "X", href: L.x, handle: "@" + L.x.replace(/\/$/, "").split("/").pop() },
    L.email && { k: "email", label: "Email", href: "mailto:" + L.email, handle: L.email },
    L.resume && { k: "resume", label: "Resume", href: L.resume, handle: "resume.pdf" }
  ].filter(Boolean);

  /* ---------- hero + status ---------- */
  const A = S.availability || {};
  const open = !!A.open;
  $("#role").textContent = S.role;
  // The "oo" in the name become a pair of eyes (see the eyes block further down).
  const firstName = S.first || S.short;
  $("#hi-text").textContent = `Hi, I'm ${firstName}.`; // what screen readers and search engines read
  const oo = firstName.toLowerCase().indexOf("oo");
  const eye = (c) => `<span class="eye">${esc(c)}<span class="bl"></span><i class="pupil" aria-hidden="true"></i></span>`;
  $("#first").innerHTML = oo < 0 ? esc(firstName)
    : esc(firstName.slice(0, oo)) + eye(firstName[oo]) + eye(firstName[oo + 1]) + esc(firstName.slice(oo + 2));
  $("#nick").textContent = S.short;
  const [lead, ...rest] = S.intro || [];
  $("#lead").innerHTML = lead || "";
  $("#more").innerHTML = rest.map((p) => `<p>${p}</p>`).join("");
  $("#loc").textContent = S.location;
  $("#st-label").textContent = open ? A.openLabel : A.label;
  $("#st-note").textContent = open ? A.openNote : A.note;
  $("#st-dot").classList.toggle("open", open);
  $("#hero-links").innerHTML = linkList
    .map((l) => `<li><a href="${esc(l.href)}" ${l.k === "resume" ? "download" : l.k === "email" ? "" : 'target="_blank" rel="noopener"'} aria-label="${esc(l.label)}">${ICON[l.k]}<span>${esc(l.label)}</span></a></li>`).join("");

  const clockFmt = new Intl.DateTimeFormat("en-IN", { timeZone: S.timezone, hour: "2-digit", minute: "2-digit", hour12: false });
  const tzName = (() => {
    try { return new Intl.DateTimeFormat("en-IN", { timeZone: S.timezone, timeZoneName: "short" }).formatToParts(new Date()).find((p) => p.type === "timeZoneName").value; }
    catch { return ""; }
  })();
  $("#tz").textContent = tzName;
  const tick = () => { $("#clock").textContent = clockFmt.format(new Date()); };
  tick(); setInterval(tick, 15000);

  /* ---------- lineage ---------- */
  const LEVEL = { daily: 4, solid: 3, working: 2, learning: 1 };
  const K = (S.knowledge || []).map((k) => ({ ...k, id: slug(k.name), lv: LEVEL[k.level] || 1 }));
  const byYear = [...K].sort((a, b) => a.year - b.year || a.name.localeCompare(b.name));
  const Y0 = byYear.length ? byYear[0].year : 1970;
  const Y1 = NOW_YEAR;
  const career = S.careerStartYear;
  $("#lin-range").textContent = `${Y0} → ${Y1}`;
  const tip = $("#lin-tip");
  const tipDefault = tip.innerHTML;
  const showTip = (ks) => {
    tip.innerHTML = ks.length === 1
      ? `<b>${ks[0].year} · ${esc(ks[0].name)}</b><br>${esc(ks[0].origin)}`
      : `<b>${ks[0].year}</b><br>${ks.map((k) => `<b>${esc(k.name)}.</b> ${esc(k.origin)}`).join("<br>")}`;
  };
  // one entry per year, so tools born the same year share a point
  const years = [];
  byYear.forEach((k) => { const g = years[years.length - 1]; g && g.year === k.year ? g.items.push(k) : years.push({ year: k.year, items: [k] }); });

  // Vertical (phones): decade markers, tap to expand, brass rail from the career year on.
  (function vertical() {
    const ol = $("#lin-v");
    let html = "", dec = null, meDone = false, mine = false;
    const meRow = () => `<li class="me mine"><div><span class="yr">${career}</span><span class="pt"></span><span class="nm">I start doing this for a living</span></div></li>`;
    years.forEach(({ year, items }) => {
      if (!meDone && career && year >= career) { html += meRow(); meDone = true; mine = true; }
      const d = Math.floor(year / 10) * 10;
      if (d !== dec) { dec = d; html += `<li class="dec${mine ? " mine" : ""}"><span>${d}s</span></li>`; }
      const ids = items.map((k) => k.id).join(" ");
      html += `<li class="ev${mine ? " mine" : ""}" data-id="${items[0].id}" data-ids="${ids}">
        <button type="button" aria-expanded="false" aria-controls="o-${year}">
          <span class="yr">${year}</span><span class="pt"></span><span class="nm">${items.map((k) => esc(k.name)).join('<i> · </i>')}</span><span class="chev">›</span>
        </button>
        <div class="org" id="o-${year}"><div>${items.map((k) => `<p>${items.length > 1 ? `<b>${esc(k.name)}.</b> ` : ""}${esc(k.origin)}</p>`).join("")}</div></div>
      </li>`;
    });
    if (!meDone && career) html += meRow();
    ol.innerHTML = html;
    ol.addEventListener("click", (e) => {
      const b = e.target.closest(".ev > button");
      if (!b) return;
      const li = b.parentElement, on = !li.classList.contains("open");
      li.classList.toggle("open", on);
      b.setAttribute("aria-expanded", on);
    });
  })();

  // Horizontal (md+): proportional ruler, labels stacked into tiers so they never collide.
  const H = $("#lin-h-track");
  (function horizontal() {
    const span = Math.max(1, Y1 - Y0);
    const pct = (y) => ((y - Y0) / span) * 100;
    let ticks = "", yrs = `<span style="left:0">${Y0}</span>`;
    for (let y = Y0; y <= Y1; y++) ticks += `<i class="${y % 10 === 0 ? "d" : ""}" style="left:${pct(y)}%"></i>`;
    for (let y = Math.ceil((Y0 + 4) / 10) * 10; y < Y1 - 3; y += 10) yrs += `<span style="left:${pct(y)}%">${y}</span>`;
    yrs += `<span style="left:100%">${Y1}</span>`;
    const me = career ? `<div class="me" style="left:${pct(career)}%"><span>me →</span></div>` : "";
    const pts = years.map(({ year, items }) => `<button type="button" class="pt" tabindex="-1" data-ids="${items.map((k) => k.id).join(" ")}" style="left:${pct(year)}%" aria-label="${year}: ${esc(items.map((k) => k.name).join(", "))}"><span class="lb">${items.map((k) => esc(k.name)).join("<i> · </i>")}</span><span class="dt"></span><span class="st"></span></button>`).join("");
    H.innerHTML = `<div class="ticks">${ticks}</div><div class="yrs">${yrs}</div>${me}${pts}`;

    const ids = (p) => p.dataset.ids.split(" ");
    H.addEventListener("mouseover", (e) => { const p = e.target.closest(".pt"); if (p) hot(ids(p), true); });
    H.addEventListener("mouseout", (e) => { const p = e.target.closest(".pt"); if (p && !p.contains(e.relatedTarget)) hot(ids(p), false); });
    H.addEventListener("click", (e) => { const p = e.target.closest(".pt"); if (p) hot(ids(p), true); });
  })();

  function layoutH() {
    if (!H.offsetParent) return; // hidden on phones
    // STEP fits a label plus its dot, so a higher tier never sits on a lower tier's dot
    const W = H.clientWidth, GAP = 12, STEP = 38, BASE = 10;
    const tiers = [];
    $$(".pt", H).forEach((p) => {
      const lb = $(".lb", p);
      lb.style.transform = "";
      const x = (parseFloat(p.style.left) / 100) * W, w = lb.offsetWidth;
      const dx = Math.max(0, w / 2 - x) - Math.max(0, x + w / 2 - W);
      const left = x - w / 2 + dx, right = x + w / 2 + dx;
      let t = tiers.findIndex((end) => end + GAP <= left);
      if (t === -1) t = tiers.length < 6 ? tiers.length : tiers.indexOf(Math.min(...tiers));
      tiers[t] = right;
      $(".st", p).style.height = BASE + t * STEP + "px";
      if (dx) lb.style.transform = `translateX(${dx}px)`;
    });
    H.style.height = 36 + 6 + 9 + 6 + 16 + BASE + Math.max(0, tiers.length - 1) * STEP + 8 + "px";
  }

  function hot(idList, on) {
    const list = [].concat(idList);
    list.forEach((id) => $$(`.lin-h .pt[data-ids~="${id}"]`).forEach((n) => n.classList.toggle("hot", on)));
    const ks = list.map((id) => K.find((x) => x.id === id)).filter(Boolean);
    if (on && ks.length) showTip(ks); else tip.innerHTML = tipDefault;
  }

  /* ---------- skills: grouped by area, timeline as a second tab ---------- */
  const AREAS = [
    ["frontend", "Frontend"],
    ["backend", "Backend & languages"],
    ["devops", "DevOps & CI/CD"],
    ["linux", "Linux & shell"],
    ["mobile", "Mobile"]
  ];
  $("#groups").innerHTML = AREAS.map(([a, label]) => {
    const items = K.filter((k) => k.area === a).sort((x, y) => y.lv - x.lv || x.year - y.year);
    if (!items.length) return "";
    return `<div class="grp" data-reveal>
      <h3><span>${esc(label)}</span><small>${items.length}</small></h3>
      <ul>${items.map((k) => `<li>
        <div class="row"><b>${esc(k.name)}</b><span class="lvl" title="${esc(k.level)}"><i class="lv lv${k.lv}"></i><span class="lvw">${esc(k.level)}</span></span></div>
        <p>${esc(k.use)}</p>
        <details><summary>born ${k.year}</summary><p>${esc(k.origin)}</p></details>
      </li>`).join("")}</ul>
    </div>`;
  }).join("");

  const tabs = $$('[role="tab"]');
  const showView = (tab, focus) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute("aria-selected", on);
      t.tabIndex = on ? 0 : -1;
      $("#" + t.getAttribute("aria-controls")).hidden = !on;
    });
    if (focus) tab.focus();
    if (tab.id === "tab-time") requestAnimationFrame(layoutH);
    store.set("skills-view", tab.id);
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => showView(t));
    t.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      e.preventDefault();
      showView(tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length], true);
    });
  });
  if (store.get("skills-view") === "tab-time") showView($("#tab-time"));

  /* ---------- projects ---------- */
  const U = S.githubUser;
  const LANG = { TypeScript: "#3178c6", JavaScript: "#f1e05a", Rust: "#dea584", Go: "#00add8", Python: "#3572a5", HTML: "#e34c26", CSS: "#663399", Svelte: "#ff3e00" };
  const pj = $("#pj");
  pj.innerHTML = (S.projects || []).map((p) => {
    const url = `https://github.com/${U}/${p.repo}`;
    return `<article class="card${p.featured ? " feat" : ""}" data-repo="${esc(p.repo)}" data-reveal>
      ${p.featured ? '<span class="badge">featured</span>' : ""}
      <div class="top"><span>${esc(p.kind || "")}</span><span class="meta"></span></div>
      <h3><a href="${url}" target="_blank" rel="noopener">${esc(p.repo)}</a></h3>
      <p>${esc(p.desc)}</p>
      <ul class="tags">${(p.stack || []).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
      <div class="ft">
        <span class="lang"></span>
        <span style="display:flex;gap:16px">${p.live ? `<a href="${esc(p.live)}" target="_blank" rel="noopener">live ${ICON.external}</a>` : ""}<span class="arr" aria-hidden="true">↗</span></span>
      </div>
    </article>`;
  }).join("") + `<a class="card more" href="https://github.com/${U}?tab=repositories" target="_blank" rel="noopener" data-reveal>
      <div class="top"><span>github</span><span class="meta" id="repo-count"></span></div>
      <h3>Everything else lives on GitHub.</h3>
      <span class="big-arr" aria-hidden="true">↗</span>
    </a>`;

  const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  const ago = (iso) => {
    const s = (new Date(iso) - Date.now()) / 1000;
    const units = [["year", 31536000], ["month", 2592000], ["week", 604800], ["day", 86400], ["hour", 3600], ["minute", 60]];
    for (const [u, n] of units) if (Math.abs(s) >= n) return rtf.format(Math.round(s / n), u);
    return "just now";
  };
  function paintRepos(repos) {
    const map = new Map(repos.map((r) => [r.name.toLowerCase(), r]));
    $$(".card[data-repo]").forEach((c) => {
      const r = map.get(c.dataset.repo.toLowerCase()); if (!r) return;
      $(".meta", c).innerHTML = `${r.stargazers_count ? `<span class="star">★ ${r.stargazers_count}</span>` : ""}<span>updated ${esc(ago(r.pushed_at))}</span>`;
      if (r.language) $(".lang", c).innerHTML = `<i style="background:${LANG[r.language] || "var(--dim)"}"></i>${esc(r.language)}`;
    });
    const n = repos.filter((r) => !r.fork).length;
    $("#repo-count").textContent = `${n} public repos`;
  }
  (async function repos() {
    const KEY = "gh-repos-v1", cached = store.get(KEY);
    if (cached) paintRepos(cached.d);
    if (cached && Date.now() - cached.t < 6 * 3600e3) return;
    try {
      const res = await fetch(`https://api.github.com/users/${U}/repos?per_page=100&sort=pushed`, { headers: { Accept: "application/vnd.github+json" } });
      if (!res.ok) return;
      const d = (await res.json()).map(({ name, stargazers_count, pushed_at, language, fork }) => ({ name, stargazers_count, pushed_at, language, fork }));
      store.set(KEY, { t: Date.now(), d });
      paintRepos(d);
    } catch { /* offline or rate limited: cards still read fine */ }
  })();

  /* ---------- now ---------- */
  $("#nw").innerHTML = (S.now || []).map((n) => `<li data-reveal>
    <span class="k ${esc(n.kind)}">${esc(n.kind)}</span><h3>${esc(n.title)}</h3><p>${esc(n.body)}</p></li>`).join("");
  $("#nw-upd").textContent = S.nowUpdated ? `Last updated · ${S.nowUpdated}` : "";

  const offList = S.off || [];
  $("#off").innerHTML = offList.map((o) => `<li><span class="k ${esc(o.kind)}">${esc(o.kind)}</span><b>${esc(o.title)}</b><p>${esc(o.body)}</p></li>`).join("");
  if (!offList.length) $(".off").remove();

  /* ---------- experience ---------- */
  $("#xp").innerHTML = (S.experience || []).map((x) => {
    const cur = /present|now/i.test(x.to);
    return `<li class="${cur ? "cur" : ""}" data-reveal>
      <div class="when"><span>${esc(x.from)} — ${esc(x.to)}</span>${cur ? "<em>now</em>" : ""}</div>
      <div class="body">
        <h3>${esc(x.role)} <span>@ ${esc(x.org)}</span></h3>
        <p class="pl">${esc(x.place || "")}</p>
        ${x.summary ? `<p class="sm">${esc(x.summary)}</p>` : ""}
        ${(x.points || []).length ? `<ul>${x.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
        <div class="tags">${(x.stack || []).map((t) => `<span>${esc(t)}</span>`).join("")}</div>
      </div></li>`;
  }).join("");

  const eduList = S.education || [];
  $("#edu").innerHTML = eduList.map((e) => `<li><span class="y">${esc(e.year)}</span><span>${esc(e.title)}</span></li>`).join("");
  if (!eduList.length) $(".edu").remove();

  /* ---------- contact ---------- */
  const title = open ? A.openTitle : A.title;
  const [t1, ...t2] = String(title).split(", ");
  $("#ct-h").innerHTML = t2.length ? `${esc(t1)},<br><span>${esc(t2.join(", "))}</span>` : `<span>${esc(title)}</span>`;
  $("#ct-body").textContent = open ? A.openBody : A.body;
  $("#ct-label").textContent = open ? A.openLabel : A.label;
  $("#ct-dot").classList.toggle("open", open);
  $("#ct-links").innerHTML = linkList.map((l) => `<li data-reveal><a href="${esc(l.href)}" ${l.k === "resume" ? "download" : l.k === "email" ? "" : 'target="_blank" rel="noopener"'}>
    <b>${esc(l.label)}</b><small>${esc(l.handle)}</small><span class="arr" aria-hidden="true">↗</span></a></li>`).join("");

  $("#yr").textContent = NOW_YEAR;
  $("#f-name").textContent = S.name;

  /* ---------- nav, progress, active section ---------- */
  const nav = $("#nav"), bar = $("#progress"), menu = $("#menu"), links = $("#links");
  let ticking = false;
  const onScroll = () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
      nav.classList.toggle("solid", scrollY > 8 || links.classList.contains("open"));
      ticking = false;
    });
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  const setMenu = (on) => {
    links.classList.toggle("open", on);
    menu.setAttribute("aria-expanded", on);
    $("span", menu).textContent = on ? "close" : "menu";
    nav.classList.toggle("solid", on || scrollY > 8);
  };
  menu.addEventListener("click", () => setMenu(!links.classList.contains("open")));
  links.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("click", (e) => { if (links.classList.contains("open") && !nav.contains(e.target)) setMenu(false); });

  const secs = $$("main section[id]");
  const navA = $$("a", links);
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => {
      if (!e.isIntersecting) return;
      navA.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  secs.forEach((s) => io.observe(s));

  /* ---------- reveal on scroll ---------- */
  if ("IntersectionObserver" in window && !reduced) {
    const rv = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); rv.unobserve(e.target); }
    }), { rootMargin: "0px 0px -8% 0px" });
    $$("[data-reveal]").forEach((n, i, all) => {
      const sib = n.parentElement ? [...n.parentElement.children].indexOf(n) : 0;
      n.style.transitionDelay = Math.min(sib % 4, 3) * 70 + "ms";
      rv.observe(n);
    });
  } else {
    $$("[data-reveal]").forEach((n) => n.classList.add("in"));
  }

  /* ---------- keyboard ---------- */
  const dlg = $("#keys");
  $("#keys-btn").addEventListener("click", () => dlg.showModal());
  addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey || e.target.closest("input, textarea, select, [contenteditable]")) return;
    if (e.key === "Escape" && links.classList.contains("open")) return setMenu(false);
    if (dlg.open) return;
    const i = "12345".indexOf(e.key);
    if (i > -1 && secs[i + 1]) { e.preventDefault(); secs[i + 1].scrollIntoView({ behavior: reduced ? "auto" : "smooth" }); }
    else if (e.key === "t") scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    else if (e.key === "?") dlg.showModal();
  });

  /* ---------- layout pass for the horizontal timeline ---------- */
  let rz;
  addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(layoutH, 120); });
  layoutH();
  if (document.fonts) document.fonts.ready.then(layoutH);

  /* ---------- eyes: the two o's blink, look where you scroll, follow the mouse ---------- */
  (function eyes() {
    const E = $$(".hi .eye");
    if (E.length !== 2) return;
    let maxX = 0, maxY = 0;

    // Put each pupil in the middle of the o's counter, measured from the real glyph.
    function measure() {
      const fs = parseFloat(getComputedStyle(E[0]).fontSize);
      const ctx = document.createElement("canvas").getContext("2d");
      ctx.font = `800 ${fs}px "JetBrains Mono", monospace`;
      const m = ctx.measureText("o");
      const L = m.actualBoundingBoxLeft, R = m.actualBoundingBoxRight, A = m.actualBoundingBoxAscent, D = m.actualBoundingBoxDescent;
      const w = L + R, h = A + D;
      if (!w || !h) return;
      maxX = w * 0.11; maxY = h * 0.15;
      E.forEach((e) => {
        const base = $(".bl", e).offsetTop;
        const cy = base - (A - D) / 2;
        e.style.setProperty("--cx", (R - L) / 2 + "px");
        e.style.setProperty("--cy", cy + "px");
        e.style.setProperty("--pd", w * 0.25 + "px");
        e.style.setProperty("--oy", cy + "px");
      });
    }
    measure();
    if (document.fonts) document.fonts.ready.then(measure);
    addEventListener("resize", () => { clearTimeout(measure.t); measure.t = setTimeout(measure, 150); });

    const look = (x, y) => E.forEach((e) => { e.style.setProperty("--px", x * maxX + "px"); e.style.setProperty("--py", y * maxY + "px"); });
    const blink = () => E.forEach((e) => { e.classList.remove("blink"); void e.offsetWidth; e.classList.add("blink"); });
    E.forEach((e) => e.addEventListener("animationend", () => e.classList.remove("blink")));

    if (reduced) return; // pupils stay centred, no motion

    // blink on a loose, human-ish rhythm; pause while the name is off screen
    let visible = true, bt;
    const schedule = () => {
      clearTimeout(bt);
      bt = setTimeout(() => {
        if (visible && !document.hidden) { blink(); if (Math.random() < 0.25) setTimeout(blink, 260); }
        schedule();
      }, 2400 + Math.random() * 3600);
    };
    schedule();
    new IntersectionObserver(([en]) => { visible = en.isIntersecting; }).observe($(".hi"));
    $(".hi").addEventListener("pointerenter", blink);
    $(".hi").addEventListener("click", blink);

    // follow the mouse (fine pointers only)
    let pointer = null;
    if (matchMedia("(pointer: fine)").matches) {
      addEventListener("pointermove", (e) => {
        pointer = [e.clientX, e.clientY];
        if (scrolling) return;
        const r = E[0].getBoundingClientRect(), r2 = E[1].getBoundingClientRect();
        const cx = (r.left + r2.right) / 2, cy = (r.top + r.bottom) / 2;
        const dx = e.clientX - cx, dy = e.clientY - cy, d = Math.hypot(dx, dy) || 1;
        const k = Math.min(1, d / 240);
        look((dx / d) * k, (dy / d) * k);
      }, { passive: true });
    }

    // look down while scrolling down, up while scrolling up
    let lastY = scrollY, scrolling = false, st;
    addEventListener("scroll", () => {
      if (!visible) { lastY = scrollY; return; }
      const dir = Math.sign(scrollY - lastY); lastY = scrollY;
      if (!dir) return;
      scrolling = true;
      look(0, dir);
      clearTimeout(st);
      st = setTimeout(() => { scrolling = false; if (!pointer) look(0, 0); }, 650);
    }, { passive: true });
  })();

  /* ---------- PWA: install, offline, service worker ---------- */
  const toast = $("#toast");
  let tt;
  const say = (m) => { toast.textContent = m; toast.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove("on"), 3200); };
  addEventListener("offline", () => say("You're offline. This page still works."));
  addEventListener("online", () => say("Back online."));

  let deferred;
  const inst = $("#install");
  addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferred = e; inst.hidden = false; });
  inst.addEventListener("click", async () => {
    if (!deferred) return;
    deferred.prompt();
    await deferred.userChoice;
    deferred = null; inst.hidden = true;
  });
  addEventListener("appinstalled", () => { inst.hidden = true; say("Installed. Find it on your home screen."); });

  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }
})();
