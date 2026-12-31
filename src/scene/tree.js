// 圣诞树本体 v3：程序化针叶图集 + alpha 枝叶板 + 暗壳体积 + 实例化彩球 / 灯笼串 / 单 Points 灯串
// 同一架构两套装扮（opts.theme，默认 "tree"，也可由 Q.theme 指定）：
//   "tree"    经典圣诞：深绿冷杉 + 红/金/奶白瓷球 + 彩灯 + 金星
//   "festive" 元旦：同一树形换暖红金装扮（红灯笼串 + 金元宝 + 福星 + 红金灯串）
// 挂点公式 radiusAtY / tierY / yAt 保持与原版一致，cards.js 的挂件位置无需改动。
import * as THREE from "three";
import { glowSprite, MeshBatch, putGeo, linRGB } from "./env.js";

/* 树形参数（cards.js 的挂点 makeSlots 依赖这些公式，改数值需同步核对挂件不悬空/不埋叶） */
export const TREE = {
  yBase: 0.5,       // 树冠起始高度
  height: 3.6,      // 树冠高度
  radiusMax: 1.55,  // 底部半径
  trunkTop: 4.0,
};
export const TIERS = 14;

export function tierT(i) { return i / (TIERS - 1); }
export function tierY(i) { return TREE.yBase + tierT(i) * TREE.height; }
export function yAt(t) { return TREE.yBase + t * TREE.height; }
export function radiusAt(t) { return TREE.radiusMax * Math.pow(1 - t, 0.92) + 0.14; }
export function radiusAtY(y) {
  const t = THREE.MathUtils.clamp((y - TREE.yBase) / TREE.height, 0, 1);
  return radiusAt(t);
}

const UP = new THREE.Vector3(0, 1, 0);
const IDENT = new THREE.Matrix4();
const _v1 = new THREE.Vector3(), _v2 = new THREE.Vector3(), _v3 = new THREE.Vector3(), _p2 = new THREE.Vector3();
const _d = new THREE.Vector3(), _s = new THREE.Vector3(), _rad = new THREE.Vector3();
// 顶点色为线性空间：红绳 / 金饰取定稿色 --ny-red-deep 与 --ny-gold 的线性值
const ROPE_RED = [0.52, 0.035, 0.02];
const GOLD_LIN = [0.86, 0.52, 0.14];

/* 共用时间 uniform：灯串材质暴露给 main.js（tree.lights.mat.uniforms.uTime），
   灯笼摆动 / 灯串闪烁共用同一对象，main.js 照旧只更新 tree.lights.mat 即可 */
const timeU = { value: 0 };

/* ---------- 画质档位（兼容旧 QUALITY 字段，也支持显式覆盖） ---------- */

export function isHi(Q) {
  if (!Q) return false;
  if (Q.tier === "refined" || Q.quality === "refined" || Q.q === "refined") return true;
  if (Q.tier === "balanced" || Q.quality === "balanced" || Q.q === "balanced") return false;
  if (Q.toneMapping === "agx") return true;
  return !!Q.shadows || (Q.needlesPerBranch || 0) > 300;
}

function qPick(Q, key, lo, hi) {
  const v = Q ? Q[key] : undefined;
  if (typeof v === "number") return v;
  return isHi(Q) ? hi : lo;
}

export function resolveTheme(opts, Q) {
  // opts 可传 { theme } 或直接传 "tree" / "festive" 字符串；也可用 Q.theme
  const o = typeof opts === "string" ? opts : (opts && opts.theme);
  const t = o || (Q && Q.theme) || "tree";
  return t === "festive" ? "festive" : "tree";
}

/* ---------- 主题装扮参数 ---------- */
const LOOK = {
  tree: {
    snowLoad: [0.20, 0.44],                       // 针板带雪概率（均衡 / 精致）
    foliageDark: [0.74, 0.80, 0.74], foliageLite: [1.10, 1.16, 1.04],
    // 灯串：暖金 / 红 / 琥珀 / 青绿 / 冰蓝
    lights: [[1.0, 0.84, 0.58], [1.0, 0.44, 0.34], [1.0, 0.74, 0.42], [0.66, 0.92, 0.72], [0.62, 0.8, 1.0]],
    glaze: [0xd8392c, 0xf3ecdc],                  // 朱红 / 奶白釉面球
    gold: 0xe8b54e,                               // 描金球
    ballEmissive: 0x000000, ballEmissiveIntensity: 0.0,
    innerLight: 0xffc37a, starLight: 0xffd080,
    starHalo: "255,214,140", haloScale: 1.9, haloOpacity: 0.8,
    miniGlow: [1.15, 0.82, 0.38],                 // 远景小树的暖金小灯
    miniDot: [1.0, 0.84, 0.55],
  },
  festive: {
    snowLoad: [0.14, 0.32],
    foliageDark: [0.68, 0.68, 0.60], foliageLite: [1.06, 1.02, 0.88],
    // 灯串：红金双色（--ny-gold / --ny-red / 琥珀）
    lights: [[1.0, 0.78, 0.42], [1.0, 0.43, 0.26], [1.0, 0.64, 0.36]],
    glaze: [0xe0432e, 0xfff5df],                  // 朱砂红 --ny-red / 奶白 --ny-cream
    gold: 0xf0bd63,                               // 描金 --ny-gold
    ballEmissive: 0xff4a1e, ballEmissiveIntensity: 0.16,
    innerLight: 0xffb066, starLight: 0xffc370,
    starHalo: "255,196,110", haloScale: 2.35, haloOpacity: 0.86,
    miniGlow: [1.9, 0.2, 0.06],                   // 远景小树的红灯笼光斑
    miniDot: [0.85, 0.12, 0.06],
  },
};

/* ---------- 程序化针叶图集（1024²，4×4 格） ---------- */

const ATLAS_SIZE = 1024, ATLAS_GRID = 4, CELL_PX = ATLAS_SIZE / ATLAS_GRID;
/* 格子索引：0-5 绿针叶簇 / 6-9 积雪针叶簇 / 10 树皮 / 11 纯白（顶点色染色：红绳等） / 12 灯笼光斑 / 13 深墨绿（暗壳） / 14 长枝宽簇 / 15 霜绿 */
const CELL = { GREEN: 0, SNOW: 6, BARK: 10, PLAIN: 11, GLOW: 12, DEEP: 13, BOUGH: 14, FROST: 15 };
const RECTS = [];
for (let i = 0; i < ATLAS_GRID * ATLAS_GRID; i++) {
  const cx = i % ATLAS_GRID, cy = (i / ATLAS_GRID) | 0, w = 1 / ATLAS_GRID;
  RECTS.push({ u0: cx * w, v0: 1 - (cy + 1) * w, W: w, H: w });
}

const GREENS = [
  ["#123a24", "#1c5331", "#2a7444", "#58a262"],   // 0 经典冷杉绿
  ["#0f3322", "#184b2f", "#246a40", "#4b9259"],   // 1 深墨绿
  ["#163f2a", "#225c38", "#347f4b", "#6cb06f"],   // 2 亮松绿
  ["#10362a", "#1a5039", "#286e4b", "#52996b"],   // 3 偏青绿
  ["#1a3a22", "#28522f", "#3a7040", "#73a257"],   // 4 暖橄榄
  ["#0e3130", "#174b45", "#25685c", "#519a86"],   // 5 蓝绿冷杉
];

function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function ellipseFill(ctx, x, y, rx, ry) {
  ctx.beginPath();
  if (ctx.ellipse) ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  else ctx.arc(x, y, Math.max(rx, ry), 0, Math.PI * 2);
  ctx.fill();
}

/** 画一簇雪松针叶：由茎向两侧斜上伸展的针，叠三层色 + 可选积雪 */
function paintSprig(ctx, x0, y0, r, cfg) {
  const S = CELL_PX;
  const cx0 = x0 + S * 0.5, topY = y0 + S * 0.055, botY = y0 + S * 0.975;
  const pal = cfg.pal;
  const stemX = (t) => cx0 + Math.sin(t * 2.6 + 0.4) * S * cfg.bend * (0.4 + t * 0.6);
  const stemY = (t) => botY + (topY - botY) * t;
  const halfW = (t) => S * cfg.w * 0.5 * Math.pow(Math.sin(Math.PI * Math.min(1, 0.10 + t * 0.90)), 0.78);
  const ang0 = Math.atan2(topY - botY, stemX(1) - stemX(0));   // 茎朝向（约 -π/2）

  ctx.save();
  ctx.beginPath(); ctx.rect(x0, y0, S, S); ctx.clip();

  // 1) 打底暗色体积：沿茎的梭形实色，保证 mipmap 后针叶不稀、alphaTest 不整片裁掉
  ctx.fillStyle = pal[0];
  ctx.beginPath();
  ctx.moveTo(stemX(0), botY);
  ctx.quadraticCurveTo(cx0 - S * cfg.w * 0.56, y0 + S * 0.52, stemX(1), topY);
  ctx.quadraticCurveTo(cx0 + S * cfg.w * 0.56, y0 + S * 0.52, stemX(0), botY);
  ctx.fill();

  // 2) 三层针叶：底层长而深、上层短而亮
  const layers = [
    { k: 0.50, len: 1.00, wd: 3.3, col: pal[0], a: 0.95 },
    { k: 0.32, len: 0.80, wd: 2.5, col: pal[1], a: 0.96 },
    { k: 0.22, len: 0.58, wd: 1.8, col: pal[2], a: 0.96 },
  ];
  ctx.lineCap = "round";
  for (const L of layers) {
    ctx.strokeStyle = L.col; ctx.globalAlpha = L.a;
    const n = Math.round(cfg.n * L.k);
    for (let i = 0; i < n; i++) {
      const t = 0.03 + Math.pow(r(), 0.85) * 0.93;
      const side = r() < 0.5 ? -1 : 1;
      const bx = stemX(t), by = stemY(t);
      const hw = halfW(t) * L.len * (0.72 + r() * 0.5);
      if (hw < 3) continue;
      const a = ang0 + side * (0.62 + r() * 0.72);
      const ex = bx + Math.cos(a) * hw, ey = by + Math.sin(a) * hw;
      const mx = bx + Math.cos(a - side * 0.22) * hw * 0.52, my = by + Math.sin(a - side * 0.22) * hw * 0.52;
      ctx.lineWidth = L.wd * (0.55 + r() * 0.7);
      ctx.beginPath(); ctx.moveTo(bx, by); ctx.quadraticCurveTo(mx, my, ex, ey); ctx.stroke();
    }
  }

  // 3) 中茎
  ctx.globalAlpha = 0.95; ctx.strokeStyle = "#3b2a18"; ctx.lineWidth = S * 0.026;
  ctx.beginPath(); ctx.moveTo(stemX(0), botY); ctx.quadraticCurveTo(cx0, (botY + topY) * 0.5, stemX(1), topY); ctx.stroke();

  // 4) 梢头亮针 / 霜绿
  ctx.strokeStyle = cfg.frost ? "#cfe3ee" : pal[3];
  for (let i = 0; i < 30; i++) {
    const t = 0.56 + r() * 0.42;
    const side = r() < 0.5 ? -1 : 1;
    const bx = stemX(t), by = stemY(t);
    const hw = halfW(t) * (0.5 + r() * 0.48);
    const a = ang0 + side * (0.34 + r() * 0.78);
    ctx.globalAlpha = 0.86; ctx.lineWidth = 1.5 + r() * 1.1;
    ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + Math.cos(a) * hw, by + Math.sin(a) * hw); ctx.stroke();
  }
  ctx.globalAlpha = 1; ctx.fillStyle = pal[2];
  ctx.beginPath(); ctx.arc(stemX(1), topY + 4, S * 0.021, 0, Math.PI * 2); ctx.fill();
  if (cfg.frost) {
    ctx.fillStyle = "rgba(236,246,255,0.9)";
    for (let i = 0; i < 14; i++) {
      const t = r();
      ctx.beginPath(); ctx.arc(stemX(t) + (r() - 0.5) * halfW(t) * 0.8, stemY(t), 1.6 + r() * 2.2, 0, Math.PI * 2); ctx.fill();
    }
  }

  // 5) 积雪：沿上缘的一串雪团（冷影 + 雪面 + 高光）
  if (cfg.snow) {
    const blobs = 8 + Math.floor(r() * 4);
    for (let i = 0; i < blobs; i++) {
      const t = 0.10 + r() * 0.84;
      const side = r() < 0.5 ? -1 : 1;
      const hw = halfW(t);
      const bx = stemX(t) + side * hw * (0.18 + r() * 0.5);
      const by = stemY(t) - hw * 0.10 + (r() - 0.5) * 12;
      const rx = 10 + r() * 13, ry = 5.5 + r() * 5.5;
      ctx.fillStyle = "rgba(146,172,218,0.75)";
      ellipseFill(ctx, bx, by + ry * 0.55, rx, ry * 0.9);
      ctx.fillStyle = "rgba(246,250,255,0.98)";
      ellipseFill(ctx, bx, by, rx, ry * 0.82);
      ctx.fillStyle = "rgba(255,255,255,0.95)";
      ellipseFill(ctx, bx - rx * 0.22, by - ry * 0.28, rx * 0.5, ry * 0.42);
    }
    // 梢顶雪帽
    ctx.fillStyle = "rgba(146,172,218,0.62)";
    ellipseFill(ctx, stemX(1), topY + 15, 13, 5);
    ctx.fillStyle = "rgba(246,250,255,0.98)";
    ellipseFill(ctx, stemX(1), topY + 8, 15, 9);
  }
  ctx.restore();
}

function paintBark(ctx, x0, y0, r) {
  const S = CELL_PX;
  ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, S, S); ctx.clip();
  ctx.fillStyle = "#6d4a2e"; ctx.fillRect(x0, y0, S, S);
  for (let i = 0; i < 40; i++) {
    const x = x0 + r() * S, w = 4 + r() * 14, h = 30 + r() * 130, y = y0 + r() * S;
    const sh = 40 + r() * 48;
    ctx.fillStyle = `rgba(${sh + 34},${sh + 10},${sh - 12},${0.25 + r() * 0.3})`;
    ctx.beginPath();
    if (ctx.ellipse) ctx.ellipse(x, y, w, h / 2, (r() - 0.5) * 0.16, 0, Math.PI * 2);
    else ctx.arc(x, y, w, 0, Math.PI * 2);
    ctx.fill();
  }
  for (let i = 0; i < 16; i++) {
    ctx.strokeStyle = `rgba(46,28,16,${0.4 + r() * 0.3})`; ctx.lineWidth = 2 + r() * 3.5;
    let x = x0 + r() * S; ctx.beginPath(); ctx.moveTo(x, y0);
    for (let y = 0; y <= S; y += 26) { x += (r() - 0.5) * 12; ctx.lineTo(x, y0 + y); }
    ctx.stroke();
  }
  ctx.restore();
}

function paintGlow(ctx, x0, y0) {
  const S = CELL_PX, cx = x0 + S / 2, cy = y0 + S / 2;
  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, S * 0.5);
  g.addColorStop(0, "rgba(255,246,222,1)");
  g.addColorStop(0.28, "rgba(255,206,128,1)");
  g.addColorStop(0.43, "rgba(255,142,68,0.97)");
  g.addColorStop(0.5, "rgba(255,120,50,0)");
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(cx, cy, S * 0.5, 0, Math.PI * 2); ctx.fill();
}

function buildAtlas() {
  const canvas = document.createElement("canvas");
  canvas.width = ATLAS_SIZE; canvas.height = ATLAS_SIZE;
  const ctx = canvas.getContext("2d");
  const r = mulberry32(0x51c7a5);
  const cellXY = (i) => [(i % ATLAS_GRID) * CELL_PX, ((i / ATLAS_GRID) | 0) * CELL_PX];

  // 0-5 绿针叶簇（6 种轮廓/色调）；6-9 积雪针叶簇（4 种）
  const sprigCfg = [
    { pal: 0, w: 0.92, bend: 0.05, n: 150 },
    { pal: 1, w: 1.04, bend: 0.10, n: 160 },
    { pal: 2, w: 0.80, bend: 0.04, n: 140 },
    { pal: 3, w: 0.96, bend: 0.14, n: 150 },
    { pal: 4, w: 0.88, bend: 0.06, n: 170 },
    { pal: 5, w: 0.90, bend: 0.08, n: 150 },
    { pal: 0, w: 0.94, bend: 0.08, n: 140, snow: true },
    { pal: 2, w: 0.82, bend: 0.05, n: 130, snow: true },
    { pal: 1, w: 1.00, bend: 0.12, n: 140, snow: true },
    { pal: 4, w: 0.88, bend: 0.06, n: 135, snow: true },
  ];
  sprigCfg.forEach((cfg, i) => {
    const [x, y] = cellXY(i);
    paintSprig(ctx, x, y, r, { ...cfg, pal: GREENS[cfg.pal] });
  });

  // 10 树皮
  { const [x, y] = cellXY(CELL.BARK); paintBark(ctx, x, y, r); }
  // 11 纯白（顶点色染色：红绳 / 吊线 / 雪堆）
  {
    const [x, y] = cellXY(CELL.PLAIN);
    ctx.fillStyle = "#ffffff"; ctx.fillRect(x, y, CELL_PX, CELL_PX);
    const g = ctx.createLinearGradient(0, y, 0, y + CELL_PX);
    g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(1, "rgba(190,196,220,0.3)");
    ctx.fillStyle = g; ctx.fillRect(x, y, CELL_PX, CELL_PX);
  }
  // 12 灯笼光斑
  { const [x, y] = cellXY(CELL.GLOW); paintGlow(ctx, x, y); }
  // 13 深墨绿（暗壳）
  {
    const [x, y] = cellXY(CELL.DEEP);
    ctx.fillStyle = "#1b3a2c"; ctx.fillRect(x, y, CELL_PX, CELL_PX);
    for (let i = 0; i < 90; i++) {
      ctx.fillStyle = `rgba(${8 + r() * 16},${26 + r() * 26},${18 + r() * 18},0.5)`;
      ctx.beginPath(); ctx.arc(x + r() * CELL_PX, y + r() * CELL_PX, 3 + r() * 8, 0, Math.PI * 2); ctx.fill();
    }
  }
  // 14 长枝宽簇 / 15 霜绿
  { const [x, y] = cellXY(CELL.BOUGH); paintSprig(ctx, x, y, r, { pal: GREENS[1], w: 1.06, bend: 0.16, n: 175 }); }
  { const [x, y] = cellXY(CELL.FROST); paintSprig(ctx, x, y, r, { pal: GREENS[5], w: 0.88, bend: 0.06, n: 150, frost: true }); }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  return tex;
}

let _atlas = null;
export function treeAtlas() {
  if (!_atlas) _atlas = buildAtlas();
  return _atlas;
}

/* ---------- 材质：针叶/枝叶（图集 + alphaTest + 顶点色 + aGlow 自发光注入） ---------- */

function injectGlow(mat) {
  mat.onBeforeCompile = (shader) => {
    shader.vertexShader = "attribute vec3 aGlow;\nvarying vec3 vGlow;\n" + shader.vertexShader.replace(
      "#include <begin_vertex>",
      "#include <begin_vertex>\n  vGlow = aGlow;"
    );
    shader.fragmentShader = "varying vec3 vGlow;\n" + shader.fragmentShader.replace(
      "#include <emissivemap_fragment>",
      "#include <emissivemap_fragment>\n  totalEmissiveRadiance += vGlow;"
    );
  };
  return mat;
}

function makeFoliageMaterial(atlas, doubleSide) {
  const mat = new THREE.MeshStandardMaterial({
    map: atlas, alphaTest: 0.42, roughness: 0.84, metalness: 0.0, vertexColors: true,
    side: doubleSide ? THREE.DoubleSide : THREE.FrontSide,
  });
  return injectGlow(mat);
}

/* ---------- 锥度变半径管（枝干 / 树干 / 红绳共用） ---------- */

function taperedTube(curve, tubularSegments, radialSegments, radiusFn) {
  const frames = curve.computeFrenetFrames(tubularSegments, false);
  const positions = [], normals = [], indices = [], uvs = [];
  for (let i = 0; i <= tubularSegments; i++) {
    const t = i / tubularSegments;
    const p = curve.getPointAt(Math.min(t, 1));
    const N = frames.normals[i], B = frames.binormals[i];
    const r = radiusFn(t);
    for (let j = 0; j <= radialSegments; j++) {
      const v = (j / radialSegments) * Math.PI * 2;
      const sin = Math.sin(v), cos = -Math.cos(v);
      const nx = cos * N.x + sin * B.x, ny = cos * N.y + sin * B.y, nz = cos * N.z + sin * B.z;
      const nl = Math.hypot(nx, ny, nz) || 1;
      positions.push(p.x + r * nx / nl, p.y + r * ny / nl, p.z + r * nz / nl);
      normals.push(nx / nl, ny / nl, nz / nl);
      uvs.push(t, j / radialSegments);
    }
  }
  for (let i = 1; i <= tubularSegments; i++) {
    for (let j = 1; j <= radialSegments; j++) {
      const a = (radialSegments + 1) * (i - 1) + (j - 1);
      const b = (radialSegments + 1) * i + (j - 1);
      const c = (radialSegments + 1) * i + j;
      const d = (radialSegments + 1) * (i - 1) + j;
      indices.push(a, b, d, b, c, d);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  g.setIndex(indices);
  return g;
}

/* 侧枝：从主枝曲线某点向斜下分叉 */
function sideCurve(main, u, rng, len) {
  const p = main.getPointAt(u);
  const tan = main.getTangentAt(u);
  const side = new THREE.Vector3(-tan.z, 0, tan.x).normalize();
  if (rng() < 0.5) side.negate();
  const dir = side.multiplyScalar(0.85).addScaledVector(tan, 0.45).addScaledVector(UP, -0.30).normalize();
  const p1 = p.clone().addScaledVector(dir, len * 0.5).addScaledVector(UP, -len * 0.08);
  const p2 = p.clone().addScaledVector(dir, len).addScaledVector(UP, -len * 0.28);
  const rad = new THREE.Vector3(dir.x, 0, dir.z).normalize();
  return { curve: new THREE.CatmullRomCurve3([p.clone(), p1, p2]), len, rad };
}

/* ---------- 枝叶 + 枝干 + 雪堆（全部并入 1 个几何） ---------- */

function buildFoliage(batch, Q, rng, look, hi) {
  const boardsMain = Math.max(4, Math.round(qPick(Q, "boardsPerBranch", 10, 16)));
  const boardsSide = Math.max(2, Math.round(qPick(Q, "sideBoards", 4, 6)));
  const snowLoad = qPick(Q, "snowLoad", look.snowLoad[0], look.snowLoad[1]);
  const cDark = look.foliageDark, cLite = look.foliageLite;
  const RECT = RECTS;
  const tiers = [];
  const anchors = [];

  const woodAt = (t) => { const k = 0.48 + 0.28 * (1 - t); return [0.82 * k, 0.75 * k, 0.68 * k]; };
  const GREEN_CELLS = [CELL.GREEN, CELL.GREEN + 1, CELL.GREEN + 2, CELL.GREEN + 3, CELL.GREEN + 4, CELL.GREEN + 5, CELL.BOUGH, CELL.FROST];

  // 枝条上的一张针叶板：切向 + 径向外 + 向上的混合方向，绕板轴随机扭转，相邻板交叉成团
  const addBoard = (p, T, rad, u, sizeK, snowK) => {
    _d.copy(T).multiplyScalar(0.26 + rng() * 0.42)
      .addScaledVector(rad, 0.42 + rng() * 0.50)
      .addScaledVector(UP, 0.30 + rng() * 0.50).normalize();
    const roll = rng() * Math.PI;
    _s.crossVectors(_d, UP);
    if (_s.lengthSq() < 1e-5) _s.set(1, 0, 0); else _s.normalize();
    _s.applyAxisAngle(_d, roll);
    const L = (0.25 + rng() * 0.13) * sizeK;
    const W = L * (0.76 + rng() * 0.26);
    const bx = p.x - _d.x * 0.035, by = p.y - _d.y * 0.035, bz = p.z - _d.z * 0.035;
    _v1.set(bx - _s.x * W * 0.5, by - _s.y * W * 0.5, bz - _s.z * W * 0.5);
    _v2.set(bx + _s.x * W * 0.5, by + _s.y * W * 0.5, bz + _s.z * W * 0.5);
    _v3.set(_v1.x + _d.x * L, _v1.y + _d.y * L, _v1.z + _d.z * L);
    _p2.set(_v2.x + _d.x * L, _v2.y + _d.y * L, _v2.z + _d.z * L);
    // 贴图格：越靠梢头、越靠上层越容易带雪
    const snowy = rng() < snowLoad * (0.35 + 0.75 * u) * snowK;
    const cell = snowy ? CELL.SNOW + Math.floor(rng() * 4) : GREEN_CELLS[Math.floor(rng() * GREEN_CELLS.length)];
    // 顶点色：板根暗、梢亮，带一点随机明暗
    const j = 0.86 + rng() * 0.26;
    const cB = [cDark[0] * j * 0.92, cDark[1] * j * 0.98, cDark[2] * j * 0.94];
    const cT = [cLite[0] * j, cLite[1] * j, cLite[2] * j * 0.95];
    batch.quad(_v1, _v2, _p2, _v3, RECT[cell], cB, cT, null, null, null, rng() < 0.5);
  };

  /* 树干 */
  const trunkPts = [];
  for (let i = 0; i <= 5; i++) {
    const yy = (i / 5) * TREE.trunkTop;
    trunkPts.push(new THREE.Vector3(Math.sin(yy * 0.9) * 0.045, yy, Math.cos(yy * 0.7) * 0.04));
  }
  const trunkGeo = taperedTube(new THREE.CatmullRomCurve3(trunkPts), 8, 8, (u) => 0.27 - u * 0.20);
  batch.add(trunkGeo, IDENT, [0.92, 0.84, 0.78], RECT[CELL.BARK]);
  trunkGeo.dispose();

  /* 根部雪堆（并入树体，不再单独一个 mesh） */
  const mound = new THREE.SphereGeometry(1, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2);
  putGeo(batch, mound, [0.86, 0.90, 0.97], 0, 0.02, 0, 0.60, 0.28, 0.60, 0, 0, 0, RECT[CELL.PLAIN]);
  mound.dispose();

  /* 枝层 */
  for (let i = 0; i < TIERS; i++) {
    const t = tierT(i), y = tierY(i), R = radiusAt(t);
    const count = Math.round(5 + R * 4.8);
    const angleOfs = rng() * Math.PI * 2 + i * 0.7;
    const tierAnchors = [];
    for (let b = 0; b < count; b++) {
      const ang = angleOfs + (b / count) * Math.PI * 2 + (rng() - 0.5) * 0.4;
      const dir = new THREE.Vector3(Math.cos(ang), 0, Math.sin(ang));
      const r0 = R * 0.13;
      const len = R * (0.84 + rng() * 0.16);
      // 最低层垂枝不贴地（避免底部拖地成「腿」）
      const droop = Math.min(len * (0.18 + rng() * 0.10), y - 0.28);
      const p0 = dir.clone().multiplyScalar(r0).setY(y);
      const p1 = dir.clone().multiplyScalar(r0 + len * 0.36).setY(y + len * 0.10);
      const p2 = dir.clone().multiplyScalar(r0 + len * 0.74).setY(y + len * 0.05 - droop * 0.45);
      const p3 = dir.clone().multiplyScalar(r0 + len).setY(y - droop);
      const curve = new THREE.CatmullRomCurve3([p0, p1, p2, p3]);

      // 主枝干（方管，暗棕）
      const br0 = 0.032 * (0.60 + 0.40 * (1 - t));
      const tube = taperedTube(curve, 4, 4, (u) => br0 * (1 - u * 0.72));
      batch.add(tube, IDENT, woodAt(t), RECT[CELL.BARK]);
      tube.dispose();

      // 主枝针叶板
      const nb = Math.max(4, Math.round(boardsMain * (0.64 + 0.36 * (1 - t))));
      const sizeK = 0.74 + 0.30 * (1 - t);
      for (let k = 0; k < nb; k++) {
        const u = Math.min(1, 0.12 + 0.86 * ((k + rng()) / nb));
        addBoard(curve.getPointAt(u), curve.getTangentAt(u), _rad.set(dir.x, 0, dir.z), u, sizeK, 1.0);
      }
      // 梢头两张交叉翘板
      addBoard(curve.getPointAt(1), curve.getTangentAt(1), dir, 1.0, sizeK * 0.92, 1.25);
      addBoard(curve.getPointAt(0.97), curve.getTangentAt(0.97), dir, 1.0, sizeK * 0.80, 1.2);

      // 侧枝（1-2 根，填满层间空隙）
      if (rng() < 0.82) {
        const ns = rng() < 0.42 ? 2 : 1;
        for (let sIdx = 0; sIdx < ns; sIdx++) {
          const u0 = 0.42 + sIdx * 0.24 + rng() * 0.08;
          const sc = sideCurve(curve, u0, rng, len * (0.30 + rng() * 0.12));
          const stub = taperedTube(sc.curve, 3, 3, (u) => br0 * 0.62 * (1 - u * 0.72));
          batch.add(stub, IDENT, woodAt(t), RECT[CELL.BARK]);
          stub.dispose();
          for (let k = 0; k < boardsSide; k++) {
            const u = Math.min(1, 0.2 + 0.8 * ((k + rng()) / boardsSide));
            addBoard(sc.curve.getPointAt(u), sc.curve.getTangentAt(u), sc.rad, u, sizeK * 0.84, 1.1);
          }
          addBoard(sc.curve.getPointAt(1), sc.curve.getTangentAt(1), sc.rad, 1.0, sizeK * 0.76, 1.25);
        }
      }

      // 挂点锚：枝中后段（彩球 / 灯笼 / 金元宝用）
      const au = 0.72 + rng() * 0.20;
      const ap = curve.getPointAt(au);
      const anchor = { x: ap.x, y: ap.y, z: ap.z, r: Math.hypot(ap.x, ap.z), ang, dir: dir.clone(), tier: i, t };
      tierAnchors.push(anchor); anchors.push(anchor);
    }
    tiers.push({ t, y, maxR: R * 1.07, anchors: tierAnchors, angleOfs });
  }

  /* 树冠：向上收拢的嫩枝（顶部 8 根） */
  const yTop = yAt(1);
  for (let b = 0; b < 8; b++) {
    const a = (b / 8) * Math.PI * 2 + rng() * 0.6;
    const el = 0.5 + rng() * 0.35;
    const c = Math.cos(a), s = Math.sin(a);
    const p0 = new THREE.Vector3(c * 0.02, yTop - 0.24, s * 0.02);
    const p1 = new THREE.Vector3(c * 0.14 * el, yTop - 0.06, s * 0.14 * el);
    const p2 = new THREE.Vector3(c * 0.10, yTop + 0.22 + rng() * 0.08, s * 0.10);
    const curve = new THREE.CatmullRomCurve3([p0, p1, p2]);
    const g = taperedTube(curve, 3, 3, (u) => 0.018 * (1 - u * 0.6));
    batch.add(g, IDENT, woodAt(1), RECT[CELL.BARK]);
    g.dispose();
    const rdir = _rad.set(c, 0, s);
    addBoard(curve.getPointAt(0.5), curve.getTangentAt(0.5), rdir, 0.7, 0.70, 1.3);
    addBoard(curve.getPointAt(0.85), curve.getTangentAt(0.85), rdir, 0.95, 0.64, 1.35);
    addBoard(p2, curve.getTangentAt(1), rdir, 1.0, 0.58, 1.4);
  }

  return { tierData: tiers, anchors, boardsMain, boardsSide, snowLoad, hi };
}

/* ---------- 内衬暗壳（内暗外亮的体积底座，单几何 / BackSide / 单材质） ---------- */

function buildShells(Q) {
  const batch = new MeshBatch();
  const layers = Math.max(3, Math.round(qPick(Q, "shellLayers", 6, 12)));
  const gap = TREE.height / (TIERS - 1);
  const o = new THREE.Object3D();
  for (let i = 0; i < layers; i++) {
    const k = i / (layers - 1);
    const t = 0.03 + k * 0.90;
    const R = radiusAt(t) * 0.80;
    const y = tierY(t) - gap * 0.55;
    const geo = new THREE.ConeGeometry(R, gap * 2.35, 10, 1, true);
    o.position.set(0, y, 0); o.rotation.set(0, i * 0.62, 0); o.scale.set(1, 1, 1); o.updateMatrix();
    const v = 0.42 + k * 0.36;                    // 层间渐变：越往上略亮
    batch.add(geo, o.matrix, [v, v, v], RECTS[CELL.DEEP]);
    geo.dispose();
  }
  return batch.build();
}

/* ---------- 彩球（3 种材质 InstancedMesh：釉面球 / 描金球 / 金帽+吊绳） ---------- */

function buildHardwareGeo() {
  const b = new MeshBatch();
  const gold = GOLD_LIN, str = [0.24, 0.03, 0.02];
  const cap = new THREE.CylinderGeometry(0.2, 0.27, 0.24, 6, 1, true);
  putGeo(b, cap, gold, 0, 1.0, 0); cap.dispose();
  const ring = new THREE.TorusGeometry(0.12, 0.045, 3, 6);
  putGeo(b, ring, gold, 0, 1.22, 0); ring.dispose();
  const line = new THREE.CylinderGeometry(0.035, 0.035, 0.46, 4, 1, true);
  putGeo(b, line, str, 0, 1.5, 0); line.dispose();
  return b.build();
}

function buildBaubles(Q, rng, look, anchors) {
  const count = Math.max(0, Math.floor(qPick(Q, "baubles", 14, 22)));
  const group = new THREE.Group();
  const pool = anchors.filter((a) => a.tier >= 1 && a.tier <= TIERS - 3);
  for (let i = pool.length - 1; i > 0; i--) {          // 洗牌挂点，彩球分布更均匀
    const j = Math.floor(rng() * (i + 1));
    const tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp;
  }
  const glazes = [], golds = [];
  const glazeColors = [linRGB(look.glaze[0]), linRGB(look.glaze[1])];
  for (let i = 0; i < count && pool.length; i++) {
    const a = pool[i % pool.length];
    const rad = 0.095 + rng() * 0.055;
    const px = a.x + a.dir.x * (0.07 + rng() * 0.05);
    const pz = a.z + a.dir.z * (0.07 + rng() * 0.05);
    const py = a.y - rad * 0.95 - 0.04;
    const pick = rng();
    const it = { x: px, y: py, z: pz, rad, rot: rng() * Math.PI * 2 };
    if (pick < 0.42) { it.c = glazeColors[0]; glazes.push(it); }
    else if (pick < 0.72) { it.c = glazeColors[1]; glazes.push(it); }
    else golds.push(it);
  }
  const items = glazes.concat(golds);
  const ballGeo = new THREE.SphereGeometry(1, 9, 7);
  const hwGeo = buildHardwareGeo();
  const glazeMat = new THREE.MeshStandardMaterial({
    color: 0xffffff, roughness: 0.2, metalness: 0.08,
    emissive: look.ballEmissive, emissiveIntensity: look.ballEmissiveIntensity,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: look.gold, roughness: 0.24, metalness: 0.92, emissive: 0x3a2208, emissiveIntensity: 0.55,
  });
  const hwMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.45, metalness: 0.6 });
  const glazeMesh = new THREE.InstancedMesh(ballGeo, glazeMat, Math.max(1, glazes.length));
  const goldMesh = new THREE.InstancedMesh(ballGeo, goldMat, Math.max(1, golds.length));
  const hwMesh = new THREE.InstancedMesh(hwGeo, hwMat, Math.max(1, items.length));
  glazeMesh.count = glazes.length;
  goldMesh.count = golds.length;
  hwMesh.count = items.length;

  const dummy = new THREE.Object3D();
  const col = new THREE.Color();
  const place = (mesh, i, it) => {
    dummy.position.set(it.x, it.y, it.z);
    dummy.rotation.set(0, it.rot, 0);
    dummy.scale.setScalar(it.rad);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  };
  glazes.forEach((it, i) => {
    place(glazeMesh, i, it);
    col.setRGB(it.c[0], it.c[1], it.c[2]);
    glazeMesh.setColorAt(i, col);
  });
  golds.forEach((it, i) => place(goldMesh, i, it));
  items.forEach((it, i) => place(hwMesh, i, it));
  glazeMesh.instanceMatrix.needsUpdate = true;
  if (glazeMesh.instanceColor) glazeMesh.instanceColor.needsUpdate = true;
  goldMesh.instanceMatrix.needsUpdate = true;
  hwMesh.instanceMatrix.needsUpdate = true;
  group.add(glazeMesh, goldMesh, hwMesh);
  return group;
}

/* ---------- 灯串（单 Points，红金或彩灯，0.4Hz 慢闪）+ 树心暖灯 ---------- */

function buildLights(Q, rng, look) {
  const N = Math.max(16, Math.floor(qPick(Q, "lights", 120, 200)));
  const pos = new Float32Array(N * 3), col = new Float32Array(N * 3), phase = new Float32Array(N);
  const pal = look.lights;
  for (let i = 0; i < N; i++) {
    const tierIdx = Math.min(TIERS - 1, Math.floor((i / N) * TIERS));
    const t = tierT(tierIdx);
    const ang = i * 2.399963 + rng() * 0.5;
    const R = radiusAt(t);
    const r = R * (1.0 + rng() * 0.12) + 0.05;
    pos[i * 3] = Math.cos(ang) * r;
    pos[i * 3 + 1] = tierY(tierIdx) + 0.05 + (rng() - 0.5) * 0.16 - (tierIdx >= TIERS - 1 ? 0.08 : 0);
    pos[i * 3 + 2] = Math.sin(ang) * r;
    const c = pal[Math.floor(rng() * pal.length)];
    const k = 0.85 + rng() * 0.3;
    col[i * 3] = c[0] * k; col[i * 3 + 1] = c[1] * k; col[i * 3 + 2] = c[2] * k;
    phase[i] = rng() * Math.PI * 2;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setAttribute("aColor", new THREE.BufferAttribute(col, 3));
  g.setAttribute("aPhase", new THREE.BufferAttribute(phase, 1));
  const m = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uTime: timeU, uPix: { value: 1 } },
    vertexShader: `
      attribute vec3 aColor; attribute float aPhase;
      uniform float uTime; uniform float uPix;
      varying vec3 vColor; varying float vTw;
      void main(){
        vColor = aColor;
        // 0.4Hz 慢闪，温柔不刺眼
        vTw = 0.76 + 0.24 * sin(uTime * 2.513 + aPhase);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = min(uPix * 170.0 * (0.62 + 0.38 * vTw) / -mv.z, 26.0);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      varying vec3 vColor; varying float vTw;
      void main(){
        vec2 c = gl_PointCoord - 0.5;
        float d = length(c);
        float halo = smoothstep(0.5, 0.14, d);
        float core = smoothstep(0.2, 0.0, d);
        vec3 col = vColor * (0.86 + 0.30 * vTw) + vec3(1.0, 0.93, 0.8) * core * 0.55;
        gl_FragColor = vec4(col, halo * 0.9 * (0.72 + 0.28 * vTw));
      }`,
  });
  const pts = new THREE.Points(g, m);
  pts.frustumCulled = false;

  // 树心暖灯：真实点光源收敛为 1 盏，其余暖光交给灯笼/灯珠的 emissive 与 bloom
  const warmLights = [];
  if (!Q || Q.innerLights !== 0) {
    const l = new THREE.PointLight(look.innerLight, 2.4, 4.6, 2);
    l.position.set(0, 1.75, 0.15);
    warmLights.push(l);
  }
  return { mat: m, warmLights, points: pts };
}

/* ---------- 树顶星 / 元旦福星 ---------- */

function starShape(spikes, R1, R2) {
  const shape = new THREE.Shape();
  for (let i = 0; i < spikes * 2; i++) {
    const r = i % 2 === 0 ? R1 : R2;
    const a = (i / (spikes * 2)) * Math.PI * 2 - Math.PI / 2;
    const x = Math.cos(a) * r, y = Math.sin(a) * r;
    if (i === 0) shape.moveTo(x, y); else shape.lineTo(x, y);
  }
  shape.closePath();
  return shape;
}

/* 烫金福星贴图：朱红底 + 金环 + 放射金芒 + 烫金『福』 */
function fuStarTexture() {
  return canvasTex512((ctx, S) => {
    const bg = ctx.createRadialGradient(S * 0.5, S * 0.52, S * 0.05, S * 0.5, S * 0.5, S * 0.56);
    bg.addColorStop(0, "#c0281f"); bg.addColorStop(0.55, "#9c1f1a"); bg.addColorStop(1, "#6f1614");
    ctx.fillStyle = bg; ctx.fillRect(0, 0, S, S);
    ctx.save();
    ctx.translate(S / 2, S / 2);
    for (let i = 0; i < 24; i++) {
      ctx.rotate(Math.PI * 2 / 24);
      const g = ctx.createLinearGradient(0, 0, 0, -S * 0.52);
      g.addColorStop(0, "rgba(255,214,130,0.34)"); g.addColorStop(1, "rgba(255,214,130,0)");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.moveTo(-7, 0); ctx.lineTo(7, 0); ctx.lineTo(0, -S * 0.52); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
    ctx.strokeStyle = "#f0bd63"; ctx.lineWidth = 12;
    ctx.beginPath(); ctx.arc(S / 2, S / 2, S * 0.40, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = "rgba(255,229,160,0.85)"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(S / 2, S / 2, S * 0.355, 0, Math.PI * 2); ctx.stroke();
    const tg = ctx.createLinearGradient(0, S * 0.24, 0, S * 0.78);
    tg.addColorStop(0, "#fff3cf"); tg.addColorStop(0.45, "#f6c96e"); tg.addColorStop(1, "#b97a24");
    ctx.font = `bold ${Math.round(S * 0.52)}px "ZCOOL KuaiLe","STKaiti","KaiTi","SimSun",serif`;
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillStyle = "rgba(60,12,8,0.55)"; ctx.fillText("福", S / 2 + 5, S * 0.52 + 7);
    ctx.fillStyle = tg; ctx.fillText("福", S / 2, S * 0.52);
    ctx.lineWidth = 3; ctx.strokeStyle = "rgba(255,244,210,0.9)"; ctx.strokeText("福", S / 2, S * 0.52);
  });
}

/* 512² 画布小工具（福星贴图用） */
function canvasTex512(draw) {
  const c = document.createElement("canvas");
  c.width = 512; c.height = 512;
  draw(c.getContext("2d"), 512);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function buildStar(rng, theme, look) {
  const festive = theme === "festive";
  // 元旦「福」星略抬高，避开树梢枝叶压住「福」字下缘
  const yTop = TREE.yBase + TREE.height + 0.52 + (festive ? 0.16 : 0);
  const R = festive ? 0.44 : 0.36;
  const geo = new THREE.ExtrudeGeometry(starShape(5, R, R * 0.42), {
    depth: festive ? 0.07 : 0.06,
    bevelEnabled: true,
    bevelThickness: festive ? 0.022 : 0.02,
    bevelSize: festive ? 0.026 : 0.02,
    bevelSegments: 2,
  });
  geo.center();
  let starMat, sideMat = null;
  if (festive) {
    // 正面/背面 UV 归一 0..1，贴烫金『福』字（ExtrudeGeometry：组 0 = 前后盖，组 1 = 侧壁）
    // 背面（z<0 的盖面）UV 左右镜像翻转，转到树背面看也是正着写的「福」
    const pos = geo.attributes.position, uv = geo.attributes.uv;
    const span = R * 2.24;
    for (let i = 0; i < uv.count; i++) {
      const flip = pos.getZ(i) < -0.02;
      uv.setXY(i, (flip ? -1 : 1) * (pos.getX(i) / span) + 0.5, pos.getY(i) / span + 0.5);
    }
    const tex = fuStarTexture();
    starMat = new THREE.MeshStandardMaterial({
      map: tex, metalness: 0.55, roughness: 0.32,
      emissive: 0xffb347, emissiveIntensity: 0.38, emissiveMap: tex,
    });
    sideMat = new THREE.MeshStandardMaterial({
      color: 0xf0bd63, metalness: 0.9, roughness: 0.25, emissive: 0xc27a1e, emissiveIntensity: 0.7,
    });
  } else {
    starMat = new THREE.MeshStandardMaterial({
      color: 0xffd98a, metalness: 0.7, roughness: 0.22, emissive: 0xffb840, emissiveIntensity: 1.1,
    });
  }
  const star = new THREE.Mesh(geo, sideMat ? [starMat, sideMat] : starMat);
  star.position.y = yTop;
  // 默认朝向：正面（+Z）对准默认机位方位，避免首屏拍到斜侧高光发白的星面
  star.rotation.y = Math.atan2(6.1, 8.38);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({
    map: glowSprite(look.starHalo, 256), transparent: true,
    blending: THREE.AdditiveBlending, depthWrite: false, opacity: look.haloOpacity,
  }));
  halo.scale.setScalar(look.haloScale);
  halo.position.y = yTop;
  const light = new THREE.PointLight(look.starLight, 3.6, 6, 2);
  light.position.y = yTop;
  return { star, halo, yTop, light };
}

/* ---------- 元旦灯笼串 + 金元宝（树冠外缘 6 只 + 两根斜拉红绳 4 只） ---------- */

function lanternProfile(s) {
  const prof = [
    [0.001, -1.06], [0.34, -1.04], [0.62, -0.84], [0.86, -0.50], [0.98, -0.12],
    [1.0, 0.22], [0.90, 0.62], [0.62, 0.92], [0.36, 1.10], [0.001, 1.12],
  ];
  return prof.map(([r, y]) => new THREE.Vector2(r * s, y * s));
}

function ingotGeometry() {
  const pts = [
    [0.001, -0.09], [0.11, -0.09], [0.19, -0.03], [0.165, 0.05],
    [0.10, 0.02], [0.10, 0.10], [0.05, 0.15], [0.001, 0.16],
  ].map(([r, y]) => new THREE.Vector2(r, y));
  return new THREE.LatheGeometry(pts, 8);
}

/** 挂一只发光小灯笼：吊线并进主批次，灯身/金盖/金穗并进 lamp 批次（带摆动 pivot） */
function addLantern(batch, lamp, attach, size, phase) {
  const { x, y, z } = attach;
  const strLen = 0.13;
  const lineCurve = new THREE.LineCurve3(new THREE.Vector3(x, y, z), new THREE.Vector3(x, y - strLen, z));
  const strGeo = taperedTube(lineCurve, 1, 3, () => 0.007);
  batch.add(strGeo, IDENT, ROPE_RED, RECTS[CELL.PLAIN], null, [x, y, z, phase]);
  strGeo.dispose();
  const cy = y - strLen - size * 1.16;
  const sway = [x, y, z, phase];

  const body = new THREE.LatheGeometry(lanternProfile(size), 9);
  // 灯身压深朱红（原色偏橘，配合自发光会泛成橘粉）
  putGeo(lamp, body, [0.62, 0.03, 0.018], x, cy, z, 1, 1, 1, 0, phase * 2.2, 0, null, [0.34, 0.05, 0.015], sway);
  body.dispose();
  const capT = new THREE.CylinderGeometry(size * 0.36, size * 0.44, size * 0.30, 8);
  putGeo(lamp, capT, GOLD_LIN, x, cy + size * 1.2, z, 1, 1, 1, 0, 0, 0, null, [0.16, 0.06, 0.015], sway);
  capT.dispose();
  const capB = new THREE.CylinderGeometry(size * 0.42, size * 0.34, size * 0.24, 8);
  putGeo(lamp, capB, GOLD_LIN, x, cy - size * 1.14, z, 1, 1, 1, 0, 0, 0, null, [0.16, 0.06, 0.015], sway);
  capB.dispose();
  const tassel = new THREE.ConeGeometry(size * 0.20, size * 0.80, 5);
  putGeo(lamp, tassel, GOLD_LIN, x, cy - size * 1.72, z, 1, 1, 1, 0, 0, 0, null, [0.14, 0.05, 0.012], sway);
  tassel.dispose();
}

function buildGarland(batch, Q, rng, look, anchors) {
  const lamp = new MeshBatch();
  const offs = rng() * Math.PI * 2;

  // 1) 树冠外缘 6 只：沿层往上收（间距略拉开，避免顶部两只叠成一团）
  for (let k = 0; k < 6; k++) {
    const t = 0.42 + k * 0.078;
    const tierIdx = Math.round(t * (TIERS - 1));
    const ang = offs + k * 2.399963;
    const r = radiusAt(t) * 1.02 + 0.06;
    const attach = new THREE.Vector3(Math.cos(ang) * r, tierY(tierIdx) + 0.02, Math.sin(ang) * r);
    addLantern(batch, lamp, attach, 0.15 + rng() * 0.05, 0.6 + rng() * 1.6);
  }

  // 2) 两根斜拉红绳（从树顶斜拉到树冠中段外缘），各挂 2 只
  [offs + 0.9, offs + 0.9 + Math.PI].forEach((th) => {
    const dx = Math.cos(th), dz = Math.sin(th);
    const endR = radiusAt(0.48) * 1.05 + 0.05;
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(dx * 0.09, 4.04, dz * 0.09),
      new THREE.Vector3(dx * 0.42, 3.66, dz * 0.42),
      new THREE.Vector3(dx * 0.86, 3.16, dz * 0.86),
      new THREE.Vector3(dx * endR, 2.30, dz * endR),
    ]);
    const tube = taperedTube(curve, 12, 3, () => 0.011);
    batch.add(tube, IDENT, ROPE_RED, RECTS[CELL.PLAIN]);
    tube.dispose();
    [0.30, 0.72].forEach((u) => {
      addLantern(batch, lamp, curve.getPointAt(u), 0.125 + rng() * 0.04, 0.6 + rng() * 1.6);
    });
  });

  // 3) 金元宝小坠 3-4 只，挂枝间
  const ingot = ingotGeometry();
  const pool = anchors.filter((a) => a.tier >= 2 && a.tier <= TIERS - 4);
  const nIngot = 3 + (rng() < 0.5 ? 1 : 0);
  for (let i = 0; i < nIngot && pool.length; i++) {
    const a = pool[Math.floor(rng() * pool.length)];
    const s = 0.075 + rng() * 0.02;
    putGeo(lamp, ingot, GOLD_LIN, a.x + a.dir.x * 0.14, a.y - 0.09, a.z + a.dir.z * 0.14,
      s, s, s, 0, rng() * Math.PI * 2, 0.15, null, [0.34, 0.2, 0.05], [a.x, a.y, a.z, 0.2 + rng() * 1.4]);
  }
  ingot.dispose();

  const lampMat = new THREE.MeshStandardMaterial({
    vertexColors: true, roughness: 0.5, metalness: 0.2,
    emissive: 0xb52a14, emissiveIntensity: 0.26, side: THREE.DoubleSide,
  });
  // 灯笼轻摆：共用 timeU（main.js 更新灯串 uTime 时同步摆动），aSway = 挂点 + 相位
  lampMat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = timeU;
    shader.vertexShader = "uniform float uTime;\nattribute vec4 aSway;\n" + shader.vertexShader.replace(
      "#include <begin_vertex>",
      `#include <begin_vertex>
       float swayOn = step(0.001, aSway.w);
       float hang = max(0.0, aSway.y - transformed.y) * swayOn;
       transformed.x += (sin(uTime * 1.35 + aSway.w) * 0.16 + sin(uTime * 2.3 + aSway.w * 2.0) * 0.025) * hang;
       transformed.z += cos(uTime * 1.05 + aSway.w * 1.3) * 0.10 * hang;`
    );
  };
  const mesh = new THREE.Mesh(lamp.build(), lampMat);
  return { mesh, lampMat };
}

/* ---------- 主树 ---------- */

export function createTree(scene, Q, rng, opts = {}) {
  const RR = typeof rng === "function" ? rng : Math.random;
  const q = Q || {};
  const theme = resolveTheme(opts, q);
  const look = LOOK[theme];
  const hi = isHi(q);
  const atlas = treeAtlas();
  atlas.anisotropy = Math.max(1, q.aniso || (hi ? 8 : 4));

  const group = new THREE.Group();
  group.name = "blessing-tree";
  scene.add(group);

  // 1) 枝叶 + 枝干 + 雪堆（+ 元旦红绳）：合并 1 几何、1 材质、1 次绘制
  const batch = new MeshBatch();
  const fol = buildFoliage(batch, q, RR, look, hi);
  let garland = null;
  if (theme === "festive") garland = buildGarland(batch, q, RR, look, fol.anchors);
  const foliageMat = makeFoliageMaterial(atlas, true);
  const foliage = new THREE.Mesh(batch.build(), foliageMat);
  foliage.castShadow = !!q.shadows;
  group.add(foliage);

  // 2) 暗壳（内暗外亮的体积底座）
  const shellMat = new THREE.MeshStandardMaterial({ map: atlas, vertexColors: true, side: THREE.BackSide, roughness: 1.0, metalness: 0.0 });
  const shells = new THREE.Mesh(buildShells(q), shellMat);
  shells.castShadow = !!q.shadows;
  group.add(shells);

  // 3) 彩球（3 材质 InstancedMesh，draw 42-66 → 3）
  group.add(buildBaubles(q, RR, look, fol.anchors));

  // 4) 灯串（单 Points，慢闪）+ 树心暖灯（3-5 盏 → 1 盏）
  const lights = buildLights(q, RR, look);
  group.add(lights.points);
  lights.warmLights.forEach((l) => group.add(l));

  // 5) 树顶星（经典金星 / 更大的烫金福星）
  const star = buildStar(RR, theme, look);
  group.add(star.star, star.halo, star.light);

  // 6) 元旦灯笼串 + 金元宝
  if (garland) group.add(garland.mesh);

  return {
    group,
    tierData: fol.tierData,
    lights,
    star,
    needleMat: foliageMat,
    theme,
    anchors: fol.anchors,
    materials: { foliageMat, shellMat, lampMat: garland ? garland.lampMat : null },
  };
}

/* ---------- 远景微缩小树（同一针叶图集架构：1 暗壳 + 4-7 张双面针板 + 1-2 个灯斑，1 几何 1 绘制） ---------- */

let _miniMat = null;
function getMiniMaterial(atlas) {
  if (!_miniMat) {
    _miniMat = new THREE.MeshStandardMaterial({
      map: atlas, alphaTest: 0.42, side: THREE.FrontSide,
      roughness: 0.9, metalness: 0.0, vertexColors: true,
    });
    injectGlow(_miniMat);
  }
  return _miniMat;
}

/**
 * 远景小树（签名兼容旧调用：matNeedle, matBranch, rng, needlesPerBranch；opts.theme 选主题）
 * 旧的两个材质参数保留但不再使用：纹理走共享针叶图集，几何自带正反两面（main.js 强制 FrontSide 也安全）
 */
export function makeMiniTree(matNeedle, matBranch, rng, needlesPerBranch = 48, opts = {}) {
  const RR = typeof rng === "function" ? rng : Math.random;
  // 容错：第 4 个参数位置也可能被直接传入主题字符串；第 5 个参数可传 { theme, boards } 或主题字符串
  let o = opts, density = needlesPerBranch;
  if (typeof o === "string") o = { theme: o };
  if (typeof density === "string") { o = { ...(o || {}), theme: density }; density = 48; }
  o = o || {};
  const theme = resolveTheme(o, null);
  const look = LOOK[theme === "festive" ? "festive" : "tree"];
  const atlas = treeAtlas();
  const batch = new MeshBatch();
  const tint = theme === "festive" ? 0.55 : 0.68;      // 剪影加深青黑
  const cDark = [tint * 0.86, tint * 0.94, tint * 0.90];
  const cLite = [tint * 1.16, tint * 1.26, tint * 1.16];

  // 树干
  const trunk = taperedTube(
    new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.015, 0.34, 0)]),
    2, 4, (u) => 0.085 - u * 0.05
  );
  batch.add(trunk, IDENT, [tint, tint * 0.9, tint * 0.8], RECTS[CELL.BARK]);
  trunk.dispose();

  // 暗壳（外表面朝外：main.js 会把小树材质 side 强制成 FrontSide）
  const shellH = 1.72, shellR = 0.56;
  const shell = new THREE.ConeGeometry(shellR, shellH, 8, 1, false);
  putGeo(batch, shell, [tint * 0.72, tint * 0.86, tint * 0.84], 0, 0.34 + shellH / 2, 0, 1, 1, 1, 0, 0, 0, RECTS[CELL.DEEP]);
  shell.dispose();

  // 针板：4-7 张，上小下大，正反两面都烘进几何
  const dens = typeof density === "number" && density > 0 ? density : 48;
  const nBoards = Math.max(4, Math.min(7, Math.round((o.boards) || dens / 12)));
  const GREEN_CELLS = [CELL.GREEN, CELL.GREEN + 1, CELL.GREEN + 2, CELL.GREEN + 3, CELL.GREEN + 4, CELL.GREEN + 5, CELL.BOUGH, CELL.FROST];
  for (let k = 0; k < nBoards; k++) {
    const f = k / Math.max(1, nBoards - 1);            // 0 顶 → 1 底
    const ang = (k / nBoards) * Math.PI * 2 + (RR() - 0.5) * 0.7;   // 四周均匀张开
    const c = Math.cos(ang), s = Math.sin(ang);
    const yBase = 2.02 - f * 1.42;                      // 0.60 → 2.02
    const tilt = 0.30 + f * 0.42;                       // 越往下越展开
    const D = new THREE.Vector3(c * Math.sin(tilt), Math.cos(tilt), s * Math.sin(tilt)).normalize();
    const L = 0.62 + f * 0.52;
    const W = L * (0.72 + RR() * 0.16);
    const S = new THREE.Vector3(-s, 0, c);
    const base = new THREE.Vector3(c * 0.06, yBase, s * 0.06);
    const p0 = base.clone().addScaledVector(S, -W / 2);
    const p1 = base.clone().addScaledVector(S, W / 2);
    const p3 = p0.clone().addScaledVector(D, L);
    const p2 = p1.clone().addScaledVector(D, L);
    let cell = GREEN_CELLS[Math.floor(RR() * GREEN_CELLS.length)];
    if (f < 0.5 && RR() < 0.62) cell = CELL.SNOW + Math.floor(RR() * 4);   // 上层多带雪
    const rect = RECTS[cell];
    const flip = RR() < 0.5;
    batch.quad(p0, p1, p2, p3, rect, cDark, cLite, null, null, null, flip);
    batch.quad(p1, p0, p3, p2, rect, cDark, cLite, null, null, null, flip);
    // 交叉第二片：同一簇针叶绕枝轴立起 90°，任何角度看都是蓬松一簇（不再是单张「翅膀」）
    const S2 = new THREE.Vector3().crossVectors(D, S).normalize();
    const q0 = base.clone().addScaledVector(S2, -W * 0.5);
    const q1 = base.clone().addScaledVector(S2, W * 0.5);
    const q3 = q0.clone().addScaledVector(D, L);
    const q2 = q1.clone().addScaledVector(D, L);
    batch.quad(q0, q1, q2, q3, rect, cDark, cLite, null, null, null, !flip);
    batch.quad(q1, q0, q3, q2, rect, cDark, cLite, null, null, null, !flip);
  }

  // 枝头灯笼光斑 1-2 个（aGlow 自发光：圣诞为暖金小灯，元旦为红灯笼，靠 bloom 起晕）
  const nGlow = 1 + (RR() < 0.6 ? 1 : 0);
  const glowRect = RECTS[CELL.GLOW];
  const glowCol = look.miniGlow;
  for (let k = 0; k < nGlow; k++) {
    // 两个光斑错开 ~100°，任意朝向都至少有一个能看到
    const ang = 0.6 + k * 1.75 + (RR() - 0.5) * 0.9;
    const c = Math.cos(ang), s = Math.sin(ang);
    const gs = 0.19 + RR() * 0.05;
    const center = new THREE.Vector3(c * (0.52 + RR() * 0.1), 1.28 - k * 0.42 + RR() * 0.1, s * (0.52 + RR() * 0.1));
    const S = new THREE.Vector3(-s, 0, c);
    const U = new THREE.Vector3(c * 0.25, 1, s * 0.25).normalize();
    const p0 = center.clone().addScaledVector(S, -gs / 2).addScaledVector(U, -gs / 2);
    const p1 = center.clone().addScaledVector(S, gs / 2).addScaledVector(U, -gs / 2);
    const p3 = p0.clone().addScaledVector(U, gs);
    const p2 = p1.clone().addScaledVector(U, gs);
    const gc = look.miniDot;
    batch.quad(p0, p1, p2, p3, glowRect, gc, gc, null, glowCol, null, false);
    batch.quad(p1, p0, p3, p2, glowRect, gc, gc, null, glowCol, null, false);
  }

  const mesh = new THREE.Mesh(batch.build(), getMiniMaterial(atlas));
  const g = new THREE.Group();
  g.add(mesh);
  return g;
}
