// Polymath — main application
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const view = $("#view");
  const D = window.DATA;

  // ---------- Storage (per-browser) ----------
  const STORE_KEY = "polymath_v1";
  let state = {};
  try { state = JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch (e) { state = {}; }
  const save = () => { try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {} };
  const get = (k, d) => (k in state ? state[k] : d);
  const set = (k, v) => { state[k] = v; save(); };

  // ---------- Theme ----------
  const applyTheme = (t) => { if (t) document.documentElement.dataset.theme = t; else delete document.documentElement.dataset.theme; };
  applyTheme(get("theme", null));
  $("#themeBtn").onclick = () => {
    const cur = document.documentElement.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const next = cur === "dark" ? "light" : "dark"; set("theme", next); applyTheme(next);
  };

  // ---------- Toast / XP / streak ----------
  let toastT;
  const toast = (m) => { const t = $("#toast"); t.textContent = m; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 2200); };
  const today = () => new Date().toISOString().slice(0, 10);
  function touchStreak() {
    const s = get("streak", { last: null, n: 0, best: 0 }), t = today();
    if (s.last === t) return;
    const y = new Date(); y.setDate(y.getDate() - 1);
    s.n = s.last === y.toISOString().slice(0, 10) ? s.n + 1 : 1;
    s.best = Math.max(s.best, s.n); s.last = t; set("streak", s);
  }
  function xp(n, msg) { set("xp", get("xp", 0) + n); touchStreak(); if (msg) toast(msg); renderSideStats(); }
  const level = (x) => Math.floor(Math.sqrt(x / 25)) + 1;
  function renderSideStats() {
    const x = get("xp", 0), s = get("streak", { n: 0 });
    $("#sideStats").innerHTML = `<div><b>${x}</b><span>XP</span></div><div><b>${level(x)}</b><span>Level</span></div><div><b>🔥 ${s.n}</b><span>Day streak</span></div><div><b>${Object.keys(get("favs", {})).length}</b><span>Saved</span></div>`;
  }
  const api = { xp, get, set, toast };

  // ---------- Favourites ----------
  const favs = () => get("favs", {});
  const isFav = (id) => !!favs()[id];
  function toggleFav(id, payload) {
    const f = favs(); if (f[id]) { delete f[id]; toast("Removed from saved"); } else { f[id] = payload; toast("Saved ♥"); }
    set("favs", f); renderSideStats();
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-fav]"); if (!b) return;
    e.stopPropagation();
    const id = b.dataset.fav; toggleFav(id, JSON.parse(b.dataset.payload));
    $$(`[data-fav="${CSS.escape(id)}"]`).forEach((x) => { x.classList.toggle("on", isFav(id)); x.textContent = isFav(id) ? "★" : "☆"; });
  });
  const favBtn = (id, payload) => `<button class="star ${isFav(id) ? "on" : ""}" data-fav="${esc(id)}" data-payload="${esc(JSON.stringify(payload))}" title="Save">${isFav(id) ? "★" : "☆"}</button>`;

  // fetch with timeout so slow public APIs never hang the UI
  const getJSON = async (url, ms = 12000) => {
    const ac = new AbortController(), t = setTimeout(() => ac.abort(), ms);
    try { const r = await fetch(url, { signal: ac.signal }); if (!r.ok) throw new Error(r.status); return await r.json(); } finally { clearTimeout(t); }
  };

  // ---------- KaTeX ----------
  const tex = (t, display = true) => { try { return katex.renderToString(t, { displayMode: display, throwOnError: false, strict: false }); } catch (e) { return esc(t); } };

  // ---------- Daily picks (deterministic) ----------
  const dayIndex = Math.floor(Date.now() / 864e5);
  const pick = (arr, salt = 0) => arr[(dayIndex * 7 + salt * 13) % arr.length];
  const allFormulas = [];
  ["math", "physics", "electrical"].forEach((k) => D[k].sections.forEach((s) => s.items.forEach((it) => allFormulas.push({ ...it, subject: k, section: s.name }))));
  const formulaCount = allFormulas.length;

  // ---------- Formula card ----------
  const colorOf = { math: "var(--math)", physics: "var(--physics)", electrical: "var(--electrical)" };
  function formulaCard(it, subject) {
    const id = `f:${subject}:${it.n}`;
    return `<div class="card formula" style="--c:${colorOf[subject]}">
      <div class="f-top"><h4>${esc(it.n)}</h4>${favBtn(id, { type: "formula", subject, n: it.n, t: it.t, d: it.d })}</div>
      <div class="tex">${tex(it.t)}</div>
      <p>${esc(it.d)}</p>${it.by ? `<div class="by">— ${esc(it.by)}</div>` : ""}</div>`;
  }

  // ---------- Pages ----------
  function home() {
    const f = pick(allFormulas, 1), w = pick(D.english.words, 2), sc = pick(D.scientists, 3), tip = pick(D.mind.tips, 4), q = pick(D.mind.quotes, 5), ev = pick(D.electrical.vocab, 6);
    const s = get("streak", { n: 0, best: 0 });
    const floats = ["e^{i\\pi}+1=0", "E=mc^2", "U=RI", "\\nabla\\cdot E=\\rho/\\varepsilon_0", "a^2+b^2=c^2", "F=ma", "\\int_a^b f\\,dx", "P=\\sqrt3 UI\\cos\\varphi", "\\Delta x\\Delta p\\ge\\hbar/2", "S=k\\ln W"];
    const resCount = D.resources.reduce((a, c) => a + c.links.length, 0);
    view.innerHTML = `
      <section class="hero">
        <div class="hero-formulas">${floats.map((t, i) => `<span style="left:${(i * 37) % 92}%;top:${(i * 53) % 88}%">${tex(t, false)}</span>`).join("")}</div>
        <div class="eyebrow" style="color:var(--accent);font-weight:700;letter-spacing:.1em;font-size:12px">YOUR LIFELONG LEARNING PLATFORM</div>
        <h1>Become a <em>Polymath</em>.</h1>
        <p>Mathematics, physics, electrical engineering and English — the formulas, the theorems, the people who discovered them, and the habits that make your mind sharper every day.</p>
        <div class="hero-actions"><a class="btn primary" href="#/practice">Start practising →</a><a class="btn" href="#/explore">∞ Infinite Explorer</a><button class="btn" id="heroSearch">⌕ Search</button></div>
      </section>
      <div class="stats-row">
        <div class="stat"><b>${formulaCount}</b><span>Formulas & theorems</span></div>
        <div class="stat"><b>${D.electrical.vocab.length + D.english.words.length + D.english.idioms.length + D.english.phrasal.length}</b><span>Words & terms (EN/FR)</span></div>
        <div class="stat"><b>${D.scientists.length}</b><span>Great minds</span></div>
        <div class="stat"><b>${resCount}+</b><span>Curated resources</span></div>
        <div class="stat"><b>🔥 ${s.n}</b><span>Day streak · best ${s.best}</span></div>
      </div>
      <div class="section-title"><h2>Today's picks</h2><span class="muted small">${new Date().toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" })}</span></div>
      <div class="grid cols-2">
        <div class="card formula" style="--c:${colorOf[f.subject]}"><div class="eyebrow">Formula of the day · ${esc(D[f.subject].title)}</div><h3>${esc(f.n)}</h3><div class="tex">${tex(f.t)}</div><p>${esc(f.d)}</p>${f.by ? `<div class="by">— ${esc(f.by)}</div>` : ""}</div>
        <div class="card word"><div class="eyebrow" style="color:var(--english)">Word of the day</div><h3>${esc(w[0])} <span class="pos">${esc(w[1])}</span> <span class="level">${w[5]}</span></h3><p>${esc(w[2])}</p><div class="ex">“${esc(w[3])}”</div><div class="fr">🇫🇷 ${esc(w[4])}</div></div>
        <div class="card sci" data-sci="${esc(sc.name)}"><div class="eyebrow">Great mind of the day</div><div class="head">${avatar(sc)}<div><h3>${esc(sc.name)}</h3><div class="muted small">${esc(sc.years)} · ${esc(sc.country)}</div></div></div><p class="small" style="margin:0">${esc(sc.bio)}</p><div class="tex">${tex(sc.f)}</div></div>
        <div class="card"><div class="eyebrow" style="color:var(--electrical)">Electrical term of the day</div><h3>${esc(ev[0])}</h3><p style="color:var(--electrical);font-weight:600;margin-bottom:6px">🇫🇷 ${esc(ev[1])}</p><p class="muted">${esc(ev[2])}</p>
          <div class="eyebrow" style="color:var(--mind);margin-top:16px">Brain tip</div><p style="margin:0">${esc(tip)}</p></div>
      </div>
      <div class="card" style="margin-top:16px;text-align:center"><blockquote class="quote" style="font-size:20px">“${esc(q[0])}”</blockquote><div class="muted small" style="margin-top:6px">— ${esc(q[1])}</div></div>
      <div class="section-title"><h2>Explore</h2></div>
      <div class="grid cols-4">
        ${[["math", "∑", "Mathematics", "Algebra to Riemann", "var(--math)"], ["physics", "⚛", "Physics", "Newton to quantum", "var(--physics)"], ["electrical", "⚡", "Electrical Eng.", "Formulas, vocab, calculators", "var(--electrical)"], ["english", "Aa", "English", "Vocabulary, idioms, grammar", "var(--english)"], ["scientists", "★", "Hall of Fame", "The people behind the formulas", "var(--accent)"], ["mind", "◉", "Mind & Growth", "Memory, habits, motivation", "var(--mind)"], ["gym", "◎", "Brain Gym", "Reflex & memory training", "var(--english)"], ["explore", "∞", "Infinite Explorer", "Wikipedia & millions of books", "var(--physics)"]]
          .map(([r, sy, t, d, c]) => `<a class="card subject-card" href="#/${r}" style="--c:${c}"><div class="sym">${sy}</div><h3>${t}</h3><p>${d}</p></a>`).join("")}
      </div>`;
    $("#heroSearch").onclick = openSearch;
  }

  function avatar(sc) {
    const initials = sc.name.replace(/\(.*\)/, "").split(/[\s-]+/).filter((w) => /^[A-ZÀ-ÿ]/.test(w)).slice(0, 2).map((w) => w[0]).join("");
    const hue = [...sc.name].reduce((a, c) => a + c.charCodeAt(0), 0) % 360;
    return `<div class="avatar" data-wimg="${esc(sc.wiki)}" style="background-color:hsl(${hue} 55% 45%)">${esc(initials)}</div>`;
  }
  // lazy-load portraits from Wikipedia
  const imgCache = {};
  function loadPortraits() {
    $$("[data-wimg]").forEach(async (el) => {
      const w = el.dataset.wimg; el.removeAttribute("data-wimg");
      try {
        if (!(w in imgCache)) imgCache[w] = fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(w)}`).then((r) => r.json()).then((j) => j.thumbnail?.source || null).catch(() => null);
        const src = await imgCache[w];
        if (src) { el.style.backgroundImage = `url("${src}")`; el.textContent = ""; }
      } catch (e) {}
    });
  }

  function formulaPage(key) {
    const S = D[key];
    let sec = "All", q = "";
    view.innerHTML = `<div class="page-head" style="--c:${colorOf[key]}"><div class="sym">${S.icon}</div><h1>${S.title}</h1><p>${S.intro}</p></div>
      ${key === "electrical" ? `<div class="tabs">${["Formulas", "Vocabulary EN ⇄ FR", "Calculators", "Units & Symbols"].map((t, i) => `<button class="tab ${i === 0 ? "active" : ""}" data-tab="${i}">${t}</button>`).join("")}</div>` : ""}
      <div id="tabBody"></div>`;
    const body = $("#tabBody");
    const drawFormulas = () => {
      body.innerHTML = `<div class="toolbar"><input class="input" id="fq" placeholder="Filter ${S.title.toLowerCase()} formulas…" value="${esc(q)}">
        ${["All", ...S.sections.map((s) => s.name)].map((n) => `<button class="chip ${n === sec ? "active" : ""}" data-sec="${esc(n)}">${esc(n)}</button>`).join("")}</div><div id="flist"></div>`;
      const list = () => {
        const ql = q.toLowerCase();
        const html = S.sections.filter((s) => sec === "All" || s.name === sec).map((s) => {
          const items = s.items.filter((it) => !ql || (it.n + " " + it.d + " " + (it.by || "")).toLowerCase().includes(ql));
          return items.length ? `<section class="f-section"><h2>${esc(s.name)} <span class="count">${items.length}</span></h2><div class="grid cols-3">${items.map((it) => formulaCard(it, key)).join("")}</div></section>` : "";
        }).join("");
        $("#flist").innerHTML = html || `<div class="empty">No formulas match “${esc(q)}”.</div>`;
        if (key === "physics" && sec === "All" && !q) $("#flist").insertAdjacentHTML("beforeend", `<section class="f-section"><h2>Fundamental Constants</h2><div class="table-wrap"><table><tr><th>Constant</th><th>Symbol</th><th>Value</th></tr>${S.constants.map((c) => `<tr><td>${c[0]}</td><td><b>${c[1]}</b></td><td style="font-family:var(--mono)">${c[2]}</td></tr>`).join("")}</table></div></section>`);
      };
      $("#fq").oninput = (e) => { q = e.target.value; list(); };
      $$("[data-sec]", body).forEach((b) => (b.onclick = () => { sec = b.dataset.sec; drawFormulas(); }));
      list();
    };
    const drawVocab = () => {
      const cats = ["All", ...new Set(S.vocab.map((v) => v[3]))]; let cat = "All", vq = "";
      body.innerHTML = `<div class="toolbar"><input class="input" id="vq" placeholder="Search in English or French…"><a class="btn sm" href="#/practice?deck=ee">Practise with flashcards →</a></div>
        <div class="toolbar">${cats.map((c) => `<button class="chip ${c === cat ? "active" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`).join("")}</div>
        <div class="table-wrap"><table><thead><tr><th>English</th><th>Français</th><th>Definition</th><th></th></tr></thead><tbody id="vbody"></tbody></table></div>`;
      const draw = () => {
        const ql = vq.toLowerCase();
        const rows = S.vocab.filter((v) => (cat === "All" || v[3] === cat) && (!ql || v.join(" ").toLowerCase().includes(ql)));
        $("#vbody").innerHTML = rows.map((v) => `<tr><td class="term">${esc(v[0])}</td><td class="fr">${esc(v[1])}</td><td>${esc(v[2])} <span class="tag">${esc(v[3])}</span></td><td>${favBtn("ee:" + v[0], { type: "ee", v })}</td></tr>`).join("") || `<tr><td colspan="4" class="empty">No match.</td></tr>`;
      };
      $("#vq").oninput = (e) => { vq = e.target.value; draw(); };
      $$("[data-cat]", body).forEach((b) => (b.onclick = () => { cat = b.dataset.cat; $$("[data-cat]", body).forEach((x) => x.classList.toggle("active", x === b)); draw(); }));
      draw();
    };
    const drawUnits = () => {
      body.innerHTML = `<div class="grid cols-2"><div><h3>SI electrical units</h3><div class="table-wrap"><table><tr><th>Quantity</th><th>Unit</th><th>Symbol</th><th>Letter</th><th>In base units</th></tr>${S.units.map((u) => `<tr><td>${u[0]}</td><td>${u[1]}</td><td><b>${u[2]}</b></td><td><i>${u[3]}</i></td><td class="muted">${u[4]}</td></tr>`).join("")}</table></div></div>
        <div><h3>SI prefixes</h3><div class="table-wrap"><table><tr><th>Symbol</th><th>Prefix</th><th>Factor</th></tr>${S.prefixes.map((p) => `<tr><td><b>${p[0]}</b></td><td>${p[1]}</td><td style="font-family:var(--mono)">${p[2]}</td></tr>`).join("")}</table></div>
        <h3 style="margin-top:20px">Wire colours (IEC 60446)</h3><div class="table-wrap"><table><tr><th>Conductor</th><th>Colour</th></tr><tr><td>Phase L1 / L2 / L3</td><td>Brown / Black / Grey</td></tr><tr><td>Neutral N</td><td>Blue</td></tr><tr><td>Protective earth PE</td><td>Green-yellow</td></tr></table></div>
        <h3 style="margin-top:20px">IP protection code</h3><p class="muted small">IP<b>XY</b>: X = solids (0–6), Y = water (0–9). IP44 = protected against splashing water; IP67 = dust-tight and temporary immersion.</p></div></div>`;
    };
    if (key === "electrical") {
      const tabs = [drawFormulas, drawVocab, () => CALCS.render(body), drawUnits];
      $$("[data-tab]").forEach((b) => (b.onclick = () => { $$("[data-tab]").forEach((x) => x.classList.toggle("active", x === b)); tabs[+b.dataset.tab](); }));
      const want = +(new URLSearchParams(location.hash.split("?")[1]).get("tab") || 0);
      ($$("[data-tab]")[want] || $$("[data-tab]")[0]).click();
    } else drawFormulas();
  }

  function english() {
    const E = D.english;
    view.innerHTML = `<div class="page-head" style="--c:var(--english)"><div class="sym">Aa</div><h1>English</h1><p>${E.intro}</p></div>
      <div class="tabs">${["Vocabulary", "Live Dictionary", "Idioms", "Phrasal Verbs", "Confusing Words & False Friends", "Grammar"].map((t, i) => `<button class="tab ${i === 0 ? "active" : ""}" data-tab="${i}">${t}</button>`).join("")}</div><div id="tabBody"></div>`;
    const body = $("#tabBody");
    const vocab = () => {
      let lv = "All", q = "";
      body.innerHTML = `<div class="toolbar"><input class="input" id="wq" placeholder="Search words…">${["All", "B1", "B2", "C1", "C2"].map((l) => `<button class="chip ${l === lv ? "active" : ""}" data-lv="${l}">${l}</button>`).join("")}<a class="btn sm" href="#/practice?deck=words">Flashcards →</a></div><div class="grid cols-3" id="wl"></div>`;
      const draw = () => {
        const ql = q.toLowerCase();
        $("#wl").innerHTML = E.words.filter((w) => (lv === "All" || w[5] === lv) && (!ql || w.join(" ").toLowerCase().includes(ql))).map((w) => `
          <div class="card word"><div class="f-top" style="display:flex;justify-content:space-between"><h3>${esc(w[0])}</h3>${favBtn("w:" + w[0], { type: "word", w })}</div>
          <div><span class="pos">${esc(w[1])}</span> <span class="level">${w[5]}</span> <button class="btn sm" data-say="${esc(w[0])}" title="Pronounce">🔊</button></div>
          <p style="margin:8px 0 0">${esc(w[2])}</p><div class="ex">“${esc(w[3])}”</div><div class="fr">🇫🇷 ${esc(w[4])}</div></div>`).join("") || `<div class="empty">No match.</div>`;
      };
      $("#wq").oninput = (e) => { q = e.target.value; draw(); };
      $$("[data-lv]", body).forEach((b) => (b.onclick = () => { lv = b.dataset.lv; $$("[data-lv]", body).forEach((x) => x.classList.toggle("active", x === b)); draw(); }));
      draw();
    };
    const dict = () => {
      body.innerHTML = `<div class="card"><h3>Look up any English word</h3><p class="muted small">Unlimited vocabulary — powered by the free Dictionary API. Definitions, phonetics, audio, synonyms and examples.</p>
        <div class="toolbar"><input class="input" id="dq" placeholder="e.g. serendipity, voltage, perseverance…" style="max-width:none"><button class="btn primary" id="dgo">Search</button><button class="btn" id="drand">🎲 Random word</button></div><div id="dres"></div></div>`;
      const go = async (word) => {
        word = (word || $("#dq").value).trim(); if (!word) return; $("#dq").value = word;
        const r = $("#dres"); r.innerHTML = `<div class="spinner"></div>`;
        try {
          const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`);
          if (!res.ok) throw new Error("nf");
          const data = await res.json(), e0 = data[0];
          const audio = data.flatMap((d) => d.phonetics || []).find((p) => p.audio)?.audio;
          r.innerHTML = `<h2 style="margin-top:10px">${esc(e0.word)} <span class="muted" style="font:400 16px var(--sans)">${esc(e0.phonetic || data.flatMap((d) => d.phonetics).find((p) => p.text)?.text || "")}</span> ${audio ? `<button class="btn sm" id="dplay">🔊 Listen</button>` : `<button class="btn sm" data-say="${esc(e0.word)}">🔊</button>`}</h2>
            ${data.flatMap((d) => d.meanings).map((m) => `<div class="point"><b><i>${esc(m.partOfSpeech)}</i></b>${m.definitions.slice(0, 4).map((d) => `<div style="margin:6px 0">• ${esc(d.definition)}${d.example ? `<div class="muted small" style="font-style:italic;padding-left:12px">“${esc(d.example)}”</div>` : ""}</div>`).join("")}
            ${m.synonyms?.length ? `<div class="small">Synonyms: ${m.synonyms.slice(0, 8).map((s) => `<a href="javascript:void 0" data-look="${esc(s)}">${esc(s)}</a>`).join(", ")}</div>` : ""}
            ${m.antonyms?.length ? `<div class="small">Antonyms: ${m.antonyms.slice(0, 6).map((s) => `<a href="javascript:void 0" data-look="${esc(s)}">${esc(s)}</a>`).join(", ")}</div>` : ""}</div>`).join("")}
            <p class="small" style="margin-top:12px"><a href="https://www.wordreference.com/enfr/${encodeURIComponent(e0.word)}" target="_blank" rel="noopener">🇫🇷 Translate on WordReference ↗</a> · <a href="https://www.etymonline.com/word/${encodeURIComponent(e0.word)}" target="_blank" rel="noopener">Etymology ↗</a></p>`;
          if (audio) $("#dplay").onclick = () => new Audio(audio).play();
          $$("[data-look]", r).forEach((a) => (a.onclick = () => go(a.dataset.look)));
          const looked = get("looked", []); if (!looked.includes(e0.word)) { looked.push(e0.word); set("looked", looked.slice(-500)); xp(1); }
        } catch (e) { r.innerHTML = `<div class="empty">No definition found for “${esc(word)}”. Check the spelling, or you may be offline.</div>`; }
      };
      $("#dgo").onclick = () => go();
      $("#dq").addEventListener("keydown", (e) => e.key === "Enter" && go());
      const pool = ["serendipity", "ineffable", "petrichor", "luminous", "quixotic", "sonder", "eloquence", "resilience", "ephemeral", "sagacity", "alacrity", "fortitude", "equanimity", "magnanimous", "perspicacity", "verisimilitude", "laconic", "panacea", "zenith", "nadir", "cogent", "esoteric", "gregarious", "insidious", "juxtaposition", "labyrinthine", "mellifluous", "nebulous", "obfuscate", "paradox", "quintessence", "rhetoric", "sanguine", "tenacity", "ubiquity", "vicarious", "wanderlust", "zealot", "amplitude", "inertia", "entropy", "flux", "catalyst", "synthesis", "acumen", "candor", "diligence", "erudition"];
      $("#drand").onclick = () => go(pool[Math.floor(Math.random() * pool.length)]);
    };
    const table = (rows, h) => `<div class="table-wrap"><table><tr>${h.map((x) => `<th>${x}</th>`).join("")}</tr>${rows.map((r) => `<tr>${r.map((c, i) => `<td class="${i === 0 ? "term" : ""}">${esc(c)}</td>`).join("")}</tr>`).join("")}</table></div>`;
    const tabs = [vocab, dict,
      () => (body.innerHTML = table(E.idioms, ["Idiom", "Meaning", "Example"])),
      () => (body.innerHTML = table(E.phrasal, ["Phrasal verb", "Meaning", "Example"])),
      () => (body.innerHTML = `<div class="grid cols-2">${E.confusing.map((c) => `<div class="card"><h3>${esc(c[0])} <span class="muted">vs.</span> ${esc(c[1])}</h3><p class="muted" style="margin:0">${esc(c[2])}</p></div>`).join("")}</div>`),
      () => (body.innerHTML = `<div class="grid cols-2">${E.grammar.map((g) => `<div class="card"><h3>${esc(g[0])}</h3><p class="muted" style="margin:0">${esc(g[1])}</p></div>`).join("")}</div>`)];
    $$("[data-tab]").forEach((b) => (b.onclick = () => { $$("[data-tab]").forEach((x) => x.classList.toggle("active", x === b)); tabs[+b.dataset.tab](); }));
    const want = +(new URLSearchParams(location.hash.split("?")[1]).get("tab") || 0);
    $$("[data-tab]")[want].click();
  }
  // speech synthesis for pronunciation
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-say]"); if (!b || !window.speechSynthesis) return;
    const u = new SpeechSynthesisUtterance(b.dataset.say); u.lang = "en-GB"; speechSynthesis.cancel(); speechSynthesis.speak(u);
  });

  function scientists() {
    let field = "all", q = "";
    view.innerHTML = `<div class="page-head"><div class="sym">★</div><h1>Hall of Fame</h1><p>The minds behind the formulas. Click anyone to read their live Wikipedia biography. Knowing the story makes the formula unforgettable.</p></div>
      <div class="toolbar"><input class="input" id="sq" placeholder="Search names, discoveries…">${[["all", "All"], ["math", "Mathematicians"], ["physics", "Physicists"], ["electrical", "Electrical pioneers"]].map(([k, l]) => `<button class="chip ${k === field ? "active" : ""}" data-f="${k}">${l}</button>`).join("")}</div>
      <div class="grid cols-3" id="sl"></div>`;
    const draw = () => {
      const ql = q.toLowerCase();
      $("#sl").innerHTML = D.scientists.filter((s) => (field === "all" || s.field.includes(field)) && (!ql || [s.name, s.bio, s.country, ...s.known].join(" ").toLowerCase().includes(ql))).map((s) => `
        <div class="card sci" data-sci="${esc(s.name)}"><div class="head">${avatar(s)}<div style="flex:1;min-width:0"><h3>${esc(s.name)}</h3><div class="muted small">${esc(s.years)} · ${esc(s.country)}</div></div>${favBtn("s:" + s.name, { type: "sci", name: s.name })}</div>
        <p class="small" style="margin:0">${esc(s.bio)}</p><div class="badges">${s.known.map((k) => `<span class="tag">${esc(k)}</span>`).join("")}</div>
        <div class="tex">${tex(s.f)}</div>${s.quote ? `<blockquote>“${esc(s.quote)}”</blockquote>` : ""}</div>`).join("") || `<div class="empty">No match.</div>`;
      loadPortraits();
    };
    $("#sq").oninput = (e) => { q = e.target.value; draw(); };
    $$("[data-f]").forEach((b) => (b.onclick = () => { field = b.dataset.f; $$("[data-f]").forEach((x) => x.classList.toggle("active", x === b)); draw(); }));
    draw();
  }
  document.addEventListener("click", (e) => {
    const c = e.target.closest("[data-sci]"); if (!c || e.target.closest("[data-fav]")) return;
    const s = D.scientists.find((x) => x.name === c.dataset.sci); if (s) openScientist(s);
  });
  async function openScientist(s) {
    openModal(`<div class="sci" style="cursor:default"><div class="head">${avatar(s)}<div><h2 style="margin:0">${esc(s.name)}</h2><div class="muted small">${esc(s.years)} · ${esc(s.country)}</div></div></div>
      <div class="tex" style="margin:14px 0">${tex(s.f)}</div><p>${esc(s.bio)}</p><div class="badges">${s.known.map((k) => `<span class="tag">${esc(k)}</span>`).join("")}</div>
      ${s.quote ? `<blockquote style="margin-top:12px">“${esc(s.quote)}”</blockquote>` : ""}
      <h3 style="margin-top:18px">From Wikipedia</h3><div id="wikiBio"><div class="spinner"></div></div></div>`);
    loadPortraits(); xp(1);
    try {
      const j = await (await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(s.wiki)}`)).json();
      $("#wikiBio").innerHTML = `<p>${esc(j.extract || "")}</p><a class="btn sm" href="${esc(j.content_urls?.desktop?.page || "https://en.wikipedia.org/wiki/" + s.wiki)}" target="_blank" rel="noopener">Read full article ↗</a>`;
    } catch (e) { $("#wikiBio").innerHTML = `<a href="https://en.wikipedia.org/wiki/${encodeURIComponent(s.wiki)}" target="_blank" rel="noopener">Open on Wikipedia ↗</a>`; }
  }

  function mind() {
    const M = D.mind, colors = { violet: "var(--math)", teal: "var(--physics)", amber: "var(--electrical)", rose: "var(--english)", green: "var(--good)", blue: "var(--mind)", orange: "#f08a24", pink: "#e2557b" };
    view.innerHTML = `<div class="page-head" style="--c:var(--mind)"><div class="sym">◉</div><h1>${M.title}</h1><p>${M.intro}</p></div>
      <div class="toolbar">${M.topics.map((t) => `<a class="chip" href="#mt-${t.id}">${t.icon} ${esc(t.title)}</a>`).join("")}</div>
      <div class="grid cols-2">${M.topics.map((t) => `<div class="card mind-topic" id="mt-${t.id}" style="--c:${colors[t.color]}"><div class="icon">${t.icon}</div><h2>${esc(t.title)}</h2>
        ${t.points.map((p) => `<div class="point"><b>${esc(p[0])}</b><span>${esc(p[1])}</span></div>`).join("")}</div>`).join("")}</div>
      <div class="section-title"><h2>Words to live by</h2></div>
      <div class="grid cols-3">${M.quotes.map((q) => `<div class="card"><blockquote class="quote" style="font-size:16px">“${esc(q[0])}”</blockquote><div class="muted small" style="margin-top:6px">— ${esc(q[1])}</div></div>`).join("")}</div>`;
    $$('.toolbar a[href^="#mt-"]').forEach((a) => (a.onclick = (e) => { e.preventDefault(); $(a.getAttribute("href")).scrollIntoView({ behavior: "smooth" }); }));
  }

  // ---------- Practice: flashcards (Leitner) & quiz ----------
  const decks = {
    words: { name: "English vocabulary", items: () => D.english.words.map((w) => ({ id: "w:" + w[0], front: `<div class="big">${esc(w[0])}</div><div class="muted">${esc(w[1])}</div>`, back: `<p>${esc(w[2])}</p><p class="muted"><i>“${esc(w[3])}”</i></p><p style="color:var(--english);font-weight:600">🇫🇷 ${esc(w[4])}</p>`, q: w[2], a: w[0] })) },
    ee: { name: "Electrical vocabulary EN → FR", items: () => D.electrical.vocab.map((v) => ({ id: "ee:" + v[0], front: `<div class="big">${esc(v[0])}</div><div class="muted">${esc(v[3])}</div>`, back: `<div class="big" style="color:var(--electrical)">${esc(v[1])}</div><p class="muted">${esc(v[2])}</p>`, q: `French for “${v[0]}”?`, a: v[1] })) },
    idioms: { name: "Idioms & phrasal verbs", items: () => [...D.english.idioms, ...D.english.phrasal].map((v) => ({ id: "i:" + v[0], front: `<div class="big">${esc(v[0])}</div>`, back: `<p><b>${esc(v[1])}</b></p><p class="muted"><i>“${esc(v[2])}”</i></p>`, q: v[1], a: v[0] })) },
    math: { name: "Math formulas", items: () => allFormulas.filter((f) => f.subject === "math").map(fItem) },
    physics: { name: "Physics formulas", items: () => allFormulas.filter((f) => f.subject === "physics").map(fItem) },
    eef: { name: "Electrical formulas", items: () => allFormulas.filter((f) => f.subject === "electrical").map(fItem) },
    sci: { name: "Who discovered it?", items: () => D.scientists.map((s) => ({ id: "s:" + s.name, front: `<div class="muted small">Who is known for…</div><div style="font:600 18px var(--serif);margin:8px 0">${s.known.map(esc).join(" · ")}</div>${tex(s.f)}`, back: `<div class="big">${esc(s.name)}</div><p class="muted">${esc(s.years)} · ${esc(s.country)}</p>`, q: `Who is known for: ${s.known.join(", ")}?`, a: s.name })) }
  };
  function fItem(f) { return { id: `f:${f.subject}:${f.n}`, front: `<div class="big" style="font-size:24px">${esc(f.n)}</div><div class="muted small">${esc(f.section)}</div>`, back: `${tex(f.t)}<p class="muted small">${esc(f.d)}</p>`, q: f.n, a: f.t, isTex: true }; }

  function practice() {
    const params = new URLSearchParams(location.hash.split("?")[1]);
    let deck = params.get("deck") || get("lastDeck", "words"); if (!decks[deck]) deck = "words";
    let mode = params.get("mode") || "flash";
    view.innerHTML = `<div class="page-head"><div class="sym">✎</div><h1>Practice</h1><p>Flashcards use <b>spaced repetition</b> (Leitner boxes): cards you know come back less often, cards you miss come back sooner. Quizzes test active recall.</p></div>
      <div class="tabs"><button class="tab ${mode === "flash" ? "active" : ""}" data-m="flash">Flashcards</button><button class="tab ${mode === "quiz" ? "active" : ""}" data-m="quiz">Quiz</button></div>
      <div class="toolbar">${Object.entries(decks).map(([k, d]) => `<button class="chip ${k === deck ? "active" : ""}" data-deck="${k}">${d.name}</button>`).join("")}</div><div id="pbody"></div>`;
    $$("[data-deck]").forEach((b) => (b.onclick = () => { set("lastDeck", b.dataset.deck); location.hash = `#/practice?deck=${b.dataset.deck}&mode=${mode}`; }));
    $$("[data-m]").forEach((b) => (b.onclick = () => { location.hash = `#/practice?deck=${deck}&mode=${b.dataset.m}`; }));
    (mode === "quiz" ? quiz : flash)($("#pbody"), deck);
  }
  const intervals = [0, 1, 3, 7, 14, 30]; // days per box
  function flash(root, deck) {
    const items = decks[deck].items(), boxes = get("boxes", {});
    const now = Date.now();
    const due = items.filter((it) => { const b = boxes[it.id]; return !b || b.due <= now; });
    const learned = items.filter((it) => (boxes[it.id]?.box || 0) >= 3).length;
    let queue = due.sort(() => Math.random() - 0.5).slice(0, 20), i = 0, done = 0;
    const draw = () => {
      if (i >= queue.length) {
        root.innerHTML = `<div class="flash-wrap"><div class="card empty"><div style="font-size:42px">🎉</div><h2>${queue.length ? "Session complete!" : "Nothing due right now"}</h2><p>${done} cards reviewed. ${learned}/${items.length} cards well learned in this deck.</p><p class="muted small">Come back tomorrow — spaced repetition works best a little every day.</p><button class="btn primary" id="more">Review extra cards anyway</button></div></div>`;
        $("#more").onclick = () => { queue = items.slice().sort(() => Math.random() - 0.5).slice(0, 20); i = 0; draw(); };
        return;
      }
      const it = queue[i];
      root.innerHTML = `<div class="flash-wrap"><div class="toolbar" style="justify-content:space-between"><span class="muted small">Card ${i + 1} / ${queue.length} · ${due.length} due · ${learned}/${items.length} learned</span><span class="muted small">Box ${(boxes[it.id]?.box || 0)}</span></div>
        <div class="progress"><div style="width:${(i / queue.length) * 100}%"></div></div>
        <div class="flash" id="fc"><div class="flash-inner"><div class="flash-face">${it.front}<div class="muted small" style="margin-top:14px">Tap to reveal · Space</div></div><div class="flash-face back">${it.back}</div></div></div>
        <div class="flash-actions" id="fa" style="visibility:hidden"><button class="btn" data-r="0">✗ Again</button><button class="btn" data-r="1">~ Hard</button><button class="btn primary" data-r="2">✓ Good</button><button class="btn" data-r="3">★ Easy</button></div>
        <p class="muted small" style="text-align:center;margin-top:10px">Keys: Space = flip · 1–4 = rate</p></div>`;
      const fc = $("#fc"); fc.onclick = () => { fc.classList.toggle("flipped"); $("#fa").style.visibility = "visible"; };
      $$("[data-r]", root).forEach((b) => (b.onclick = () => rate(+b.dataset.r)));
    };
    const rate = (r) => {
      const it = queue[i], b = boxes[it.id] || { box: 0 };
      b.box = r === 0 ? 0 : Math.min(5, b.box + (r === 3 ? 2 : r === 1 ? 0 : 1));
      b.due = Date.now() + (r === 0 ? 60e3 : intervals[b.box] * 864e5 || 10 * 60e3);
      boxes[it.id] = b; set("boxes", boxes);
      if (r === 0) queue.push(it); // see it again this session
      done++; i++; xp(1); draw();
    };
    keyHandler = (e) => {
      if (!$("#fc")) return;
      if (e.code === "Space") { e.preventDefault(); $("#fc").click(); }
      if ($("#fa")?.style.visibility === "visible" && ["1", "2", "3", "4"].includes(e.key)) rate(+e.key - 1);
    };
    draw();
  }
  function quiz(root, deck) {
    const items = decks[deck].items();
    const n = Math.min(10, items.length);
    const qs = items.slice().sort(() => Math.random() - 0.5).slice(0, n);
    let i = 0, score = 0;
    const render = (it) => it.isTex ? tex(it.a, false) : esc(it.a);
    const draw = () => {
      if (i >= n) {
        const best = get("quizBest", {}); const pct = Math.round(score / n * 100);
        if (!best[deck] || pct > best[deck]) { best[deck] = pct; set("quizBest", best); }
        root.innerHTML = `<div class="flash-wrap"><div class="card empty"><div style="font-size:42px">${pct >= 80 ? "🏆" : pct >= 50 ? "👍" : "💪"}</div><h2>${score} / ${n}</h2><p>${pct >= 80 ? "Outstanding!" : pct >= 50 ? "Good work — keep going." : "Every mistake is a lesson. Try again!"}</p><p class="muted small">Best on this deck: ${best[deck]}%</p><button class="btn primary" id="again">New quiz</button></div></div>`;
        $("#again").onclick = () => quiz(root, deck); return;
      }
      const it = qs[i];
      const wrong = items.filter((x) => x.a !== it.a).sort(() => Math.random() - 0.5).slice(0, 3);
      const opts = [it, ...wrong].sort(() => Math.random() - 0.5);
      root.innerHTML = `<div class="flash-wrap"><div class="toolbar" style="justify-content:space-between"><span class="muted small">Question ${i + 1} / ${n}</span><span class="muted small">Score ${score}</span></div>
        <div class="progress"><div style="width:${(i / n) * 100}%"></div></div>
        <div class="quiz-q">${it.isTex ? `Which formula is <b>${esc(it.q)}</b>?` : esc(it.q)}</div>
        <div class="options">${opts.map((o, k) => `<button class="option" data-k="${k}">${render(o)}</button>`).join("")}</div><div id="next" style="text-align:center;margin-top:14px"></div></div>`;
      $$(".option", root).forEach((b) => (b.onclick = () => {
        const ok = opts[+b.dataset.k] === it;
        $$(".option", root).forEach((x) => { x.disabled = true; if (opts[+x.dataset.k] === it) x.classList.add("correct"); });
        if (ok) { score++; xp(2); } else b.classList.add("wrong");
        $("#next").innerHTML = `<button class="btn primary">${i + 1 < n ? "Next →" : "See results"}</button>`;
        $("#next button").onclick = () => { i++; draw(); }; $("#next button").focus();
      }));
    };
    draw();
  }

  // ---------- Infinite Explorer ----------
  const topics = ["Riemann hypothesis", "Maxwell's equations", "Fourier transform", "Quantum entanglement", "Superconductivity", "Tesla coil", "Transistor", "Black hole", "Golden ratio", "Prime number", "Fractal", "Chaos theory", "Game theory", "Topology", "Group theory", "Special relativity", "Standard Model", "Higgs boson", "Semiconductor", "Electric motor", "Transformer", "Power grid", "High-voltage direct current", "Photovoltaics", "Lithium-ion battery", "Electromagnetic induction", "Thermodynamics", "Entropy", "Laser", "Nuclear fusion", "Dark matter", "Gravitational wave", "Fibonacci sequence", "Pi", "Euler's number", "Complex number", "Infinity", "Gödel's incompleteness theorems", "Turing machine", "Information theory", "Boolean algebra", "Integrated circuit", "Smart grid", "Induction motor", "Three-phase electric power", "Alternating current", "War of the currents", "Faraday cage", "Lightning", "Plasma (physics)", "Quantum computing", "Speed of light", "Hubble's law", "Big Bang", "Calculus", "Linear algebra", "Probability theory", "Cryptography", "Spaced repetition", "Memory palace", "Neuroplasticity", "Flow (psychology)", "Etymology", "English language", "Rhetoric", "Critical thinking", "Scientific method"];
  function explore() {
    view.innerHTML = `<div class="page-head" style="--c:var(--physics)"><div class="sym">∞</div><h1>Infinite Explorer</h1><p>There is no end to learning. Search all of Wikipedia, discover random topics from math, physics and engineering, and find books from a library of millions — right here.</p></div>
      <div class="grid cols-2">
        <div class="card"><div class="eyebrow">Wikipedia — 6 million+ articles</div><h3>Search any topic</h3>
          <div class="toolbar"><input class="input" id="wq" placeholder="e.g. Kirchhoff, Laplace transform, electric generator" style="max-width:none"><button class="btn primary" id="wgo">Search</button></div>
          <div class="toolbar"><button class="btn" id="wrand">🎲 Surprise me (science)</button><button class="btn" id="wrandAll">🌍 Totally random article</button></div><div id="wres"></div></div>
        <div class="card"><div class="eyebrow">Open Library — millions of books</div><h3>Find books</h3>
          <div class="toolbar"><input class="input" id="bq" placeholder="e.g. electrical machines, calculus, Feynman" style="max-width:none"><button class="btn primary" id="bgo">Search</button></div><div id="bres"></div></div>
      </div>
      <div class="card" style="margin-top:16px"><div class="eyebrow">Free classic books — Project Gutenberg</div><h3>Read the originals, free</h3>
        <div class="toolbar"><input class="input" id="gq" placeholder="e.g. Euclid, Faraday, Darwin, Shakespeare" style="max-width:none"><button class="btn primary" id="ggo">Search</button></div><div id="gres" class="grid cols-3"></div></div>
      <div class="section-title"><h2>Must-read books</h2><span class="muted small">Click to search the library</span></div>
      <div class="grid cols-3">${D.books.map((b) => `<div class="card" style="cursor:pointer" data-book="${esc(b[0] + " " + b[1])}"><span class="tag">${esc(b[2])}</span><h3 style="margin-top:8px">${esc(b[0])}</h3><div class="muted small">${esc(b[1])}</div></div>`).join("")}</div>`;
    const wiki = async (title) => {
      const r = $("#wres"); r.innerHTML = `<div class="spinner"></div>`;
      try {
        const url = title ? `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}` : `https://en.wikipedia.org/api/rest_v1/page/random/summary`;
        const j = await getJSON(url);
        if (!j.extract) throw 0;
        r.innerHTML = `<div class="wiki-card" style="margin-top:10px">${j.thumbnail ? `<img src="${esc(j.thumbnail.source)}" alt="">` : ""}<div><h3>${esc(j.title)}</h3><p class="small">${esc(j.extract)}</p><a class="btn sm" href="${esc(j.content_urls.desktop.page)}" target="_blank" rel="noopener">Read full article ↗</a></div></div>`;
        xp(1);
      } catch (e) { r.innerHTML = `<div class="empty">Couldn't load that article (are you online?).</div>`; }
    };
    const wsearch = async () => {
      const q = $("#wq").value.trim(); if (!q) return; const r = $("#wres"); r.innerHTML = `<div class="spinner"></div>`;
      try {
        const j = await getJSON(`https://en.wikipedia.org/w/api.php?action=query&list=search&format=json&origin=*&srlimit=8&srsearch=${encodeURIComponent(q)}`);
        const hits = j.query.search;
        r.innerHTML = hits.length ? hits.map((h) => `<a class="res-link" href="javascript:void 0" data-wt="${esc(h.title)}"><b>${esc(h.title)}</b><span>${h.snippet.replace(/<(?!\/?span)[^>]*>/g, "")}…</span></a>`).join("") : `<div class="empty">No results.</div>`;
        $$("[data-wt]", r).forEach((a) => (a.onclick = () => wiki(a.dataset.wt)));
      } catch (e) { r.innerHTML = `<div class="empty">Search failed (are you online?).</div>`; }
    };
    const books = async (q) => {
      q = q || $("#bq").value.trim(); if (!q) return; $("#bq").value = q; const r = $("#bres"); r.innerHTML = `<div class="spinner"></div>`;
      try {
        const j = await getJSON(`https://openlibrary.org/search.json?limit=8&fields=key,title,author_name,first_publish_year,cover_i,ebook_access&q=${encodeURIComponent(q)}`, 20000);
        r.innerHTML = j.docs.length ? `<div class="grid" style="gap:12px;margin-top:10px">${j.docs.map((b) => `<a class="book res-link" href="https://openlibrary.org${esc(b.key)}" target="_blank" rel="noopener">${b.cover_i ? `<img src="https://covers.openlibrary.org/b/id/${b.cover_i}-M.jpg" alt="" loading="lazy">` : `<img alt="">`}<div><h4>${esc(b.title)}</h4><span>${esc((b.author_name || []).slice(0, 2).join(", "))} ${b.first_publish_year ? "· " + b.first_publish_year : ""}</span>${b.ebook_access === "public" ? `<span style="color:var(--good)">📖 Free to read online</span>` : b.ebook_access === "borrowable" ? `<span style="color:var(--good)">📖 Borrow free online</span>` : ""}</div></a>`).join("")}</div>` : `<div class="empty">No books found.</div>`;
        xp(1);
      } catch (e) { r.innerHTML = `<div class="empty">Search failed (are you online?).</div>`; }
    };
    const gut = async () => {
      const q = $("#gq").value.trim(); if (!q) return; const r = $("#gres"); r.innerHTML = `<div class="spinner"></div>`;
      try {
        const j = await getJSON(`https://gutendex.com/books/?search=${encodeURIComponent(q)}`, 9000);
        r.innerHTML = j.results.slice(0, 12).map((b) => `<a class="card res-link" href="https://www.gutenberg.org/ebooks/${b.id}" target="_blank" rel="noopener"><b>${esc(b.title)}</b><span>${esc(b.authors.map((a) => a.name).join("; "))}</span><span style="color:var(--good)">Free download ↗</span></a>`).join("") || `<div class="empty">No books found.</div>`;
      } catch (e) { r.innerHTML = `<div class="empty">The Gutenberg catalogue is slow right now. <a href="https://www.gutenberg.org/ebooks/search/?query=${encodeURIComponent(q)}" target="_blank" rel="noopener">Search “${esc(q)}” on gutenberg.org ↗</a></div>`; }
    };
    $("#wgo").onclick = wsearch; $("#wq").addEventListener("keydown", (e) => e.key === "Enter" && wsearch());
    $("#wrand").onclick = () => wiki(topics[Math.floor(Math.random() * topics.length)]);
    $("#wrandAll").onclick = () => wiki(null);
    $("#bgo").onclick = () => books(); $("#bq").addEventListener("keydown", (e) => e.key === "Enter" && books());
    $("#ggo").onclick = gut; $("#gq").addEventListener("keydown", (e) => e.key === "Enter" && gut());
    $$("[data-book]").forEach((c) => (c.onclick = () => { books(c.dataset.book); $("#bq").scrollIntoView({ behavior: "smooth", block: "center" }); }));
    wiki(topics[dayIndex % topics.length]);
  }

  function resources() {
    let tag = "All";
    const tags = ["All", ...new Set(D.resources.flatMap((c) => c.links.map((l) => l[3])))];
    view.innerHTML = `<div class="page-head"><div class="sym">❒</div><h1>Resources</h1><p>The best free books, courses, channels, tools and references on the internet — hand-picked. Each one opens a door to endless learning.</p></div>
      <div class="toolbar">${tags.map((t) => `<button class="chip ${t === tag ? "active" : ""}" data-t="${esc(t)}">${esc(t)}</button>`).join("")}</div><div id="rl" class="grid cols-2"></div>`;
    const draw = () => {
      $("#rl").innerHTML = D.resources.map((c) => { const ls = c.links.filter((l) => tag === "All" || l[3] === tag); return ls.length ? `<div class="card"><h3>${c.icon} ${esc(c.cat)}</h3>${ls.map((l) => `<a class="res-link" href="${esc(l[1])}" target="_blank" rel="noopener"><b>${esc(l[0])} ↗</b><span>${esc(l[2])}</span></a>`).join("")}</div>` : ""; }).join("");
    };
    $$("[data-t]").forEach((b) => (b.onclick = () => { tag = b.dataset.t; $$("[data-t]").forEach((x) => x.classList.toggle("active", x === b)); draw(); }));
    draw();
  }

  function saved() {
    const f = Object.entries(favs());
    const forms = f.filter(([, v]) => v.type === "formula"), words = f.filter(([, v]) => v.type === "word"), ee = f.filter(([, v]) => v.type === "ee"), sci = f.filter(([, v]) => v.type === "sci");
    view.innerHTML = `<div class="page-head"><div class="sym">♥</div><h1>Saved</h1><p>Everything you starred, in one place. Stored in this browser.</p></div>
      ${!f.length ? `<div class="card empty">Nothing saved yet. Tap ☆ on any formula, word or scientist.</div>` : ""}
      ${forms.length ? `<h2>Formulas</h2><div class="grid cols-3">${forms.map(([, v]) => formulaCard({ n: v.n, t: v.t, d: v.d }, v.subject)).join("")}</div>` : ""}
      ${words.length ? `<h2 style="margin-top:24px">Words</h2><div class="grid cols-3">${words.map(([, { w }]) => `<div class="card word"><div style="display:flex;justify-content:space-between"><h3>${esc(w[0])}</h3>${favBtn("w:" + w[0], { type: "word", w })}</div><p style="margin:4px 0">${esc(w[2])}</p><div class="fr">🇫🇷 ${esc(w[4])}</div></div>`).join("")}</div>` : ""}
      ${ee.length ? `<h2 style="margin-top:24px">Electrical terms</h2><div class="table-wrap"><table>${ee.map(([, { v }]) => `<tr><td class="term">${esc(v[0])}</td><td class="fr">${esc(v[1])}</td><td>${esc(v[2])}</td><td>${favBtn("ee:" + v[0], { type: "ee", v })}</td></tr>`).join("")}</table></div>` : ""}
      ${sci.length ? `<h2 style="margin-top:24px">Great minds</h2><div class="grid cols-3">${sci.map(([, v]) => { const s = D.scientists.find((x) => x.name === v.name); return s ? `<div class="card sci" data-sci="${esc(s.name)}"><div class="head">${avatar(s)}<div style="flex:1"><h3>${esc(s.name)}</h3><div class="muted small">${esc(s.years)}</div></div>${favBtn("s:" + s.name, { type: "sci", name: s.name })}</div><div class="tex">${tex(s.f)}</div></div>` : ""; }).join("")}</div>` : ""}`;
    loadPortraits();
  }

  // ---------- Global search ----------
  const index = [];
  allFormulas.forEach((f) => index.push({ k: D[f.subject].title, t: f.n, s: f.d, hay: `${f.n} ${f.d} ${f.by || ""} ${f.section}`, go: `#/${f.subject}`, tex: f.t }));
  D.electrical.vocab.forEach((v) => index.push({ k: "EE term", t: `${v[0]} → ${v[1]}`, s: v[2], hay: v.join(" "), go: "#/electrical?tab=1" }));
  D.english.words.forEach((w) => index.push({ k: "Word", t: w[0], s: `${w[2]} — 🇫🇷 ${w[4]}`, hay: w.join(" "), go: "#/english" }));
  [...D.english.idioms, ...D.english.phrasal].forEach((v) => index.push({ k: "Expression", t: v[0], s: v[1], hay: v.join(" "), go: "#/english?tab=2" }));
  D.scientists.forEach((s) => index.push({ k: "Scientist", t: s.name, s: s.known.join(", "), hay: [s.name, s.bio, ...s.known].join(" "), sci: s.name }));
  D.mind.topics.forEach((t) => t.points.forEach((p) => index.push({ k: "Mind", t: p[0], s: p[1], hay: p.join(" ") + " " + t.title, go: "#/mind" })));
  D.resources.forEach((c) => c.links.forEach((l) => index.push({ k: "Resource", t: l[0], s: l[2], hay: l.join(" "), url: l[1] })));
  const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  index.forEach((it) => (it.n = norm(it.hay)));

  let sel = 0, results = [];
  function openSearch() { $("#searchOverlay").hidden = false; const i = $("#searchInput"); i.value = ""; doSearch(""); setTimeout(() => i.focus(), 10); }
  function closeSearch() { $("#searchOverlay").hidden = true; }
  function doSearch(q) {
    const terms = norm(q).split(/\s+/).filter(Boolean);
    results = terms.length ? index.filter((it) => terms.every((t) => it.n.includes(t))).sort((a, b) => (norm(b.t).includes(terms[0]) ? 1 : 0) - (norm(a.t).includes(terms[0]) ? 1 : 0)).slice(0, 40) : [];
    sel = 0;
    $("#searchResults").innerHTML = !q ? `<div class="empty small">Try “ohm”, “euler”, “condensateur”, “memory”, “resilient”, “maxwell”…<br>${index.length} items indexed.</div>`
      : results.length ? results.map((r, i) => `<div class="sr ${i === 0 ? "sel" : ""}" data-i="${i}"><span class="k">${esc(r.k)}</span><span class="t">${esc(r.t)}</span>${r.tex ? `<div style="overflow-x:auto">${tex(r.tex, false)}</div>` : ""}<span class="s">${esc(r.s)}</span></div>`).join("")
      : `<div class="empty">Nothing found. <a href="#/explore" id="toWiki">Search Wikipedia for “${esc(q)}” →</a></div>`;
    $$(".sr").forEach((el) => (el.onclick = () => choose(+el.dataset.i)));
    const tw = $("#toWiki"); if (tw) tw.onclick = () => { closeSearch(); setTimeout(() => { $("#wq").value = q; $("#wgo").click(); }, 50); };
  }
  function choose(i) {
    const r = results[i]; if (!r) return; closeSearch();
    if (r.url) window.open(r.url, "_blank", "noopener");
    else if (r.sci) openScientist(D.scientists.find((s) => s.name === r.sci));
    else { location.hash = r.go; setTimeout(() => { const q = $("#fq") || $("#wq") || $("#vq"); if (q && r.go.indexOf("explore") < 0) { q.value = r.t.split(" → ")[0]; q.dispatchEvent(new Event("input")); } }, 30); }
  }
  $("#searchBtn").onclick = openSearch;
  $("#searchInput").oninput = (e) => doSearch(e.target.value);
  $("#searchOverlay").onclick = (e) => { if (e.target.id === "searchOverlay") closeSearch(); };
  $("#searchInput").addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault(); sel = Math.max(0, Math.min(results.length - 1, sel + (e.key === "ArrowDown" ? 1 : -1)));
      $$(".sr").forEach((el, i) => el.classList.toggle("sel", i === sel)); $$(".sr")[sel]?.scrollIntoView({ block: "nearest" });
    } else if (e.key === "Enter") choose(sel);
  });

  // ---------- Modal ----------
  function openModal(html) { $("#modalCard").innerHTML = `<button class="icon-btn close" id="mclose">✕</button>${html}`; $("#modal").hidden = false; $("#mclose").onclick = closeModal; }
  function closeModal() { $("#modal").hidden = true; }
  $("#modal").onclick = (e) => { if (e.target.id === "modal") closeModal(); };

  let keyHandler = null;
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openSearch(); return; }
    if (e.key === "Escape") { closeSearch(); closeModal(); $("#sidebar").classList.remove("open"); return; }
    if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); openSearch(); return; }
    if (keyHandler && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) keyHandler(e);
  });

  // ---------- Router ----------
  const routes = { home, math: () => formulaPage("math"), physics: () => formulaPage("physics"), electrical: () => formulaPage("electrical"), english, scientists, mind, gym: () => GYM.render(view, api), practice, explore, resources, saved };
  function route() {
    const r = (location.hash.replace(/^#\/?/, "").split("?")[0] || "home");
    const fn = routes[r] || home;
    keyHandler = null;
    $$("#nav a").forEach((a) => a.classList.toggle("active", a.dataset.route === (routes[r] ? r : "home")));
    $("#sidebar").classList.remove("open");
    fn();
    loadPortraits();
    window.scrollTo(0, 0);
    document.title = (r === "home" ? "Polymath — Learn Math, Physics, Electricity & English" : `${$(`#nav a[data-route="${r}"]`)?.lastChild.textContent.trim() || "Polymath"} — Polymath`);
  }
  $("#menuBtn").onclick = () => $("#sidebar").classList.toggle("open");
  window.addEventListener("hashchange", route);
  touchStreak(); renderSideStats(); route();
})();
