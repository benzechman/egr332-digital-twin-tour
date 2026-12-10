/* Tower Twin core: geometry, loads and a 3D truss solver (direct stiffness method). Units: ft, in, kip. */
const TT = (function () {
  const E = 29000, FY = 50;                 // ksi
  const LV = [0, 15, 30, 44, 57, 69, 80, 90, 100]; // level heights, ft
  const hw = z => (z >= 69 ? 3 : 12 - 9 * z / 69);  // half width of the square body, ft
  const SX = [1, -1, -1, 1], SY = [1, 1, -1, -1];
  const CORNER = ['NE', 'NW', 'SW', 'SE'], FACE = ['north', 'west', 'south', 'east'];
  const WDIR = 20 * Math.PI / 180;          // wind blows 20 degrees off the east axis
  const WX = Math.cos(WDIR), WY = Math.sin(WDIR);
  const SPAN = 1000, DC = 1.108, WC = 1.094, DS = 0.4, WS = 0.4; // conductor span ft, diameter in, weight lb/ft
  const CF = 2.0;                            // force coefficient for flat-sided angles
  const GROUPS = {
    leg1:  { A: 5.5, r: 1.6, b: 8, label: 'Lower leg' },
    leg2:  { A: 3.6, r: 1.25, b: 6, label: 'Upper leg' },
    diag1: { A: 3.0, r: 1.1, b: 4, label: 'Lower diagonal' },
    diag2: { A: 1.6, r: 0.7, b: 3, label: 'Upper diagonal' },
    horiz: { A: 2.0, r: 0.9, b: 3, label: 'Horizontal' },
    plan:  { A: 1.6, r: 0.9, b: 3, label: 'Plan brace' },
    arm:   { A: 2.4, r: 0.9, b: 3, label: 'Cross-arm' }
  };
  const nodes = [], members = [], tips = [];
  const id = (i, c) => i * 4 + c;
  for (let i = 0; i < LV.length; i++) for (let c = 0; c < 4; c++) {
    const h = hw(LV[i]);
    nodes.push({ x: SX[c] * h, y: SY[c] * h, z: LV[i], fixed: i === 0 });
  }
  function add(a, b, g, name, lbf) {
    const p = nodes[a], q = nodes[b];
    const dx = q.x - p.x, dy = q.y - p.y, dz = q.z - p.z, L = Math.hypot(dx, dy, dz);
    members.push({ a, b, g, name, L, Lb: L * lbf, cx: dx / L, cy: dy / L, cz: dz / L });
    return members.length - 1;
  }
  for (let i = 0; i < 8; i++) {
    for (let c = 0; c < 4; c++) add(id(i, c), id(i + 1, c), i < 4 ? 'leg1' : 'leg2', `Leg, panel ${i + 1}, ${CORNER[c]} corner`, 1);
    for (let c = 0; c < 4; c++) {
      const c2 = (c + 1) % 4, g = i < 4 ? 'diag1' : 'diag2';
      add(id(i, c), id(i + 1, c2), g, `Diagonal A, panel ${i + 1}, ${FACE[c]} face`, 0.5);
      add(id(i, c2), id(i + 1, c), g, `Diagonal B, panel ${i + 1}, ${FACE[c]} face`, 0.5);
    }
    for (let c = 0; c < 4; c++) add(id(i + 1, c), id(i + 1, (c + 1) % 4), 'horiz', `Horizontal, ${LV[i + 1]} ft, ${FACE[c]} face`, 0.5);
    add(id(i + 1, 0), id(i + 1, 2), 'plan', `Plan brace, ${LV[i + 1]} ft`, 0.5);
  }
  for (const lvl of [6, 7]) for (const side of [1, -1]) {
    nodes.push({ x: side * 16, y: 0, z: LV[lvl], fixed: false });
    const t = nodes.length - 1; tips.push(t);
    const sd = side > 0 ? 'east' : 'west';
    for (const c of (side > 0 ? [0, 3] : [1, 2])) {
      add(id(lvl, c), t, 'arm', `Cross-arm chord, ${LV[lvl]} ft, ${sd} (${CORNER[c]})`, 1);
      add(id(lvl - 1, c), t, 'arm', `Cross-arm strut, ${LV[lvl]} ft, ${sd} (${CORNER[c]})`, 1);
    }
  }
  const N = nodes.length, M = members.length;
  const dof = new Int32Array(3 * N).fill(-1); let nf = 0;
  for (let i = 0; i < N; i++) if (!nodes[i].fixed) for (let k = 0; k < 3; k++) dof[3 * i + k] = nf++;

  /* Sensors: strain gauges on legs at three heights, plus a two-axis position sensor at the top. */
  const sensors = [];
  for (const p of [0, 2, 5]) for (let c = 0; c < 4; c++)
    sensors.push({ type: 'strain', m: p * 17 + c, label: `Strain gauge, leg panel ${p + 1}, ${CORNER[c]}`, short: `P${p + 1} ${CORNER[c]}` });
  sensors.push({ type: 'disp', n: id(8, 0), k: 0, label: 'Top position sensor, east-west', short: 'Top E-W' });
  sensors.push({ type: 'disp', n: id(8, 0), k: 1, label: 'Top position sensor, north-south', short: 'Top N-S' });
  sensors.push({ type: 'disp', n: tips[0], k: 2, label: 'Cross-arm tip sensor, vertical', short: 'Arm tip' });

  function capacity(m, f, compression) {
    const G = GROUPS[members[m].g], A = G.A * f;
    if (!compression) return 0.9 * FY * A;
    const sl = members[m].Lb * 12 / G.r, Fe = Math.PI * Math.PI * E / (sl * sl);
    const Fcr = sl <= 4.71 * Math.sqrt(E / FY) ? Math.pow(0.658, FY / Fe) * FY : 0.877 * Fe;
    return 0.9 * Fcr * A;
  }

  /* fac[m] is the fraction of the original area still working in member m. V in mph, ice t in inches. */
  function analyze(fac, V, t) {
    const q = 0.00256 * V * V / 1000; // ksf
    const K = new Float64Array(nf * nf), F = new Float64Array(nf);
    const push = (n, k, v) => { const d = dof[3 * n + k]; if (d >= 0) F[d] += v; };
    for (let m = 0; m < M; m++) {
      const mb = members[m], G = GROUPS[mb.g];
      const k = E * G.A * Math.max(fac[m], 1e-6) / (mb.L * 12);
      const c = [mb.cx, mb.cy, mb.cz], idx = [mb.a, mb.b];
      for (let p = 0; p < 2; p++) for (let i = 0; i < 3; i++) {
        const di = dof[3 * idx[p] + i]; if (di < 0) continue;
        for (let s = 0; s < 2; s++) for (let j = 0; j < 3; j++) {
          const dj = dof[3 * idx[s] + j]; if (dj < 0) continue;
          K[di * nf + dj] += (p === s ? 1 : -1) * k * c[i] * c[j];
        }
      }
      const w = 0.49 * G.A / 144 * mb.L, fw = q * CF * ((G.b + 2 * t) / 12) * mb.L;
      for (const n of idx) { push(n, 2, -w / 2); push(n, 0, fw * WX / 2); push(n, 1, fw * WY / 2); }
    }
    const qn = 0.00256 * (V * WX) * (V * WX) / 1000;
    for (const n of tips) {
      push(n, 2, -(WC + 1.244 * t * (DC + t)) * SPAN / 1000);
      push(n, 0, qn * ((DC + 2 * t) / 12) * SPAN);
    }
    for (let c = 0; c < 4; c++) { // shield wire on the peak, shared by the four top nodes
      push(id(8, c), 2, -(WS + 1.244 * t * (DS + t)) * SPAN / 4000);
      push(id(8, c), 0, qn * ((DS + 2 * t) / 12) * SPAN / 4);
    }
    // Cholesky solve
    const n = nf;
    for (let j = 0; j < n; j++) {
      let s = K[j * n + j];
      for (let k = 0; k < j; k++) s -= K[j * n + k] * K[j * n + k];
      const d = Math.sqrt(s > 1e-12 ? s : 1e-12); K[j * n + j] = d;
      for (let i = j + 1; i < n; i++) {
        let v = K[i * n + j];
        for (let k = 0; k < j; k++) v -= K[i * n + k] * K[j * n + k];
        K[i * n + j] = v / d;
      }
    }
    for (let i = 0; i < n; i++) { let v = F[i]; for (let k = 0; k < i; k++) v -= K[i * n + k] * F[k]; F[i] = v / K[i * n + i]; }
    for (let i = n - 1; i >= 0; i--) { let v = F[i]; for (let k = i + 1; k < n; k++) v -= K[k * n + i] * F[k]; F[i] = v / K[i * n + i]; }
    const u = new Float64Array(3 * N);
    for (let i = 0; i < 3 * N; i++) if (dof[i] >= 0) u[i] = F[dof[i]];
    const force = new Float64Array(M), util = new Float64Array(M), strain = new Float64Array(M);
    let umax = 0, imax = 0;
    for (let m = 0; m < M; m++) {
      const mb = members[m], a = 3 * mb.a, b = 3 * mb.b;
      const dl = (u[b] - u[a]) * mb.cx + (u[b + 1] - u[a + 1]) * mb.cy + (u[b + 2] - u[a + 2]) * mb.cz;
      strain[m] = dl / (mb.L * 12) * 1e6;
      force[m] = E * GROUPS[mb.g].A * fac[m] * dl / (mb.L * 12);
      util[m] = fac[m] < 0.01 ? 0 : Math.abs(force[m]) / capacity(m, fac[m], force[m] < 0);
      if (util[m] > umax) { umax = util[m]; imax = m; }
    }
    const read = sensors.map(s => s.type === 'strain' ? strain[s.m] : u[3 * s.n + s.k]);
    return { u, force, util, strain, umax, imax, read };
  }

  const tol = (s, pred) => s.type === 'strain' ? Math.max(4, 0.04 * Math.abs(pred)) : Math.max(0.04, 0.04 * Math.abs(pred));
  const sigma = s => (s.type === 'strain' ? 0.6 : 0.006);

  /* Wind speed at which the first member reaches its capacity. */
  function rating(fac, t) {
    let lo = 0, hi = 300;
    if (analyze(fac, 0, t).umax >= 1) return 0;
    for (let i = 0; i < 14; i++) { const mid = (lo + hi) / 2; if (analyze(fac, mid, t).umax < 1) lo = mid; else hi = mid; }
    return lo;
  }

  /* Model updating: cost of explaining the measured readings with one damaged member. */
  function cost(base, m, f, V, t, meas) {
    const fac = base.slice(); fac[m] = f;
    const r = analyze(fac, V, t).read; let c = 0;
    for (let i = 0; i < sensors.length; i++) { const d = (meas[i] - r[i]) / sigma(sensors[i]); c += d * d; }
    return c;
  }
  function refine(base, m, V, t, meas) {
    let best = { m, f: 1, c: Infinity };
    for (let f = 0.05; f < 0.96; f += 0.05) { const c = cost(base, m, f, V, t, meas); if (c < best.c) best = { m, f, c }; }
    const c0 = cost(base, m, 0.001, V, t, meas); if (c0 < best.c) best = { m, f: 0.001, c: c0 };
    return best;
  }

  return { E, FY, LV, GROUPS, nodes, members, tips, sensors, N, M, nf, WX, WY, SPAN, DC, WC, capacity, analyze, tol, sigma, rating, cost, refine };
})();
if (typeof module !== 'undefined') module.exports = TT;
