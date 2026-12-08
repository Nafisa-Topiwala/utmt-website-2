import fs from 'fs';
const raw = JSON.parse(fs.readFileSync('ref_trace.json', 'utf8'));
const s = 1180 / 730, ox = 40, oy = 40;
const W = 1180;
// 1. light smoothing of x (moving average), then arc-length resample
const sm = raw.map((p, i) => { let a = 0, n = 0; for (let k = -14; k <= 14; k++) { const q = raw[i + k]; if (q) { a += q[0]; n++; } } return [a / n, p[1]]; });
const pts = sm.map(([x, y]) => ({ x: (x - ox) * s, y: (y - oy) * s }));
const res = [pts[0]]; let acc = 0;
for (let i = 1; i < pts.length; i++) { acc += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y); if (acc >= 58) { res.push(pts[i]); acc = 0; } }
if (res[res.length - 1] !== pts[pts.length - 1]) res.push(pts[pts.length - 1]);
// 2. Catmull-Rom -> cubic beziers
const f = n => +n.toFixed(1);
let d = `M${f(res[0].x)} ${f(res[0].y)}`; const segs = [];
for (let i = 0; i < res.length - 1; i++) {
  const p0 = res[i - 1] ?? res[i], p1 = res[i], p2 = res[i + 1], p3 = res[i + 2] ?? p2;
  const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 }, c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
  d += `C${f(c1.x)} ${f(c1.y)} ${f(c2.x)} ${f(c2.y)} ${f(p2.x)} ${f(p2.y)}`; segs.push([p1, c1, c2, p2]);
}
// dense samples of the bezier
const samples = [];
for (const [a, b, c, e] of segs) for (let t = 0; t < 1; t += 0.05) { const u = 1 - t; samples.push({ x: u*u*u*a.x + 3*u*u*t*b.x + 3*u*t*t*c.x + t*t*t*e.x, y: u*u*u*a.y + 3*u*u*t*b.y + 3*u*t*t*c.y + t*t*t*e.y }); }
const xAt = Y => { let best = samples[0]; for (const p of samples) if (Math.abs(p.y - Y) < Math.abs(best.y - Y)) best = p; return best.x; };
// 3. stages
const G = 46, IW = 366, IH = IW * 384 / 698, CW = 340, CH = Number(process.env.CH || 116);
const CLR = 12, SEP = 16;
const dotYref = [133, 278, 414, 541, 672, 806];
const sil = [[120,0],[653,0],[698,45],[698,268],[589,384],[45,384],[0,339],[0,137.6]];
const poly = r => sil.map(([a, b]) => ({ x: r.x + a / 698 * r.w, y: r.y + b / 384 * r.h }));
const inPoly = (p, P) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const a = P[i], b = P[j]; if ((a.y > p.y) !== (b.y > p.y) && p.x < (b.x - a.x) * (p.y - a.y) / (b.y - a.y) + a.x) c = !c; } return c; };
const segDist = (p, a, b) => { const dx = b.x - a.x, dy = b.y - a.y; const t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / (dx * dx + dy * dy))); return Math.hypot(p.x - a.x - t * dx, p.y - a.y - t * dy); };
const distPoly = (p, P) => inPoly(p, P) ? -1 : Math.min(...P.map((a, i) => segDist(p, a, P[(i + 1) % P.length])));
const rectPoly = r => [{ x: r.x, y: r.y }, { x: r.x + r.w, y: r.y }, { x: r.x + r.w, y: r.y + r.h }, { x: r.x, y: r.y + r.h }];
const polyPolyDist = (A, B) => { let m = Infinity; for (const p of A) m = Math.min(m, distPoly(p, B)); for (const p of B) m = Math.min(m, distPoly(p, A)); 
  // edge midpoints for robustness
  for (let i = 0; i < A.length; i++) { const a = A[i], b = A[(i + 1) % A.length]; for (let t = 0.25; t < 1; t += 0.25) m = Math.min(m, distPoly({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t }, B)); }
  return m; };
const lineDist = P => Math.min(...samples.map(p => distPoly(p, P)));
const placed = []; // polygons already placed
const stages = [];
for (let i = 0; i < 6; i++) {
  const Y = (dotYref[i] - oy) * s, X = xAt(Y), imgLeft = i % 2 === 0, dir = imgLeft ? -1 : 1; // dir: image side
  // search smallest move for the image: horizontal away from line (0..80), vertical (-30..30)
  let best = null;
  for (let dx = 0; dx <= 90 && !best; dx += 2) for (const dy of [0, -2, 2, -4, 4, -6, 6, -8, 8, -10, 10, -12, 12, -14, 14, -16, 16, -20, 20, -24, 24, -28, 28]) {
    const x0 = imgLeft ? X - G / 2 - IW - dx : X + G / 2 + dx;
    const r = { x: x0, y: Y - IH / 2 + dy, w: IW, h: IH }, P = poly(r);
    if (lineDist(P) < CLR) continue;
    if (placed.some(Q => polyPolyDist(P, Q) < SEP)) continue;
    best = { r, dx, dy }; break;
  }
  let bestC = null;
  for (let dx = 0; dx <= 90 && !bestC; dx += 2) for (const dy of [0, -4, 4, -8, 8, -12, 12, -16, 16]) {
    const x0 = imgLeft ? X + G / 2 + dx : X - G / 2 - CW - dx;
    const r = { x: x0, y: Y - CH / 2 + dy, w: CW, h: CH }, P = rectPoly(r);
    if (lineDist(P) < CLR) continue;
    if ([...placed, poly(best.r)].some(Q => polyPolyDist(P, Q) < SEP)) continue;
    bestC = { r, dx, dy }; break;
  }
  placed.push(poly(best.r), rectPoly(bestC.r));
  stages.push({ i, imgLeft, dot: { x: X, y: Y }, img: best.r, card: bestC.r, moves: [best.dx, best.dy, bestC.dx, bestC.dy] });
}
// pills: beside the line on the panel side, just above the panel (as in the reference)
const allPolys = stages.flatMap(st => [poly(st.img), rectPoly(st.card)]);
for (const st of stages) {
  const cs = st.imgLeft ? 1 : -1; let best = null;
  for (let y = st.card.y - 34; y <= st.card.y - 6; y += 1) {
    for (const off of [30, 32, 34, 36, 38, 40]) {
      const x = xAt(y) + cs * off; const pr = rectPoly({ x: x - 23, y: y - 12, w: 46, h: 24 });
      const c = Math.min(...allPolys.map(Q => polyPolyDist(pr, Q)), lineDist(pr));
      const score = Math.min(c, 10) * 10 - Math.abs(y - (st.card.y - 18)) * 0.3 - (off - 30) * 0.5;
      if (!best || score > best.score) best = { x, y, c, score };
    }
  }
  st.pill = { x: best.x, y: best.y, clr: best.c };
}
const report = stages.map(st => `stage ${st.i + 1}: moves img(${st.moves[0]},${st.moves[1]}) card(${st.moves[2]},${st.moves[3]}) line→img ${f(lineDist(poly(st.img)))} line→card ${f(lineDist(rectPoly(st.card)))} pill y ${f(st.pill.y)} clr ${f(st.pill.clr)}`);
const H = Math.max(...stages.map(s => s.img.y + IH, ...[])) + 4;
const minX = Math.min(...stages.flatMap(s => [s.img.x, s.card.x])), maxX = Math.max(...stages.flatMap(s => [s.img.x + IW, s.card.x + CW]));
console.log(report.join('\n')); console.log('H', f(H), 'x range', f(minX), f(maxX), 'path y', f(samples[0].y), f(samples[samples.length-1].y));
fs.writeFileSync('layout.json', JSON.stringify({ W, H, d, stages, IW, IH, CW }, null, 1));
// preview svg
let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${f(H + 20)}" viewBox="0 -10 ${W} ${f(H + 20)}"><rect x="0" y="-10" width="${W}" height="${f(H + 20)}" fill="#f7f3e6"/>`;
svg += `<rect x="0" y="13" width="260" height="330" fill="#e3e6cc"/>`;
for (const st of stages) {
  svg += `<polygon points="${poly(st.img).map(p => f(p.x) + ',' + f(p.y)).join(' ')}" fill="#7d8f5a"/>`;
  svg += `<rect x="${f(st.card.x)}" y="${f(st.card.y)}" width="${CW}" height="${CH}" rx="16" fill="#e8ecd2"/>`;
  svg += `<rect x="${f(st.pill.x - 23)}" y="${f(st.pill.y - 12)}" width="46" height="24" rx="12" fill="#cfdca8"/>`;
  svg += `<circle cx="${f(st.dot.x)}" cy="${f(st.dot.y)}" r="6" fill="#ffb600"/>`;
}
svg += `<path d="${d}" fill="none" stroke="#435b29" stroke-width="2"/></svg>`;
fs.writeFileSync('layout_preview.svg', svg);
