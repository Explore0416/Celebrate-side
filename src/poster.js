// 宣传海报：把真实 3D 树快照 + 标题 + 链接 + 二维码拼成一张竖版分享图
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

/* 夜空背景：深蓝渐变 + 星点 */
function drawSky(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, "#05081a");
  g.addColorStop(0.4, "#0c1330");
  g.addColorStop(0.72, "#1a2042");
  g.addColorStop(1, "#262a4a");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  const rnd = lcg(20261225);
  for (let i = 0; i < 180; i++) {
    const x = rnd() * W;
    const y = rnd() * H * 0.92;
    const r = 0.6 + rnd() * 2;
    ctx.globalAlpha = 0.22 + rnd() * 0.62;
    ctx.fillStyle = rnd() < 0.22 ? "#ffe6b0" : "#dfe8ff";
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // 树后方的暖色光晕
  const halo = ctx.createRadialGradient(W / 2, 700, 60, W / 2, 700, 560);
  halo.addColorStop(0, "rgba(240,195,108,0.16)");
  halo.addColorStop(1, "rgba(240,195,108,0)");
  ctx.fillStyle = halo;
  ctx.fillRect(0, 260, W, 1100);
}

/* 真实树照片：上下边缘用夜色渐变融进海报 */
async function drawTree(ctx, src, top, size) {
  const img = await loadImage(src);
  const s = Math.max(W / img.width, size / img.height);
  const dw = img.width * s, dh = img.height * s;
  ctx.drawImage(img, (W - dw) / 2, top + (size - dh) / 2, dw, dh);

  const fadeTop = ctx.createLinearGradient(0, top, 0, top + size * 0.2);
  fadeTop.addColorStop(0, "rgba(10,16,40,0.95)");
  fadeTop.addColorStop(1, "rgba(10,16,40,0)");
  ctx.fillStyle = fadeTop;
  ctx.fillRect(0, top, W, size * 0.2);

  const fadeBottom = ctx.createLinearGradient(0, top + size * 0.72, 0, top + size);
  fadeBottom.addColorStop(0, "rgba(24,26,58,0)");
  fadeBottom.addColorStop(1, "rgba(24,26,58,0.95)");
  ctx.fillStyle = fadeBottom;
  ctx.fillRect(0, top + size * 0.72, W, size * 0.28);

  // 左右轻微压暗，聚焦树干
  const sideL = ctx.createLinearGradient(0, 0, W * 0.14, 0);
  sideL.addColorStop(0, "rgba(8,12,32,0.75)");
  sideL.addColorStop(1, "rgba(8,12,32,0)");
  ctx.fillStyle = sideL;
  ctx.fillRect(0, top, W * 0.14, size);
  const sideR = ctx.createLinearGradient(W, 0, W * 0.86, 0);
  sideR.addColorStop(0, "rgba(8,12,32,0.75)");
  sideR.addColorStop(1, "rgba(8,12,32,0)");
  ctx.fillStyle = sideR;
  ctx.fillRect(W * 0.86, top, W * 0.14, size);
}

/* 顶部主人徽章 */
function drawBadge(ctx, cy, name) {
  ctx.font = `600 34px ${FONT}`;
  const tw = ctx.measureText(name).width;
  const w = Math.min(W - 120, tw + 118);
  const h = 64;
  const x = (W - w) / 2;
  roundRect(ctx, x, cy - h / 2, w, h, h / 2);
  ctx.fillStyle = "rgba(16,22,48,0.72)";
  ctx.fill();
  ctx.strokeStyle = "rgba(240,195,108,0.35)";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.save();
  ctx.beginPath();
  ctx.arc(x + 40, cy, 23, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(240,195,108,0.16)";
  ctx.fill();
  ctx.font = `28px ${FONT}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#ffe6b0";
  ctx.fillText("🎄", x + 40, cy + 1);
  ctx.restore();

  ctx.font = `600 34px ${FONT}`;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#fff6e6";
  ctx.fillText(name, x + 76, cy + 1, w - 100);
}

/* 一行被小锁修饰的提示 */
function drawPill(ctx, cy, text) {
  ctx.font = `28px ${FONT}`;
  const tw = ctx.measureText(text).width;
  const w = tw + 76, h = 62;
  const x = (W - w) / 2;
  roundRect(ctx, x, cy - h / 2, w, h, h / 2);
  ctx.fillStyle = "rgba(12,18,42,0.6)";
  ctx.fill();
  ctx.strokeStyle = "rgba(255,224,168,0.28)";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#ffe9c0";
  ctx.fillText(text, W / 2, cy + 1);
}

/* 二维码（含中心小树标） */
function drawQR(ctx, text, x, y, size) {
  const qr = qrcode(0, "M");
  qr.addData(text);
  qr.make();
  const n = qr.getModuleCount();
  const pad = 14;
  roundRect(ctx, x - pad, y - pad, size + pad * 2, size + pad * 2, 18);
  ctx.fillStyle = "#ffffff";
  ctx.fill();

  const cell = size / n;
  ctx.fillStyle = "#101528";
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (qr.isDark(r, c)) {
        ctx.fillRect(x + c * cell, y + r * cell, Math.ceil(cell), Math.ceil(cell));
      }
    }
  }

  // 中心小树：白底 + emoji，M 级纠错下不影响识别
  const cs = size * 0.24;
  const cx = x + size / 2, cy = y + size / 2;
  roundRect(ctx, cx - cs / 2, cy - cs / 2, cs, cs, cs * 0.28);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.font = `${Math.round(cs * 0.72)}px ${FONT}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("🎄", cx, cy + 1);
}

/* 底部信息卡：二维码 + 引导语 + 链接 */
function drawCard(ctx, { name, url, blessings }) {
  const x = 54, y = 1378, w = W - 108, h = 212;
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.35)";
  ctx.shadowBlur = 30;
  ctx.shadowOffsetY = 10;
  roundRect(ctx, x, y, w, h, 30);
  ctx.fillStyle = "#fdf4e3";
  ctx.fill();
  ctx.restore();

  drawQR(ctx, url, x + 46, y + 32, 148);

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
  ctx.fillStyle = "#3b2a18";
  ctx.fillText(line1, tx, y + 76);

  ctx.font = `26px ${FONT}`;
  ctx.fillStyle = "#8d7a60";
  const sub = blessings > 0 ? `圣诞树留言箱 · 树上已经有 ${blessings} 条祝福` : "圣诞树留言箱 · 等你的第一条祝福";
  ctx.fillText(sub, tx, y + 126);

  ctx.font = `23px ${FONT}`;
  ctx.fillStyle = "#b39c7c";
  const shortUrl = url.replace(/^https?:\/\//, "");
  ctx.fillText(shortUrl, tx, y + 172, maxW);
}

/**
 * 绘制海报
 * @param {HTMLCanvasElement} canvas
 * @param {{treeImage?:string, name:string, title:string, url:string, blessings:number}} opts
 */
export async function drawPoster(canvas, opts) {
  if (document.fonts && document.fonts.ready) await document.fonts.ready;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  ctx.textBaseline = "alphabetic";

  drawSky(ctx);

  if (opts.treeImage) {
    try {
      await drawTree(ctx, opts.treeImage, 470, 1080);
    } catch (e) {
      console.warn("海报树图绘制失败:", e);
    }
  }

  drawBadge(ctx, 112, opts.name || "我");

  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.font = `600 62px ${FONT}`;
  ctx.fillStyle = "#fff6e6";
  ctx.shadowColor = "rgba(0,0,0,0.45)";
  ctx.shadowBlur = 18;
  ctx.fillText("来给我的圣诞树", W / 2, 258);

  const gold = ctx.createLinearGradient(0, 300, 0, 420);
  gold.addColorStop(0, "#fff0c4");
  gold.addColorStop(0.5, "#f0c36c");
  gold.addColorStop(1, "#d9a24c");
  ctx.font = `700 112px ${FONT}`;
  ctx.fillStyle = gold;
  ctx.shadowColor = "rgba(240,195,108,0.45)";
  ctx.shadowBlur = 26;
  ctx.fillText("挂个祝福吧", W / 2, 392);
  ctx.shadowColor = "transparent";
  ctx.shadowBlur = 0;

  drawPill(ctx, 448, "🎁 挂上你的祝福，圣诞一起拆开");

  drawCard(ctx, {
    name: opts.name || "我",
    url: opts.url,
    blessings: opts.blessings || 0,
  });
}
