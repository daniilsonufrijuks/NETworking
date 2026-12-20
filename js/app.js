(() => {
  "use strict";

  /* ======================================================================
     Data
     ====================================================================== */
  const NET = window.NET;
  const TOPICS = [...NET.topics].sort((a, b) => a.num - b.num);
  const T = Object.fromEntries(TOPICS.map((t) => [t.id, t]));
  TOPICS.forEach((t) =>
    t.questions.forEach((q, i) => {
      q.id = `${t.id}:${i}`;
      q.topic = t.id;
    })
  );
  const QBYID = Object.fromEntries(TOPICS.flatMap((t) => t.questions).map((q) => [q.id, q]));
  const UNIT_COLORS = ["#58cc02", "#1cb0f6", "#ce82ff", "#ff9600", "#2fb36d", "#ff5c8a", "#00b3a4", "#7c6cf2"];

  /* ======================================================================
     Helpers
     ====================================================================== */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const shuffle = (arr) => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const sample = (a, n) => shuffle(a).slice(0, n);
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const rand = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const el = (html) => {
    const t = document.createElement("template");
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  };
  const pad = (n) => String(n).padStart(2, "0");
  const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const yesterdayKey = () => {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return dayKey(d);
  };
  const fmtTime = (ms) => {
    const s = Math.round(ms / 1000);
    return `${Math.floor(s / 60)}:${pad(s % 60)}`;
  };
  const topicColor = (t) => (t.layers.length >= 4 ? "var(--purple)" : `var(--l${t.layers[t.layers.length - 1]})`);
  const view = $("#view");

  const ICONS = {
    learn: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    map: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    arcade: '<rect x="2" y="6" width="20" height="12" rx="6"/><line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/><circle cx="15" cy="13" r="1"/><circle cx="18" cy="11" r="1"/>',
    exam: '<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/><path d="m9 14 2 2 4-4"/>',
    me: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    bolt: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    close: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    back: '<polyline points="15 18 9 12 15 6"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    video: '<rect x="2" y="5" width="15" height="14" rx="2"/><polygon points="22 8 17 12 22 16 22 8"/>',
    logo: '<circle cx="12" cy="5" r="2.6"/><circle cx="5" cy="19" r="2.6"/><circle cx="19" cy="19" r="2.6"/><path d="M12 7.6v4.4M12 12l-5.2 5M12 12l5.2 5"/>'
  };
  const icon = (name, cls = "nav-icon") =>
    `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;

  const TROPHY = `<svg class="trophy" viewBox="0 0 64 64" aria-hidden="true">
    <path d="M18 12H9v4a10 10 0 0 0 10 10M46 12h9v4a10 10 0 0 1-10 10" fill="none" stroke="#e5a800" stroke-width="4" stroke-linecap="round"/>
    <path d="M17 7h30v15a15 15 0 0 1-30 0z" fill="#ffc800"/>
    <path d="M24 10h4v12a8 8 0 0 1-4-6z" fill="#fff" opacity=".35"/>
    <rect x="28" y="36" width="8" height="9" fill="#e5a800"/>
    <rect x="19" y="45" width="26" height="9" rx="3" fill="#ffc800"/>
    <rect x="19" y="51" width="26" height="3" rx="1.5" fill="#e5a800"/>
  </svg>`;

  /* ======================================================================
     Persistent state
     ====================================================================== */
  const KEY = "netlingo:v1";
  const defaults = () => ({
    xp: 0,
    streak: 0,
    lastDay: null,
    day: null,
    dayXp: 0,
    goal: 50,
    topics: {},
    mistakes: [],
    arcade: {},
    exams: [],
    settings: { theme: "auto", sound: true, lv: true }
  });
  const Store = {
    s: defaults(),
    load() {
      try {
        const raw = JSON.parse(localStorage.getItem(KEY) || "null");
        if (raw) {
          this.s = Object.assign(defaults(), raw);
          this.s.settings = Object.assign(defaults().settings, raw.settings || {});
        }
      } catch {
        this.s = defaults();
      }
    },
    save() {
      try {
        localStorage.setItem(KEY, JSON.stringify(this.s));
      } catch {
        /* storage full or disabled */
      }
    }
  };

  const prog = (id) => Store.s.topics[id] || { best: 0, runs: 0 };
  const starCount = (best) => (best >= 100 ? 3 : best >= 80 ? 2 : best >= 50 ? 1 : 0);
  const starsHtml = (best) => {
    const n = starCount(best);
    return `<span class="stars" aria-label="${n} of 3 stars">${"<b>★</b>".repeat(n)}${"★".repeat(3 - n)}</span>`;
  };
  const streakNow = () => {
    const s = Store.s;
    return s.lastDay === dayKey() || s.lastDay === yesterdayKey() ? s.streak : 0;
  };
  const dayXp = () => (Store.s.day === dayKey() ? Store.s.dayXp : 0);
  const levelInfo = (xp) => {
    const step = 40;
    const level = Math.floor(Math.sqrt(xp / step)) + 1;
    const lo = (level - 1) ** 2 * step;
    const hi = level ** 2 * step;
    return { level, pct: Math.round(((xp - lo) / (hi - lo)) * 100), toNext: hi - xp };
  };

  function addXp(n) {
    if (n <= 0) return;
    const s = Store.s;
    const today = dayKey();
    const before = dayXp();
    if (s.day !== today) {
      s.day = today;
      s.dayXp = 0;
    }
    s.dayXp += n;
    s.xp += n;
    if (s.lastDay !== today) {
      s.streak = s.lastDay === yesterdayKey() ? s.streak + 1 : 1;
      s.lastDay = today;
    }
    Store.save();
    renderStats();
    if (before < s.goal && s.dayXp >= s.goal) setTimeout(() => toast("Daily goal reached! Keep the streak alive."), 600);
  }
  function addMistake(id) {
    const m = Store.s.mistakes;
    if (!m.includes(id)) m.push(id);
    Store.save();
  }
  function removeMistake(id) {
    const m = Store.s.mistakes;
    const i = m.indexOf(id);
    if (i >= 0) {
      m.splice(i, 1);
      Store.save();
    }
  }

  /* ======================================================================
     Sound
     ====================================================================== */
  const Sound = {
    ctx: null,
    play(type) {
      if (!Store.s.settings.sound) return;
      try {
        this.ctx = this.ctx || new (window.AudioContext || window.webkitAudioContext)();
        const c = this.ctx;
        const seq =
          type === "ok" ? [660, 990] : type === "bad" ? [260, 180] : type === "tick" ? [880] : [523, 659, 784, 1047];
        seq.forEach((f, i) => {
          const o = c.createOscillator();
          const g = c.createGain();
          o.type = type === "bad" ? "triangle" : "sine";
          o.frequency.value = f;
          const t = c.currentTime + i * 0.09;
          g.gain.setValueAtTime(0.0001, t);
          g.gain.exponentialRampToValueAtTime(0.14, t + 0.02);
          g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
          o.connect(g).connect(c.destination);
          o.start(t);
          o.stop(t + 0.22);
        });
      } catch {
        /* audio unavailable */
      }
    }
  };

  /* ======================================================================
     Shell
     ====================================================================== */
  const NAV = [
    ["#/", "learn", "Learn"],
    ["#/map", "map", "Map"],
    ["#/arcade", "arcade", "Arcade"],
    ["#/exam", "exam", "Exam"],
    ["#/me", "me", "Me"]
  ];
  const brandHtml = `<a class="brand" href="#/"><span class="brand-mark">${icon("logo", "nav-icon")}</span>NetLingo</a>`;

  function renderShell() {
    $("#sidebar").innerHTML = `${brandHtml}
      <nav>${NAV.map(([h, i, l]) => `<a href="${h}" data-nav="${h}">${icon(i)}<span>${l}</span></a>`).join("")}</nav>
      <div class="side-foot">Built from the networking exam outline. Watch the matching
        <a href="${NET.channel}" target="_blank" rel="noopener">PowerCert</a> videos for each topic.</div>`;
    $("#tabbar").innerHTML = NAV.map(
      ([h, i, l]) => `<a href="${h}" data-nav="${h}">${icon(i)}<span>${l}</span></a>`
    ).join("");
  }

  function renderStats() {
    const s = Store.s;
    const st = streakNow();
    $("#topbar").innerHTML = `${brandHtml}
      <div class="stats">
        <a class="stat streak ${st ? "" : "off"}" href="#/me" title="Day streak">${icon("flame")}<span>${st}</span></a>
        <a class="stat xp" href="#/me" title="Total XP">${icon("bolt")}<span>${s.xp}</span></a>
        <a class="stat goal" href="#/me" title="Daily goal">${icon("target")}<span>${Math.min(dayXp(), s.goal)}/${s.goal}</span></a>
      </div>`;
  }

  function setActiveNav(path) {
    const seg = path.split("/")[1] || "";
    const map = { "": "#/", topic: "#/", lesson: "#/", practice: "#/", cards: "#/", review: "#/", map: "#/map", glossary: "#/map", arcade: "#/arcade", exam: "#/exam", me: "#/me" };
    const active = map[seg] || "#/";
    $$("[data-nav]").forEach((a) => a.classList.toggle("active", a.dataset.nav === active));
  }

  function applySettings() {
    const st = Store.s.settings;
    if (st.theme === "auto") document.documentElement.removeAttribute("data-theme");
    else document.documentElement.dataset.theme = st.theme;
    document.body.classList.toggle("hidden-lv", !st.lv);
    const dark =
      st.theme === "dark" || (st.theme === "auto" && matchMedia("(prefers-color-scheme: dark)").matches);
    $('meta[name="theme-color"]').setAttribute("content", dark ? "#131f24" : "#f7f7f5");
  }

  let toastTimer;
  function toast(text) {
    const t = $("#toast");
    t.textContent = text;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
  }

  /* ======================================================================
     Router
     ====================================================================== */
  let cleanups = [];
  const onCleanup = (fn) => cleanups.push(fn);
  function go(hash) {
    if (location.hash === hash) router();
    else location.hash = hash;
  }

  const routes = [
    [/^\/$/, viewHome],
    [/^\/topic\/([\w-]+)$/, viewTopic],
    [/^\/lesson\/([\w-]+)$/, (id) => startTopicLesson(id, false)],
    [/^\/practice\/([\w-]+)$/, (id) => startTopicLesson(id, true)],
    [/^\/cards\/([\w-]+)$/, viewCards],
    [/^\/map$/, viewMap],
    [/^\/glossary$/, viewGlossary],
    [/^\/arcade$/, viewArcade],
    [/^\/arcade\/([\w-]+)$/, playArcade],
    [/^\/exam$/, viewExam],
    [/^\/exam\/(\d+)$/, (n) => startExam(+n)],
    [/^\/review$/, startReview],
    [/^\/me$/, viewMe]
  ];

  function router() {
    cleanups.forEach((fn) => fn());
    cleanups = [];
    document.body.classList.remove("focus");
    const path = location.hash.replace(/^#/, "") || "/";
    setActiveNav(path);
    for (const [re, fn] of routes) {
      const m = path.match(re);
      if (m) {
        fn(...m.slice(1));
        window.scrollTo(0, 0);
        return;
      }
    }
    viewHome();
  }

  /* ======================================================================
     Home: the learning path
     ====================================================================== */
  const OFFSETS = [0, 48, 72, 48, 0, -48, -72, -48];

  function viewHome() {
    const s = Store.s;
    const next = TOPICS.find((t) => prog(t.id).best < 80) || TOPICS[0];
    const goalPct = Math.min(100, Math.round((dayXp() / s.goal) * 100));
    const mastered = TOPICS.filter((t) => prog(t.id).best >= 80).length;
    let gi = 0;

    let html = `
      <section class="card hello">
        <div class="hello-top">
          <div class="goal-ring" style="--p:${goalPct}"><span>${goalPct}%</span></div>
          <div>
            <span class="kicker">Daily goal · ${Math.min(dayXp(), s.goal)}/${s.goal} XP</span>
            <h1>${mastered ? `${mastered}/${TOPICS.length} topics mastered` : "Learn networking, one bite at a time"}</h1>
          </div>
        </div>
        <div class="row">
          <a class="btn" href="#/lesson/${next.id}">${prog(next.id).runs ? "Continue" : "Start"}: ${esc(next.title)}</a>
        </div>
      </section>

      <div class="quick-grid" style="margin-top:12px">
        <a class="card quick" href="#/map"><strong>Network map</strong><span>See where every topic sits in OSI / TCP-IP</span></a>
        <a class="card quick" href="#/review"><strong>Fix mistakes (${s.mistakes.length})</strong><span>Practice questions you got wrong</span></a>
        <a class="card quick" href="#/arcade"><strong>Arcade</strong><span>Binary, ports, IPv6, switch &amp; IOS games</span></a>
      </div>`;

    NET.units.forEach((u, ui) => {
      const ts = u.topics.map((id) => T[id]).filter(Boolean);
      const pct = Math.round(ts.reduce((a, t) => a + prog(t.id).best, 0) / ts.length);
      html += `
        <section class="unit">
          <header class="unit-head" style="--u:${UNIT_COLORS[ui % UNIT_COLORS.length]}">
            <div>
              <small>Unit ${ui + 1}</small>
              <h2>${esc(u.title)}</h2>
              <p>${esc(u.desc)}</p>
              <span class="lv">${esc(u.lv)}</span>
            </div>
            <span class="unit-pct">${pct}%</span>
          </header>
          <div class="path">
            ${ts.map((t) => nodeHtml(t, OFFSETS[gi++ % OFFSETS.length], t === next)).join("")}
          </div>
        </section>`;
    });

    const bestExam = Store.s.exams.reduce((m, e) => Math.max(m, e.pct), 0);
    html += `
      <section class="unit">
        <div class="path">
          <div class="node-wrap boss" style="--x:0px">
            <a class="node" href="#/exam" style="--p:${bestExam}"><span class="node-btn" style="--c:var(--purple)">EXAM</span></a>
            <div class="node-label">Final boss: mock exam<small>Best score ${bestExam}%</small></div>
          </div>
        </div>
      </section>`;

    view.innerHTML = html;
  }

  function nodeHtml(t, x, isNext) {
    const p = prog(t.id);
    const cls = p.best >= 80 ? "done" : "";
    return `
      <div class="node-wrap" style="--x:${x}px">
        <a class="node ${cls} ${isNext ? "next" : ""}" href="#/topic/${t.id}" style="--p:${p.best}" aria-label="${esc(t.title)}">
          <span class="node-btn" style="--c:${topicColor(t)}">${esc(t.abbr)}</span>
        </a>
        <div class="node-label">${t.num}. ${esc(t.title)}<small class="lv">${esc(t.lv)}</small></div>
        ${starsHtml(p.best)}
      </div>`;
  }

  /* ======================================================================
     Topic page: the full anatomy of a topic
     ====================================================================== */
  function treeHtml(node) {
    const d = node.d ? ` <small>${esc(node.d)}</small>` : "";
    if (!node.c || !node.c.length) return `<li><span class="leaf">${esc(node.n)}${d}</span></li>`;
    return `<li><details open><summary>${esc(node.n)}${d}</summary><ul>${node.c.map(treeHtml).join("")}</ul></details></li>`;
  }

  function viewTopic(id) {
    const t = T[id];
    if (!t) return go("#/");
    const p = prog(id);
    const idx = TOPICS.indexOf(t);
    const prev = TOPICS[idx - 1];
    const next = TOPICS[idx + 1];
    const unit = NET.units.find((u) => u.topics.includes(id));
    const a = t.anatomy;

    view.innerHTML = `
      <a class="back" href="#/">${icon("back")} Learning path</a>

      <section class="card hero" style="--c:${topicColor(t)}">
        <div class="hero-top">
          <div class="badge">${esc(t.abbr)}</div>
          <div>
            <span class="kicker">Exam topic ${t.num}${unit ? ` · ${esc(unit.title)}` : ""}</span>
            <h1>${esc(t.title)}</h1>
            <div class="lv">${esc(t.lv)}</div>
          </div>
        </div>
        <p class="summary">${esc(t.summary)}</p>
        <div class="chips">
          ${t.layers.length === 7 ? `<span class="chip">All OSI layers</span>` : t.layers.map((n) => `<span class="chip layer L${n}">L${n} ${esc(NET.layers.find((l) => l.n === n).name)}</span>`).join("")}
        </div>
        <dl class="meta">
          <dt>TCP/IP</dt><dd>${esc(t.tcpip)}</dd>
          <dt>PDU</dt><dd>${esc(t.pdu)}</dd>
          <dt>Progress</dt><dd>${p.runs ? `best ${p.best}% · ${p.runs} run${p.runs > 1 ? "s" : ""}` : "not started"} ${starsHtml(p.best)}</dd>
        </dl>
        <div class="actions">
          <a class="btn" href="#/lesson/${id}">Start lesson</a>
          <a class="btn btn-blue" href="#/practice/${id}">Practice all ${t.questions.length}</a>
          <a class="btn btn-ghost" href="#/cards/${id}">Flashcards</a>
          <a class="btn btn-ghost" href="${NET.videoUrl(t.video)}" target="_blank" rel="noopener">${icon("video")} PowerCert video</a>
        </div>
      </section>

      <section class="section">
        <h2>Anatomy</h2>
        <div class="anatomy">
          <div class="card what"><h3><i>?</i>What is it</h3><p>${esc(a.what)}</p></div>
          <div class="card why"><h3><i>!</i>Why it's used</h3><p>${esc(a.why)}</p></div>
          <div class="card how"><h3><i>⚙</i>How it works</h3><p>${esc(a.how)}</p></div>
          <div class="card where"><h3><i>⌖</i>Where it's used</h3><p>${esc(a.where)}</p></div>
        </div>
      </section>

      <section class="section">
        <h2>Which layers?</h2>
        <div class="ladder">
          ${NET.layers.map((l) => `
            <div class="ladder-row ${t.layers.includes(l.n) ? "on" : ""}" style="--lc:var(--l${l.n})">
              <b>L${l.n}</b>
              <span>${esc(l.name)} <span class="lv">· ${esc(l.lv)}</span></span>
              <small>${esc(l.tcpip)}</small>
            </div>`).join("")}
        </div>
      </section>

      <section class="section">
        <h2>Building blocks <span class="count">${t.parts.length}</span></h2>
        <div class="parts">
          ${t.parts.map(([n, d]) => `<div class="part"><strong>${esc(n)}</strong><span>${esc(d)}</span></div>`).join("")}
        </div>
      </section>

      <section class="section">
        <h2>Key numbers</h2>
        <div class="numbers">
          ${t.numbers.map(([v, m]) => `<div class="number"><strong>${esc(v)}</strong><span>${esc(m)}</span></div>`).join("")}
        </div>
      </section>

      <section class="section">
        <h2>Exam traps</h2>
        <ul class="traps">${t.traps.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        ${t.mnemonic ? `<div class="mnemonic">${esc(t.mnemonic)}</div>` : ""}
      </section>

      <section class="section">
        <h2>Concept map</h2>
        <div class="card tree"><ul>${treeHtml(t.tree)}</ul></div>
      </section>

      <section class="section">
        <h2>Key terms <span class="count">EN · LV</span></h2>
        <div class="terms">
          ${t.terms.map(([en, lv, d]) => `<div class="term-row"><strong>${esc(en)}</strong><em>${esc(lv)}</em><span>${esc(d)}</span></div>`).join("")}
        </div>
      </section>

      <section class="section">
        <h2>Connected topics</h2>
        <div class="chips">
          ${t.related.map((r) => T[r]).filter(Boolean).map((r) => `<a class="chip" href="#/topic/${r.id}">${r.num}. ${esc(r.title)}</a>`).join("")}
        </div>
      </section>

      <div class="row stretch">
        ${prev ? `<a class="btn btn-ghost" href="#/topic/${prev.id}">‹ ${esc(prev.title)}</a>` : ""}
        <a class="btn" href="#/lesson/${id}">Start lesson</a>
        ${next ? `<a class="btn btn-ghost" href="#/topic/${next.id}">${esc(next.title)} ›</a>` : ""}
      </div>`;
  }

  /* ======================================================================
     Question widgets
     ====================================================================== */
  const norm = (s) => String(s).toLowerCase().replace(/[^a-z0-9:]/g, "");

  function answerText(q) {
    switch (q.t) {
      case "mc":
        return q.o[q.a];
      case "tf":
        return q.a ? "True" : "False";
      case "match":
        return q.p.map(([l, r]) => `${l} → ${r}`).join(" · ");
      case "order":
        return q.o.join(" → ");
      case "sort":
        return q.b.map((b, bi) => `${b}: ${q.i.filter((x) => x[1] === bi).map((x) => x[0]).join(", ")}`).join(" | ");
      case "type":
        return q.a[0];
      default:
        return "";
    }
  }

  function choiceWidget(options, correctIdx, onChange, { shuffleIt = true, cls = "" } = {}) {
    const opts = options.map((text, i) => ({ text, ok: i === correctIdx }));
    const list = shuffleIt ? shuffle(opts) : opts;
    const short = list.every((o) => o.text.length <= 26);
    const node = el(`<div class="${cls}"><div class="options ${short ? "grid2" : ""}">
      ${list.map((o, i) => `<button class="opt" data-i="${i}"><span class="key">${i + 1}</span><span>${esc(o.text)}</span></button>`).join("")}
    </div></div>`);
    let sel = -1;
    const btns = $$(".opt", node);
    const select = (i) => {
      sel = i;
      btns.forEach((b, j) => b.classList.toggle("selected", j === i));
      onChange();
    };
    node.addEventListener("click", (e) => {
      const b = e.target.closest(".opt");
      if (b && !b.disabled) select(+b.dataset.i);
    });
    return {
      node,
      ready: () => sel >= 0,
      check: () => list[sel].ok,
      lock: () => btns.forEach((b) => (b.disabled = true)),
      reveal() {
        btns.forEach((b, j) => {
          b.classList.remove("selected");
          if (list[j].ok) b.classList.add("correct");
          else if (j === sel) b.classList.add("wrong");
        });
      },
      key: (n) => n <= list.length && !btns[0].disabled && select(n - 1)
    };
  }

  const Widgets = {
    mc: (q, onChange) => choiceWidget(q.o, q.a, onChange),

    tf: (q, onChange) => choiceWidget(["True", "False"], q.a ? 0 : 1, onChange, { shuffleIt: false, cls: "tf" }),

    match(q, onChange) {
      const pairs = q.p.map(([l, r], i) => ({ l, r, i }));
      const L = shuffle(pairs);
      const R = shuffle(pairs);
      const node = el(`<div class="match">
        <div class="col l">${L.map((p) => `<button class="tile" data-side="l" data-i="${p.i}">${esc(p.l)}</button>`).join("")}</div>
        <div class="col r">${R.map((p) => `<button class="tile" data-side="r" data-i="${p.i}">${esc(p.r)}</button>`).join("")}</div>
      </div>`);
      let selL = null;
      let selR = null;
      let matched = 0;
      let mistakes = 0;
      const tryPair = () => {
        if (!selL || !selR) return;
        const a = selL;
        const b = selR;
        selL = selR = null;
        if (a.dataset.i === b.dataset.i) {
          [a, b].forEach((x) => {
            x.classList.remove("sel");
            x.classList.add("ok");
            x.disabled = true;
          });
          Sound.play("tick");
          setTimeout(() => [a, b].forEach((x) => x.classList.replace("ok", "gone")), 350);
          matched++;
          if (matched === pairs.length) onChange();
        } else {
          mistakes++;
          [a, b].forEach((x) => {
            x.classList.remove("sel");
            x.classList.add("bad");
          });
          setTimeout(() => [a, b].forEach((x) => x.classList.remove("bad")), 450);
        }
      };
      node.addEventListener("click", (e) => {
        const b = e.target.closest(".tile");
        if (!b || b.disabled) return;
        const side = b.dataset.side;
        const current = side === "l" ? selL : selR;
        $$(`.tile[data-side="${side}"]`, node).forEach((x) => x.classList.remove("sel"));
        if (current === b) {
          if (side === "l") selL = null;
          else selR = null;
          return;
        }
        b.classList.add("sel");
        if (side === "l") selL = b;
        else selR = b;
        tryPair();
      });
      return {
        node,
        auto: true,
        ready: () => matched === pairs.length,
        check: () => mistakes === 0,
        lock() {},
        reveal() {}
      };
    },

    order(q, onChange) {
      const items = q.o.map((text, i) => ({ text, i }));
      let pool = shuffle(items);
      for (let k = 0; k < 5 && pool.every((it, j) => it.i === j); k++) pool = shuffle(items);
      const vertical = items.some((it) => it.text.length > 16);
      const ans = [];
      let locked = false;
      const node = el(`<div class="order ${vertical ? "vertical" : ""}">
        <div class="order-ans" aria-label="Your answer"></div>
        <div class="order-hint">${vertical ? "Tap the steps in the right order. Tap a placed step to remove it." : "Tap to build the sequence."}</div>
        <div class="order-pool"></div>
      </div>`);
      const ansEl = $(".order-ans", node);
      const poolEl = $(".order-pool", node);
      const render = () => {
        ansEl.innerHTML = ans
          .map((it, k) => `<button class="tile" data-k="${k}">${vertical ? `<b>${k + 1}</b>` : ""}<span>${esc(it.text)}</span></button>`)
          .join("");
        poolEl.innerHTML = pool
          .map((it) => `<button class="tile ${ans.includes(it) ? "used" : ""}" data-i="${it.i}" ${ans.includes(it) ? 'tabindex="-1"' : ""}>${esc(it.text)}</button>`)
          .join("");
      };
      node.addEventListener("click", (e) => {
        if (locked) return;
        const b = e.target.closest(".tile");
        if (!b) return;
        if (b.parentElement === ansEl) ans.splice(+b.dataset.k, 1);
        else {
          const it = pool.find((x) => x.i === +b.dataset.i);
          if (ans.includes(it)) return;
          ans.push(it);
        }
        render();
        onChange();
      });
      render();
      return {
        node,
        ready: () => ans.length === items.length,
        check: () => ans.every((it, k) => it.i === k),
        lock: () => (locked = true),
        reveal() {
          $$(".tile", ansEl).forEach((b, k) => b.classList.add(ans[k].i === k ? "ok" : "bad"));
        }
      };
    },

    sort(q, onChange) {
      const items = shuffle(q.i.map(([text, b]) => ({ text, b })));
      const choice = items.map(() => -1);
      const node = el(`<div class="sort">
        ${items.map((it, k) => `
          <div class="sort-row" data-k="${k}">
            <div class="sort-item">${esc(it.text)}</div>
            <div class="seg">${q.b.map((b, bi) => `<button data-k="${k}" data-b="${bi}">${esc(b)}</button>`).join("")}</div>
          </div>`).join("")}
      </div>`);
      let locked = false;
      node.addEventListener("click", (e) => {
        const b = e.target.closest(".seg button");
        if (!b || locked) return;
        const k = +b.dataset.k;
        choice[k] = +b.dataset.b;
        $$(`.seg button[data-k="${k}"]`, node).forEach((x) => x.classList.toggle("on", x === b));
        onChange();
      });
      return {
        node,
        ready: () => choice.every((c) => c >= 0),
        check: () => items.every((it, k) => choice[k] === it.b),
        lock: () => (locked = true),
        reveal() {
          items.forEach((it, k) => {
            const row = $(`.sort-row[data-k="${k}"]`, node);
            const ok = choice[k] === it.b;
            row.classList.add(ok ? "ok" : "bad");
            if (!ok) $(`.seg button[data-b="${it.b}"]`, row).classList.add("right");
          });
        }
      };
    },

    type(q, onChange) {
      const node = el(`<div class="type">
        <input class="type-input ${q.mono ? "mono" : ""}" type="text" autocomplete="off" autocapitalize="off"
          autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="${esc(q.ph || "Type your answer")}" aria-label="Your answer">
      </div>`);
      const input = $("input", node);
      input.addEventListener("input", onChange);
      let ok = false;
      return {
        node,
        ready: () => input.value.trim().length > 0,
        check: () => (ok = q.a.some((a) => norm(a) === norm(input.value))),
        lock: () => (input.readOnly = true),
        reveal: () => input.classList.add(ok ? "ok" : "bad"),
        focus: () => matchMedia("(pointer: fine)").matches && input.focus()
      };
    }
  };

  const LABEL = {
    mc: "Choose the answer",
    tf: "True or false?",
    match: "Tap the matching pairs",
    order: "Put in order",
    sort: "Sort them",
    type: "Type the answer"
  };

  /* ======================================================================
     Lesson engine (lessons, review and exams)
     ====================================================================== */
  function runLesson({ questions, mode = "lesson", exitTo = "#/", onDone }) {
    document.body.classList.add("focus");
    const exam = mode === "exam";
    const queue = questions.map((q) => ({ q, tries: 0 }));
    const total = queue.length;
    const results = new Map();
    const started = Date.now();
    let done = 0;
    let combo = 0;
    let bestCombo = 0;
    let cur = null;
    let widget = null;
    let phase = "answer";

    view.innerHTML = `
      <div class="lesson">
        <div class="lesson-top">
          <button class="icon-btn" data-quit aria-label="Quit">${icon("close")}</button>
          <div class="progress"><i></i></div>
          <span class="pill" data-count></span>
        </div>
        <div class="lesson-body" data-body></div>
        <div class="lesson-foot" data-foot>
          <div class="foot-inner">
            <div class="foot-msg" data-msg aria-live="polite"></div>
            <button class="btn btn-block" data-action disabled>Check</button>
          </div>
        </div>
      </div>`;

    const body = $("[data-body]");
    const foot = $("[data-foot]");
    const msg = $("[data-msg]");
    const btn = $("[data-action]");
    const bar = $(".progress > i");
    const count = $("[data-count]");

    $("[data-quit]").onclick = () => {
      if (done === 0 || confirm("Quit now? Progress in this session will be lost.")) go(exitTo);
    };

    const updateBar = () => {
      bar.style.width = `${(done / total) * 100}%`;
      count.textContent = `${done}/${total}`;
    };

    function next() {
      if (!queue.length) return finish();
      cur = queue.shift();
      phase = "answer";
      const q = cur.q;
      const t = T[q.topic];
      widget = Widgets[q.t](q, onChange);
      const card = el(`<div class="fade-in q-${q.t}">
        <div class="q-tag ${cur.tries ? "redo" : ""}">${cur.tries ? "Previous mistake" : LABEL[q.t]}${
          combo >= 3 && !exam ? ` · <span class="combo">${combo} in a row!</span>` : ""
        }</div>
        <h2 class="q-title">${esc(q.q)}</h2>
        ${mode !== "lesson" ? `<div class="q-topic">${t.num}. ${esc(t.title)}</div>` : ""}
      </div>`);
      card.append(widget.node);
      body.replaceChildren(card);
      foot.className = "lesson-foot";
      msg.innerHTML = "";
      btn.textContent = exam ? "Next" : "Check";
      btn.disabled = !widget.ready();
      if (widget.focus) widget.focus();
      window.scrollTo(0, 0);
    }

    function onChange() {
      if (phase !== "answer") return;
      btn.disabled = !widget.ready();
      if (widget.auto && widget.ready()) setTimeout(check, 380);
    }

    function check() {
      if (phase !== "answer") return;
      phase = "feedback";
      const q = cur.q;
      const ok = widget.check();
      widget.lock();
      if (!results.has(q.id)) results.set(q.id, ok);
      if (ok) {
        combo++;
        bestCombo = Math.max(bestCombo, combo);
        removeMistake(q.id);
      } else {
        combo = 0;
        addMistake(q.id);
      }
      if (!ok && !exam && cur.tries < 2) {
        cur.tries++;
        queue.push(cur);
      } else {
        done++;
      }
      updateBar();

      if (exam) return next();

      Sound.play(ok ? "ok" : "bad");
      widget.reveal(ok);
      foot.className = `lesson-foot ${ok ? "ok" : "bad"}`;
      const praise = pick(["Nice!", "Correct!", "Great job!", "Excellent!", "You got it!"]);
      msg.innerHTML = ok
        ? `<h3>${icon("check")} ${praise}</h3>${q.x ? `<p>${esc(q.x)}</p>` : ""}`
        : `<h3>Correct answer:</h3><p class="answer">${esc(answerText(q))}</p>${q.x ? `<p>${esc(q.x)}</p>` : ""}`;
      btn.textContent = "Continue";
      btn.disabled = false;
    }

    function finish() {
      const correct = [...results.values()].filter(Boolean).length;
      onDone({
        total,
        correct,
        accuracy: total ? correct / total : 0,
        ms: Date.now() - started,
        bestCombo,
        answered: questions.map((q) => ({ q, ok: results.get(q.id) === true }))
      });
    }

    btn.onclick = () => {
      if (btn.disabled) return;
      if (phase === "answer") check();
      else next();
    };

    const onKey = (e) => {
      if (e.key === "Enter") {
        if (document.activeElement === btn) return;
        e.preventDefault();
        btn.click();
      } else if (/^[1-9]$/.test(e.key) && phase === "answer" && widget.key && document.activeElement.tagName !== "INPUT") {
        widget.key(+e.key);
      }
    };
    document.addEventListener("keydown", onKey);
    onCleanup(() => document.removeEventListener("keydown", onKey));

    updateBar();
    next();
  }

  function resultScreen({ title, subtitle, stats, extra = "", actions }) {
    document.body.classList.add("focus");
    Sound.play("win");
    view.innerHTML = `
      <div class="result">
        ${TROPHY}
        <h1>${esc(title)}</h1>
        ${subtitle ? `<p class="muted">${esc(subtitle)}</p>` : ""}
        <div class="result-stats">
          ${stats.map(([l, v, c]) => `<div class="rstat" style="--rc:${c}"><small>${esc(l)}</small><strong>${esc(v)}</strong></div>`).join("")}
        </div>
        ${extra}
        <div class="actions">
          ${actions.map(([label, href, cls = ""]) => `<a class="btn ${cls}" href="${href}">${esc(label)}</a>`).join("")}
        </div>
      </div>`;
    $$(".result .actions a").forEach((a) => {
      if (a.getAttribute("href") === location.hash)
        a.addEventListener("click", (e) => {
          e.preventDefault();
          router();
        });
    });
  }

  /* ---------- Topic lessons ---------- */
  function startTopicLesson(id, all) {
    const t = T[id];
    if (!t) return go("#/");
    const qs = all ? shuffle(t.questions) : sample(t.questions, Math.min(10, t.questions.length));
    runLesson({
      questions: qs,
      mode: "lesson",
      exitTo: `#/topic/${id}`,
      onDone(r) {
        const pct = Math.round(r.accuracy * 100);
        const p = Object.assign({ best: 0, runs: 0 }, Store.s.topics[id]);
        const newStars = starCount(pct) > starCount(p.best);
        p.best = Math.max(p.best, pct);
        p.runs++;
        Store.s.topics[id] = p;
        Store.save();
        const xp = r.correct * 2 + 10 + (pct === 100 ? 5 : 0);
        addXp(xp);
        const next = TOPICS[TOPICS.indexOf(t) + 1];
        resultScreen({
          title: pct === 100 ? "Perfect lesson!" : pct >= 80 ? "Lesson complete!" : "Good effort!",
          subtitle: `${t.num}. ${t.title}${newStars ? " · new star earned!" : ""}`,
          stats: [
            ["Total XP", `+${xp}`, "var(--yellow)"],
            ["Accuracy", `${pct}%`, "var(--green)"],
            ["Time", fmtTime(r.ms), "var(--blue)"]
          ],
          extra: `<div>${starsHtml(p.best)}</div>`,
          actions: [
            next ? [`Next: ${next.title}`, `#/topic/${next.id}`] : ["Take the mock exam", "#/exam"],
            ["Try again", location.hash, "btn-ghost"],
            ["Back to topic", `#/topic/${id}`, "btn-ghost"]
          ]
        });
      }
    });
  }

  /* ---------- Mistake review ---------- */
  function startReview() {
    const ids = Store.s.mistakes.filter((id) => QBYID[id]);
    if (!ids.length) {
      view.innerHTML = `
        <a class="back" href="#/">${icon("back")} Learning path</a>
        <div class="card empty">
          <h1>No mistakes to fix</h1>
          <p>Questions you answer wrong are collected here so you can practice them again.</p>
          <a class="btn" href="#/">Go learn something</a>
        </div>`;
      return;
    }
    runLesson({
      questions: sample(ids, Math.min(12, ids.length)).map((id) => QBYID[id]),
      mode: "review",
      exitTo: "#/",
      onDone(r) {
        const xp = r.correct * 2 + 5;
        addXp(xp);
        resultScreen({
          title: "Review done!",
          subtitle: `${Store.s.mistakes.length} question${Store.s.mistakes.length === 1 ? "" : "s"} left in your mistake bank`,
          stats: [
            ["Total XP", `+${xp}`, "var(--yellow)"],
            ["Fixed", `${r.correct}/${r.total}`, "var(--green)"],
            ["Time", fmtTime(r.ms), "var(--blue)"]
          ],
          actions: [
            ...(Store.s.mistakes.length ? [["Review more", location.hash]] : []),
            ["Learning path", "#/", "btn-ghost"]
          ]
        });
      }
    });
  }

  /* ======================================================================
     Mock exam
     ====================================================================== */
  function viewExam() {
    const hist = Store.s.exams.slice(-6).reverse();
    const best = Store.s.exams.reduce((m, e) => Math.max(m, e.pct), 0);
    view.innerHTML = `
      <h1>Mock exam</h1>
      <p class="muted">Mixed questions from all ${TOPICS.length} exam topics. No hints until the end. Then you get your score,
        a per-topic breakdown and explanations for everything you missed. Best score so far: <strong>${best}%</strong>.</p>
      <div class="games">
        ${[
          [15, "Quick check", "About 5 minutes. Good for a daily warm-up.", "var(--green)"],
          [30, "Standard exam", "Every topic at least once.", "var(--blue)"],
          [60, "Marathon", "Deep coverage of all topics.", "var(--purple)"]
        ].map(([n, title, d, c]) => `
          <a class="card game-card" href="#/exam/${n}" style="--c:${c}">
            <div class="gicon">${n}</div>
            <h3>${title}</h3>
            <p>${d}</p>
            <span class="btn btn-sm" style="--c:${c};--cd:color-mix(in srgb, ${c} 70%, #000)">Start</span>
          </a>`).join("")}
      </div>
      ${hist.length ? `
        <section class="section">
          <h2>Recent attempts</h2>
          <div class="card bars">
            ${hist.map((e) => `
              <div class="bar-row">
                <span>${new Date(e.d).toLocaleDateString()} · ${e.n} questions</span>
                <div class="bar ${e.pct < 60 ? "low" : e.pct < 80 ? "mid" : ""}"><i style="width:${e.pct}%"></i></div>
                <strong>${e.pct}%</strong>
              </div>`).join("")}
          </div>
        </section>` : ""}`;
  }

  function startExam(n) {
    n = Math.max(5, Math.min(n, 120));
    const pools = shuffle(TOPICS).map((t) => shuffle(t.questions));
    const out = [];
    for (let i = 0; out.length < n && pools.some((p) => p.length); i++) {
      const p = pools[i % pools.length];
      if (p.length) out.push(p.pop());
    }
    runLesson({
      questions: shuffle(out),
      mode: "exam",
      exitTo: "#/exam",
      onDone(r) {
        const pct = Math.round(r.accuracy * 100);
        Store.s.exams.push({ d: Date.now(), n: r.total, pct });
        Store.save();
        addXp(r.correct * 2);

        const byTopic = {};
        r.answered.forEach(({ q, ok }) => {
          const b = (byTopic[q.topic] = byTopic[q.topic] || { ok: 0, n: 0 });
          b.n++;
          if (ok) b.ok++;
        });
        const rows = Object.entries(byTopic)
          .map(([id, b]) => ({ t: T[id], pct: Math.round((b.ok / b.n) * 100), ...b }))
          .sort((a, b) => a.pct - b.pct);
        const wrong = r.answered.filter((a) => !a.ok);
        const grade = pct >= 90 ? "Excellent!" : pct >= 75 ? "Good job!" : pct >= 60 ? "Passed!" : "Keep practising";

        const extra = `
          <div class="card result-extra">
            <h3>By topic</h3>
            <div class="bars">
              ${rows.map((x) => `
                <div class="bar-row">
                  <a href="#/topic/${x.t.id}">${x.t.num}. ${esc(x.t.title)}</a>
                  <div class="bar ${x.pct < 60 ? "low" : x.pct < 80 ? "mid" : ""}"><i style="width:${x.pct}%"></i></div>
                  <strong>${x.ok}/${x.n}</strong>
                </div>`).join("")}
            </div>
          </div>
          ${wrong.length ? `
            <div class="result-extra">
              <h3>What you missed</h3>
              <div class="review-list">
                ${wrong.map(({ q }) => `
                  <div class="card review-item">
                    <span class="kicker">${T[q.topic].num}. ${esc(T[q.topic].title)}</span>
                    <strong>${esc(q.q)}</strong>
                    <p><b>Answer:</b> ${esc(answerText(q))}</p>
                    ${q.x ? `<p class="muted">${esc(q.x)}</p>` : ""}
                  </div>`).join("")}
              </div>
            </div>` : ""}`;

        resultScreen({
          title: grade,
          subtitle: `You scored ${pct}% (${r.correct}/${r.total})`,
          stats: [
            ["Score", `${pct}%`, pct >= 60 ? "var(--green)" : "var(--red)"],
            ["XP", `+${r.correct * 2}`, "var(--yellow)"],
            ["Time", fmtTime(r.ms), "var(--blue)"]
          ],
          extra,
          actions: [
            ...(wrong.length ? [["Practice my mistakes", "#/review"]] : []),
            ["New exam", location.hash, "btn-ghost"],
            ["Done", "#/exam", "btn-ghost"]
          ]
        });
      }
    });
  }

  /* ======================================================================
     Flashcards & glossary
     ====================================================================== */
  function viewCards(id) {
    const t = T[id];
    if (!t) return go("#/");
    let cards = [...t.terms];
    let i = 0;

    const render = () => {
      const [en, lv, d] = cards[i];
      view.innerHTML = `
        <a class="back" href="#/topic/${id}">${icon("back")} ${esc(t.title)}</a>
        <h1>Flashcards</h1>
        <p class="muted">Tap the card to flip it. Card ${i + 1} of ${cards.length}.</p>
        <div class="flash-wrap">
          <div class="flash" tabindex="0" role="button" aria-label="Flip card">
            <div class="flash-face front"><small>English</small><strong>${esc(en)}</strong><span class="muted">Tap to reveal</span></div>
            <div class="flash-face back"><small>Latviski · meaning</small><em>${esc(lv)}</em><span>${esc(d)}</span></div>
          </div>
        </div>
        <div class="row stretch" style="margin-top:20px">
          <button class="btn btn-ghost" data-prev ${i === 0 ? "disabled" : ""}>Prev</button>
          <button class="btn btn-ghost" data-shuffle>Shuffle</button>
          <button class="btn" data-next>${i === cards.length - 1 ? "Done" : "Next"}</button>
        </div>
        <div class="row stretch" style="margin-top:12px">
          <a class="btn btn-blue" href="#/lesson/${id}">Start lesson</a>
        </div>`;
      const card = $(".flash");
      const flip = () => card.classList.toggle("flipped");
      card.onclick = flip;
      $("[data-prev]").onclick = () => {
        i = Math.max(0, i - 1);
        render();
      };
      $("[data-next]").onclick = () => {
        if (i === cards.length - 1) return go(`#/topic/${id}`);
        i++;
        render();
      };
      $("[data-shuffle]").onclick = () => {
        cards = shuffle(cards);
        i = 0;
        render();
      };
    };

    const onKey = (e) => {
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        $(".flash")?.classList.toggle("flipped");
      } else if (e.key === "ArrowRight") $("[data-next]")?.click();
      else if (e.key === "ArrowLeft") $("[data-prev]")?.click();
    };
    document.addEventListener("keydown", onKey);
    onCleanup(() => document.removeEventListener("keydown", onKey));
    render();
  }

  function viewGlossary() {
    const all = TOPICS.flatMap((t) => t.terms.map(([en, lv, d]) => ({ en, lv, d, t })));
    view.innerHTML = `
      <a class="back" href="#/map">${icon("back")} Network map</a>
      <h1>Glossary</h1>
      <p class="muted">${all.length} terms in English and Latvian. Search in either language.</p>
      <input class="search" type="search" placeholder="Search e.g. kadrs, NAT, sadursmju..." aria-label="Search terms">
      <div class="terms" data-list style="margin-top:14px"></div>`;
    const list = $("[data-list]");
    const render = (qs) => {
      const q = qs.trim().toLowerCase();
      const hits = all.filter((x) => !q || `${x.en} ${x.lv} ${x.d}`.toLowerCase().includes(q));
      list.innerHTML = hits.length
        ? hits.map((x) => `
            <div class="term-row">
              <strong>${esc(x.en)}</strong>
              <em>${esc(x.lv)}</em>
              <span>${esc(x.d)} <a href="#/topic/${x.t.id}">${x.t.num}. ${esc(x.t.title)}</a></span>
            </div>`).join("")
        : `<div class="empty">No terms match "${esc(qs)}".</div>`;
    };
    $(".search").addEventListener("input", (e) => render(e.target.value));
    render("");
  }

  /* ======================================================================
     Map: the overall structure
     ====================================================================== */
  function viewMap() {
    const chip = (t) => `<a class="chip" href="#/topic/${t.id}">${t.num}. ${esc(t.title)}</a>`;
    const tcpBlocks = [
      ["Application", 1, 3, "OSI 5-7"],
      ["Transport", 4, 4, "OSI 4"],
      ["Internet", 5, 5, "OSI 3"],
      ["Network Access", 6, 7, "OSI 1-2"]
    ];
    const cross = [
      ["osi", "The frame for everything: defines the layers themselves."],
      ["numbers", "Binary and hex are how L2 (MAC) and L3 (IP) addresses are written."],
      ["encapsulation", "Shows data moving through all 7 layers."],
      ["web-flow", "A real page load that uses L3, L4, L6 and L7 together."],
      ["cisco-ios", "Configures the L2 switches and L3 routers."],
      ["security", "Threats and defences exist on every layer."]
    ];
    const journey = [
      ["You type https://lu.lv", "The browser picks HTTPS on port 443 (application layer).", ["web-flow", "app-protocols"]],
      ["Find the IP address", "DNS checks its cache, then asks over UDP 53 or DoH.", ["dns", "udp"]],
      ["Open a connection", "TCP three-way handshake: SYN, SYN-ACK, ACK.", ["tcp"]],
      ["Encrypt", "TLS is negotiated (with SNI and ALPN) before the first GET.", ["web-flow"]],
      ["Wrap the data", "Segment → packet → frame → bits.", ["encapsulation", "osi"]],
      ["Leave the LAN", "No local match, so the packet goes to the default gateway, then from router to router.", ["ipv4", "ipv6", "routing"]],
      ["Cross the switch", "The switch forwards the frame using its MAC table.", ["switching", "ethernet"]],
      ["Over the wire or air", "Bits travel as electrical pulses, light or radio.", ["twisted-pair", "fiber", "wireless"]],
      ["Server unwraps", "Decapsulation up to port 443, then HTML/CSS comes back.", ["encapsulation"]]
    ];

    view.innerHTML = `
      <h1>Network map</h1>
      <p class="muted">How every exam topic fits together. Read it bottom-up the way data is sent onto the wire, or top-down
        the way a user experiences the network. Tap any topic to open it.</p>

      <section class="section">
        <h2>OSI ↔ TCP/IP, with every topic placed</h2>
        <div class="osi-map">
          ${tcpBlocks.map(([name, a, b, sub]) => `<div class="osi-tcp" style="grid-column:1;grid-row:${a} / ${b + 1}"><div>${name}<small>${sub}</small></div></div>`).join("")}
          ${NET.layers.map((l, r) => {
            const ts = TOPICS.filter((t) => t.layers.includes(l.n) && t.layers.length < 7);
            return `
              <div class="osi-row" style="--lc:var(--l${l.n});grid-row:${r + 1}">
                <div class="osi-num">L${l.n}</div>
                <div>
                  <span class="osi-tcp-inline">TCP/IP: ${esc(l.tcpip)}</span>
                  <h3>${esc(l.name)} <span class="lv">${esc(l.lv)}</span></h3>
                  <div class="osi-role">${esc(l.role)}</div>
                  <dl class="osi-facts">
                    <dt>PDU</dt><dd>${esc(l.pdu)}</dd>
                    <dt>Addressing</dt><dd>${esc(l.address)}</dd>
                    <dt>Devices</dt><dd>${esc(l.devices.join(", "))}</dd>
                    <dt>Protocols</dt><dd>${esc(l.protocols.join(", "))}</dd>
                  </dl>
                  <div class="chips">${ts.map(chip).join("")}</div>
                </div>
              </div>`;
          }).join("")}
        </div>
      </section>

      <section class="section">
        <h2>Cross-layer topics</h2>
        <div class="cross">
          ${cross.map(([id, why]) => `<a class="card" href="#/topic/${id}"><span class="kicker">Topic ${T[id].num}</span><h3>${esc(T[id].title)}</h3><p class="muted" style="margin:0">${esc(why)}</p></a>`).join("")}
        </div>
      </section>

      <section class="section">
        <h2>Follow one request through every topic</h2>
        <div class="card flow">
          ${journey.map(([h, p, ids]) => `
            <div class="flow-step">
              <div>
                <h4>${esc(h)}</h4>
                <p>${esc(p)}</p>
                <div class="chips">${ids.map((id) => chip(T[id])).join("")}</div>
              </div>
            </div>`).join("")}
        </div>
      </section>

      <section class="section">
        <h2>Units</h2>
        <div class="card tree"><ul>
          ${NET.units.map((u, i) => `<li><details open><summary>Unit ${i + 1}: ${esc(u.title)}</summary><ul>
            ${u.topics.map((id) => `<li><a class="leaf" href="#/topic/${id}" style="text-decoration:none;color:inherit">${T[id].num}. ${esc(T[id].title)} <small>${esc(T[id].lv)}</small></a></li>`).join("")}
          </ul></details></li>`).join("")}
        </ul></div>
      </section>

      <a class="btn btn-blue btn-block" href="#/glossary">Open the EN / LV glossary</a>`;
  }

  /* ======================================================================
     Arcade
     ====================================================================== */
  const arcadeApi = {
    esc,
    icon,
    shuffle,
    pick,
    rand,
    onCleanup,
    addXp,
    sound: (t) => Sound.play(t),
    topicName: (id) => (T[id] ? `${T[id].num}. ${T[id].title}` : id),
    getBest: (id) => Store.s.arcade[id] || 0,
    setBest(id, v) {
      if (v > (Store.s.arcade[id] || 0)) {
        Store.s.arcade[id] = v;
        Store.save();
        return true;
      }
      return false;
    },
    exit: () => go("#/arcade")
  };

  function viewArcade() {
    const games = NET.arcade.games;
    view.innerHTML = `
      <h1>Arcade</h1>
      <p class="muted">Short mini-games that drill the facts you need to recall fast: binary, ports, layers, addresses,
        switching logic and real Cisco IOS commands.</p>
      <div class="games">
        ${games.map((g) => {
          const best = arcadeApi.getBest(g.id);
          return `
            <a class="card game-card" href="#/arcade/${g.id}" style="--c:${g.color}">
              <div class="gicon">${esc(g.icon)}</div>
              <h3>${esc(g.title)}</h3>
              <p>${esc(g.desc)}</p>
              <span class="best">${g.kind === "custom" ? (best ? "Completed ✓" : "Not completed yet") : best ? `Best: ${best}` : "No score yet"}</span>
              <div class="chips">${g.topics.map((id) => `<span class="chip">${T[id].num}. ${esc(T[id].title)}</span>`).join("")}</div>
            </a>`;
        }).join("")}
      </div>`;
  }

  function playArcade(id) {
    const g = NET.arcade.games.find((x) => x.id === id);
    if (!g) return go("#/arcade");
    document.body.classList.add("focus");
    NET.arcade.run(g, view, arcadeApi);
  }

  /* ======================================================================
     Profile & settings
     ====================================================================== */
  function viewMe() {
    const s = Store.s;
    const lv = levelInfo(s.xp);
    const mastered = TOPICS.filter((t) => prog(t.id).best >= 80).length;
    const bestExam = s.exams.reduce((m, e) => Math.max(m, e.pct), 0);
    const seg = (key, opts, val) =>
      `<div class="seg-ctl" data-set="${key}">${opts.map(([v, l]) => `<button data-v="${v}" class="${String(val) === String(v) ? "on" : ""}">${l}</button>`).join("")}</div>`;

    view.innerHTML = `
      <section class="card">
        <div class="profile-head">
          <div class="avatar">${lv.level}</div>
          <div style="flex:1">
            <span class="kicker">Level ${lv.level}</span>
            <h1 style="margin:0">Network apprentice</h1>
            <div class="level-bar"><i style="width:${lv.pct}%"></i></div>
            <small class="muted">${lv.toNext} XP to level ${lv.level + 1}</small>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="kpis">
          <div class="card kpi" style="color:var(--orange)">${icon("flame")}<div><strong>${streakNow()}</strong><span>Day streak</span></div></div>
          <div class="card kpi" style="color:var(--yellow-d)">${icon("bolt")}<div><strong>${s.xp}</strong><span>Total XP</span></div></div>
          <div class="card kpi" style="color:var(--green)">${icon("learn")}<div><strong>${mastered}/${TOPICS.length}</strong><span>Topics mastered</span></div></div>
          <div class="card kpi" style="color:var(--purple-d)">${icon("exam")}<div><strong>${bestExam}%</strong><span>Best exam</span></div></div>
        </div>
      </section>

      <section class="section">
        <h2>Topic progress</h2>
        <div class="card bars">
          ${TOPICS.map((t) => {
            const p = prog(t.id).best;
            return `<div class="bar-row"><a href="#/topic/${t.id}">${t.num}. ${esc(t.title)}</a><div class="bar ${p < 50 ? "low" : p < 80 ? "mid" : ""}"><i style="width:${p}%"></i></div><strong>${p}%</strong></div>`;
          }).join("")}
        </div>
        <div class="row stretch" style="margin-top:12px">
          <a class="btn btn-blue" href="#/review">Fix ${s.mistakes.length} mistake${s.mistakes.length === 1 ? "" : "s"}</a>
          <a class="btn btn-ghost" href="#/glossary">Glossary</a>
        </div>
      </section>

      <section class="section">
        <h2>Settings</h2>
        <div class="card">
          <div class="setting"><div><strong>Theme</strong><span>Follows your device by default</span></div>
            ${seg("theme", [["auto", "Auto"], ["light", "Light"], ["dark", "Dark"]], s.settings.theme)}</div>
          <div class="setting"><div><strong>Daily goal</strong><span>XP per day</span></div>
            ${seg("goal", [[20, "20"], [50, "50"], [100, "100"]], s.goal)}</div>
          <div class="setting"><div><strong>Latvian terms</strong><span>Show exam terminology in Latvian</span></div>
            <label class="switch"><input type="checkbox" data-toggle="lv" ${s.settings.lv ? "checked" : ""}><span></span></label></div>
          <div class="setting"><div><strong>Sound effects</strong><span>Feedback sounds in lessons and games</span></div>
            <label class="switch"><input type="checkbox" data-toggle="sound" ${s.settings.sound ? "checked" : ""}><span></span></label></div>
          <div class="setting"><div><strong>Reset progress</strong><span>Clears XP, stars, mistakes and scores on this device</span></div>
            <button class="btn btn-red btn-sm" data-reset>Reset</button></div>
        </div>
      </section>

      <p class="muted" style="font-size:13px">Progress is saved in this browser only (localStorage). Video lessons:
        <a href="${NET.channel}" target="_blank" rel="noopener">PowerCert Animated Videos</a>.</p>`;

    $$("[data-set]").forEach((g) =>
      g.addEventListener("click", (e) => {
        const b = e.target.closest("button");
        if (!b) return;
        if (g.dataset.set === "theme") s.settings.theme = b.dataset.v;
        else s.goal = +b.dataset.v;
        Store.save();
        applySettings();
        renderStats();
        viewMe();
      })
    );
    $$("[data-toggle]").forEach((inp) =>
      inp.addEventListener("change", () => {
        s.settings[inp.dataset.toggle] = inp.checked;
        Store.save();
        applySettings();
      })
    );
    $("[data-reset]").onclick = () => {
      if (!confirm("Reset all progress on this device?")) return;
      const settings = s.settings;
      Store.s = defaults();
      Store.s.settings = settings;
      Store.save();
      renderStats();
      toast("Progress reset");
      viewMe();
    };
  }

  /* ======================================================================
     Boot
     ====================================================================== */
  Store.load();
  applySettings();
  renderShell();
  renderStats();
  matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", applySettings);
  window.addEventListener("hashchange", router);
  router();
})();
