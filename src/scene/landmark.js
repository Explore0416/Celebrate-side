// 元旦独立地标：中式「新年祈愿钟楼」+ 灯笼长廊 + 祝福挂点
// 与圣诞树完全解耦：元旦场景不加载 tree.js 的任何树形几何，祝福挂在钟楼飞檐与长廊下。
// 返回 { group, spots, halo, lights, shadowCasters, rotY, ... }；spots 同步写入 window.__NY_LANDMARK_SPOTS。
import * as THREE from "three";
import { MeshBatch, putGeo, linRGB, canvasTex, glowSprite } from "./env.js";

const Y_AXIS = new THREE.Vector3(0, 1, 0);
const IDENT = new THREE.Matrix4();
// 默认机位 (6.1, 3.86, 8.38) 的水平方位：让钟楼正门正对首屏
export const LANDMARK_ROT = Math.atan2(6.1, 8.38);
export const MAX_LANDMARK_SLOTS = 42;

const C_STONE = linRGB(0xe5dccb);        // 汉白玉台基
const C_STONE_D = linRGB(0xc9bda8);      // 台基阴影层次
const C_RED = linRGB(0xb62b22);          // 朱红廊柱
const C_RED_DEEP = linRGB(0x8f1d18);     // 深朱红门扇/梁枋
const C_RED_LIT = linRGB(0xe0432e);      // 灯笼朱红
const C_GOLD = linRGB(0xf0bd63);         // 鎏金瓦垄/点缀
const C_GOLD_D = linRGB(0xc08a2c);       // 暗金
const C_BRICK = linRGB(0x874222);        // 屋面底瓦（琥珀琉璃，与朱红墙和金瓦垄分层）
const C_BRONZE = linRGB(0xa87b3a);       // 铜钟
const C_WOOD = linRGB(0x5a3320);         // 深木格扇

function rotMat(ry) { return new THREE.Matrix4().makeRotationY(ry); }

/** 曲面坡面：带四角起翘的中式屋坡，追加到 batch（局部坐标，再绕 Y 旋转 side*π/2） */
function addRoofSlope(batch, side, E, T, Y0, Y1, cornerLift, ridges, color) {
  const sideM = rotMat(side * Math.PI / 2);
  const NU = 10, NV = 6;
  const pos = [], idx = [];
  const surf = (u, v) => {
    const halfW = E + (T - E) * v;
    const x = (2 * u - 1) * halfW;
    const z = E + (T - E) * v;
    const tip = Math.pow(Math.abs(2 * u - 1), 3);
    const y = Y0 + (Y1 - Y0) * v + cornerLift * tip * (1 - v * 0.75);
    return new THREE.Vector3(x, y, z);
  };
  for (let j = 0; j <= NV; j++) {
    for (let i = 0; i <= NU; i++) {
      const p = surf(i / NU, j / NV).applyMatrix4(sideM);
      pos.push(p.x, p.y, p.z);
    }
  }
  for (let j = 0; j < NV; j++) {
    for (let i = 0; i < NU; i++) {
      const a = j * (NU + 1) + i, b = a + 1, c = a + NU + 1, d = c + 1;
      idx.push(a, b, c, b, d, c);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  batch.add(geo, IDENT, color);
  geo.dispose();

  // 立体瓦垄：中式屋面瓦垄沿坡向平行排列（不随坡面收拢成放射状），遇斜边自然截断
  for (let k = 0; k < ridges; k++) {
    const u = (k + 0.5) / ridges;
    const x0 = (2 * u - 1) * E;
    const vMax = Math.abs(x0) <= T ? 1 : (E - Math.abs(x0)) / (E - T);
    if (vMax <= 0.06) continue;
    const tip = Math.pow(Math.abs(x0) / E, 3);
    const pts = [];
    for (let j = 0; j <= 6; j++) {
      const v = (j / 6) * vMax;
      const z = E + (T - E) * v;
      const y = Y0 + (Y1 - Y0) * v + cornerLift * tip * (1 - v * 0.75) + 0.016;
      pts.push(new THREE.Vector3(x0, y, z).applyMatrix4(sideM));
    }
    const tube = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 7, 0.015, 5, false);
    batch.add(tube, IDENT, k % 2 ? C_GOLD : C_GOLD_D);
    tube.dispose();
  }
  // 檐口瓦当：金色圆头沿檐排列
  const disc = new THREE.CylinderGeometry(0.028, 0.028, 0.022, 8);
  for (let k = 0; k < ridges + 1; k++) {
    const u = k / ridges;
    const p = surf(u, 0);
    p.y += 0.006; p.z += 0.024;
    const m = new THREE.Matrix4().makeTranslation(p.x, p.y, p.z)
      .multiply(sideM)
      .multiply(new THREE.Matrix4().makeRotationX(Math.PI / 2));
    batch.add(disc, m, C_GOLD);
  }
  disc.dispose();
  // 翘角曲线：从檐角向外上方含蓄挑起，末端一颗金珠
  const k = E / 1.88;
  for (const s of [-1, 1]) {
    const p0 = surf(s < 0 ? 0 : 1, 0);
    const d = new THREE.Vector3(s * 0.20 * k, 0.16 * k, 0.10 * k);
    const curve = new THREE.CatmullRomCurve3([
      p0.clone(),
      p0.clone().add(new THREE.Vector3(d.x * 0.55, d.y * 0.42, d.z * 0.55)),
      p0.clone().add(d),
    ]);
    const horn = new THREE.TubeGeometry(curve, 8, 0.03 * k, 6, false);
    batch.add(horn, sideM, C_GOLD);
    horn.dispose();
    const tip = p0.clone().add(d).applyMatrix4(sideM);
    putGeo(batch, new THREE.SphereGeometry(1, 8, 6), C_GOLD, tip.x, tip.y, tip.z, 0.048 * k, 0.065 * k, 0.048 * k);
  }
}

/** 攒尖顶坡面：四片三角坡汇聚到宝顶座，带翘角与瓦垄 */
function addSpireSlope(batch, side, E, Y0, apexY, cornerLift, ridges) {
  const sideM = rotMat(side * Math.PI / 2);
  const surf = (u, v) => {
    const halfW = E * (1 - v);
    const x = (2 * u - 1) * halfW;
    const z = E * (1 - v);
    const tip = Math.pow(Math.abs(2 * u - 1), 3);
    const y = Y0 + (apexY - Y0) * v + cornerLift * tip * (1 - v);
    return new THREE.Vector3(x, y, z);
  };
  const NU = 8, NV = 6, pos = [], idx = [];
  for (let j = 0; j <= NV; j++) {
    for (let i = 0; i <= NU; i++) {
      const p = surf(i / NU, j / NV).applyMatrix4(sideM);
      pos.push(p.x, p.y, p.z);
    }
  }
  for (let j = 0; j < NV; j++) {
    for (let i = 0; i < NU; i++) {
      const a = j * (NU + 1) + i, b = a + 1, c = a + NU + 1, d = c + 1;
      idx.push(a, b, c, b, d, c);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  batch.add(geo, IDENT, C_BRICK);
  geo.dispose();
  for (let k = 0; k < ridges; k++) {
    const u = (k + 0.5) / ridges;
    const pts = [];
    for (let j = 0; j <= 6; j++) {
      const p = surf(u, j / 6);
      p.y += 0.016;
      pts.push(p.applyMatrix4(sideM));
    }
    const tube = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 7, 0.015, 5, false);
    batch.add(tube, IDENT, k % 2 ? C_GOLD : C_GOLD_D);
    tube.dispose();
  }
  const k = E / 1.50;
  for (const s of [-1, 1]) {
    const p0 = surf(s < 0 ? 0 : 1, 0);
    const d = new THREE.Vector3(s * 0.17 * k, 0.13 * k, 0.08 * k);
    const curve = new THREE.CatmullRomCurve3([
      p0.clone(),
      p0.clone().add(new THREE.Vector3(d.x * 0.55, d.y * 0.4, d.z * 0.55)),
      p0.clone().add(d),
    ]);
    const horn = new THREE.TubeGeometry(curve, 8, 0.027 * k, 6, false);
    batch.add(horn, sideM, C_GOLD);
    horn.dispose();
    const tip = p0.clone().add(d).applyMatrix4(sideM);
    putGeo(batch, new THREE.SphereGeometry(1, 8, 6), C_GOLD, tip.x, tip.y, tip.z, 0.044 * k, 0.06 * k, 0.044 * k);
  }
}

/** 红灯笼（屋檐角下 & 长廊柱顶）：球体 + 上下金盖 + 竖骨 + 流苏 */
function addLantern(batch, x, y, z, size = 0.13) {
  const SPH = new THREE.SphereGeometry(1, 12, 8);
  const CYL = new THREE.CylinderGeometry(1, 1, 1, 8);
  putGeo(batch, SPH, C_RED_LIT, x, y, z, size, size * 1.18, size);
  // 灯笼竖骨（4 条经线细金条）
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 4;
    putGeo(batch, new THREE.TorusGeometry(size * 1.02, 0.005, 4, 12, Math.PI), C_GOLD,
      x, y, z, 1, 1.18, 1, 0, a, Math.PI / 2);
  }
  // 上下金盖
  putGeo(batch, CYL, C_GOLD, x, y + size * 1.12, z, size * 0.52, 0.026, size * 0.52);
  putGeo(batch, CYL, C_GOLD, x, y - size * 1.12, z, size * 0.48, 0.026, size * 0.48);
  // 顶部挂绳 + 底部流苏
  putGeo(batch, CYL, C_GOLD, x, y + size * 1.35, z, 0.006, size * 0.42, 0.006);
  putGeo(batch, CYL, C_RED_LIT, x, y - size * 1.38, z, 0.012, size * 0.42, 0.012);
  putGeo(batch, new THREE.ConeGeometry(1, 1, 6), C_GOLD, x, y - size * 1.68, z, size * 0.18, size * 0.34, size * 0.18);
  SPH.dispose(); CYL.dispose();
}

/** 匾额贴图：朱红底 + 金边 + 烫金大字 */
function plaqueTexture(text, w = 512, h = 160, sub = "") {
  return canvasTex(w, h, (ctx, W, H) => {
    ctx.clearRect(0, 0, W, H);
    const rr = (x, y, ww, hh, r) => {
      ctx.beginPath();
      if (ctx.roundRect) { ctx.roundRect(x, y, ww, hh, r); return; }
      ctx.moveTo(x + r, y); ctx.arcTo(x + ww, y, x + ww, y + hh, r); ctx.arcTo(x + ww, y + hh, x, y + hh, r);
      ctx.arcTo(x, y + hh, x, y, r); ctx.arcTo(x, y, x + ww, y, r); ctx.closePath();
    };
    rr(6, 6, W - 12, H - 12, 16);
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "#c7352b"); g.addColorStop(0.55, "#9e231c"); g.addColorStop(1, "#741613");
    ctx.fillStyle = g; ctx.fill();
    ctx.lineWidth = 8; ctx.strokeStyle = "#f0bd63"; ctx.stroke();
    rr(17, 17, W - 34, H - 34, 10);
    ctx.lineWidth = 2; ctx.strokeStyle = "rgba(255,232,176,0.7)"; ctx.stroke();
    const tg = ctx.createLinearGradient(0, H * 0.18, 0, H * 0.82);
    tg.addColorStop(0, "#fff6d6"); tg.addColorStop(0.45, "#f6c96e"); tg.addColorStop(1, "#bf8729");
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.font = `bold ${Math.round(H * (sub ? 0.44 : 0.56))}px "ZCOOL KuaiLe","STKaiti","KaiTi","SimSun",serif`;
    ctx.fillStyle = "rgba(50,10,8,0.6)"; ctx.fillText(text, W / 2 + 4, H * (sub ? 0.44 : 0.52) + 4);
    ctx.fillStyle = tg; ctx.fillText(text, W / 2, H * (sub ? 0.44 : 0.52));
    ctx.lineWidth = 1.6; ctx.strokeStyle = "rgba(255,246,214,0.7)"; ctx.strokeText(text, W / 2, H * (sub ? 0.44 : 0.52));
    if (sub) {
      ctx.font = `600 ${Math.round(H * 0.16)}px "PingFang SC","Microsoft YaHei",sans-serif`;
      ctx.fillStyle = "#f6d69b"; ctx.fillText(sub, W / 2, H * 0.80);
    }
    ctx.fillStyle = "#f0bd63";
    for (const dx of [34, W - 34]) { ctx.beginPath(); ctx.arc(dx, H / 2, 5, 0, Math.PI * 2); ctx.fill(); }
  });
}

/** 生成 42 个祝福挂点（局部坐标 → 世界坐标），按「正对默认机位优先」排序 */
function makeLandmarkSpots(rotY, rng) {
  const raw = [];
  const add = (lx, ly, lz, lyaw = 0, priority = 1) => {
    const v = new THREE.Vector3(lx, ly, lz).applyAxisAngle(Y_AXIS, rotY);
    raw.push({
      x: +v.x.toFixed(3), y: +v.y.toFixed(3), z: +v.z.toFixed(3),
      ry: rotY + lyaw, priority,
      phase: rng() * Math.PI * 2,
      speed: 0.85 + rng() * 0.6,
      amp: 0.045 + rng() * 0.035,
    });
  };
  // 优先级 0（首屏可见，正门与正面檐下 + 长廊前排；避开中央匾额与檐角灯笼）
  add(-0.92, 1.72, 1.42, 0, 0);
  add(0.92, 1.72, 1.42, 0, 0);
  add(-1.48, 1.62, 1.42, 0, 0);
  add(1.48, 1.62, 1.42, 0, 0);
  add(-1.42, 2.40, 1.76, 0, 0);
  add(1.42, 2.40, 1.76, 0, 0);
  add(-0.92, 2.42, 1.76, 0, 0);
  add(0.92, 2.42, 1.76, 0, 0);
  add(-2.20, 1.92, 1.76, 0, 0);
  add(2.20, 1.92, 1.76, 0, 0);
  add(-1.62, 3.62, 1.40, 0, 0);
  add(1.62, 3.62, 1.40, 0, 0);

  // 下层飞檐四边（每边 4 个，避开中央匾额正上方与角部翘角）
  for (let side = 0; side < 4; side++) {
    const a = side * Math.PI / 2;
    for (const t of [-1.42, -0.92, 0.92, 1.42]) {
      const p = new THREE.Vector3(t, 2.40 + (Math.abs(t) > 1 ? 0.04 : 0), 1.76).applyAxisAngle(Y_AXIS, a);
      add(p.x, p.y, p.z, a, side === 0 ? 1 : 2);
    }
  }
  // 上层飞檐四边（每边 3 个）
  for (let side = 0; side < 4; side++) {
    const a = side * Math.PI / 2;
    for (const t of [-0.90, 0, 0.90]) {
      const p = new THREE.Vector3(t, 3.62, 1.40).applyAxisAngle(Y_AXIS, a);
      add(p.x, p.y, p.z, a, side === 0 ? 1 : 2);
    }
  }
  // 左右灯笼长廊（前后横杆下）
  for (const s of [-1, 1]) {
    add(s * 2.55, 2.02, 1.30, s * 0.25, 1);
    add(s * 2.55, 2.02, 0.60, s * 0.25, 2);
    add(s * 2.55, 2.02, -0.10, s * 0.25, 2);
    add(s * 2.05, 1.56, -1.35, s * Math.PI / 2, 2);
  }
  // 台基两侧与背面（补足到 42，保证挂满时也能落位）
  for (let i = 0; i < 12; i++) {
    const a = Math.PI * 0.45 + (i / 11) * Math.PI * 1.10;
    const p = new THREE.Vector3(Math.sin(a) * 2.05, 1.35 + (i % 3) * 0.24, Math.cos(a) * 2.05);
    add(p.x, p.y, p.z, a, 3);
  }

  // 按优先级 + 与默认机位方向夹角排序，去重（间距 < 0.42 的丢弃）
  const out = [];
  for (const s of raw.sort((a, b) => a.priority - b.priority)) {
    if (out.length >= MAX_LANDMARK_SLOTS) break;
    if (out.some((o) => Math.hypot(o.x - s.x, o.y - s.y, o.z - s.z) < 0.42)) continue;
    out.push(s);
  }
  return out;
}

/**
 * 建造新年祈愿钟楼。
 * @param {THREE.Scene} scene
 * @param {object} Q 画质配置（Q.tier / Q.shadows）
 * @param {function} rng 确定性随机
 * @param {object} opts { theme }
 */
export function createLandmark(scene, Q, rng, opts = {}) {
  const R = typeof rng === "function" ? rng : Math.random;
  const refined = (Q && (Q.tier === "refined" || Q.shadows)) || false;
  const ridges = refined ? 11 : 8;
  const root = new THREE.Group();
  root.name = "new-year-bell-tower";
  root.rotation.y = LANDMARK_ROT;
  const batch = new MeshBatch();
  const BOX = new THREE.BoxGeometry(1, 1, 1);
  const CYL = new THREE.CylinderGeometry(1, 1, 1, 12);
  const SPH = new THREE.SphereGeometry(1, 12, 8);

  /* ---------- 1) 三层汉白玉须弥座 + 台阶 + 栏板 ---------- */
  putGeo(batch, BOX, C_STONE_D, 0, 0.10, 0, 3.92, 0.20, 3.92);
  putGeo(batch, BOX, C_STONE, 0, 0.29, 0, 3.48, 0.18, 3.48);
  putGeo(batch, BOX, C_STONE_D, 0, 0.47, 0, 3.08, 0.18, 3.08);
  putGeo(batch, BOX, C_STONE, 0, 0.57, 0, 2.96, 0.04, 2.96);
  // 束腰金线
  for (const y of [0.20, 0.38, 0.56]) {
    putGeo(batch, BOX, C_GOLD_D, 0, y, 0, 3.55, 0.014, 3.55);
  }
  // 正面三级台阶（从地面升至台基顶 y=0.59）
  for (let i = 0; i < 3; i++) {
    const h = 0.19 * (3 - i);
    putGeo(batch, BOX, C_STONE, 0, h / 2, 1.96 + i * 0.22, 1.42, h, 0.24);
    putGeo(batch, BOX, C_GOLD_D, 0, h + 0.005, 1.96 + i * 0.22, 1.44, 0.012, 0.03);
  }
  // 台基外围栏板与望柱（正面留出台阶口）
  for (let side = 0; side < 4; side++) {
    const m = rotMat(side * Math.PI / 2);
    for (let i = -3; i <= 3; i++) {
      const x = i * 0.56;
      if (side === 0 && Math.abs(x) < 0.8) continue; // 台阶口
      const p = new THREE.Vector3(x, 0, 1.86).applyMatrix4(m);
      putGeo(batch, BOX, C_STONE, p.x, 0.72, p.z, 0.48, 0.24, 0.06, 0, side * Math.PI / 2, 0);
      putGeo(batch, BOX, C_STONE_D, p.x, 0.84, p.z, 0.50, 0.03, 0.08, 0, side * Math.PI / 2, 0);
    }
    for (const x of [-1.86, -0.84, 0.84, 1.86]) {
      const p = new THREE.Vector3(x, 0, 1.86).applyMatrix4(m);
      putGeo(batch, CYL, C_STONE, p.x, 0.80, p.z, 0.055, 0.44, 0.055);
      putGeo(batch, SPH, C_GOLD, p.x, 1.05, p.z, 0.062, 0.07, 0.062);
    }
  }

  /* ---------- 2) 底层朱红廊柱、格扇门、梁枋 ---------- */
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const x = sx * 1.14, z = sz * 1.14;
    putGeo(batch, CYL, C_STONE, x, 0.63, z, 0.15, 0.08, 0.15);   // 柱础
    putGeo(batch, CYL, C_RED, x, 1.46, z, 0.105, 1.66, 0.105);   // 柱身
    putGeo(batch, CYL, C_GOLD_D, x, 2.28, z, 0.13, 0.05, 0.13);  // 柱头
  }
  // 四面墙板（厚 0.10，内缩到 ±1.06，给廊柱留出柱外走道）
  putGeo(batch, BOX, C_RED_DEEP, 0, 1.42, -1.06, 2.20, 1.66, 0.10);
  putGeo(batch, BOX, C_RED_DEEP, -1.06, 1.42, 0, 0.10, 1.66, 2.20);
  putGeo(batch, BOX, C_RED_DEEP, 1.06, 1.42, 0, 0.10, 1.66, 2.20);
  // 正面：左右格扇 + 中间双开门
  for (const s of [-1, 1]) {
    putGeo(batch, BOX, C_RED_DEEP, s * 0.82, 1.42, 1.06, 0.54, 1.66, 0.10);
    // 格扇金线（横竖棂条）
    for (const gy of [0.92, 1.26, 1.60, 1.94]) {
      putGeo(batch, BOX, C_GOLD_D, s * 0.82, gy, 1.115, 0.46, 0.018, 0.018);
    }
    for (const gx of [-0.15, 0, 0.15]) {
      putGeo(batch, BOX, C_GOLD_D, s * 0.82 + gx, 1.42, 1.115, 0.014, 1.52, 0.018);
    }
  }
  // 中间双开门（略退后 z=0.99，门框压住缝）
  for (const s of [-1, 1]) {
    putGeo(batch, BOX, C_WOOD, s * 0.255, 1.36, 0.99, 0.49, 1.52, 0.08);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
      putGeo(batch, SPH, C_GOLD, s * (0.13 + c * 0.12), 1.02 + r * 0.32, 1.035, 0.018, 0.018, 0.008);
    }
    putGeo(batch, new THREE.TorusGeometry(0.045, 0.009, 6, 12), C_GOLD, s * 0.07, 1.34, 1.045);
  }
  putGeo(batch, BOX, C_GOLD_D, 0, 2.14, 1.07, 1.18, 0.06, 0.13); // 门楣
  // 侧面格扇金线
  for (const s of [-1, 1]) {
    for (const gy of [0.98, 1.34, 1.70, 2.02]) {
      putGeo(batch, BOX, C_GOLD_D, s * 1.115, gy, 0, 0.018, 0.018, 1.92);
    }
  }
  // 梁枋 + 彩画金线（y ≈ 2.24）
  for (let side = 0; side < 4; side++) {
    const m = rotMat(side * Math.PI / 2);
    const p = new THREE.Vector3(0, 2.26, 1.16).applyMatrix4(m);
    putGeo(batch, BOX, C_RED_DEEP, p.x, p.y, p.z, 2.68, 0.16, 0.14, 0, side * Math.PI / 2, 0);
    const q = new THREE.Vector3(0, 2.26, 1.24).applyMatrix4(m);
    putGeo(batch, BOX, C_GOLD, q.x, q.y, q.z, 2.54, 0.028, 0.015, 0, side * Math.PI / 2, 0);
    // 斗拱：沿梁间隔排布的金色斗与拱
    for (const x of [-1.02, -0.58, -0.14, 0.30, 0.74, 1.10]) {
      const d = new THREE.Vector3(x, 2.37, 1.22).applyMatrix4(m);
      putGeo(batch, BOX, C_GOLD_D, d.x, d.y, d.z, 0.16, 0.075, 0.16, 0, side * Math.PI / 2, 0);
      putGeo(batch, BOX, C_RED, d.x, d.y + 0.055, d.z, 0.24, 0.045, 0.20, 0, side * Math.PI / 2, 0);
    }
  }

  /* ---------- 3) 下层重檐（4 片带翘角飞檐 + 立体瓦垄） ---------- */
  for (let side = 0; side < 4; side++) {
    addRoofSlope(batch, side, 1.88, 1.16, 2.45, 2.88, 0.18, ridges, C_BRICK);
  }
  // 檐口四角大红灯笼（靠角摆，避开正面檐下挂点）
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    addLantern(batch, sx * 1.84, 2.20, sz * 1.84, 0.135);
  }
  // 门楣上方烫金匾额「新年快乐」（在梁枋前方，不穿模）
  const plaque = new THREE.Mesh(
    new THREE.PlaneGeometry(1.42, 0.42),
    new THREE.MeshStandardMaterial({ map: plaqueTexture("新年快乐", 512, 160), roughness: 0.48, metalness: 0.16, transparent: true, alphaTest: 0.05 })
  );
  plaque.position.set(0, 1.96, 1.27);
  plaque.userData.shadowCaster = true;

  /* ---------- 4) 二层楼身 + 迎新铜钟 ---------- */
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    putGeo(batch, CYL, C_RED, sx * 0.86, 3.26, sz * 0.86, 0.085, 0.86, 0.085);
    putGeo(batch, CYL, C_GOLD_D, sx * 0.86, 3.69, sz * 0.86, 0.105, 0.045, 0.105);
  }
  // 二层围栏（朱红栏板 + 金望柱）
  for (let side = 0; side < 4; side++) {
    const m = rotMat(side * Math.PI / 2);
    const p = new THREE.Vector3(0, 3.00, 0.94).applyMatrix4(m);
    putGeo(batch, BOX, C_RED_DEEP, p.x, p.y, p.z, 1.82, 0.22, 0.055, 0, side * Math.PI / 2, 0);
    const q = new THREE.Vector3(0, 3.12, 0.94).applyMatrix4(m);
    putGeo(batch, BOX, C_GOLD, q.x, q.y, q.z, 1.84, 0.025, 0.065, 0, side * Math.PI / 2, 0);
    for (const x of [-0.86, -0.30, 0.30, 0.86]) {
      const g = new THREE.Vector3(x, 3.04, 0.94).applyMatrix4(m);
      putGeo(batch, CYL, C_GOLD_D, g.x, g.y, g.z, 0.03, 0.30, 0.03);
    }
  }
  // 二层横梁（挂钟用）
  putGeo(batch, BOX, C_RED_DEEP, 0, 3.64, 0, 1.90, 0.11, 0.14);
  // 铜钟：真实钟形轮廓（LatheGeometry），钟口朝下，钟下系红绸
  const bellProfile = [
    new THREE.Vector2(0.04, 0.66), new THREE.Vector2(0.09, 0.63), new THREE.Vector2(0.10, 0.58),
    new THREE.Vector2(0.16, 0.55), new THREE.Vector2(0.20, 0.48), new THREE.Vector2(0.23, 0.36),
    new THREE.Vector2(0.26, 0.20), new THREE.Vector2(0.31, 0.04), new THREE.Vector2(0.33, 0.00),
    new THREE.Vector2(0.28, 0.00), new THREE.Vector2(0.25, 0.05),
  ];
  const bell = new THREE.Mesh(
    new THREE.LatheGeometry(bellProfile, 24),
    new THREE.MeshStandardMaterial({ color: 0xc29245, metalness: 0.78, roughness: 0.34, side: THREE.DoubleSide })
  );
  bell.position.set(0, 2.96, 0.12);
  bell.userData.shadowCaster = true;
  // 钟身金箍 + 钟钮 + 钟舌 + 红绸
  for (const [y, r] of [[0.08, 0.32], [0.28, 0.25], [0.50, 0.19]]) {
    putGeo(batch, new THREE.TorusGeometry(r, 0.012, 6, 24), C_GOLD, 0, 2.96 + y, 0.12, 1, 1, 1, Math.PI / 2);
  }
  putGeo(batch, new THREE.TorusGeometry(0.06, 0.018, 8, 16), C_GOLD, 0, 3.63, 0.12);
  putGeo(batch, SPH, C_GOLD_D, 0, 2.92, 0.12, 0.05, 0.07, 0.05);
  putGeo(batch, BOX, C_RED_LIT, 0, 2.66, 0.24, 0.06, 0.52, 0.015, 0, 0, 0.12);
  putGeo(batch, BOX, C_GOLD, 0, 2.41, 0.27, 0.09, 0.03, 0.02, 0, 0, 0.12);
  // 钟正面「迎新」烫金牌
  const bellPlaque = new THREE.Mesh(
    new THREE.PlaneGeometry(0.26, 0.13),
    new THREE.MeshStandardMaterial({ map: plaqueTexture("迎新", 256, 128), roughness: 0.4, metalness: 0.25, transparent: true, alphaTest: 0.05 })
  );
  bellPlaque.position.set(0, 3.34, 0.40);

  /* ---------- 5) 上层攒尖重檐 + 鎏金宝顶 ---------- */
  for (let side = 0; side < 4; side++) {
    addSpireSlope(batch, side, 1.50, 3.74, 4.50, 0.16, ridges - 1);
  }
  // 宝顶：覆莲座 + 葫芦宝珠 + 尖刹
  putGeo(batch, CYL, C_GOLD_D, 0, 4.51, 0, 0.18, 0.06, 0.18);
  putGeo(batch, SPH, C_GOLD, 0, 4.63, 0, 0.14, 0.16, 0.14);
  putGeo(batch, SPH, C_GOLD, 0, 4.79, 0, 0.085, 0.10, 0.085);
  putGeo(batch, new THREE.ConeGeometry(0.045, 0.20, 10), C_GOLD, 0, 4.94, 0);
  // 宝顶光晕（替代圣诞树顶星，main.js 做呼吸）
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({
    map: glowSprite("255,205,120", 128), transparent: true,
    blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.72,
  }));
  halo.position.set(0, 4.78, 0);
  halo.scale.setScalar(1.25);
  root.add(halo);
  // 正面暖金点光源（照亮匾额、门扇与檐下挂件）
  const lamp = new THREE.PointLight(0xffc987, 2.4, 9, 1.6);
  lamp.position.set(0, 2.4, 2.3);
  root.add(lamp);
  const lamp2 = new THREE.PointLight(0xff9a5c, 1.0, 7, 1.8);
  lamp2.position.set(0, 3.9, 1.5);
  root.add(lamp2);

  /* ---------- 6) 左右灯笼长廊（朱红柱 + 横杆 + 串灯） ---------- */
  for (const s of [-1, 1]) {
    const posts = [[s * 2.58, 1.85], [s * 2.88, -0.15]];
    for (const [px, pz] of posts) {
      putGeo(batch, CYL, C_STONE, px, 0.07, pz, 0.13, 0.14, 0.13);
      putGeo(batch, CYL, C_RED, px, 1.15, pz, 0.075, 2.10, 0.075);
      putGeo(batch, CYL, C_GOLD, px, 2.22, pz, 0.095, 0.05, 0.095);
      addLantern(batch, px, 2.44, pz, 0.12);
    }
    // 前后柱之间的横杆（略斜以贴合两点）
    const [ax, az] = posts[0], [bx, bz] = posts[1];
    const len = Math.hypot(bx - ax, bz - az);
    const ang = Math.atan2(bx - ax, bz - az);
    putGeo(batch, BOX, C_RED_DEEP, (ax + bx) / 2, 2.12, (az + bz) / 2, 0.055, 0.055, len, 0, ang, 0);
    for (let k = 1; k <= 3; k++) {
      const t = k / 4;
      addLantern(batch, ax + (bx - ax) * t, 1.92, az + (bz - az) * t, 0.085);
    }
  }

  const body = new THREE.Mesh(batch.build(), new THREE.MeshStandardMaterial({
    vertexColors: true, roughness: 0.66, metalness: 0.16,
  }));
  body.userData.shadowCaster = true;
  root.add(body, plaque, bell, bellPlaque);
  scene.add(root);

  const spots = makeLandmarkSpots(LANDMARK_ROT, R);
  try { window.__NY_LANDMARK_SPOTS = spots; } catch (e) { /* 无 window 时忽略 */ }

  return {
    group: root,
    body,
    plaque,
    bell,
    halo,
    lamp,
    rotY: LANDMARK_ROT,
    spots,
    shadowCasters: [body, plaque, bell, bellPlaque],
    lights: null,          // main.js tickUniform 判空跳过
    star: null,
    theme: "festive",
  };
}

/** 远景群岛用「小钟楼」：与主体同语汇，合并为单个 Mesh */
export function makeMiniTower(rng, opts = {}) {
  const R = typeof rng === "function" ? rng : Math.random;
  const batch = new MeshBatch();
  const BOX = new THREE.BoxGeometry(1, 1, 1);
  const CYL = new THREE.CylinderGeometry(1, 1, 1, 8);
  const SPH = new THREE.SphereGeometry(1, 8, 6);
  putGeo(batch, BOX, C_STONE_D, 0, 0.08, 0, 1.05, 0.16, 1.05);
  putGeo(batch, BOX, C_STONE, 0, 0.22, 0, 0.92, 0.12, 0.92);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    putGeo(batch, CYL, C_RED, sx * 0.32, 0.78, sz * 0.32, 0.04, 1.00, 0.04);
  }
  putGeo(batch, BOX, C_RED_DEEP, 0, 0.78, 0, 0.66, 0.96, 0.66);
  putGeo(batch, BOX, C_GOLD, 0, 1.28, 0, 0.78, 0.06, 0.78);
  for (let side = 0; side < 4; side++) addSpireSlope(batch, side, 0.62, 1.32, 1.82, 0.08, 5);
  putGeo(batch, SPH, C_GOLD, 0, 1.90, 0, 0.08, 0.10, 0.08);
  // 檐角红灯笼
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    putGeo(batch, SPH, C_RED_LIT, sx * 0.48, 1.16, sz * 0.48, 0.075, 0.09, 0.075);
    putGeo(batch, CYL, C_GOLD, sx * 0.48, 1.25, sz * 0.48, 0.035, 0.02, 0.035);
  }
  const mesh = new THREE.Mesh(batch.build(), new THREE.MeshStandardMaterial({
    vertexColors: true, roughness: 0.7, metalness: 0.14,
  }));
  const g = new THREE.Group();
  g.rotation.y = R() * Math.PI * 2;
  g.add(mesh);
  return g;
}
