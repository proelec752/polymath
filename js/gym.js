// Brain Gym: reaction time, speed math, digit span, pomodoro, habit tracker
(function () {
  let api; // { xp(n, msg), get(key, def), set(key, val), toast(msg) }
  const $ = (s, r = document) => r.querySelector(s);

  // ---------- Reaction test ----------
  function reaction(root) {
    const pad = $("#rpad", root), res = $("#rres", root);
    let state = "idle", t0 = 0, timer = null;
    const best = () => api.get("reactionBest", null);
    const show = () => { const b = best(); res.innerHTML = b ? `Personal best: <b>${b} ms</b> · Average human ≈ 250 ms` : "Average human ≈ 250 ms. Can you beat it?"; };
    show();
    pad.onclick = () => {
      if (state === "idle" || state === "done") {
        state = "wait"; pad.className = "reaction-pad wait"; pad.textContent = "Wait for green…";
        timer = setTimeout(() => { state = "go"; pad.className = "reaction-pad go"; pad.textContent = "CLICK!"; t0 = performance.now(); }, 1200 + Math.random() * 2800);
      } else if (state === "wait") {
        clearTimeout(timer); state = "done"; pad.className = "reaction-pad"; pad.textContent = "Too soon! Click to retry.";
      } else if (state === "go") {
        const ms = Math.round(performance.now() - t0); state = "done"; pad.className = "reaction-pad";
        pad.innerHTML = `${ms} ms<br><small style="font-size:14px;opacity:.8">Click to try again</small>`;
        if (!best() || ms < best()) { api.set("reactionBest", ms); api.toast("New personal best! ⚡"); }
        api.xp(2); show();
      }
    };
  }

  // ---------- Speed math ----------
  function speedMath(root) {
    const box = $("#smath", root);
    let score = 0, left = 0, timer = null, ans = 0;
    const next = () => {
      const ops = ["+", "−", "×"], op = ops[Math.floor(Math.random() * 3)];
      let a = 2 + Math.floor(Math.random() * (op === "×" ? 12 : 90)), b = 2 + Math.floor(Math.random() * (op === "×" ? 12 : 90));
      if (op === "−" && b > a) [a, b] = [b, a];
      ans = op === "+" ? a + b : op === "−" ? a - b : a * b;
      $("#smq", box).textContent = `${a} ${op} ${b}`;
      const inp = $("#sma", box); inp.value = ""; inp.focus();
    };
    const start = () => {
      score = 0; left = 60;
      box.innerHTML = `<div class="toolbar" style="justify-content:space-between"><span>Score: <b id="sms">0</b></span><span>Time: <b id="smt">60</b>s</span></div><div class="big-num" id="smq"></div><input id="sma" class="input" type="number" inputmode="numeric" placeholder="Answer + Enter" style="width:100%;font-size:20px;text-align:center">`;
      $("#sma", box).addEventListener("keydown", (e) => {
        if (e.key !== "Enter") return;
        if (+e.target.value === ans) { score++; $("#sms", box).textContent = score; next(); }
        else { e.target.style.outline = "2px solid var(--bad)"; setTimeout(() => (e.target.style.outline = ""), 300); }
      });
      next();
      clearInterval(timer);
      timer = setInterval(() => {
        left--; const t = $("#smt", box); if (!t) return clearInterval(timer); t.textContent = left;
        if (left <= 0) { clearInterval(timer); finish(); }
      }, 1000);
    };
    const finish = () => {
      const best = api.get("mathBest", 0);
      if (score > best) api.set("mathBest", score);
      api.xp(score);
      box.innerHTML = `<div class="empty"><div class="big-num">${score}</div>correct answers in 60 s · Best: ${Math.max(best, score)}<br><br><button class="btn primary" id="smgo">Play again</button></div>`;
      $("#smgo", box).onclick = start;
    };
    box.innerHTML = `<div class="empty">Solve as many as you can in 60 seconds.<br>Best: <b>${api.get("mathBest", 0)}</b><br><br><button class="btn primary" id="smgo">Start</button></div>`;
    $("#smgo", box).onclick = start;
  }

  // ---------- Digit span ----------
  function digitSpan(root) {
    const box = $("#dspan", root);
    let len = 3, seq = "";
    const intro = () => {
      box.innerHTML = `<div class="empty">Memorise the number, then type it back. It grows by one digit each round.<br>Average adult span ≈ 7 digits. Best: <b>${api.get("spanBest", 0)}</b><br><br><button class="btn primary" id="dsgo">Start</button></div>`;
      $("#dsgo", box).onclick = () => { len = 3; round(); };
    };
    const round = () => {
      seq = Array.from({ length: len }, () => Math.floor(Math.random() * 10)).join("");
      box.innerHTML = `<p class="muted small" style="text-align:center">Level ${len} digits</p><div class="big-num">${seq}</div><div class="progress"><div id="dsbar" style="width:100%"></div></div>`;
      const ms = 800 + len * 450;
      requestAnimationFrame(() => { const b = $("#dsbar", box); b.style.transition = `width ${ms}ms linear`; b.style.width = "0%"; });
      setTimeout(() => {
        if (!box.isConnected) return;
        box.innerHTML = `<p class="muted small" style="text-align:center">Type the ${len} digits</p><input id="dsin" class="input" inputmode="numeric" autocomplete="off" style="width:100%;font-size:26px;text-align:center;letter-spacing:.1em"><div style="text-align:center;margin-top:10px"><button class="btn primary" id="dsok">Check</button></div>`;
        const inp = $("#dsin", box); inp.focus();
        const check = () => {
          if (inp.value.trim() === seq) { api.xp(len); if (len > api.get("spanBest", 0)) api.set("spanBest", len); len++; round(); }
          else { box.innerHTML = `<div class="empty">The number was <b style="font-family:var(--mono)">${seq}</b><br>You remembered <b>${len - 1}</b> digits. Best: <b>${api.get("spanBest", 0)}</b><br><br><button class="btn primary" id="dsgo">Try again</button></div>`; $("#dsgo", box).onclick = () => { len = 3; round(); }; }
        };
        $("#dsok", box).onclick = check;
        inp.addEventListener("keydown", (e) => e.key === "Enter" && check());
      }, ms);
    };
    intro();
  }

  // ---------- Pomodoro ----------
  const pomo = { mode: "Focus", left: 25 * 60, running: false, int: null, done: 0 };
  const modes = { Focus: 25, "Short break": 5, "Long break": 15 };
  function pomodoro(root) {
    const box = $("#pomo", root);
    const draw = () => {
      const el = $("#pomo"); if (!el) return;
      const m = String(Math.floor(pomo.left / 60)).padStart(2, "0"), s = String(pomo.left % 60).padStart(2, "0");
      el.querySelector(".timer").textContent = `${m}:${s}`;
      el.querySelector("#pgo").textContent = pomo.running ? "Pause" : "Start";
      el.querySelectorAll("[data-mode]").forEach((b) => b.classList.toggle("active", b.dataset.mode === pomo.mode));
      el.querySelector("#pdone").textContent = api.get("pomosToday", { d: "", n: 0 }).d === new Date().toDateString() ? api.get("pomosToday").n : 0;
    };
    box.innerHTML = `<div class="toolbar" style="justify-content:center">${Object.keys(modes).map((m) => `<button class="chip" data-mode="${m}">${m}</button>`).join("")}</div>
      <div class="timer">25:00</div>
      <div class="flash-actions"><button class="btn primary" id="pgo">Start</button><button class="btn" id="preset">Reset</button></div>
      <p class="muted small" style="text-align:center;margin-top:12px">Focus sessions completed today: <b id="pdone">0</b></p>`;
    box.querySelectorAll("[data-mode]").forEach((b) => (b.onclick = () => { pomo.mode = b.dataset.mode; pomo.left = modes[pomo.mode] * 60; pomo.running = false; clearInterval(pomo.int); draw(); }));
    $("#pgo", box).onclick = () => {
      pomo.running = !pomo.running; clearInterval(pomo.int);
      if (pomo.running) pomo.int = setInterval(() => {
        pomo.left--;
        if (pomo.left <= 0) {
          clearInterval(pomo.int); pomo.running = false;
          if (pomo.mode === "Focus") {
            const t = api.get("pomosToday", { d: "", n: 0 }), today = new Date().toDateString();
            api.set("pomosToday", { d: today, n: (t.d === today ? t.n : 0) + 1 }); api.xp(10, "Focus session complete! +10 XP");
            pomo.mode = "Short break";
          } else pomo.mode = "Focus";
          pomo.left = modes[pomo.mode] * 60;
          try { const ac = new AudioContext(), o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = 880; g.gain.setValueAtTime(0.2, ac.currentTime); g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 1.2); o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + 1.2); } catch (e) {}
          document.title = "⏰ Time! — Polymath";
        }
        draw();
      }, 1000);
      draw();
    };
    $("#preset", box).onclick = () => { clearInterval(pomo.int); pomo.running = false; pomo.left = modes[pomo.mode] * 60; draw(); };
    draw();
  }

  // ---------- Habit tracker ----------
  function habits(root) {
    const box = $("#habits", root);
    const days = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); return d; });
    const key = (d) => d.toISOString().slice(0, 10);
    const draw = () => {
      const hs = api.get("habits", [{ name: "Study 30 min", log: {} }, { name: "Learn 5 words", log: {} }, { name: "Exercise", log: {} }, { name: "Read 10 pages", log: {} }]);
      box.innerHTML = `<div class="habit-grid"><div></div>${days.map((d) => `<div class="d">${d.toLocaleDateString(undefined, { weekday: "short" }).slice(0, 2)}<br>${d.getDate()}</div>`).join("")}<div></div>
        ${hs.map((h, i) => `<div>${h.name.replace(/</g, "&lt;")}</div>${days.map((d) => `<button class="habit-cell ${h.log[key(d)] ? "on" : ""}" data-h="${i}" data-d="${key(d)}" aria-label="${h.name} ${key(d)}"></button>`).join("")}<button class="del" data-del="${i}" title="Remove">✕</button>`).join("")}</div>
        <div class="toolbar" style="margin-top:14px"><input class="input" id="hnew" placeholder="New habit…"><button class="btn" id="hadd">Add</button></div>`;
      box.querySelectorAll("[data-h]").forEach((b) => (b.onclick = () => { const h = hs[b.dataset.h]; h.log[b.dataset.d] = !h.log[b.dataset.d]; if (h.log[b.dataset.d]) api.xp(1); api.set("habits", hs); draw(); }));
      box.querySelectorAll("[data-del]").forEach((b) => (b.onclick = () => { hs.splice(+b.dataset.del, 1); api.set("habits", hs); draw(); }));
      const add = () => { const v = $("#hnew", box).value.trim(); if (v) { hs.push({ name: v, log: {} }); api.set("habits", hs); draw(); } };
      $("#hadd", box).onclick = add; $("#hnew", box).addEventListener("keydown", (e) => e.key === "Enter" && add());
    };
    draw();
  }

  window.GYM = {
    render(root, a) {
      api = a;
      root.innerHTML = `
      <div class="page-head" style="--c:var(--english)"><div class="sym">◎</div><h1>Brain Gym</h1><p>Train your reflexes, working memory and focus. Your scores are saved in this browser — try to beat them every day.</p></div>
      <div class="grid cols-2">
        <div class="card"><div class="eyebrow">Reflexes</div><h3>Reaction Time Test</h3><div class="reaction-pad" id="rpad">Click to start</div><p class="muted small" id="rres" style="margin-top:10px"></p></div>
        <div class="card"><div class="eyebrow">Processing speed</div><h3>Speed Math (60 s)</h3><div id="smath"></div></div>
        <div class="card"><div class="eyebrow">Working memory</div><h3>Digit Span</h3><div id="dspan"></div></div>
        <div class="card"><div class="eyebrow">Focus</div><h3>Pomodoro Timer</h3><div id="pomo"></div></div>
      </div>
      <div class="card" style="margin-top:16px"><div class="eyebrow">Discipline</div><h3>Habit Tracker — never break the chain</h3><div id="habits"></div></div>`;
      reaction(root); speedMath(root); digitSpan(root); pomodoro(root); habits(root);
    }
  };
})();
