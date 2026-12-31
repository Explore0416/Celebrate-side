// 祝福卡片系统 v3（元旦版）：自绘年味挂件——灯笼牌、福牌、心愿笺（2D 画师 + 3D 造型 + 挂点 + 祝福墙挂牌）
import * as THREE from "three";
import { radiusAtY } from "./tree.js";

export const MAX_SLOTS = 42;

/* ---------- 设计定稿色板：优先读 --ny- CSS 变量，未定义时回退定稿色值 ---------- */
const NY_KEYS = [
  ["night", "night"], ["ink", "ink"], ["horizon", "horizon"],
  ["red", "red"], ["redDeep", "red-deep"], ["gold", "gold"], ["glow", "glow"],
  ["cream", "cream"], ["text", "text"], ["textDim", "text-dim"],
];
const NY_FALLBACK = {
  night: "#2b1119", ink: "#1a0a10", horizon: "#7e2b33",
  red: "#e0432e", redDeep: "#a92720", gold: "#f0bd63", glow: "#ffc987",
  cream: "#fff5df", text: "#fcf0d8", textDim: "#d7b39c",
};
let _nyCache = null, _nyAt = -1e9;
function ny() {
  // 短缓存：同一批绘制只读一次 CSS 变量，主题换色后最多 400ms 自动失效
  const now = (typeof performance !== "undefined" && performance.now) ? performance.now() : Date.now();
  if (_nyCache && now - _nyAt < 400) return _nyCache;
  let cs = null;
  try {
    if (typeof document !== "undefined" && typeof getComputedStyle === "function") {
      cs = getComputedStyle(document.documentElement);
    }
  } catch (e) { cs = null; }
  const out = {};
  for (const [key, css] of NY_KEYS) {
    let v = "";
    if (cs) { try { v = (cs.getPropertyValue("--ny-" + css) || "").trim(); } catch (e) { v = ""; } }
    out[key] = v || NY_FALLBACK[key];
  }
  _nyCache = out; _nyAt = now;
  return out;
}

const FONT = "'ZCOOL KuaiLe','PingFang SC','Microsoft YaHei',sans-serif";
const DEFAULT_TEXT = "新年快乐 万事顺意";
const DEFAULT_NAME = "小星";

/* ---------- 挂件类型 ---------- */
export const ORNAMENTS = ["lantern", "fu", "letter"];       // 设计稿顺序：灯笼牌 / 福牌 / 心愿笺
const LEGACY_ORDER = ["santa", "bell", "card"];             // 旧版三种类型，按位映射到新挂件

/** 把任意（新旧）类型名归一成三种元旦挂件之一，未知返回空串 */
export function normalizeOrn(type) {
  if (type === "lantern" || type === "santa") return "lantern";
  if (type === "fu" || type === "bell") return "fu";
  if (type === "letter" || type === "card") return "letter";
  return "";
}

/** 缺省祝福数据：item 为 null 时画师也能画默认样子 */
function normItem(item) {
  const raw = item && item.text != null ? String(item.text).trim() : "";
  const nick = item && item.nickname != null ? String(item.nickname).trim() : "";
  return {
    text: raw || DEFAULT_TEXT,
    nickname: nick || DEFAULT_NAME,
    hidden: !!(item && item.hidden),
  };
}

/* ---------- 通用画布工具 ---------- */
function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** 圆角多边形（菱形木牌等）：沿各顶点切圆角 */
function roundedPoly(ctx, pts, r) {
  const n = pts.length;
  ctx.beginPath();
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n];
    const v1x = p0[0] - p1[0], v1y = p0[1] - p1[1];
    const v2x = p2[0] - p1[0], v2y = p2[1] - p1[1];
    const l1 = Math.hypot(v1x, v1y) || 1, l2 = Math.hypot(v2x, v2y) || 1;
    const ax = p1[0] + (v1x / l1) * r, ay = p1[1] + (v1y / l1) * r;
    const bx = p1[0] + (v2x / l2) * r, by = p1[1] + (v2y / l2) * r;
    if (i === 0) ctx.moveTo(ax, ay); else ctx.lineTo(ax, ay);
    ctx.quadraticCurveTo(p1[0], p1[1], bx, by);
  }
  ctx.closePath();
}

function drawLockBadge(ctx, x, y, s = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = "#8a6a3a";
  ctx.strokeStyle = "#8a6a3a";
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(0, -6, 7, Math.PI, 0); ctx.stroke();
  roundRect(ctx, -10, -6, 20, 16, 4);
  ctx.fill();
  ctx.restore();
}

/** 米白底卡：圆角米白纸面 + 朱红描边 + 细金内线（在当前坐标系直接绘制） */
function drawCreamCard(ctx, w, h, rx) {
  const C = ny();
  ctx.save();
  roundRect(ctx, 8, 8, w - 16, h - 16, rx);
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, C.cream);
  g.addColorStop(1, "#ffedcd");
  ctx.fillStyle = g;
  ctx.fill();
  ctx.lineWidth = 8;
  ctx.strokeStyle = C.redDeep;
  ctx.stroke();
  roundRect(ctx, 20, 20, w - 40, h - 40, Math.max(4, rx - 10));
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = "rgba(240,189,99,0.6)";
  ctx.stroke();
  ctx.restore();
}

/* ---------- 卡通胖福脸（未上传头像时的默认灯笼肚 / 圆章形象） ---------- */
export function paintFuFace(ctx, cx, cy, R) {
  const C = ny();
  ctx.save();
  ctx.translate(cx, cy);
  const u = R / 100;
  // 双丸子头
  ctx.fillStyle = "#3a2418";
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.arc(s * 50 * u, -72 * u, 25 * u, 0, Math.PI * 2); ctx.fill(); }
  // 脸盘
  ctx.fillStyle = "#ffe3c4";
  ctx.beginPath(); ctx.arc(0, 4 * u, 84 * u, 0, Math.PI * 2); ctx.fill();
  // 刘海
  ctx.fillStyle = "#3a2418";
  ctx.beginPath();
  ctx.moveTo(-82 * u, -16 * u);
  ctx.quadraticCurveTo(-66 * u, -94 * u, 0, -94 * u);
  ctx.quadraticCurveTo(66 * u, -94 * u, 82 * u, -16 * u);
  ctx.quadraticCurveTo(44 * u, -44 * u, 0, -48 * u);
  ctx.quadraticCurveTo(-44 * u, -44 * u, -82 * u, -16 * u);
  ctx.fill();
  // 红头绳
  ctx.fillStyle = C.red;
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.arc(s * 50 * u, -52 * u, 10 * u, 0, Math.PI * 2); ctx.fill(); }
  // 腮红
  ctx.fillStyle = "rgba(240,120,110,0.5)";
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.arc(s * 54 * u, 32 * u, 17 * u, 0, Math.PI * 2); ctx.fill(); }
  // 笑眼
  ctx.strokeStyle = "#3a2418";
  ctx.lineWidth = 8 * u;
  ctx.lineCap = "round";
  for (const s of [-1, 1]) {
    ctx.beginPath(); ctx.arc(s * 34 * u, 6 * u, 17 * u, Math.PI * 1.12, Math.PI * 1.88); ctx.stroke();
  }
  // 眉心红点
  ctx.fillStyle = C.red;
  ctx.beginPath(); ctx.arc(0, -18 * u, 7 * u, 0, Math.PI * 2); ctx.fill();
  // 笑嘴
  ctx.strokeStyle = "#c0382b";
  ctx.lineWidth = 7 * u;
  ctx.beginPath(); ctx.arc(0, 36 * u, 24 * u, Math.PI * 0.18, Math.PI * 0.82); ctx.stroke();
  ctx.restore();
}

/** 灯笼肚贴花：主人头像或胖福脸，暖光从里透出（透明底） */
function paintLanternBelly(ctx, cx, cy, R, item, avatarImg) {
  const C = ny();
  ctx.save();
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.clip();
  const g = ctx.createRadialGradient(cx, cy, R * 0.08, cx, cy, R);
  g.addColorStop(0, "#fff1d0");
  g.addColorStop(0.5, C.glow);
  g.addColorStop(1, C.red);
  ctx.fillStyle = g;
  ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
  if (avatarImg) {
    const s = Math.max((R * 2) / avatarImg.width, (R * 2) / avatarImg.height);
    const dw = avatarImg.width * s, dh = avatarImg.height * s;
    ctx.drawImage(avatarImg, cx - dw / 2, cy - dh / 2, dw, dh);
  } else {
    paintFuFace(ctx, cx, cy + R * 0.05, R * 0.84);
  }
  ctx.restore();
  ctx.save();
  ctx.lineWidth = Math.max(2, R * 0.075);
  ctx.strokeStyle = C.gold;
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
}

/** 灯笼肚贴花（整幅透明底贴片，别名 paintBellDecal 使用） */
export function paintLanternFace(ctx, w, h, item, avatarImg) {
  ctx.clearRect(0, 0, w, h);
  const u = Math.min(w, h) / 512;
  paintLanternBelly(ctx, w / 2, h / 2, 220 * u, item, avatarImg);
}

/** 圆鼓鼓小红灯笼插画：金顶盖 + 铜环、肚贴花、金底盖、金穗轻摆（设计坐标 s=1 约 250 宽） */
function drawLanternArt(ctx, cx, cy, s, item, avatarImg) {
  const C = ny();
  const rx = 126 * s, ry = 100 * s;
  // 暖光晕：只留一小圈柔光，避免把朱砂红洗成橘粉
  const halo = ctx.createRadialGradient(cx, cy, ry * 0.55, cx, cy, rx * 1.42);
  halo.addColorStop(0, "rgba(255,186,104,0.30)");
  halo.addColorStop(0.6, "rgba(255,170,90,0.10)");
  halo.addColorStop(1, "rgba(255,170,90,0)");
  ctx.fillStyle = halo;
  ctx.beginPath(); ctx.arc(cx, cy, rx * 1.42, 0, Math.PI * 2); ctx.fill();

  // 顶部铜环
  ctx.strokeStyle = C.gold;
  ctx.lineWidth = 10 * s;
  ctx.lineCap = "round";
  ctx.beginPath(); ctx.arc(cx, cy - ry - 50 * s, 16 * s, 0, Math.PI * 2); ctx.stroke();

  // 金顶盖
  const capG = ctx.createLinearGradient(0, cy - ry - 34 * s, 0, cy - ry - 4 * s);
  capG.addColorStop(0, "#ffe7ad");
  capG.addColorStop(0.55, C.gold);
  capG.addColorStop(1, "#c8933c");
  ctx.fillStyle = capG;
  roundRect(ctx, cx - 62 * s, cy - ry - 32 * s, 124 * s, 28 * s, 8 * s);
  ctx.fill();

  // 圆鼓鼓灯身（朱砂红 → 深红，压住泛白）
  const bodyG = ctx.createRadialGradient(cx - rx * 0.28, cy - ry * 0.32, rx * 0.08, cx, cy, rx * 1.1);
  bodyG.addColorStop(0, "#ff6a45");
  bodyG.addColorStop(0.42, C.red);
  bodyG.addColorStop(1, "#8f1e18");
  ctx.fillStyle = bodyG;
  ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
  // 灯身竖棱与高光
  ctx.save();
  ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); ctx.clip();
  ctx.strokeStyle = "rgba(96,16,12,0.42)";
  ctx.lineWidth = 6 * s;
  for (const k of [-0.62, 0.62]) {
    ctx.beginPath(); ctx.ellipse(cx, cy, Math.abs(rx * k), ry, 0, 0, Math.PI * 2); ctx.stroke();
  }
  // 底部暗角，增加鼓面体积
  const shade = ctx.createLinearGradient(0, cy, 0, cy + ry);
  shade.addColorStop(0, "rgba(60,8,8,0)");
  shade.addColorStop(1, "rgba(60,8,8,0.38)");
  ctx.fillStyle = shade;
  ctx.fillRect(cx - rx, cy, rx * 2, ry);
  ctx.strokeStyle = "rgba(255,236,200,0.5)";
  ctx.lineWidth = 8 * s;
  ctx.beginPath(); ctx.ellipse(cx, cy, rx * 0.86, ry * 0.86, 0, Math.PI * 1.08, Math.PI * 1.42); ctx.stroke();
  ctx.restore();

  // 灯笼肚贴花（头像 / 胖福脸）
  paintLanternBelly(ctx, cx, cy, 66 * s, item, avatarImg);

  // 金底盖
  ctx.fillStyle = capG;
  roundRect(ctx, cx - 52 * s, cy + ry - 4 * s, 104 * s, 26 * s, 8 * s);
  ctx.fill();

  // 金穗：从底盖垂下的几缕，微微散开
  ctx.strokeStyle = C.gold;
  ctx.lineWidth = 6 * s;
  ctx.lineCap = "round";
  const ty = cy + ry + 18 * s;
  for (let i = -3; i <= 3; i++) {
    ctx.beginPath();
    ctx.moveTo(cx + i * 5 * s, ty);
    ctx.quadraticCurveTo(cx + i * 9 * s, ty + 32 * s, cx + i * 15 * s, ty + 62 * s);
    ctx.stroke();
  }
  ctx.fillStyle = C.gold;
  ctx.beginPath(); ctx.arc(cx, ty + 4 * s, 11 * s, 0, Math.PI * 2); ctx.fill();
}

/** 小梅花钉：五瓣金梅 + 红心 */
function drawPlum(ctx, x, y, r) {
  const C = ny();
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = C.gold;
  for (let i = 0; i < 5; i++) {
    const a = (Math.PI * 2 * i) / 5 - Math.PI / 2;
    ctx.beginPath(); ctx.arc(Math.cos(a) * r * 0.85, Math.sin(a) * r * 0.85, r * 0.62, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = C.redDeep;
  ctx.beginPath(); ctx.arc(0, 0, r * 0.42, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

/** 烫金『福』字：暗红压影 + 金色渐变字面 */
function drawGoldFu(ctx, cx, cy, size) {
  const C = ny();
  ctx.save();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `bold ${size}px ${FONT}`;
  ctx.fillStyle = "rgba(90,18,14,0.6)";
  ctx.fillText("福", cx + 3, cy + 6);
  const g = ctx.createLinearGradient(0, cy - size * 0.55, 0, cy + size * 0.55);
  g.addColorStop(0, "#fff2c4");
  g.addColorStop(0.45, C.gold);
  g.addColorStop(1, "#c08a34");
  ctx.fillStyle = g;
  ctx.fillText("福", cx, cy);
  ctx.restore();
}

/** 短流苏：金珠 + 红绳 + 散开的金穗 */
function drawTassel(ctx, x, y, len, tilt = 0) {
  const C = ny();
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(tilt);
  ctx.fillStyle = C.gold;
  ctx.beginPath(); ctx.arc(0, 5, 7, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = C.redDeep;
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(0, 12); ctx.lineTo(0, 22); ctx.stroke();
  ctx.strokeStyle = C.gold;
  ctx.lineWidth = 5;
  for (const dx of [-7, 0, 7]) {
    ctx.beginPath();
    ctx.moveTo(0, 22);
    ctx.quadraticCurveTo(dx * 0.5, 22 + len * 0.55, dx, 22 + len);
    ctx.stroke();
  }
  ctx.restore();
}

/** 小头像圆章：米白底托 + 金环，里面是上传头像或胖福脸 */
function drawAvatarSeal(ctx, cx, cy, R, avatarImg) {
  const C = ny();
  ctx.save();
  ctx.fillStyle = C.cream;
  ctx.beginPath(); ctx.arc(cx, cy, R + 8, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.clip();
  const g = ctx.createRadialGradient(cx, cy, R * 0.1, cx, cy, R);
  g.addColorStop(0, "#fff1d0");
  g.addColorStop(1, C.glow);
  ctx.fillStyle = g;
  ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
  if (avatarImg) {
    const s = Math.max((R * 2) / avatarImg.width, (R * 2) / avatarImg.height);
    const dw = avatarImg.width * s, dh = avatarImg.height * s;
    ctx.drawImage(avatarImg, cx - dw / 2, cy - dh / 2, dw, dh);
  } else {
    paintFuFace(ctx, cx, cy + R * 0.02, R * 0.82);
  }
  ctx.restore();
  ctx.save();
  ctx.lineWidth = 6;
  ctx.strokeStyle = C.gold;
  ctx.beginPath(); ctx.arc(cx, cy, R + 4, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 4;
  ctx.strokeStyle = C.redDeep;
  ctx.beginPath(); ctx.arc(cx, cy, R - 1, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
}

/** 烟花简笔画：放射短线 + 笔尖小点 */
function drawDoodleFirework(ctx, cx, cy, r, color, rays) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineCap = "round";
  ctx.lineWidth = 4;
  for (let i = 0; i < rays; i++) {
    const a = (Math.PI * 2 * i) / rays + 0.2;
    const r0 = r * 0.34, r1 = r * (i % 2 ? 0.84 : 1);
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
    ctx.lineTo(Math.cos(a) * r1, Math.sin(a) * r1);
    ctx.stroke();
    ctx.beginPath(); ctx.arc(Math.cos(a) * r1, Math.sin(a) * r1, 4.5, 0, Math.PI * 2); ctx.fill();
  }
  ctx.beginPath(); ctx.arc(0, 0, 5, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

/** 红金火漆印：不规则蜡滴外缘 + 印面金圈 + 小福字 */
function drawWaxSeal(ctx, cx, cy, r) {
  const C = ny();
  ctx.save();
  ctx.fillStyle = C.redDeep;
  for (const [dx, dy, rr] of [[0, 0, 1], [-0.72, 0.2, 0.55], [0.66, -0.26, 0.5], [0.3, 0.74, 0.46]]) {
    ctx.beginPath(); ctx.arc(cx + dx * r, cy + dy * r, r * rr, 0, Math.PI * 2); ctx.fill();
  }
  const g = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.35, r * 0.1, cx, cy, r);
  g.addColorStop(0, "#e8553c");
  g.addColorStop(0.6, C.red);
  g.addColorStop(1, C.redDeep);
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2); ctx.fill();
  ctx.lineWidth = 3.5;
  ctx.strokeStyle = C.gold;
  ctx.beginPath(); ctx.arc(cx, cy, r * 0.66, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = C.gold;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `bold ${Math.round(r * 0.78)}px ${FONT}`;
  ctx.fillText("福", cx, cy + 2);
  ctx.strokeStyle = "rgba(255,255,255,0.32)";
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.beginPath(); ctx.arc(cx, cy, r * 0.8, Math.PI * 1.1, Math.PI * 1.45); ctx.stroke();
  ctx.restore();
}

/* ---------- 三种瓦片画师（选择页 120×150 与详情 200×250 共用虚拟坐标） ---------- */

/** 灯笼牌瓦片：米白底卡红边 + 圆鼓鼓小红灯笼（虚拟坐标 512×512，竖向画布居中） */
export function paintLanternTile(ctx, w, h, item, avatarImg) {
  const C = ny();
  const it = normItem(item);
  const u = w / 512;
  const VH = h / u;
  ctx.clearRect(0, 0, w, h);
  ctx.save();
  ctx.scale(u, u);

  drawCreamCard(ctx, 512, VH, 40);

  const cx = 256, cy = VH / 2 + 4;
  // 挂绳：从卡顶垂到铜环
  ctx.strokeStyle = C.red;
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(cx, 30);
  ctx.quadraticCurveTo(cx + 5, (30 + cy - 162) / 2, cx, cy - 162);
  ctx.stroke();

  drawLanternArt(ctx, cx, cy, 1, item, avatarImg);

  if (it.hidden) drawLockBadge(ctx, 72, 76, 2.2);
  ctx.restore();
}

/** 福牌瓦片：米白底卡红边 + 圆角方斗方朱红木牌（与 3D 福牌造型一致；虚拟坐标 512×512，竖向画布居中） */
export function paintFuTile(ctx, w, h, item, avatarImg) {
  const C = ny();
  const it = normItem(item);
  const u = w / 512;
  const VH = h / u;
  ctx.clearRect(0, 0, w, h);
  ctx.save();
  ctx.scale(u, u);

  drawCreamCard(ctx, 512, VH, 40);

  const cx = 256, cy = VH / 2 + 6;
  const S = 218;                       // 斗方边长（与 3D 福牌 FU_SIZE 同形）
  // 顶部红绳 + 金环
  ctx.strokeStyle = C.red;
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(cx, 30); ctx.lineTo(cx, cy - S / 2 - 28); ctx.stroke();
  ctx.strokeStyle = C.gold;
  ctx.lineWidth = 9;
  ctx.beginPath(); ctx.arc(cx, cy - S / 2 - 12, 15, 0, Math.PI * 2); ctx.stroke();

  // 圆角方牌朱红木底
  roundRect(ctx, cx - S / 2, cy - S / 2, S, S, 36);
  const dg = ctx.createLinearGradient(cx - S / 2, cy - S / 2, cx + S / 2, cy + S / 2);
  dg.addColorStop(0, "#ef5a3a");
  dg.addColorStop(0.45, C.red);
  dg.addColorStop(1, C.redDeep);
  ctx.fillStyle = dg;
  ctx.fill();
  // 金描边：外粗内细
  ctx.lineWidth = 10;
  ctx.strokeStyle = C.gold;
  ctx.stroke();
  roundRect(ctx, cx - S / 2 + 18, cy - S / 2 + 18, S - 36, S - 36, 24);
  ctx.lineWidth = 3;
  ctx.strokeStyle = "rgba(255,226,156,0.75)";
  ctx.stroke();

  // 四角小梅花钉
  for (const [mx, my] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    drawPlum(ctx, cx + mx * (S / 2 - 26), cy + my * (S / 2 - 26), 11);
  }
  // 烫金福字
  drawGoldFu(ctx, cx, cy + 2, 140);
  // 牌下两根短流苏
  for (const s of [-1, 1]) drawTassel(ctx, cx + s * 28, cy + S / 2 + 2, 52, s * 0.08);
  // 小头像圆章贴牌角（与 3D 福牌同在下角）
  drawAvatarSeal(ctx, cx + 74, cy + 74, 38, avatarImg);

  if (it.hidden) drawLockBadge(ctx, 72, 76, 2.2);
  ctx.restore();
}

/** 心愿笺瓦片：竖版米白信笺（虚拟坐标 512×640）——红胶带、烟花与福字简笔、祝语前七字、署名、火漆印 */
export function paintLetterTile(ctx, w, h, item, avatarImg) {
  const C = ny();
  const it = normItem(item);
  // 按 512×640 设计，等比缩放并居中（120×150 / 200×250 预览与 3D 贴图共用）
  const s = Math.min(w / 512, h / 640);
  const ox = (w - 512 * s) / 2, oy = (h - 640 * s) / 2;
  ctx.clearRect(0, 0, w, h);
  ctx.save();
  ctx.translate(ox, oy);
  ctx.scale(s, s);

  // 米白纸面 + 朱红描边
  roundRect(ctx, 10, 10, 492, 620, 34);
  const pg = ctx.createLinearGradient(0, 0, 500, 640);
  pg.addColorStop(0, "#fffaf0");
  pg.addColorStop(1, C.cream);
  ctx.fillStyle = pg;
  ctx.fill();
  ctx.lineWidth = 8;
  ctx.strokeStyle = C.redDeep;
  ctx.stroke();
  // 内框金线
  roundRect(ctx, 28, 28, 456, 584, 22);
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = "rgba(240,189,99,0.6)";
  ctx.stroke();
  // 信纸暗格线
  ctx.strokeStyle = "rgba(169,39,32,0.10)";
  ctx.lineWidth = 2;
  for (let y = 220; y <= 470; y += 42) {
    ctx.beginPath(); ctx.moveTo(70, y); ctx.lineTo(442, y); ctx.stroke();
  }

  // 顶部红色胶带
  ctx.save();
  ctx.translate(256, 46);
  ctx.rotate(-0.05);
  ctx.globalAlpha = 0.92;
  ctx.fillStyle = C.red;
  ctx.fillRect(-92, -21, 184, 42);
  ctx.globalAlpha = 1;
  ctx.fillStyle = "rgba(255,255,255,0.28)";
  ctx.fillRect(-92, -9, 184, 6);
  ctx.fillRect(-92, 6, 184, 6);
  ctx.restore();

  // 一两笔烟花简笔画
  drawDoodleFirework(ctx, 150, 150, 44, C.gold, 8);
  drawDoodleFirework(ctx, 372, 140, 30, C.red, 7);
  // 小福字简笔画（菱形小斗方）
  ctx.save();
  ctx.translate(256, 148);
  roundedPoly(ctx, [[0, -42], [42, 0], [0, 42], [-42, 0]], 8);
  ctx.fillStyle = "rgba(224,67,46,0.12)";
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = C.red;
  ctx.stroke();
  ctx.fillStyle = C.red;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `bold 46px ${FONT}`;
  ctx.fillText("福", 0, 3);
  ctx.restore();

  // 上传头像的小圆章（顶部右侧）
  if (avatarImg) {
    ctx.save();
    ctx.beginPath(); ctx.arc(440, 88, 40, 0, Math.PI * 2); ctx.clip();
    const sc = Math.max(80 / avatarImg.width, 80 / avatarImg.height);
    const dw = avatarImg.width * sc, dh = avatarImg.height * sc;
    ctx.drawImage(avatarImg, 440 - dw / 2, 88 - dh / 2, dw, dh);
    ctx.restore();
    ctx.lineWidth = 5;
    ctx.strokeStyle = C.gold;
    ctx.beginPath(); ctx.arc(440, 88, 40, 0, Math.PI * 2); ctx.stroke();
  }

  // 祝语前七个字（48px：七个全角字 + 省略号仍在内框内）
  const full = it.text;
  const brief = full.slice(0, 7) + (full.length > 7 ? "…" : "");
  ctx.fillStyle = "#7a4128";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `bold 48px ${FONT}`;
  ctx.fillText(brief, 256, 330);

  // 署名
  ctx.fillStyle = "#a3613f";
  ctx.font = `36px ${FONT}`;
  ctx.textAlign = "right";
  ctx.fillText(`— ${it.nickname}`, 456, 470);

  // 红金火漆印
  drawWaxSeal(ctx, 112, 548, 46);

  if (it.hidden) drawLockBadge(ctx, 66, 72, 2.2);
  ctx.restore();
}

/* ---------- 挂件版画师：3D 造型贴图 ---------- */

/** 灯笼牌圆面贴图（512×512，铺满圆牌）：朱红底面 + 金色细边 + 大灯笼插画（不再用米白底 + 双圈，避免读成铜钱/靶心） */
export function paintLanternBadge(ctx, w, h, item, avatarImg) {
  const C = ny();
  const it = normItem(item);
  ctx.clearRect(0, 0, w, h);
  ctx.save();
  ctx.scale(w / 512, h / 512);
  const cx = 256, cy = 256;
  // 朱红底面（中心稍亮、边缘压深）
  const bg = ctx.createRadialGradient(cx - 70, cy - 90, 30, cx, cy, 270);
  bg.addColorStop(0, "#91231c");
  bg.addColorStop(0.62, "#6a1713");
  bg.addColorStop(1, "#3f0d0c");
  ctx.fillStyle = bg;
  ctx.beginPath(); ctx.arc(cx, cy, 258, 0, Math.PI * 2); ctx.fill();
  // 贴边暗角
  ctx.save();
  ctx.beginPath(); ctx.arc(cx, cy, 256, 0, Math.PI * 2); ctx.clip();
  const vg = ctx.createRadialGradient(cx, cy, 170, cx, cy, 256);
  vg.addColorStop(0, "rgba(0,0,0,0)");
  vg.addColorStop(1, "rgba(0,0,0,0.36)");
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, 512, 512);
  ctx.restore();
  // 大灯笼：占牌面约 7 成，红灯笼 + 金盖 + 胖福脸清晰可辨
  drawLanternArt(ctx, cx, cy + 10, 1.2, item, avatarImg);
  // 金色细边圈
  ctx.lineWidth = 10;
  ctx.strokeStyle = C.gold;
  ctx.beginPath(); ctx.arc(cx, cy, 246, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 3;
  ctx.strokeStyle = "rgba(255,226,156,0.6)";
  ctx.beginPath(); ctx.arc(cx, cy, 231, 0, Math.PI * 2); ctx.stroke();
  if (it.hidden) drawLockBadge(ctx, 96, 104, 2.2);
  ctx.restore();
}

/** 福牌正面贴图（512×512）：朱红木底 + 金描边 + 四角梅花钉 + 烫金福字 + 头像圆章 */
export function paintFuBadge(ctx, w, h, item, avatarImg) {
  const C = ny();
  const it = normItem(item);
  ctx.clearRect(0, 0, w, h);
  ctx.save();
  ctx.scale(w / 512, h / 512);
  // 朱红木底
  const g = ctx.createLinearGradient(0, 0, 512, 512);
  g.addColorStop(0, "#ef5a3a");
  g.addColorStop(0.45, C.red);
  g.addColorStop(1, C.redDeep);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);
  // 木纹
  ctx.strokeStyle = "rgba(120,24,16,0.16)";
  ctx.lineWidth = 3;
  for (let i = 0; i < 6; i++) {
    const y = 50 + i * 80;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(140, y - 16, 360, y + 18, 512, y - 6);
    ctx.stroke();
  }
  // 金描边：外粗内细
  roundRect(ctx, 20, 20, 472, 472, 56);
  ctx.lineWidth = 11;
  ctx.strokeStyle = C.gold;
  ctx.stroke();
  roundRect(ctx, 42, 42, 428, 428, 40);
  ctx.lineWidth = 3;
  ctx.strokeStyle = "rgba(255,226,156,0.7)";
  ctx.stroke();
  // 四角小梅花钉
  for (const [mx, my] of [[72, 72], [440, 72], [72, 440], [440, 440]]) drawPlum(ctx, mx, my, 16);
  // 烫金福字
  drawGoldFu(ctx, 256, 250, 280);
  // 小头像圆章贴右下角
  drawAvatarSeal(ctx, 408, 408, 56, avatarImg);
  if (it.hidden) drawLockBadge(ctx, 368, 96, 2.2);
  ctx.restore();
}

/** 福牌背面贴图（512×512）：深红底暗纹，低调收尾 */
export function paintFuBack(ctx, w, h) {
  const C = ny();
  ctx.clearRect(0, 0, w, h);
  ctx.save();
  ctx.scale(w / 512, h / 512);
  const g = ctx.createLinearGradient(0, 0, 512, 512);
  g.addColorStop(0, "#8a1f19");
  g.addColorStop(1, "#5f1411");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);
  roundRect(ctx, 22, 22, 468, 468, 54);
  ctx.lineWidth = 6;
  ctx.strokeStyle = "rgba(240,189,99,0.32)";
  ctx.stroke();
  ctx.beginPath(); ctx.arc(256, 256, 168, 0, Math.PI * 2);
  ctx.lineWidth = 3;
  ctx.strokeStyle = "rgba(240,189,99,0.2)";
  ctx.stroke();
  ctx.fillStyle = "rgba(240,189,99,0.18)";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `bold 250px ${FONT}`;
  ctx.fillText("福", 256, 262);
  ctx.restore();
}

/* ---------- 旧导出名兼容别名 ---------- */
// ui.js 等外部调用不用改：按旧三类的选择顺序（santa → bell → card）对位到元旦三种挂件
export const paintSanta = paintLanternTile;        // 旧「圣诞老人」→ 灯笼牌瓦片
export const paintGreet = paintLetterTile;         // 旧「温暖贺卡」→ 心愿笺瓦片
export const paintBellTile = paintFuTile;          // 旧「小红铃铛」→ 福牌瓦片
export const paintSantaBadge = paintLanternBadge;  // 旧圆形头像挂饰 → 灯笼牌圆面贴图
export const paintGreetBadge = paintLetterTile;    // 旧竖版贺卡挂件 → 心愿笺贴图
export const paintBellDecal = paintLanternFace;    // 旧铃铛雪花贴片 → 灯笼肚贴花

/* ---------- 纹理工厂 ---------- */

function makeTex(w, h, painter, item, aniso, avatarImg) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  painter(c.getContext("2d"), w, h, item, avatarImg);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = aniso;
  return { tex: t, canvas: c };
}

function plainMat(color, rough = 0.6) {
  return new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0.05 });
}

// 定稿色（材质不能读 CSS 变量，沿用设计稿色值）
const MAT_RED = 0xe0432e, MAT_RED_DEEP = 0xa92720, MAT_GOLD = 0xf0bd63, MAT_GLOW = 0xffc987;
function goldMat(rough = 0.32) {
  return new THREE.MeshStandardMaterial({ color: MAT_GOLD, metalness: 0.85, roughness: rough });
}
function redMat(rough = 0.55) {
  return new THREE.MeshStandardMaterial({ color: MAT_RED, roughness: rough, metalness: 0.05 });
}

/* ---------- 头像异步加载缓存 ---------- */
const avatarCache = new Map();
export function loadAvatarImage(avatarId) {
  if (!avatarId || !avatarId.startsWith("u_")) return Promise.resolve(null);
  if (avatarCache.has(avatarId)) return avatarCache.get(avatarId);
  const p = fetch("/api/avatar?id=" + encodeURIComponent(avatarId))
    .then((r) => { if (!r.ok) throw new Error("avatar load fail"); return r.blob(); })
    .then((b) => new Promise((res, rej) => {
      const url = URL.createObjectURL(b);
      const img = new Image();
      img.onload = () => res(img);
      img.onerror = rej;
      img.src = url;
    }))
    .catch(() => null);
  avatarCache.set(avatarId, p);
  return p;
}

/* ---------- 圣诞经典挂件（tree 模式）：完整取回旧版画师与造型，命名加 Classic 与元旦版区分 ---------- */

function wrapText(ctx, text, maxW, maxChars) {
  const clean = (text || "").trim();
  if (clean.length <= maxChars) return [clean];
  const lines = [];
  let cur = "";
  for (const ch of clean) {
    if (ctx.measureText(cur + ch).width > maxW || cur.length >= maxChars) {
      lines.push(cur); cur = ch;
      if (lines.length >= 2) break;
    } else cur += ch;
  }
  if (lines.length < 2 && cur) lines.push(cur);
  return lines;
}

/* 卡通圣诞老人头像（纯手绘） */
export function paintSantaAvatar(ctx, cx, cy, R) {
  ctx.save();
  ctx.translate(cx, cy);
  const u = R / 100;

  ctx.fillStyle = "#fdfaf4";
  for (const [dx, dy, r] of [[-52, 58, 34], [0, 72, 40], [52, 58, 34], [-30, 44, 30], [30, 44, 30]]) {
    ctx.beginPath(); ctx.arc(dx * u, dy * u, r * u, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = "#ffe0c2";
  ctx.beginPath(); ctx.arc(0, 8 * u, 62 * u, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#ffffff";
  for (const [dx, dy, r] of [[-44, 62, 30], [-14, 74, 34], [16, 74, 34], [44, 62, 30], [-30, 52, 26], [30, 52, 26], [0, 58, 28]]) {
    ctx.beginPath(); ctx.arc(dx * u, dy * u, r * u, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = "rgba(245,150,140,0.55)";
  ctx.beginPath(); ctx.arc(-40 * u, 26 * u, 13 * u, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(40 * u, 26 * u, 13 * u, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#33261c";
  ctx.beginPath(); ctx.arc(-20 * u, -6 * u, 7 * u, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(20 * u, -6 * u, 7 * u, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.beginPath(); ctx.arc(-18 * u, -9 * u, 2.4 * u, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(22 * u, -9 * u, 2.4 * u, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#f0976c";
  ctx.beginPath(); ctx.arc(0, 16 * u, 12 * u, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.4)";
  ctx.beginPath(); ctx.arc(-3 * u, 12 * u, 4 * u, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#d8453f";
  ctx.beginPath();
  ctx.moveTo(-66 * u, -34 * u);
  ctx.quadraticCurveTo(-58 * u, -96 * u, 6 * u, -98 * u);
  ctx.quadraticCurveTo(62 * u, -96 * u, 78 * u, -30 * u);
  ctx.quadraticCurveTo(40 * u, -52 * u, -66 * u, -34 * u);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.moveTo(-70 * u, -30 * u);
  ctx.quadraticCurveTo(0, -54 * u, 82 * u, -26 * u);
  ctx.quadraticCurveTo(60 * u, -14 * u, 0, -20 * u);
  ctx.quadraticCurveTo(-40 * u, -16 * u, -70 * u, -30 * u);
  ctx.fill();
  ctx.beginPath(); ctx.arc(84 * u, -24 * u, 15 * u, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

/* 卡面画师：竖版 512×640 虚拟坐标（3D 挂件贴图与 UI 瓦片/详情共用） */
export function paintSantaClassic(ctx, w, h, item, avatarImg) {
  ctx.clearRect(0, 0, w, h);
  roundRect(ctx, 6, 6, w - 12, h - 12, 44);
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, "#fff8ea"); g.addColorStop(1, "#ffeed6");
  ctx.fillStyle = g; ctx.fill();
  ctx.lineWidth = 7; ctx.strokeStyle = "#d8453f"; ctx.stroke();

  ctx.save();
  roundRect(ctx, 6, 6, w - 12, 120, 44);
  ctx.clip();
  ctx.fillStyle = "#d8453f";
  ctx.fillRect(6, 6, w - 12, 130);
  ctx.restore();
  ctx.fillStyle = "#d8453f";
  for (let x = 30; x < w - 20; x += 46) {
    ctx.beginPath(); ctx.arc(x, 126, 21, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = "rgba(255,255,255,0.5)";
  for (let x = 30; x < w - 20; x += 46) {
    ctx.beginPath(); ctx.arc(x, 40, 7, 0, Math.PI * 2); ctx.fill();
  }

  const cx = w / 2, cy = h / 2 - 6;
  if (avatarImg) {
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, 132, 0, Math.PI * 2); ctx.clip();
    ctx.drawImage(avatarImg, cx - 132, cy - 132, 264, 264);
    ctx.restore();
    ctx.lineWidth = 8; ctx.strokeStyle = "#e2b556";
    ctx.beginPath(); ctx.arc(cx, cy, 132, 0, Math.PI * 2); ctx.stroke();
  } else {
    paintSantaAvatar(ctx, cx, cy, 122);
  }

  ctx.fillStyle = "#7a4a32";
  ctx.textAlign = "center";
  ctx.font = "bold 42px 'ZCOOL KuaiLe','PingFang SC','Microsoft YaHei',sans-serif";
  const lines = wrapText(ctx, item.text, w - 100, 9);
  lines.forEach((ln, i) => ctx.fillText(ln, w / 2, h - 138 + i * 54));

  ctx.fillStyle = "#b0794f";
  ctx.font = "30px 'ZCOOL KuaiLe','PingFang SC',sans-serif";
  ctx.textAlign = "right";
  ctx.fillText(`— ${item.nickname}`, w - 40, h - 36);

  if (item.hidden) drawLockBadge(ctx, w - 46, 52);
}

export function paintGreetClassic(ctx, w, h, item, avatarImg) {
  ctx.clearRect(0, 0, w, h);
  roundRect(ctx, 5, 5, w - 10, h - 10, 40);
  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, "#fffdf6"); g.addColorStop(1, "#fff0e2");
  ctx.fillStyle = g; ctx.fill();

  ctx.setLineDash([12, 9]);
  ctx.lineWidth = 5; ctx.strokeStyle = "#d9a86c";
  roundRect(ctx, 20, 20, w - 40, h - 40, 26);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.save();
  ctx.translate(w / 2, 28);
  ctx.rotate(-0.06);
  ctx.fillStyle = "rgba(255,178,200,0.85)";
  ctx.fillRect(-80, -22, 160, 44);
  ctx.fillStyle = "rgba(255,255,255,0.5)";
  ctx.fillRect(-80, -8, 160, 6);
  ctx.fillRect(-80, 8, 160, 6);
  ctx.restore();

  // 卡通小圣诞树（自绘）
  const cx = w / 2, cy = h / 2 - 26;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = "#8a5a34";
  ctx.fillRect(-14, 62, 28, 26);
  const greens = ["#2e7d3e", "#37904b", "#41a458"];
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = greens[i];
    const yTop = -70 + i * 34, halfW = 34 + i * 26, yBot = yTop + 52;
    ctx.beginPath();
    ctx.moveTo(0, yTop);
    ctx.lineTo(halfW, yBot);
    for (let x = halfW; x >= -halfW; x -= 18) {
      ctx.quadraticCurveTo(x - 9, yBot + 10, x - 18, yBot);
    }
    ctx.closePath();
    ctx.fill();
  }
  const dots = [["#e85a5a", -26, -18], ["#f2c14e", 24, 4], ["#6aa9e8", -16, 26], ["#e88aab", 30, 40], ["#f2f2f0", -34, 34]];
  dots.forEach(([c, dx, dy]) => {
    ctx.fillStyle = c;
    ctx.beginPath(); ctx.arc(dx, dy, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.5)";
    ctx.beginPath(); ctx.arc(dx - 2.5, dy - 2.5, 3, 0, Math.PI * 2); ctx.fill();
  });
  ctx.fillStyle = "#f2c14e";
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? 16 : 7;
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    const x = Math.cos(a) * r, y = Math.sin(a) * r - 84;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = "rgba(210,225,255,0.9)";
  for (const [dx, dy, r] of [[-90, -60, 6], [88, -40, 5], [-80, 20, 5], [92, 30, 6], [0, -110, 5]]) {
    ctx.beginPath(); ctx.arc(dx, dy, r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();

  if (avatarImg) {
    ctx.save();
    ctx.beginPath(); ctx.arc(w - 92, 108, 46, 0, Math.PI * 2); ctx.clip();
    ctx.drawImage(avatarImg, w - 138, 62, 92, 92);
    ctx.restore();
    ctx.lineWidth = 6; ctx.strokeStyle = "#e2b556";
    ctx.beginPath(); ctx.arc(w - 92, 108, 46, 0, Math.PI * 2); ctx.stroke();
  }

  ctx.fillStyle = "#6b4632";
  ctx.textAlign = "center";
  ctx.font = "bold 42px 'ZCOOL KuaiLe','PingFang SC','Microsoft YaHei',sans-serif";
  const lines = wrapText(ctx, item.text, w - 110, 9);
  lines.forEach((ln, i) => ctx.fillText(ln, w / 2, h - 132 + i * 54));

  ctx.fillStyle = "#b0794f";
  ctx.font = "30px 'ZCOOL KuaiLe','PingFang SC',sans-serif";
  ctx.textAlign = "right";
  ctx.fillText(`— ${item.nickname}`, w - 38, h - 34);

  if (item.hidden) drawLockBadge(ctx, w - 44, 54);
}

/* 挂件版画师：贴树挂饰面（头像即挂件，文字进弹窗） */
export function paintSantaBadgeClassic(ctx, w, h, item, avatarImg) {
  ctx.clearRect(0, 0, w, h);
  const cx = w / 2, cy = h / 2 + 6;
  const R = Math.min(w, h) / 2 - 26;

  // 顶部小挂环
  ctx.strokeStyle = "#e2b556"; ctx.lineWidth = 10;
  ctx.beginPath(); ctx.arc(cx, cy - R - 4, 20, 0, Math.PI * 2); ctx.stroke();

  // 头像铺满圆面（用户上传 > 卡通圣诞老人）
  ctx.save();
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.clip();
  if (avatarImg) {
    const s = Math.max((R * 2) / avatarImg.width, (R * 2) / avatarImg.height);
    const dw = avatarImg.width * s, dh = avatarImg.height * s;
    ctx.drawImage(avatarImg, cx - dw / 2, cy - dh / 2, dw, dh);
  } else {
    paintSantaAvatar(ctx, cx, cy - 6, R * 1.04);
  }
  // 底部弧形白胡子雪意
  ctx.fillStyle = "rgba(255,255,255,0.16)";
  ctx.beginPath(); ctx.arc(cx, cy + R * 0.62, R * 0.9, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  // 描边（红+金双圈）
  ctx.lineWidth = 14; ctx.strokeStyle = "#d8453f";
  ctx.beginPath(); ctx.arc(cx, cy, R + 7, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 5; ctx.strokeStyle = "#e2b556";
  ctx.beginPath(); ctx.arc(cx, cy, R + 18, 0, Math.PI * 2); ctx.stroke();

  // 几颗小雪点
  ctx.fillStyle = "rgba(255,255,255,0.85)";
  for (const [dx, dy, r] of [[-R * 0.8, -R * 0.95, 8], [R * 0.72, -R * 1.05, 6], [R * 0.95, R * 0.55, 6], [-R * 0.98, R * 0.5, 5]]) {
    ctx.beginPath(); ctx.arc(cx + dx, cy + dy, r, 0, Math.PI * 2); ctx.fill();
  }

  if (item && item.hidden) drawLockBadge(ctx, cx + R * 0.72, cy - R * 0.72);
}

export function paintGreetBadgeClassic(ctx, w, h, item, avatarImg) {
  ctx.clearRect(0, 0, w, h);
  roundRect(ctx, 5, 5, w - 10, h - 10, 40);
  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, "#fffdf6"); g.addColorStop(1, "#fff0e2");
  ctx.fillStyle = g; ctx.fill();
  ctx.setLineDash([10, 8]);
  ctx.lineWidth = 5; ctx.strokeStyle = "#d9a86c";
  roundRect(ctx, 18, 18, w - 36, h - 36, 26);
  ctx.stroke();
  ctx.setLineDash([]);

  // 顶部小头像圆框（如有）
  if (avatarImg) {
    ctx.save();
    ctx.beginPath(); ctx.arc(w - 86, 92, 44, 0, Math.PI * 2); ctx.clip();
    ctx.drawImage(avatarImg, w - 130, 48, 88, 88);
    ctx.restore();
    ctx.lineWidth = 6; ctx.strokeStyle = "#e2b556";
    ctx.beginPath(); ctx.arc(w - 86, 92, 44, 0, Math.PI * 2); ctx.stroke();
  }

  // 小圣诞树（缩小居中）
  const cx = w / 2, cy = h / 2 - 10;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = "#8a5a34";
  ctx.fillRect(-12, 52, 24, 22);
  const greens = ["#2e7d3e", "#37904b", "#41a458"];
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = greens[i];
    const yTop = -62 + i * 30, halfW = 30 + i * 23, yBot = yTop + 46;
    ctx.beginPath();
    ctx.moveTo(0, yTop);
    ctx.lineTo(halfW, yBot);
    for (let x = halfW; x >= -halfW; x -= 16) {
      ctx.quadraticCurveTo(x - 8, yBot + 9, x - 16, yBot);
    }
    ctx.closePath();
    ctx.fill();
  }
  const dots = [["#e85a5a", -22, -14], ["#f2c14e", 20, 6], ["#6aa9e8", -14, 24], ["#e88aab", 26, 36]];
  dots.forEach(([c, dx, dy]) => {
    ctx.fillStyle = c;
    ctx.beginPath(); ctx.arc(dx, dy, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.5)";
    ctx.beginPath(); ctx.arc(dx - 2, dy - 2, 2.5, 0, Math.PI * 2); ctx.fill();
  });
  ctx.fillStyle = "#f2c14e";
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? 14 : 6;
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    const x = Math.cos(a) * r, y = Math.sin(a) * r - 74;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.closePath(); ctx.fill();
  ctx.restore();

  // 一行小字（祝福前几个字）+ 署名
  ctx.fillStyle = "#6b4632";
  ctx.textAlign = "center";
  ctx.font = "36px 'ZCOOL KuaiLe','PingFang SC','Microsoft YaHei',sans-serif";
  const brief = (item.text || "").slice(0, 7);
  ctx.fillText(brief + ((item.text || "").length > 7 ? "…" : ""), w / 2, h - 84);
  ctx.fillStyle = "#b0794f";
  ctx.font = "28px 'ZCOOL KuaiLe','PingFang SC',sans-serif";
  ctx.fillText(item.nickname, w / 2, h - 40);

  if (item && item.hidden) drawLockBadge(ctx, w - 44, 52);
}

/* 球形铃铛 UI 预览（任意 w/h 自适配） */
export function paintBellTileClassic(ctx, w, h, item) {
  ctx.clearRect(0, 0, w, h);
  const cx = w / 2, cy = h / 2 - 2, R = Math.min(w, h) * 0.32;

  ctx.strokeStyle = "#c98a4b"; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(cx, cy - R - 44); ctx.lineTo(cx, cy - R - 12); ctx.stroke();
  ctx.fillStyle = "#e2b556";
  roundRect(ctx, cx - 16, cy - R - 18, 32, 22, 6); ctx.fill();
  ctx.strokeStyle = "#e2b556"; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(cx, cy - R - 26, 11, 0, Math.PI * 2); ctx.stroke();

  const g = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.1, cx, cy, R);
  g.addColorStop(0, "#f26358");
  g.addColorStop(0.55, "#d0362f");
  g.addColorStop(1, "#a52620");
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();

  ctx.strokeStyle = "rgba(120,20,16,0.85)"; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(cx, cy, R * 0.92, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();

  ctx.fillStyle = "#e2b556";
  ctx.beginPath(); ctx.arc(cx, cy + R * 0.9, R * 0.16, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#8a6a2a";
  ctx.beginPath(); ctx.arc(cx, cy + R * 1.08, R * 0.1, 0, Math.PI * 2); ctx.fill();

  ctx.strokeStyle = "rgba(255,255,255,0.95)";
  ctx.lineWidth = 5; ctx.lineCap = "round";
  const sx = cx, sy = cy - R * 0.38, sr = R * 0.32;
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i;
    ctx.beginPath(); ctx.moveTo(sx, sy);
    ctx.lineTo(sx + Math.cos(a) * sr, sy + Math.sin(a) * sr); ctx.stroke();
    const bx = sx + Math.cos(a) * sr * 0.6, by = sy + Math.sin(a) * sr * 0.6;
    for (const da of [-0.55, 0.55]) {
      ctx.beginPath(); ctx.moveTo(bx, by);
      ctx.lineTo(bx + Math.cos(a + da) * sr * 0.26, by + Math.sin(a + da) * sr * 0.26); ctx.stroke();
    }
  }

  if (item && item.hidden) drawLockBadge(ctx, w - 40, 48);
}

/* 球形铃铛 3D 正面雪花贴片 */
export function paintBellDecalClassic(ctx, w, h, item) {
  ctx.clearRect(0, 0, w, h);
  const cx = w / 2, cy = h / 2 - 10, R = w * 0.30;
  ctx.strokeStyle = "rgba(255,255,255,0.95)";
  ctx.lineWidth = w * 0.035;
  ctx.lineCap = "round";
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R);
    ctx.stroke();
    const bx = cx + Math.cos(a) * R * 0.62, by = cy + Math.sin(a) * R * 0.62;
    for (const da of [-0.5, 0.5]) {
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.lineTo(bx + Math.cos(a + da) * R * 0.24, by + Math.sin(a + da) * R * 0.24);
      ctx.stroke();
    }
  }
  ctx.beginPath(); ctx.arc(cx, cy, w * 0.05, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(255,255,255,0.95)"; ctx.fill();
}

/* 圣诞经典挂件 3D 造型：球形铃铛 / 圆形圣诞老人头像牌 / 竖版贺卡（与元旦版同一挂绳/挂点体系） */
function buildClassicMesh(type, item, aniso, avatarImg) {
  const grp = new THREE.Group();
  let hitMesh;
  let repaint = null;

  if (type === "bell") {
    // 球形铃铛（jingle bell）
    const bellGeo = new THREE.SphereGeometry(BELL_R, 26, 20);
    const bellMat = new THREE.MeshPhysicalMaterial({
      color: 0xd0362f, metalness: 0.12, roughness: 0.14,
      clearcoat: 1, clearcoatRoughness: 0.08,
      emissive: 0x4a1210, emissiveIntensity: 0.25,
    });
    const ball = new THREE.Mesh(bellGeo, bellMat);
    const seam = new THREE.Mesh(
      new THREE.TorusGeometry(BELL_R * 0.985, BELL_R * 0.035, 8, 30),
      new THREE.MeshStandardMaterial({ color: 0x8e1d18, roughness: 0.4 })
    );
    seam.rotation.x = Math.PI / 2 - 0.35;
    const cap = new THREE.Mesh(
      new THREE.CylinderGeometry(BELL_R * 0.34, BELL_R * 0.4, BELL_R * 0.42, 12),
      new THREE.MeshStandardMaterial({ color: 0xe2b556, metalness: 0.9, roughness: 0.25 })
    );
    cap.position.y = BELL_R * 0.96;
    const loop = new THREE.Mesh(
      new THREE.TorusGeometry(BELL_R * 0.16, BELL_R * 0.045, 8, 16),
      new THREE.MeshStandardMaterial({ color: 0xe2b556, metalness: 0.9, roughness: 0.25 })
    );
    loop.position.y = BELL_R * 1.24;
    const hole = new THREE.Mesh(
      new THREE.CylinderGeometry(BELL_R * 0.14, BELL_R * 0.14, BELL_R * 0.12, 10),
      new THREE.MeshStandardMaterial({ color: 0xe2b556, metalness: 0.85, roughness: 0.3 })
    );
    hole.position.y = -BELL_R * 0.94;
    const decal = new THREE.Mesh(
      new THREE.PlaneGeometry(0.11, 0.11),
      new THREE.MeshBasicMaterial({ map: makeTex(256, 256, paintBellDecalClassic, item, aniso).tex, transparent: true })
    );
    decal.position.set(0, BELL_R * 0.28, BELL_R * 0.94);
    decal.rotation.x = -0.28;
    grp.add(ball, seam, cap, loop, hole, decal);
    hitMesh = ball;
  } else if (type === "santa") {
    // 圆形圣诞老人头像挂饰（贴树）
    const { tex, canvas } = makeTex(512, 512, paintSantaBadgeClassic, item, aniso, avatarImg);
    const front = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.72, metalness: 0.0 });
    const back = plainMat(0xf7ecd7);
    const disc = new THREE.Mesh(new THREE.CircleGeometry(SANTA_R, 40), front);
    const discBack = new THREE.Mesh(new THREE.CircleGeometry(SANTA_R, 40), back);
    discBack.rotation.y = Math.PI;
    discBack.position.z = -0.011;
    const edge = new THREE.Mesh(
      new THREE.TorusGeometry(SANTA_R, 0.016, 10, 44),
      new THREE.MeshStandardMaterial({ color: 0xd8453f, roughness: 0.4 })
    );
    const knot = new THREE.Mesh(
      new THREE.SphereGeometry(0.045, 12, 10),
      new THREE.MeshStandardMaterial({ color: 0xd8453f, roughness: 0.35 })
    );
    knot.position.y = SANTA_R + 0.028;
    grp.add(disc, discBack, edge, knot);
    hitMesh = disc;
    repaint = (img) => {
      paintSantaBadgeClassic(canvas.getContext("2d"), 512, 512, item, img);
      tex.needsUpdate = true;
    };
  } else {
    // 竖版贺卡（挂件版）
    const { tex, canvas } = makeTex(512, 640, paintGreetBadgeClassic, item, aniso, avatarImg);
    const front = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.75, metalness: 0.0 });
    const edge = plainMat(0xe8d9bd);
    const back = plainMat(0xf7ecd7);
    const geo = new THREE.BoxGeometry(CARD_W, CARD_H, 0.02);
    const mesh = new THREE.Mesh(geo, [edge, edge, edge, edge, front, back]);
    grp.add(mesh);
    hitMesh = mesh;
    repaint = (img) => {
      paintGreetBadgeClassic(canvas.getContext("2d"), 512, 640, item, img);
      tex.needsUpdate = true;
    };
  }

  hitMesh.userData.isCard = true;
  return { grp, hitMesh, repaint };
}

/* ---------- 3D 挂件构建 ---------- */

const LANTERN_R = 0.165;                    // 灯笼牌圆面半径
const FU_SIZE = 0.23, FU_ROUND = 0.045;     // 福牌圆角方牌边长 / 圆角
const LETTER_W = 0.24, LETTER_H = 0.30;     // 心愿笺纸面（4:5，同 512×640 贴图）
const SANTA_R = 0.19, BELL_R = 0.12, CARD_W = 0.3, CARD_H = 0.4;   // 圣诞经典挂件尺寸（沿用旧版）
// 牌心到挂点（挂绳顶端）的距离：绳顶正好落在 pivot 原点，不悬空
const DROP_H = { lantern: 0.32, fu: 0.26, letter: 0.30, santa: 0.14, bell: 0.11, card: 0.18 };
const WALL_CARD_SCALE = 1.4;                // 祝福墙上的木牌放大倍数（墙离默认机位较远，放大后祝语/署名可辨）

/** 圆角矩形 THREE.Shape（以原点为中心） */
function roundedRectShape(w, h, r) {
  const s = new THREE.Shape();
  const x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false);
  s.lineTo(x + w, y + h - r);
  s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false);
  s.lineTo(x + r, y + h);
  s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(x, y + r);
  s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false);
  return s;
}

/** 把 Shape 做成正面贴图面片：UV 归一到 0..1（ShapeGeometry 默认 UV 是形状坐标） */
function faceGeoFromShape(shape, w, h) {
  const g = new THREE.ShapeGeometry(shape, 8);
  const pos = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(i, pos.getX(i) / w + 0.5, pos.getY(i) / h + 0.5);
  }
  uv.needsUpdate = true;
  return g;
}

/** 细红绳：从 (0, y0, z0) 垂到挂点 (0, y1, 0)，略微弯一点更自然 */
function makeRope(y0, y1, z0 = 0, radius = 0.0055) {
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, y0, z0),
    new THREE.Vector3(0.006, (y0 + y1) / 2, z0 * 0.5),
    new THREE.Vector3(0, y1, 0),
  ]);
  return new THREE.Mesh(new THREE.TubeGeometry(curve, 6, radius, 6, false), redMat());
}

export function buildCardMesh(type, item, aniso, avatarImg) {
  // 圣诞树模式（santa/bell/card）走经典圣诞挂件；元旦三挂件走下面的新造型
  if (type === "santa" || type === "bell" || type === "card") {
    return buildClassicMesh(type, item, aniso, avatarImg);
  }
  const orn = normalizeOrn(type) || "lantern";
  const grp = new THREE.Group();
  let hitMesh;
  let repaint = null;

  if (orn === "lantern") {
    // 灯笼牌：圆牌 + 灯笼插画（暖光透出）+ 金环红绳
    const { tex, canvas } = makeTex(512, 512, paintLanternBadge, item, aniso, avatarImg);
    const frontMat = new THREE.MeshStandardMaterial({
      map: tex, roughness: 0.55, metalness: 0.0,
      emissive: new THREE.Color(MAT_GLOW), emissiveMap: tex, emissiveIntensity: 0.3,
    });
    const face = new THREE.Mesh(new THREE.CircleGeometry(LANTERN_R, 44), frontMat);
    const back = new THREE.Mesh(
      new THREE.CircleGeometry(LANTERN_R, 44),
      new THREE.MeshStandardMaterial({ color: 0x8e1d18, roughness: 0.6, metalness: 0.1 })
    );
    back.rotation.y = Math.PI;
    back.position.z = -0.012;
    // 金包边：压住正反两面之间的缝
    const rim = new THREE.Mesh(new THREE.TorusGeometry(LANTERN_R, 0.016, 10, 48), goldMat(0.3));
    rim.position.z = -0.004;
    // 顶部铜环
    const loop = new THREE.Mesh(new THREE.TorusGeometry(0.02, 0.006, 8, 18), goldMat(0.3));
    loop.position.set(0, LANTERN_R + 0.032, -0.004);
    // 红绳 + 绳结扣，绳顶正好到挂点
    const rope = makeRope(LANTERN_R + 0.045, DROP_H.lantern, -0.004);
    const knot = new THREE.Mesh(new THREE.TorusGeometry(0.015, 0.0045, 6, 12), redMat());
    knot.position.set(0, DROP_H.lantern - 0.028, 0.002);
    knot.scale.set(1, 1.25, 0.7);
    grp.add(face, back, rim, loop, rope, knot);
    hitMesh = face;
    repaint = (img) => {
      paintLanternBadge(canvas.getContext("2d"), 512, 512, item, img);
      tex.needsUpdate = true;
    };
  } else if (orn === "fu") {
    // 福牌：圆角方牌（红木薄片）+ 正面烫金福字 + 背面暗纹 + 金环红绳中国结 + 两缕流苏
    const { tex: frontTex, canvas: frontCv } = makeTex(512, 512, paintFuBadge, item, aniso, avatarImg);
    const backTex = makeTex(512, 512, paintFuBack, null, aniso, null).tex;
    const bodyShape = roundedRectShape(FU_SIZE, FU_SIZE, FU_ROUND);
    const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, {
      depth: 0.016, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.004, bevelSegments: 2, curveSegments: 6,
    });
    bodyGeo.translate(0, 0, -0.008);   // 居中：z 约 -0.012 ~ +0.012
    const body = new THREE.Mesh(bodyGeo, new THREE.MeshStandardMaterial({ color: MAT_RED_DEEP, roughness: 0.62, metalness: 0.12 }));
    // 正 / 背面贴图面片
    const faceSize = FU_SIZE - 0.006;
    const faceGeo = faceGeoFromShape(roundedRectShape(faceSize, faceSize, FU_ROUND - 0.003), faceSize, faceSize);
    const front = new THREE.Mesh(faceGeo, new THREE.MeshStandardMaterial({
      map: frontTex, roughness: 0.5, metalness: 0.15,
      emissive: new THREE.Color(0xffb060), emissiveMap: frontTex, emissiveIntensity: 0.22,
    }));
    front.position.z = 0.0125;
    const back = new THREE.Mesh(faceGeo, new THREE.MeshStandardMaterial({ map: backTex, roughness: 0.7, metalness: 0.1 }));
    back.rotation.y = Math.PI;
    back.position.z = -0.0125;
    // 牌顶金环（扣在牌顶边沿）
    const loop = new THREE.Mesh(new THREE.TorusGeometry(0.02, 0.006, 8, 18), goldMat(0.3));
    loop.position.set(0, FU_SIZE / 2 + 0.024, 0);
    // 红绳 + 小中国结（菱形结环 + 金珠）
    const rope = makeRope(FU_SIZE / 2 + 0.04, DROP_H.fu);
    const knotRing = new THREE.Mesh(new THREE.TorusGeometry(0.018, 0.0045, 6, 4), redMat());
    knotRing.position.set(0, 0.205, 0.004);
    knotRing.rotation.z = Math.PI / 4;
    knotRing.scale.set(1, 1.15, 0.6);
    const knotBead = new THREE.Mesh(new THREE.SphereGeometry(0.0075, 8, 8), goldMat(0.35));
    knotBead.position.set(0, 0.205, 0.007);
    // 牌底两缕短流苏
    const tassels = [];
    for (const s of [-1, 1]) {
      const bead = new THREE.Mesh(new THREE.SphereGeometry(0.009, 8, 8), redMat());
      bead.position.set(s * 0.04, -FU_SIZE / 2 - 0.008, 0);
      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.0035, 0.0035, 0.028, 6), redMat());
      cord.position.set(s * 0.04, -FU_SIZE / 2 - 0.024, 0);
      const tuft = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.015, 0.062, 8), goldMat(0.4));
      tuft.position.set(s * 0.04, -FU_SIZE / 2 - 0.069, 0);
      tassels.push(bead, cord, tuft);
    }
    grp.add(body, front, back, loop, rope, knotRing, knotBead, ...tassels);
    hitMesh = front;
    repaint = (img) => {
      paintFuBadge(frontCv.getContext("2d"), 512, 512, item, img);
      frontTex.needsUpdate = true;
    };
  } else {
    // 心愿笺：卷轴竖笺（上下红木轴 + 金轴头）+ 红绳绳结 + 底部小铜铃
    const { tex, canvas } = makeTex(512, 640, paintLetterTile, item, aniso, avatarImg);
    const frontMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.78, metalness: 0.0 });
    const paperEdge = plainMat(0xe6d2ae, 0.85);
    const paperBack = plainMat(0xf3e2c2, 0.85);
    const paper = new THREE.Mesh(
      new THREE.BoxGeometry(LETTER_W, LETTER_H, 0.012),
      [paperEdge, paperEdge, paperEdge, paperEdge, frontMat, paperBack]
    );
    // 上下卷轴 + 金轴头
    const topY = LETTER_H / 2 + 0.008;
    const rollerMat = new THREE.MeshStandardMaterial({ color: MAT_RED_DEEP, roughness: 0.5, metalness: 0.1 });
    const knobMat = goldMat(0.3);
    const rollerGeo = new THREE.CylinderGeometry(0.016, 0.016, LETTER_W + 0.05, 14);
    const knobGeo = new THREE.SphereGeometry(0.019, 10, 8);
    for (const sy of [-1, 1]) {
      const roller = new THREE.Mesh(rollerGeo, rollerMat);
      roller.rotation.z = Math.PI / 2;
      roller.position.set(0, sy * topY, 0);
      grp.add(roller);
      for (const sx of [-1, 1]) {
        const knob = new THREE.Mesh(knobGeo, knobMat);
        knob.position.set(sx * (LETTER_W / 2 + 0.025), sy * topY, 0);
        grp.add(knob);
      }
    }
    // 绳结：红绳绕在顶轴上再垂到挂点
    const tie = new THREE.Mesh(new THREE.TorusGeometry(0.023, 0.005, 6, 16), redMat());
    tie.rotation.y = Math.PI / 2;
    tie.position.set(0, topY, 0);
    const rope = makeRope(topY + 0.026, DROP_H.letter);
    // 底部小铜铃：环 + 铃身 + 铃舌，扣在底轴下沿
    const bellMat = new THREE.MeshStandardMaterial({ color: 0xd8a64a, metalness: 0.8, roughness: 0.32 });
    const bLoop = new THREE.Mesh(new THREE.TorusGeometry(0.007, 0.0028, 6, 12), bellMat);
    bLoop.position.set(0, -topY - 0.014, 0);
    const bBody = new THREE.Mesh(new THREE.SphereGeometry(0.019, 12, 10), bellMat);
    bBody.position.set(0, -0.199, 0);
    const bClap = new THREE.Mesh(new THREE.SphereGeometry(0.006, 8, 6), bellMat);
    bClap.position.set(0, -0.221, 0);
    grp.add(paper, tie, rope, bLoop, bBody, bClap);
    hitMesh = paper;
    repaint = (img) => {
      paintLetterTile(canvas.getContext("2d"), 512, 640, item, img);
      tex.needsUpdate = true;
    };
  }

  hitMesh.userData.isCard = true;
  return { grp, hitMesh, repaint };
}

/* ---------- 挂点 ---------- */

// 默认机位在挂点极坐标里的方位（x=cos(ang)·r, z=sin(ang)·r；桌面默认机位 (6.1,3.86,8.38)）
const CAM_AZ = Math.atan2(8.38, 6.1);
const FRONT_SLOTS = 12;          // 最先挂上的 12 枚落在朝向默认机位的正面弧内，保证默认首屏可见
const FRONT_HALF = 0.95;         // 正面弧半张角（rad，约 ±54°）
// 正面弧挂点高度（自内向外交错排布，相邻挂点错开高度，避免扎堆重叠）
const FRONT_Y = [2.45, 1.45, 3.05, 2.05, 1.15, 2.75, 1.75, 3.25, 2.25, 1.35, 2.9, 1.9];

function makeSlots(rng) {
  const slots = [];
  const pushSlot = (ang, y) => {
    // 挂件背面嵌进针叶层，正面朝外露出（贴树装饰）
    const r = radiusAtY(y) * 1.19 + 0.22 + rng() * 0.04;
    slots.push({
      x: Math.cos(ang) * r,
      y,
      z: Math.sin(ang) * r,
      ang,
      phase: rng() * Math.PI * 2,
      speed: 0.9 + rng() * 0.7,
      amp: 0.05 + rng() * 0.04,
    });
  };
  // 1) 正面弧：从默认机位方位向两侧由内向外排开，最新（最先挂上）的祝福优先占这里
  for (let i = 0; i < FRONT_SLOTS; i++) {
    const side = i % 2 ? 1 : -1;                       // 左、右交替向外
    const ang = CAM_AZ + side * (0.18 + 0.155 * Math.floor(i / 2)) + (rng() - 0.5) * 0.06;
    pushSlot(ang, FRONT_Y[i]);
  }
  // 2) 其余挂点：绕树后半圈均布（挂满后继续往两侧/背面延伸），高度按黄金分割错落
  const rest = MAX_SLOTS - FRONT_SLOTS;
  const gap = FRONT_HALF + 0.1;
  for (let j = 0; j < rest; j++) {
    const k = (j + 0.5) / rest;
    const ang = CAM_AZ + gap + k * (Math.PI * 2 - 2 * gap) + (rng() - 0.5) * 0.08;
    const frac = ((j * 0.61803) % 1);
    pushSlot(ang, 1.0 + frac * 2.35);
  }
  return slots;
}

/**
 * 读取祝福墙挂点（window.__NY_WALL_SPOTS）：
 * 接受 [{x,y,z, ry?}] 或 [[x,y,z]]，逐项校验并钳制到场景可信范围；不合法 / 不存在时返回 []。
 */
function readWallSpots() {
  let raw = null;
  try { raw = typeof window !== "undefined" ? window.__NY_WALL_SPOTS : null; } catch (e) { raw = null; }
  if (!Array.isArray(raw)) return [];
  const out = [];
  for (const s of raw) {
    if (!s) continue;
    let x, y, z, ry;
    if (Array.isArray(s)) { x = s[0]; y = s[1]; z = s[2]; ry = s[3]; }
    else if (typeof s === "object") { x = s.x; y = s.y; z = s.z; ry = s.ry != null ? s.ry : (s.ang != null ? s.ang : s.rotY); }
    else continue;
    x = Number(x); y = Number(y); z = Number(z);
    if (!isFinite(x) || !isFinite(y) || !isFinite(z)) continue;
    // 边界保护：挂点限定在场景可信范围内，越界钳制
    x = THREE.MathUtils.clamp(x, -20, 20);
    y = THREE.MathUtils.clamp(y, 0.25, 12);
    z = THREE.MathUtils.clamp(z, -20, 20);
    const ryNum = ry == null ? NaN : Number(ry);
    out.push({ x, y, z, ry: isFinite(ryNum) ? ryNum : null });
  }
  return out;
}

/**
 * 读取新年钟楼挂点（window.__NY_LANDMARK_SPOTS）：
 * 接受 [{x,y,z,ry?,phase?,speed?,amp?}]，逐项校验并钳制；不存在/不合法时返回 []。
 */
function readLandmarkSpots() {
  let raw = null;
  try { raw = typeof window !== "undefined" ? window.__NY_LANDMARK_SPOTS : null; } catch (e) { raw = null; }
  if (!Array.isArray(raw)) return [];
  const out = [];
  for (const s of raw) {
    if (!s || typeof s !== "object") continue;
    const x = Number(s.x), y = Number(s.y), z = Number(s.z);
    if (!isFinite(x) || !isFinite(y) || !isFinite(z)) continue;
    const ry = s.ry == null ? null : Number(s.ry);
    out.push({
      x: THREE.MathUtils.clamp(x, -20, 20),
      y: THREE.MathUtils.clamp(y, 0.25, 12),
      z: THREE.MathUtils.clamp(z, -20, 20),
      ry: isFinite(ry) ? ry : null,
      ang: Math.atan2(z, x),
      phase: isFinite(Number(s.phase)) ? Number(s.phase) : 0,
      speed: isFinite(Number(s.speed)) ? Number(s.speed) : 1.1,
      amp: isFinite(Number(s.amp)) ? Number(s.amp) : 0.05,
    });
  }
  return out;
}

/* ---------- 卡片系统 ---------- */

export class CardSystem {
  constructor(scene, Q, rng, camera, opts) {
    this.scene = scene;
    this.Q = Q;
    this.rng = rng;
    this.camera = camera || null;
    // 元旦用钟楼檐下/长廊挂点（landmark.js 产出），圣诞树沿用树冠极坐标挂点
    const landmarkSpots = Q && Q.theme === "festive" ? readLandmarkSpots() : [];
    this.slots = landmarkSpots.length ? landmarkSpots : makeSlots(rng);
    this.cards = [];
    this.hovered = null;
    this.types = ORNAMENTS.slice();   // setTypes 默认顺序：灯笼牌 → 福牌 → 心愿笺
    this._wallCursor = 0;             // 祝福墙挂点用到第几个（clear 时归零）
    // 只有场景里真的建了祝福墙（festive 主题，main.js 传 opts.wall）才把信笺类挂到墙上；
    // 圣诞树模式没有墙，信笺类一律挂树枝间，避免悬空
    this.wallOn = !!(opts && opts.wall);
  }

  /** 当前可用挂墙挂点：没建墙（tree 模式）时恒为空，回落到树上挂点 */
  _wallSpots() {
    return this.wallOn ? readWallSpots() : [];
  }

  /** 设置挂件类型顺序：接受元旦三挂件，也接受圣诞树模式的 santa/bell/card（原样保留） */
  setTypes(list) {
    const KNOWN = ORNAMENTS.concat(LEGACY_ORDER);
    const valid = Array.isArray(list) ? list.filter((t) => KNOWN.includes(t)) : [];
    if (valid.length) this.types = valid;
    return this;
  }

  /** 单条祝福该用哪种挂件：挂件表里直接命中就用；否则元旦模式下旧 id 按位映射，未知按传入顺序轮流分配 */
  _resolveOrn(item, idx) {
    const t = item && item.type;
    if (t && this.types.includes(t)) return t;
    const direct = normalizeOrn(t);
    if (direct) return direct;
    return this.types[idx % this.types.length];
  }

  _attach(item, animate, opts) {
    const idx = this.cards.length;
    if (idx >= MAX_SLOTS) return null;
    const slot = this.slots[idx];
    const orn = (opts && opts.orn) || this._resolveOrn(item, idx);

    // 祝福墙挂点：心愿笺（letter）挂木牌墙，灯笼牌/福牌挂钟楼飞檐与长廊
    let wall = opts ? opts.wall : undefined;
    if (wall === undefined) {
      wall = null;
      if (orn === "letter") {
        const spots = this._wallSpots();
        if (this._wallCursor < spots.length) wall = spots[this._wallCursor++];
      }
    }

    const built = buildCardMesh(orn, item, this.Q.aniso, null);
    const grp = built.grp;

    const sway = new THREE.Group();
    sway.add(grp);
    const drop = DROP_H[orn] || 0.28;
    grp.position.y = -drop;

    const pivot = new THREE.Group();
    if (wall) {
      // 挂上祝福墙：位置取自挂点，正面朝外（默认朝向场景中心）
      pivot.position.set(wall.x, wall.y, wall.z);
      pivot.rotation.y = wall.ry !== null ? wall.ry : Math.atan2(-wall.x, -wall.z);
      pivot.rotation.x = (this.rng() - 0.5) * 0.04;
      pivot.rotation.z = (this.rng() - 0.5) * 0.04;
      sway.scale.setScalar(WALL_CARD_SCALE); // 墙上的牌放大一号，默认机位下祝语/署名可辨
    } else {
      pivot.position.set(slot.x, slot.y, slot.z);
      // 钟楼挂点自带朝向（ry）；树形挂点按径向朝外 π/2 - ang（灯笼牌在 update 里另行面向相机）
      pivot.rotation.y = slot.ry != null ? slot.ry : Math.PI / 2 - slot.ang;
      // 手工挂饰的自然歪斜
      pivot.rotation.x = (this.rng() - 0.5) * 0.14;
      pivot.rotation.z = (this.rng() - 0.5) * 0.1;
    }
    pivot.add(sway);
    this.scene.add(pivot);

    built.hitMesh.userData.item = item;
    const card = {
      item, orn, pivot, sway, grp, hitMesh: built.hitMesh, slot, wall,
      homeY: pivot.position.y,
      spawnT: animate ? 0 : 1,
      repaint: built.repaint,
    };
    this.cards.push(card);

    // 用户上传头像：异步加载后重绘卡面
    if (item && item.avatar && item.avatar.startsWith("u_")) {
      loadAvatarImage(item.avatar).then((img) => {
        if (img && card.repaint) card.repaint(img);
      });
    }
    return card;
  }

  setBlessings(items) {
    this.clear();
    const list = (items || []).slice(0, MAX_SLOTS);
    // 灯笼牌 / 福牌挂钟楼飞檐与长廊；心愿笺挂弧形木牌墙（墙上最多 12 个挂点，超出回落钟楼）
    const orns = list.map((it, i) => this._resolveOrn(it, i));
    const spots = this._wallSpots();
    let wi = 0;
    list.forEach((it, i) => {
      const wall = orns[i] === "letter" && wi < spots.length ? spots[wi++] : null;
      this._attach(it, false, { orn: orns[i], wall });
    });
    this._wallCursor = wi;
  }

  addBlessing(item) {
    return this._attach(item, true);
  }

  clear() {
    this.cards.forEach((c) => {
      this.scene.remove(c.pivot);
      c.pivot.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) {
          const mats = Array.isArray(o.material) ? o.material : [o.material];
          mats.forEach((m) => { if (m.map) m.map.dispose(); if (m.emissiveMap && m.emissiveMap !== m.map) m.emissiveMap.dispose(); m.dispose(); });
        }
      });
    });
    this.cards = [];
    this.hovered = null;
    this._wallCursor = 0;
  }

  update(t, dt) {
    for (const c of this.cards) {
      const { slot, sway, pivot } = c;
      // 灯笼圆牌始终面向相机（仅绕挂点水平转向），避免转到侧面时只看到深色背板；挂墙的牌保持贴墙朝向
      if (this.camera && c.orn === "lantern" && !c.wall) {
        pivot.rotation.y = Math.atan2(
          this.camera.position.x - slot.x,
          this.camera.position.z - slot.z
        );
      }
      sway.rotation.z = Math.sin(t * slot.speed + slot.phase) * slot.amp * 0.55;
      sway.rotation.x = Math.sin(t * slot.speed * 0.7 + slot.phase * 1.4) * slot.amp * 0.25;
      if (c.spawnT < 1) {
        c.spawnT = Math.min(1, c.spawnT + dt * 1.6);
        const k = c.spawnT;
        const ss = k < 0.8 ? 0.2 + 1.15 * k : 1.12 - 0.12 * (k - 0.8) / 0.2;
        pivot.scale.setScalar(Math.max(0.001, ss));
        pivot.position.y = c.homeY + (1 - Math.min(1, k * 1.4)) * 0.55;
      } else if (pivot.scale.x !== 1 && this.hovered !== c) {
        pivot.scale.setScalar(1);
        pivot.position.y = c.homeY;
      }
    }
  }

  setHover(card) {
    if (this.hovered === card) return;
    if (this.hovered) this.hovered.pivot.scale.setScalar(1);
    this.hovered = card;
    if (card) card.pivot.scale.setScalar(1.12);
  }

  raycast(raycaster) {
    const meshes = this.cards.map((c) => c.hitMesh);
    const hits = raycaster.intersectObjects(meshes, false);
    if (!hits.length) return null;
    return this.cards.find((c) => c.hitMesh === hits[0].object) || null;
  }
}
