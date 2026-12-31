// 宣传海报：把真实 3D 场景快照 + 标题 + 链接 + 二维码拼成一张竖版分享图
// 两套主题：tree（圣诞夜·原画法）/ festive（新年祝福墙·暖红金），色板与文案都收在 THEMES 里
import qrcode from "qrcode-generator";

const W = 1080, H = 1620;
const FONT = '"ZCOOL KuaiLe", "PingFang SC", "Microsoft YaHei", sans-serif';

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function lcg(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a * 1664525 + 1013904223) >>> 0;
    return a / 4294967296;
  };
}

/* ---------- 主题配置 ---------- */
// 每套主题只描述“画什么颜色/写什么字”，画法本身（drawSky/drawBadge/drawPill/drawQR/drawCard）共用
const THEMES = {
  // 圣诞夜：保持原画法（深蓝夜空 + 星星 + 暖金光晕）
  tree: {
    sky: [[0, "#05081a"], [0.4, "#0c1330"], [0.72, "#1a2042"], [1, "#262a4a"]],
    starSeed: 20261225,
    starWarm: "#ffe6b0", starCool: "#dfe8ff", starWarmRate: 0.22,
    halo: "rgba(240,195,108,0.16)", haloEnd: "rgba(240,195,108,0)",
    decor: null,
    treeFadeTop: "rgba(10,16,40,0.95)", treeFadeTopEnd: "rgba(10,16,40,0)",
    treeFadeBottom: "rgba(24,26,58,0)", treeFadeBottomEnd: "rgba(24,26,58,0.95)",
    treeFadeSide: "rgba(8,12,32,0.75)", treeFadeSideEnd: "rgba(8,12,32,0)",
    badgeIcon: "🎄", badgeBg: "rgba(16,22,48,0.72)", badgeStroke: "rgba(240,195,108,0.35)",
    badgeIconBg: "rgba(240,195,108,0.16)", badgeIconInk: "#ffe6b0", badgeText: "#fff6e6",
    titleMain: "来给我的圣诞树", titleMainInk: "#fff6e6", titleMainShadow: "rgba(0,0,0,0.45)",
    titleGold: ["#fff0c4", "#f0c36c", "#d9a24c"], titleGoldGlow: "rgba(240,195,108,0.45)",
    pill: "🎁 挂上你的祝福，圣诞一起拆开",
    pillBg: "rgba(12,18,42,0.6)", pillStroke: "rgba(255,224,168,0.28)", pillInk: "#ffe9c0",
    cardBg: "#fdf4e3", cardStroke: null,
    cardLine: "#3b2a18", cardSub: "#8d7a60", cardUrl: "#b39c7c",
    qrInk: "#101528", qrIcon: "🎄",
    subText: (n) => n > 0 ? `圣诞树留言箱 · 树上已经有 ${n} 条祝福` : "圣诞树留言箱 · 等你的第一条祝福",
    countBadge: false,
  },
  // 新年祝福墙：酒红暖夜 + 暖金圆月 + 烟花 + 灯笼剪影，文案按设计稿
  festive: {
    sky: [[0, "#1a0a10"], [0.3, "#2b1119"], [0.55, "#4a1c26"], [0.78, "#7e2b33"], [0.9, "#5c2028"], [1, "#34121a"]],
    starSeed: 20270101,
    starWarm: "#ffd98a", starCool: "#fff5df", starWarmRate: 0.3,
    halo: "rgba(255,201,135,0.2)", haloEnd: "rgba(255,201,135,0)",
    decor: drawFestiveDecor,
    treeFadeTop: "rgba(42,17,24,0.95)", treeFadeTopEnd: "rgba(42,17,24,0)",
    treeFadeBottom: "rgba(69,27,35,0)", treeFadeBottomEnd: "rgba(69,27,35,0.95)",
    treeFadeSide: "rgba(26,10,16,0.75)", treeFadeSideEnd: "rgba(26,10,16,0)",
    badgeIcon: "🏮", badgeBg: "rgba(43,21,27,0.72)", badgeStroke: "rgba(255,213,132,0.35)",
    badgeIconBg: "rgba(255,201,135,0.16)", badgeIconInk: "#ffc987", badgeText: "#fff5df",
    titleMain: "来给我的新年钟楼", titleMainInk: "#fff5df", titleMainShadow: "rgba(26,10,16,0.5)",
    titleGold: ["#fff3cf", "#f0bd63", "#d99b45"], titleGoldGlow: "rgba(255,201,135,0.5)",
    pill: "🏮 挂上你的愿望，新年一起点亮",
    pillBg: "rgba(26,10,16,0.62)", pillStroke: "rgba(255,213,132,0.3)", pillInk: "#ffdca6",
    cardBg: "#fff5df", cardStroke: "rgba(169,39,32,0.32)",
    cardLine: "#5a1f18", cardSub: "#9c5741", cardUrl: "#bf9077",
    qrInk: "#2b1119", qrIcon: "🏮",
    subText: (n) => n > 0 ? `新年钟楼留言箱 · 钟楼已经有 ${n} 条祝福` : "新年钟楼留言箱 · 等你的第一条祝福",
    countBadge: true,
  },
};

/* 夜空背景：渐变 + 星点 + 树后方的暖色光晕 */
function drawSky(ctx, th) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  for (const [pos, color] of th.sky) g.addColorStop(pos, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  const rnd = lcg(th.starSeed);
  for (let i = 0; i < 180; i++) {
    const x = rnd() * W;
    const y = rnd() * H * 0.92;
    const r = 0.6 + rnd() * 2;
    ctx.globalAlpha = 0.22 + rnd() * 0.62;
    ctx.fillStyle = rnd() < th.starWarmRate ? th.starWarm : th.starCool;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // 树后方的暖色光晕
  const halo = ctx.createRadialGradient(W / 2, 700, 60, W / 2, 700, 560);
  halo.addColorStop(0, th.halo);
  halo.addColorStop(1, th.haloEnd);
  ctx.fillStyle = halo;
  ctx.fillRect(0, 260, W, 1100);
}

/* 一簇小烟花：放射短线 + 末端光点（海报上只做点缀，不抢题字） */
function drawBurst(ctx, x, y, r, color, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 3.5;
  ctx.lineCap = "round";
  const n = 16;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + 0.18;
    const len = r * (0.62 + 0.3 * ((i * 7) % 5) / 5);
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(a) * r * 0.3, y + Math.sin(a) * r * 0.3);
    ctx.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x + Math.cos(a) * (len + 5), y + Math.sin(a) * (len + 5), 2.6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.beginPath();
  ctx.arc(x, y, r * 0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/* 灯笼剪影：红绳 + 金顶盖 + 朱砂灯身（内透暖光）+ 金底盖 + 金穗，从海报顶边垂挂 */
function drawLantern(ctx, x, y, rx, ry) {
  const capW = rx * 0.9, capH = rx * 0.34;
  const capTop = y - ry - capH * 0.55;
  const capBottom = y + ry - capH * 0.45;

  // 红绳
  ctx.strokeStyle = "#a92720";
  ctx.lineWidth = Math.max(2.5, rx * 0.07);
  ctx.beginPath();
  ctx.moveTo(x, 0);
  ctx.lineTo(x, capTop + 2);
  ctx.stroke();

  // 外圈暖光
  const glow = ctx.createRadialGradient(x, y, rx * 0.15, x, y, rx * 2.4);
  glow.addColorStop(0, "rgba(255,201,135,0.4)");
  glow.addColorStop(1, "rgba(255,201,135,0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(x, y, rx * 2.4, 0, Math.PI * 2);
  ctx.fill();

  // 灯身：朱砂红瓷面，中心透出暖光
  const body = ctx.createRadialGradient(x - rx * 0.22, y - ry * 0.28, rx * 0.12, x, y, ry * 1.08);
  body.addColorStop(0, "#ff9966");
  body.addColorStop(0.42, "#e0432e");
  body.addColorStop(1, "#a92720");
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();

  // 灯笼筋（两道竖弧）
  ctx.strokeStyle = "rgba(112,20,18,0.5)";
  ctx.lineWidth = Math.max(1.5, rx * 0.05);
  for (const k of [0.38, 0.72]) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx * k, ry, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  // 金顶盖 + 金底盖
  ctx.fillStyle = "#f0bd63";
  roundRect(ctx, x - capW / 2, capTop, capW, capH, capH * 0.32);
  ctx.fill();
  ctx.fillStyle = "#d99b45";
  roundRect(ctx, x - capW / 2, capBottom, capW, capH, capH * 0.32);
  ctx.fill();

  // 金穗 + 穗结
  const tTop = capBottom + capH;
  ctx.strokeStyle = "#f0bd63";
  ctx.lineWidth = Math.max(2.5, rx * 0.06);
  ctx.lineCap = "round";
  for (let i = 0; i < 5; i++) {
    const f = i / 4 - 0.5;
    ctx.beginPath();
    ctx.moveTo(x + f * rx * 0.24, tTop);
    ctx.lineTo(x + f * rx * 0.62, tTop + ry * 0.72);
    ctx.stroke();
  }
  ctx.fillStyle = "#f0bd63";
  ctx.beginPath();
  ctx.arc(x, tTop, rx * 0.13, 0, Math.PI * 2);
  ctx.fill();
}

/* 新年装饰：暖金圆月、两盏灯笼剪影、两簇烟花（都画在树图与题字后面） */
function drawFestiveDecor(ctx) {
  // 暖金圆月 + 大柔光晕（右上，题字与灯笼之间）
  const mx = 886, my = 242, mr = 36;
  const halo = ctx.createRadialGradient(mx, my, mr * 0.4, mx, my, mr * 3.2);
  halo.addColorStop(0, "rgba(255,201,135,0.5)");
  halo.addColorStop(0.45, "rgba(255,201,135,0.18)");
  halo.addColorStop(1, "rgba(255,201,135,0)");
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(mx, my, mr * 3.2, 0, Math.PI * 2);
  ctx.fill();
  const moon = ctx.createRadialGradient(mx - mr * 0.3, my - mr * 0.3, mr * 0.12, mx, my, mr);
  moon.addColorStop(0, "#fff6d8");
  moon.addColorStop(0.65, "#ffd98a");
  moon.addColorStop(1, "#f0bd63");
  ctx.fillStyle = moon;
  ctx.beginPath();
  ctx.arc(mx, my, mr, 0, Math.PI * 2);
  ctx.fill();

  // 烟花两簇：金 / 樱粉（压在树图顶边 470 之上，避免被树图切断）
  drawBurst(ctx, 196, 402, 56, "#f0bd63", 0.85);
  drawBurst(ctx, 888, 412, 50, "#ff9fb8", 0.8);

  // 两角灯笼剪影
  drawLantern(ctx, 98, 252, 54, 56);
  drawLantern(ctx, 986, 214, 44, 46);
}

/* 真实树照片：上下边缘用夜色渐变融进海报 */
async function drawTree(ctx, src, top, size, th) {
  const img = await loadImage(src);
  const s = Math.max(W / img.width, size / img.height);
  const dw = img.width * s, dh = img.height * s;
  ctx.drawImage(img, (W - dw) / 2, top + (size - dh) / 2, dw, dh);

  const fadeTop = ctx.createLinearGradient(0, top, 0, top + size * 0.2);
  fadeTop.addColorStop(0, th.treeFadeTop);
  fadeTop.addColorStop(1, th.treeFadeTopEnd);
  ctx.fillStyle = fadeTop;
  ctx.fillRect(0, top, W, size * 0.2);

  const fadeBottom = ctx.createLinearGradient(0, top + size * 0.72, 0, top + size);
  fadeBottom.addColorStop(0, th.treeFadeBottom);
  fadeBottom.addColorStop(1, th.treeFadeBottomEnd);
  ctx.fillStyle = fadeBottom;
  ctx.fillRect(0, top + size * 0.72, W, size * 0.28);

  // 左右轻微压暗，聚焦树干
  const sideL = ctx.createLinearGradient(0, 0, W * 0.14, 0);
  sideL.addColorStop(0, th.treeFadeSide);
  sideL.addColorStop(1, th.treeFadeSideEnd);
  ctx.fillStyle = sideL;
  ctx.fillRect(0, top, W * 0.14, size);
  const sideR = ctx.createLinearGradient(W, 0, W * 0.86, 0);
  sideR.addColorStop(0, th.treeFadeSide);
  sideR.addColorStop(1, th.treeFadeSideEnd);
  ctx.fillStyle = sideR;
  ctx.fillRect(W * 0.86, top, W * 0.14, size);
}

/* 顶部主人徽章 */
function drawBadge(ctx, cy, name, th) {
  ctx.font = `600 34px ${FONT}`;
  const tw = ctx.measureText(name).width;
  const w = Math.min(W - 120, tw + 118);
  const h = 64;
  const x = (W - w) / 2;
  roundRect(ctx, x, cy - h / 2, w, h, h / 2);
  ctx.fillStyle = th.badgeBg;
  ctx.fill();
  ctx.strokeStyle = th.badgeStroke;
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.save();
  ctx.beginPath();
  ctx.arc(x + 40, cy, 23, 0, Math.PI * 2);
  ctx.fillStyle = th.badgeIconBg;
  ctx.fill();
  ctx.font = `28px ${FONT}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = th.badgeIconInk;
  ctx.fillText(th.badgeIcon, x + 40, cy + 1);
  ctx.restore();

  ctx.font = `600 34px ${FONT}`;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillStyle = th.badgeText;
  ctx.fillText(name, x + 76, cy + 1, w - 100);
}

/* 一行被图标修饰的胶囊标语 */
function drawPill(ctx, cy, text, th) {
  ctx.font = `28px ${FONT}`;
  const tw = ctx.measureText(text).width;
  const w = tw + 76, h = 62;
  const x = (W - w) / 2;
  roundRect(ctx, x, cy - h / 2, w, h, h / 2);
  ctx.fillStyle = th.pillBg;
  ctx.fill();
  ctx.strokeStyle = th.pillStroke;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = th.pillInk;
  ctx.fillText(text, W / 2, cy + 1);
}

/* 二维码（含中心小图标） */
function drawQR(ctx, text, x, y, size, th) {
  const qr = qrcode(0, "M");
  qr.addData(text);
  qr.make();
  const n = qr.getModuleCount();
  const pad = 14;
  roundRect(ctx, x - pad, y - pad, size + pad * 2, size + pad * 2, 18);
  ctx.fillStyle = "#ffffff";
  ctx.fill();

  const cell = size / n;
  ctx.fillStyle = th.qrInk;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (qr.isDark(r, c)) {
        ctx.fillRect(x + c * cell, y + r * cell, Math.ceil(cell), Math.ceil(cell));
      }
    }
  }

  // 中心小图标：白底 + emoji，M 级纠错下不影响识别
  const cs = size * 0.24;
  const cx = x + size / 2, cy = y + size / 2;
  roundRect(ctx, cx - cs / 2, cy - cs / 2, cs, cs, cs * 0.28);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.font = `${Math.round(cs * 0.72)}px ${FONT}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(th.qrIcon, cx, cy + 1);
}

/* 祝福数徽章（新年版）：红底金边，骑在底部信息卡上沿右侧 */
function drawCountBadge(ctx, n) {
  const text = n > 0 ? `🏮 已有 ${n} 条祝福` : "🏮 等你来挂第一条祝福";
  ctx.font = `600 27px ${FONT}`;
  const tw = ctx.measureText(text).width;
  const w = tw + 56, h = 50;
  const x = W - 54 - w, y = 1378 - h / 2;
  ctx.save();
  ctx.shadowColor = "rgba(26,10,16,0.4)";
  ctx.shadowBlur = 14;
  ctx.shadowOffsetY = 5;
  roundRect(ctx, x, y, w, h, h / 2);
  const g = ctx.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, "#e0432e");
  g.addColorStop(1, "#a92720");
  ctx.fillStyle = g;
  ctx.fill();
  ctx.restore();
  roundRect(ctx, x, y, w, h, h / 2);
  ctx.strokeStyle = "rgba(255,213,132,0.85)";
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.fillStyle = "#fff5df";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, x + w / 2, y + h / 2 + 1);
}

/* 底部信息卡：二维码 + 引导语 + 链接 */
function drawCard(ctx, { name, url, blessings, th }) {
  const x = 54, y = 1378, w = W - 108, h = 212;
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.35)";
  ctx.shadowBlur = 30;
  ctx.shadowOffsetY = 10;
  roundRect(ctx, x, y, w, h, 30);
  ctx.fillStyle = th.cardBg;
  ctx.fill();
  ctx.restore();

  if (th.cardStroke) {
    roundRect(ctx, x, y, w, h, 30);
    ctx.strokeStyle = th.cardStroke;
    ctx.lineWidth = 3;
    ctx.stroke();
  }

  drawQR(ctx, url, x + 46, y + 32, 148, th);

  const tx = x + 236;
  const maxW = x + w - tx - 34;
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";

  const line1 = `长按识别，给${name}挂个祝福`;
  let fs = 36;
  ctx.font = `700 ${fs}px ${FONT}`;
  while (ctx.measureText(line1).width > maxW && fs > 24) {
    fs -= 2;
    ctx.font = `700 ${fs}px ${FONT}`;
  }
  ctx.fillStyle = th.cardLine;
  ctx.fillText(line1, tx, y + 76);

  ctx.font = `26px ${FONT}`;
  ctx.fillStyle = th.cardSub;
  ctx.fillText(th.subText(blessings), tx, y + 126);

  ctx.font = `23px ${FONT}`;
  ctx.fillStyle = th.cardUrl;
  const shortUrl = String(url || "").replace(/^https?:\/\//, "");
  ctx.fillText(shortUrl, tx, y + 172, maxW);
}

/**
 * 绘制海报
 * @param {HTMLCanvasElement} canvas
 * @param {{treeImage?:string, name?:string, title?:string, url:string, blessings?:number, mode?:"tree"|"festive"}} opts
 *   mode 缺省取 <html data-ny-mode>（main.js 主题引擎写入），再缺省按 festive 画
 */
export async function drawPoster(canvas, opts = {}) {
  if (document.fonts && document.fonts.ready) await document.fonts.ready;
  const mode = opts.mode || document.documentElement.dataset.nyMode || "festive";
  const th = mode === "tree" ? THEMES.tree : THEMES.festive;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  ctx.textBaseline = "alphabetic";

  drawSky(ctx, th);
  if (th.decor) th.decor(ctx);   // 新年装饰：圆月/灯笼/烟花（树版没有，保持原画法）

  if (opts.treeImage) {
    try {
      await drawTree(ctx, opts.treeImage, 470, 1080, th);
    } catch (e) {
      console.warn("海报树图绘制失败:", e);
    }
  }

  // 主人名：兼容调用方直接传主标题（"xx的圣诞树" / "xx的新年钟楼"）的情况
  const name = String(opts.name || "").replace(/\s*的(?:圣诞树|新年祝福墙|新年钟楼)$/, "").trim() || "我";

  drawBadge(ctx, 112, name, th);

  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.font = `600 62px ${FONT}`;
  ctx.fillStyle = th.titleMainInk;
  ctx.shadowColor = th.titleMainShadow;
  ctx.shadowBlur = 18;
  ctx.fillText(th.titleMain, W / 2, 258);

  const gold = ctx.createLinearGradient(0, 300, 0, 420);
  gold.addColorStop(0, th.titleGold[0]);
  gold.addColorStop(0.5, th.titleGold[1]);
  gold.addColorStop(1, th.titleGold[2]);
  ctx.font = `700 112px ${FONT}`;
  ctx.fillStyle = gold;
  ctx.shadowColor = th.titleGoldGlow;
  ctx.shadowBlur = 26;
  ctx.fillText("挂个祝福吧", W / 2, 392);
  ctx.shadowColor = "transparent";
  ctx.shadowBlur = 0;

  drawPill(ctx, 448, th.pill, th);

  const blessings = opts.blessings || 0;
  drawCard(ctx, {
    name,
    url: opts.url,
    blessings,
    th,
  });
  if (th.countBadge) drawCountBadge(ctx, blessings);
}
