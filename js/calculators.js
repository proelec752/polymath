// Electrical engineering calculators
(function () {
  const fmt = (x, unit = "") => {
    if (x === null || x === undefined || !isFinite(x)) return "—";
    const a = Math.abs(x);
    const pre = [[1e9, "G"], [1e6, "M"], [1e3, "k"], [1, ""], [1e-3, "m"], [1e-6, "µ"], [1e-9, "n"], [1e-12, "p"]];
    if (a === 0) return "0 " + unit;
    for (const [v, p] of pre) if (a >= v * 0.9999) return +(x / v).toPrecision(4) + " " + p + unit;
    return x.toExponential(3) + " " + unit;
  };
  const num = (el) => { const v = parseFloat(String(el.value).replace(",", ".")); return isNaN(v) ? null : v; };
  const out = (rows) => rows.map(([k, v]) => `<div class="r"><span>${k}</span><span>${v}</span></div>`).join("");

  const calcs = [
    { id: "ohm", title: "Ohm's Law & Power", desc: "Enter any two values — the others are computed.", fields: [["U", "Voltage U (V)"], ["I", "Current I (A)"], ["R", "Resistance R (Ω)"], ["P", "Power P (W)"]],
      run(v) {
        let { U, I, R, P } = v; const n = [U, I, R, P].filter((x) => x !== null).length;
        if (n < 2) return "Enter two values.";
        if (U !== null && I !== null) { R = U / I; P = U * I; }
        else if (U !== null && R !== null) { I = U / R; P = U * U / R; }
        else if (U !== null && P !== null) { I = P / U; R = U * U / P; }
        else if (I !== null && R !== null) { U = I * R; P = I * I * R; }
        else if (I !== null && P !== null) { U = P / I; R = P / (I * I); }
        else if (R !== null && P !== null) { U = Math.sqrt(P * R); I = Math.sqrt(P / R); }
        return out([["Voltage", fmt(U, "V")], ["Current", fmt(I, "A")], ["Resistance", fmt(R, "Ω")], ["Power", fmt(P, "W")]]);
      } },
    { id: "series", title: "Series & Parallel", desc: "Comma-separated values (e.g. 100, 220, 470).", fields: [["vals", "Values", "text", "100, 220, 470"]], select: [["kind", "Component", ["Resistors / Inductors", "Capacitors"]]],
      run(v, raw) {
        const xs = raw.vals.split(/[,; ]+/).map(parseFloat).filter((x) => !isNaN(x) && x > 0);
        if (!xs.length) return "Enter values.";
        const sum = xs.reduce((a, b) => a + b, 0), inv = 1 / xs.reduce((a, b) => a + 1 / b, 0);
        const cap = raw.kind === "Capacitors";
        return out([["Series", fmt(cap ? inv : sum)], ["Parallel", fmt(cap ? sum : inv)]]);
      } },
    { id: "divider", title: "Voltage Divider", desc: "U₂ = U · R₂ / (R₁ + R₂)", fields: [["U", "Input U (V)", "number", 12], ["R1", "R₁ (Ω)", "number", 10000], ["R2", "R₂ (Ω)", "number", 4700]],
      run({ U, R1, R2 }) { if ([U, R1, R2].includes(null)) return "Fill all fields."; const I = U / (R1 + R2); return out([["Output U₂", fmt(U * R2 / (R1 + R2), "V")], ["Current", fmt(I, "A")], ["Ratio", (R2 / (R1 + R2)).toFixed(4)]]); } },
    { id: "rc", title: "RC / RL Time Constant", desc: "τ = RC or L/R — charge after time t.", fields: [["R", "R (Ω)", "number", 1000], ["C", "C (µF)", "number", 100], ["L", "or L (mH)", "number", ""], ["t", "Time t (s)", "number", 0.1]],
      run({ R, C, L, t }) {
        if (R === null) return "Enter R.";
        const tau = L !== null ? (L / 1000) / R : (C !== null ? R * C * 1e-6 : null);
        if (tau === null) return "Enter C or L.";
        const pct = t !== null ? (1 - Math.exp(-t / tau)) * 100 : null;
        return out([["τ", fmt(tau, "s")], ["5τ (≈99%)", fmt(5 * tau, "s")], ["Charge at t", pct === null ? "—" : pct.toFixed(2) + " %"], ["f cut-off", L === null ? fmt(1 / (2 * Math.PI * tau), "Hz") : fmt(R / (2 * Math.PI * L / 1000), "Hz")]]);
      } },
    { id: "react", title: "Reactance & Resonance", desc: "X_L = 2πfL, X_C = 1/(2πfC), f₀ = 1/(2π√LC)", fields: [["f", "Frequency (Hz)", "number", 50], ["L", "L (mH)", "number", 100], ["C", "C (µF)", "number", 10], ["R", "R (Ω) series", "number", 10]],
      run({ f, L, C, R }) {
        const l = L !== null ? L / 1000 : null, c = C !== null ? C * 1e-6 : null;
        const XL = f !== null && l !== null ? 2 * Math.PI * f * l : null, XC = f !== null && c !== null ? 1 / (2 * Math.PI * f * c) : null;
        const f0 = l && c ? 1 / (2 * Math.PI * Math.sqrt(l * c)) : null;
        const Z = R !== null && XL !== null && XC !== null ? Math.hypot(R, XL - XC) : null;
        const phi = Z ? Math.atan2(XL - XC, R) * 180 / Math.PI : null;
        return out([["X_L", fmt(XL, "Ω")], ["X_C", fmt(XC, "Ω")], ["Resonance f₀", fmt(f0, "Hz")], ["|Z| series RLC", fmt(Z, "Ω")], ["Phase φ", phi === null ? "—" : phi.toFixed(2) + "°"]]);
      } },
    { id: "ac", title: "AC Power (1-phase / 3-phase)", desc: "P, Q, S from voltage, current and power factor.", fields: [["U", "Voltage U (V)", "number", 400], ["I", "Current I (A)", "number", 16], ["pf", "cos φ", "number", 0.85]], select: [["ph", "System", ["Three-phase", "Single-phase"]]],
      run({ U, I, pf }, raw) {
        if ([U, I, pf].includes(null)) return "Fill all fields.";
        const k = raw.ph === "Three-phase" ? Math.sqrt(3) : 1, S = k * U * I, P = S * pf, Q = S * Math.sin(Math.acos(Math.min(1, pf)));
        return out([["Active P", fmt(P, "W")], ["Reactive Q", fmt(Q, "var")], ["Apparent S", fmt(S, "VA")], ["φ", (Math.acos(Math.min(1, pf)) * 180 / Math.PI).toFixed(2) + "°"]]);
      } },
    { id: "pfc", title: "Power Factor Correction", desc: "Capacitor bank needed to raise cos φ.", fields: [["P", "Active power P (kW)", "number", 50], ["pf1", "Current cos φ₁", "number", 0.75], ["pf2", "Target cos φ₂", "number", 0.95], ["U", "Line voltage (V)", "number", 400], ["f", "Frequency (Hz)", "number", 50]], select: [["conn", "Capacitors", ["Delta (3-phase)", "Star (3-phase)", "Single-phase"]]],
      run({ P, pf1, pf2, U, f }, raw) {
        if ([P, pf1, pf2, U, f].includes(null)) return "Fill all fields.";
        const Qc = P * 1000 * (Math.tan(Math.acos(pf1)) - Math.tan(Math.acos(pf2))), w = 2 * Math.PI * f;
        let C;
        if (raw.conn === "Single-phase") C = Qc / (U * U * w);
        else if (raw.conn === "Delta (3-phase)") C = Qc / (3 * U * U * w);
        else C = Qc / (U * U * w);
        return out([["Reactive power to compensate", fmt(Qc, "var")], ["Capacitance" + (raw.conn === "Single-phase" ? "" : " per phase"), fmt(C, "F")]]);
      } },
    { id: "drop", title: "Cable Voltage Drop", desc: "Resistive estimate (cos φ ≈ 1). Typical limits: 3% lighting, 5% other.", fields: [["I", "Current (A)", "number", 20], ["L", "Length (m)", "number", 50], ["S", "Section (mm²)", "number", 2.5], ["U", "Nominal voltage (V)", "number", 230]], select: [["mat", "Material", ["Copper", "Aluminium"]], ["ph", "System", ["Single-phase", "Three-phase"]]],
      run({ I, L, S, U }, raw) {
        if ([I, L, S, U].includes(null)) return "Fill all fields.";
        const rho = raw.mat === "Copper" ? 0.0225 : 0.036; // Ω·mm²/m (hot conductor, per standard practice)
        const k = raw.ph === "Single-phase" ? 2 : Math.sqrt(3);
        const dU = k * rho * L * I / S, pct = dU / U * 100;
        return out([["ΔU", fmt(dU, "V")], ["ΔU %", pct.toFixed(2) + " % " + (pct <= 3 ? "✓" : pct <= 5 ? "⚠" : "✗")], ["Line resistance", fmt(rho * L / S, "Ω")], ["Loss", fmt(k === 2 ? 2 * rho * L / S * I * I : 3 * rho * L / S * I * I, "W")]]);
      } },
    { id: "motor", title: "Motor Speed & Torque", desc: "n_s = 60f/p · n = n_s(1 − g) · T = P/Ω", fields: [["f", "Frequency (Hz)", "number", 50], ["p", "Pole pairs p", "number", 2], ["g", "Slip g (%)", "number", 4], ["P", "Output power (kW)", "number", 7.5]],
      run({ f, p, g, P }) {
        if ([f, p].includes(null)) return "Enter f and p.";
        const ns = 60 * f / p, n = ns * (1 - (g || 0) / 100), T = P !== null ? P * 1000 / (2 * Math.PI * n / 60) : null;
        return out([["Synchronous speed", ns.toFixed(1) + " rpm"], ["Rotor speed", n.toFixed(1) + " rpm"], ["Rotor frequency", fmt(f * (g || 0) / 100, "Hz")], ["Torque", T === null ? "—" : T.toFixed(2) + " N·m"]]);
      } },
    { id: "xfo", title: "Transformer", desc: "Ideal transformer ratios and rated current.", fields: [["U1", "Primary U₁ (V)", "number", 20000], ["U2", "Secondary U₂ (V)", "number", 400], ["S", "Rating S (kVA)", "number", 630]], select: [["ph", "System", ["Three-phase", "Single-phase"]]],
      run({ U1, U2, S }, raw) {
        if ([U1, U2, S].includes(null)) return "Fill all fields.";
        const k = raw.ph === "Three-phase" ? Math.sqrt(3) : 1;
        return out([["Ratio m = U₂/U₁", (U2 / U1).toPrecision(4)], ["Primary current", fmt(S * 1000 / (k * U1), "A")], ["Secondary current", fmt(S * 1000 / (k * U2), "A")]]);
      } },
    { id: "energy", title: "Energy Cost", desc: "How much does that appliance cost to run?", fields: [["P", "Power (W)", "number", 2000], ["h", "Hours per day", "number", 3], ["price", "Price per kWh", "number", 0.2]],
      run({ P, h, price }) { if ([P, h, price].includes(null)) return "Fill all fields."; const d = P / 1000 * h; return out([["Energy / day", d.toFixed(3) + " kWh"], ["Cost / day", (d * price).toFixed(2)], ["Cost / month", (d * price * 30).toFixed(2)], ["Cost / year", (d * price * 365).toFixed(2)]]); } },
    { id: "led", title: "LED Resistor", desc: "R = (U_supply − U_LED) / I", fields: [["Us", "Supply (V)", "number", 5], ["Ul", "LED forward (V)", "number", 2], ["I", "LED current (mA)", "number", 20]],
      run({ Us, Ul, I }) {
        if ([Us, Ul, I].includes(null)) return "Fill all fields.";
        const R = (Us - Ul) / (I / 1000), E12 = [1, 1.2, 1.5, 1.8, 2.2, 2.7, 3.3, 3.9, 4.7, 5.6, 6.8, 8.2];
        const dec = Math.pow(10, Math.floor(Math.log10(R))); const std = (E12.find((e) => e * dec >= R) || 10) * dec;
        return out([["Exact R", fmt(R, "Ω")], ["Next E12 value", fmt(std, "Ω")], ["Resistor power", fmt((Us - Ul) * I / 1000, "W")]]);
      } }
  ];

  const colors = [["Black", "#1a1a1a"], ["Brown", "#7b4a26"], ["Red", "#d32f2f"], ["Orange", "#f57c00"], ["Yellow", "#fbc02d"], ["Green", "#2e7d32"], ["Blue", "#1565c0"], ["Violet", "#7b1fa2"], ["Grey", "#8a8a8a"], ["White", "#f5f5f5"]];
  const mult = [...colors.map((c, i) => [c[0], c[1], Math.pow(10, i)]).slice(0, 8), ["Gold", "#c9a227", 0.1], ["Silver", "#bdbdbd", 0.01]];
  const tol = [["Gold", "#c9a227", "±5%"], ["Silver", "#bdbdbd", "±10%"], ["Brown", "#7b4a26", "±1%"], ["Red", "#d32f2f", "±2%"], ["Green", "#2e7d32", "±0.5%"], ["Blue", "#1565c0", "±0.25%"]];

  function resistorCard() {
    const sel = (id, list, def) => `<div><label>${id}</label><select class="input" data-rb="${id}">${list.map((c, i) => `<option value="${i}" ${i === def ? "selected" : ""}>${c[0]}</option>`).join("")}</select></div>`;
    return `<div class="card calc" id="calc-resistor"><h3>Resistor Colour Code</h3><p class="muted small">4-band resistor. Mnemonic: <i>Big Boys Race Our Young Girls But Violet Generally Wins</i>.</p>
      <div class="resistor"><div class="lead"></div><div class="body" id="rbody"></div><div class="lead"></div></div>
      <div class="fields">${sel("Band 1", colors, 1)}${sel("Band 2", colors, 0)}${sel("Multiplier", mult, 2)}${sel("Tolerance", tol, 0)}</div>
      <div class="out" id="rout"></div></div>`;
  }
  function wireResistor(root) {
    const card = root.querySelector("#calc-resistor");
    const upd = () => {
      const v = [...card.querySelectorAll("select")].map((s) => +s.value);
      const val = (v[0] * 10 + v[1]) * mult[v[2]][2];
      card.querySelector("#rbody").innerHTML = [colors[v[0]][1], colors[v[1]][1], mult[v[2]][1], tol[v[3]][1]].map((c, i) => `<div class="band" style="background:${c};${i === 3 ? "margin-left:auto" : ""}"></div>`).join("");
      card.querySelector("#rout").innerHTML = out([["Resistance", fmt(val, "Ω")], ["Tolerance", tol[v[3]][2]]]);
    };
    card.addEventListener("change", upd); upd();
  }

  window.CALCS = {
    count: calcs.length + 1,
    render(root) {
      root.innerHTML = `<div class="grid cols-2">${resistorCard()}${calcs.map((c) => `
        <div class="card calc" data-calc="${c.id}"><h3>${c.title}</h3><p class="muted small">${c.desc}</p>
          <div class="fields">${c.fields.map(([k, l, type = "number", def = ""]) => `<div><label>${l}</label><input class="input" data-k="${k}" type="${type === "text" ? "text" : "number"}" step="any" value="${def}"></div>`).join("")}
          ${(c.select || []).map(([k, l, opts]) => `<div><label>${l}</label><select class="input" data-k="${k}">${opts.map((o) => `<option>${o}</option>`).join("")}</select></div>`).join("")}</div>
          <div class="out"></div></div>`).join("")}</div>`;
      wireResistor(root);
      root.querySelectorAll("[data-calc]").forEach((card) => {
        const c = calcs.find((x) => x.id === card.dataset.calc);
        const upd = () => {
          const v = {}, raw = {};
          card.querySelectorAll("[data-k]").forEach((el) => { raw[el.dataset.k] = el.value; v[el.dataset.k] = el.tagName === "SELECT" ? el.value : num(el); });
          const r = c.run(v, raw);
          card.querySelector(".out").innerHTML = r.startsWith("<") ? r : `<span class="muted">${r}</span>`;
        };
        card.addEventListener("input", upd); card.addEventListener("change", upd); upd();
      });
    }
  };
})();
