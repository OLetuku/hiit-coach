// HIIT Coach for Scriptable (free iPhone app). Paste this as a new script, then add a Scriptable widget and pick it.
// Shows today's THENX video workout with a wireframe of the first move. Tap it to open the voice coach.
const PAGE = "https://oletuku.github.io/hiit-coach/"; // your GitHub Pages site
const MINUTES = 20;
const NAMES = { jacks: "Jumping jacks", buttKicks: "Butt kicks", highKnees: "High knee taps", squatTaps: "Squat taps", switchLunge: "Switch lunges", lunges: "Lunges", burpees: "Burpees", climbers: "Climbers", plankJacks: "Plank jacks", highLowPlank: "High-low plank", plank: "Plank", plankSide: "Plank sways", plankToe: "Plank toe taps", jumpSquats: "Jump squats", bicycles: "Bicycles", inOuts: "In and outs", twists: "Russian twists" };
const R = (name, v, moves) => ({ name, v, moves });
const ROUTINES = [
  R("Treadmill swap", "FwWf1KLM3ro", [["buttKicks", 54], ["squatTaps", 107], ["highKnees", 169], ["switchLunge", 226], ["burpees", 288], ["climbers", 295], ["plankJacks", 345], ["bicycles", 434], ["inOuts", 523]]),
  R("Treadmill 10", "edIK5SZYMZo", [["highKnees", 153], ["climbers", 208], ["burpees", 264], ["plankSide", 325, "Side plank raises"], ["twists", 391], ["switchLunge", 446], ["jacks", 568], ["inOuts", 628], ["jumpSquats", 687]]),
  R("Every day 10", "olOGiudo0hI", [["jacks", 74], ["switchLunge", 187], ["inOuts", 241], ["buttKicks", 255], ["squatTaps", 317], ["burpees", 370], ["climbers", 490], ["plankSide", 539], ["bicycles", 588]]),
  R("Shredded 8", "Q2XfkJ4aI7E", [["burpees", 78], ["squatTaps", 138], ["climbers", 191], ["burpees", 259], ["inOuts", 322], ["bicycles", 370], ["burpees", 427], ["highKnees", 484]]),
  R("Treadmill 8", "niGPM1I2-X4", [["jacks", 60], ["climbers", 117], ["burpees", 182], ["highLowPlank", 250], ["switchLunge", 315], ["highKnees", 369], ["inOuts", 428], ["squatTaps", 492]]),
  R("Brandon's 10", "WlXkfvxDEKY", [["highKnees", 64], ["climbers", 121], ["burpees", 190], ["plankSide", 244, "Side plank raises"], ["twists", 312], ["switchLunge", 377], ["inOuts", 443], ["jumpSquats", 450], ["jacks", 512]]),
  R("Summer shred", "GWOTOJZuxGE", [["burpees", 131, "Burpee broad jumps"], ["plankSide", 140], ["inOuts", 150, "Side leg raises"], ["twists", 152], ["climbers", 336], ["bicycles", 588]]),
  R("Fat burn 10", "UheajlsZ72E", [["buttKicks", 84], ["burpees", 136], ["jacks", 197], ["switchLunge", 255], ["squatTaps", 322], ["climbers", 376], ["bicycles", 615]]),
  R("Full body 20", "79cx5vmf3Qg", [["burpees", 46], ["highKnees", 111], ["climbers", 173], ["lunges", 232], ["bicycles", 292], ["burpees", 355], ["jacks", 412], ["plankToe", 471], ["squatTaps", 536, "Squats"], ["inOuts", 591, "Flutter kicks"], ["burpees", 655], ["buttKicks", 713], ["inOuts", 777], ["lunges", 834], ["twists", 897], ["burpees", 951], ["squatTaps", 1020, "Squats"], ["plankSide", 1074], ["lunges", 1132], ["inOuts", 1194]]),
  R("Fat burn 20", "Eq4qBpBa07I", [["inOuts", 35], ["bicycles", 87], ["jacks", 148], ["plank", 207], ["jumpSquats", 270], ["burpees", 331], ["twists", 388], ["highKnees", 460], ["plank", 514], ["switchLunge", 580], ["inOuts", 696], ["buttKicks", 767], ["plankSide", 817], ["squatTaps", 880], ["bicycles", 1010, "Crunch punches"], ["lunges", 1056], ["climbers", 1118], ["plankToe", 1180]]),
  R("Full body lose", "5KXZ9I2z1m4", [["squatTaps", 61, "Squats"], ["burpees", 119], ["inOuts", 182], ["bicycles", 237, "Crunches"], ["jumpSquats", 302], ["highLowPlank", 358, "Side push-ups"], ["buttKicks", 476], ["inOuts", 540], ["switchLunge", 602], ["plank", 662], ["bicycles", 779], ["plankSide", 840], ["burpees", 906], ["plankToe", 962], ["lunges", 1017], ["twists", 1081], ["highKnees", 1200]]),
  R("Cardio 20", "fqCeYdMCnFs", [["jacks", 53], ["lunges", 109, "Squat lunges"], ["burpees", 177], ["highKnees", 293], ["inOuts", 352], ["plank", 413], ["bicycles", 480], ["highLowPlank", 536], ["climbers", 596]]),
  R("Burn fat fast", "GT6LcZA5kiA", [["climbers", 89], ["plankSide", 145], ["inOuts", 209], ["highLowPlank", 270], ["bicycles", 326], ["burpees", 389], ["switchLunge", 444], ["jumpSquats", 505], ["highKnees", 564], ["jacks", 624]]),
  R("Fat burn 12", "EhY6cGS7F-c", [["inOuts", 62], ["plank", 181], ["jacks", 248], ["burpees", 304], ["bicycles", 366], ["plankSide", 424], ["highKnees", 485], ["climbers", 556], ["twists", 616], ["plankToe", 671], ["buttKicks", 734]]),
  R("Holiday burn", "n-uWOo5XPLs", [["burpees", 76], ["highKnees", 144], ["jumpSquats", 203], ["burpees", 266], ["inOuts", 323], ["bicycles", 380], ["highLowPlank", 443], ["climbers", 499], ["lunges", 563], ["jacks", 624]]),
  R("Lose weight", "R9SLmjL0GCM", [["burpees", 98], ["bicycles", 156, "Crunches"], ["lunges", 214], ["highKnees", 275], ["inOuts", 336], ["climbers", 454], ["jacks", 517]]),
  R("Full body 15", "wv9weDQqaiI", [["jacks", 51], ["inOuts", 155, "Leg raises"], ["plank", 216], ["burpees", 519], ["squatTaps", 579, "Squats"], ["lunges", 636], ["switchLunge", 696], ["bicycles", 763, "Crunches"], ["bicycles", 826]]),
];
const nm = (x) => x[2] || NAMES[x[0]];
// One still pose per move: torso pitch p, roll r, twist t, arms and legs [flex, out, bend] left then right.
const A = (f, o, b) => [f, o, b], ST = [A(0, 4, 0), A(0, 4, 0)], PL = [A(86, 6, 0), A(86, 6, 0)], FA = [A(35, 6, 95), A(35, 6, 95)];
const POSE = {
  jacks: { arms: [A(0, 165, 5), A(0, 165, 5)], legs: [A(0, 22, 0), A(0, 22, 0)] },
  buttKicks: { p: 8, arms: [A(45, 8, 90), A(-30, 8, 90)], legs: [A(-15, 4, 140), A(5, 4, 5)] },
  highKnees: { p: 4, arms: [A(-30, 8, 90), A(60, 8, 90)], legs: [A(95, 4, 95), A(0, 4, 5)] },
  squatTaps: { p: 38, arms: [A(70, 10, 10), A(20, 10, 10)], legs: [A(100, 12, 115), A(100, 12, 115)] },
  switchLunge: { p: 2, arms: [A(-25, 10, 70), A(50, 10, 70)], legs: [A(80, 4, 90), A(-25, 4, 105)] },
  lunges: { p: 2, arms: [A(5, 12, 20), A(5, 12, 20)], legs: [A(80, 4, 90), A(-25, 4, 105)] },
  burpees: { arms: [A(170, 8, 5), A(170, 8, 5)], legs: ST },
  climbers: { p: 78, arms: [A(80, 6, 0), A(80, 6, 0)], legs: [A(105, 4, 110), A(-5, 4, 0)] },
  plankJacks: { p: 84, arms: PL, legs: [A(0, 22, 0), A(0, 22, 0)] },
  highLowPlank: { p: 84, arms: PL, legs: ST },
  plank: { p: 92, arms: FA, legs: ST },
  plankSide: { p: 92, r: 22, arms: FA, legs: ST },
  plankToe: { p: 84, arms: PL, legs: [A(0, 40, 0), A(0, 4, 0)] },
  jumpSquats: { p: 36, arms: [A(75, 8, 40), A(75, 8, 40)], legs: [A(95, 14, 110), A(95, 14, 110)] },
  bicycles: { p: -62, t: 28, arms: [A(150, 50, 140), A(150, 50, 140)], legs: [A(120, 4, 100), A(50, 4, 5)] },
  inOuts: { p: -58, arms: [A(-45, 10, 10), A(-45, 10, 10)], legs: [A(60, 6, 5), A(60, 6, 5)] },
  twists: { p: -42, t: 42, arms: [A(60, 20, 60), A(60, 20, 60)], legs: [A(75, 8, 70), A(75, 8, 70)] },
};
const rad = (d) => (d * Math.PI) / 180;
const rX = ([x, y, z], a) => [x, y * Math.cos(a) - z * Math.sin(a), y * Math.sin(a) + z * Math.cos(a)];
const rY = ([x, y, z], a) => [x * Math.cos(a) + z * Math.sin(a), y, -x * Math.sin(a) + z * Math.cos(a)];
const rZ = ([x, y, z], a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a), z];
const add = (a, b, s = 1) => [a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s];
const dir = (s, f, o) => [s * Math.sin(rad(o)), -Math.cos(rad(o)) * Math.cos(rad(f)), Math.cos(rad(o)) * Math.sin(rad(f))];
// Wireframe figure as two Paths: each bone a square prism (as on the GAUSS site), seen from the front left.
const FIG = {};
function figure(m) {
  if (FIG[m]) return FIG[m];
  const P = POSE[m], body = (v, tw = 0) => rZ(rX(rY(v, rad(tw)), rad(P.p || 0)), rad(P.r || 0)), up = (v) => body(v, P.t || 0);
  const neck = up([0, 0.56, 0]), bones = [[[0, 0, 0], neck, 0.1]];
  for (const [i, s] of [[0, 1], [1, -1]]) {
    const [f, o, b] = P.arms[i], sh = up([s * 0.19, 0.52, 0]), el = add(sh, up(dir(s, f, o)), 0.3), [lf, lo, kn] = P.legs[i], hp = body([s * 0.1, 0, 0]), kp = add(hp, body(dir(s, lf, lo)), 0.45);
    bones.push([neck, sh, 0.04], [sh, el, 0.05], [el, add(el, up(dir(s, f + b, o)), 0.28), 0.04], [hp, kp, 0.07], [kp, add(kp, body(dir(s, lf - kn, lo)), 0.45), 0.055]);
  }
  const head = add(neck, up([0, 1, 0]), 0.2), az = 0.6, el = 0.22;
  const pr = ([x, y, z]) => { const X = x * Math.cos(az) + z * Math.sin(az), Z = -x * Math.sin(az) + z * Math.cos(az); return [X, y * Math.cos(el) - Z * Math.sin(el)]; };
  const lines = bones.map(([a, b, r]) => {
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], n = Math.hypot(...d), u = d.map((v) => v / n);
    const p = Math.abs(u[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0], c1 = [u[1] * p[2] - u[2] * p[1], u[2] * p[0] - u[0] * p[2], u[0] * p[1] - u[1] * p[0]];
    const m1 = Math.hypot(...c1), e1 = c1.map((v) => v / m1), e2 = [u[1] * e1[2] - u[2] * e1[1], u[2] * e1[0] - u[0] * e1[2], u[0] * e1[1] - u[1] * e1[0]];
    const ring = (q) => [[1, 0], [0, 1], [-1, 0], [0, -1]].map(([i, j]) => pr(add(add(q, e1, i * r), e2, j * r)));
    const ra = ring(a), rb = ring(b), segs = [];
    for (let i = 0; i < 4; i++) segs.push([ra[i], ra[(i + 1) % 4]], [rb[i], rb[(i + 1) % 4]], [ra[i], rb[i]]);
    return segs;
  }).flat();
  const hc = pr(head), pts = lines.flat().concat([[hc[0] - 0.12, hc[1] - 0.12], [hc[0] + 0.12, hc[1] + 0.12]]);
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  for (const [x, y] of pts) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  const s = Math.max(x1 - x0, y1 - y0), ox = x0 - (s - (x1 - x0)) / 2, oy = y1 + (s - (y1 - y0)) / 2, q = ([x, y]) => [+((x - ox) / s).toFixed(2), +((oy - y) / s).toFixed(2)];
  const path = (ls) => ls.flatMap(([a, b]) => [["M", ...q(a)], ["L", ...q(b)]]);
  const h = q(hc), hr = 0.12 / s;
  return (FIG[m] = { a: path(lines.slice(0, 51)), b: path(lines.slice(51)), head: [["M", h[0] + hr, h[1]], ["A", h[0], h[1], hr, 0, 360], ["M", h[0] - hr, h[1]], ["L", h[0] + hr, h[1]]] });
}


// Today's workout: same rotation as the coach page, so both show the same video each day.
const d = new Date(), day = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);

// Full-body mix: every exercise from all the videos, grouped by area. Each day takes one from each group in turn
// (cardio, legs, upper body, core), so any length covers the whole body and nothing repeats for 27 rounds.
const AREA = {
  cardio: ["Jumping jacks", "High knee taps", "Butt kicks", "Burpees", "Burpee broad jumps"],
  legs: ["Squat taps", "Switch lunges", "Jump squats", "Lunges", "Squats", "Squat lunges", "Side leg raises"],
  upper: ["Climbers", "Plank jacks", "High-low plank", "Plank toe taps", "Plank", "Side push-ups"],
  core: ["Bicycles", "In and outs", "Side plank raises", "Russian twists", "Plank sways", "Flutter kicks", "Crunch punches", "Crunches", "Leg raises"],
};
const SRC = {};
ROUTINES.forEach((r) => r.moves.forEach((x) => { const n = x[2] || NAMES[x[0]]; if (!SRC[n]) SRC[n] = [x[0], x[1], n, r.v]; }));
const MIXES = 7, MIXN = 27, MIXC = new Map();
const rand = (a) => () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const mixOf = (seed) => {
  if (MIXC.has(seed)) return MIXC.get(seed);
  const rnd = rand(seed * 2654435761), q = {};
  for (const k in AREA) { const a = AREA[k].slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } q[k] = a; }
  q.cardio.sort((a, b) => (a.startsWith("Burpee") ? 1 : 0) - (b.startsWith("Burpee") ? 1 : 0)); // warm up before burpees
  const moves = [];
  while (moves.length < MIXN) for (const k of ["cardio", "legs", "upper", "core"]) if (q[k].length) moves.push(SRC[q[k].shift()]);
  const r = { name: "Mix", v: "", moves }; MIXC.set(seed, r); return r;
};
const idx = 0, R0 = mixOf(day * MIXES);
const BG = new Color("#111214"), INK = new Color("#F2F2F2"), GRAY = new Color("#F2F2F2", 0.7), WORK = new Color("#FF4D2E"), EMBER = new Color("#E39F4F");

function drawFigure(key, size) {
  const F = figure(key), c = new DrawContext();
  c.size = new Size(size, size); c.opaque = false; c.respectScreenScale = true;
  const pad = size * 0.06, s = size - pad * 2, P = ([x, y]) => new Point(pad + x * s, pad + y * s);
  for (const part of [F.a, F.b]) {
    const p = new Path();
    for (const st of part) st[0] === "M" ? p.move(P([st[1], st[2]])) : p.addLine(P([st[1], st[2]]));
    c.addPath(p); c.setStrokeColor(new Color("#F2F2F2", 0.8)); c.setLineWidth(1.2); c.strokePath();
  }
  const h = F.head[1], r = h[3] * s, cx = pad + h[1] * s, cy = pad + h[2] * s;
  c.setStrokeColor(EMBER); c.setLineWidth(1.5); c.strokeEllipse(new Rect(cx - r, cy - r, r * 2, r * 2));
  return c.getImage();
}
const text = (stack, t, size, color = INK, weight = "bold") => {
  const x = stack.addText(t); x.font = weight === "bold" ? Font.boldSystemFont(size) : Font.systemFont(size); x.textColor = color; x.lineLimit = 1; x.minimumScaleFactor = 0.8; return x;
};

const fam = config.widgetFamily || "medium", w = new ListWidget();
w.backgroundColor = BG; w.setPadding(16, 16, 16, 16); w.url = PAGE + "?w=" + idx;
const next = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1, 0, 1); w.refreshAfterDate = next;
const top = w.addStack(); top.layoutHorizontally(); top.centerAlignContent();
const left = top.addStack(); left.layoutVertically();
text(left, "Today's workout", 13, WORK, "semibold");
text(left, R0.name, fam === "small" ? 17 : 20);
text(left, Math.min(MINUTES, MIXN) + " exercises · " + MINUTES + " min", 13, GRAY, "regular");
left.addSpacer(6);
text(left, "First: " + nm(R0.moves[0]), 13, INK, "regular");
if (fam !== "small") {
  top.addSpacer();
  const img = top.addImage(drawFigure(R0.moves[0][0], fam === "large" ? 120 : 100)); img.imageSize = new Size(fam === "large" ? 120 : 100, fam === "large" ? 120 : 100);
}
if (fam === "large") {
  w.addSpacer(12);
  text(w, "The cycle · 45s on, 15s rest", 13, GRAY, "regular");
  w.addSpacer(4);
  for (const m of R0.moves.slice(0, 9)) { text(w, nm(m), 15, INK, "regular"); w.addSpacer(2); }
}
w.addSpacer();
text(w, "Tap to start with voice", 13, new Color("#3DDC84"), "semibold");

if (config.runsInWidget) Script.setWidget(w);
else if (config.runsInApp) { Safari.open(PAGE + "?w=" + idx); }
Script.complete();
