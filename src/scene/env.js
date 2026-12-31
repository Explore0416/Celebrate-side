// 环境场景 v3：夜空、星星、月亮、雪地光斑、飘雪（元旦掺红金纸屑）、雪人、礼物盒、烟花、祝福墙
// 两套主题共用本文件：opts.theme = "tree" 圣诞雪夜（默认）| "festive" 元旦酒红暖夜
// 返回 { stars, snow, ground, fireworks, wall, ... }：snow 为飘雪材质（uniforms.uTime），
// stars 为星星 Points（material.uniforms.uTime），festive 下 fireworks.update(t, dt) 驱动烟花与天光微闪；
// wall 仅 festive：{ group, wall, banner, lights, material, lightsMat }（弧形木栅祝福墙 + 横批 + 墙缘灯串）。
import * as THREE from "three";

/* ---------- 主题色板 ---------- */
// festive 严格取设计定稿色：--ny-ink #1a0a10 / --ny-night #2b1119 / --ny-horizon #7e2b33
// --ny-red #e0432e / --ny-red-deep #a92720 / --ny-gold #f0bd63 / --ny-glow #ffc987 / --ny-cream #fff5df
export const PALETTES = {
  tree: {
    skyTop: 0x070b26, skyMid: 0x222a5c, skyHorizon: 0x7b6aa8, skyWarm: 0xffcf9c, skyWarmMix: 0.32, skyBand: 0.17,
    fog: 0x1c2140,
    ground: 0x93a6ce,
    glowStops: ["rgba(255,216,164,0.55)", "rgba(110,124,208,0.22)", "rgba(0,0,0,0)"], glowOpacity: 0.55,
    sparkle: [1.0, 1.0, 1.0],
    starCool: [0.92, 0.95, 1.0], starGold: [1.0, 0.82, 0.48], goldStarRatio: 0.0,
    moonColor: 0xfff3d6, moonHalo: "255,238,200", moonHaloScale: 15, moonR: 2.2, moonPos: [-24, 20, -34],
    snowTint: [0.96, 0.98, 1.0], snowOpacity: 0.32, confetti: 0.0,
    red: 0xd23a2c,
    fireworks: null,
  },
  festive: {
    // 夜空按定稿酒红收紧：顶部/中部压深压红，暖带只贴地平线（原 warm 混入过高 + 月亮大光晕把整片天洗成豆沙粉棕）
    skyTop: 0x150811, skyMid: 0x2a0f18, skyHorizon: 0x7e2b33, skyWarm: 0xd8502c, skyWarmMix: 0.24, skyBand: 0.11,
    fog: 0x2b1119,
    ground: 0xb796b8,                                        // 雪色偏暖粉紫
    glowStops: ["rgba(255,178,76,0.92)", "rgba(224,67,46,0.55)", "rgba(0,0,0,0)"], glowOpacity: 0.98,
    sparkle: [1.0, 0.8, 0.46],
    starCool: [1.0, 0.92, 0.8], starGold: [1.0, 0.78, 0.42], goldStarRatio: 0.3,   // 星星掺三成金星
    // 暖金圆月：落在默认机位标题右侧空域；本体压成暖琥珀，亮度交给暖金光晕
    moonColor: 0xe2a04a, moonHalo: "255,190,104", moonHaloScale: 17, moonR: 2.6, moonPos: [-17.4, 10.2, -58.6],
    moonPosNarrow: [-26, 12, -40],   // 手机竖屏：月亮移到画面中轴偏右、抬高并拉近，本体入画
    snowTint: [1.0, 0.95, 0.9], snowOpacity: 0.3, confetti: 0.16,
    red: 0xe0432e,
    // 烟花：金 / 朱红 / 樱粉轮换（线性色）
    fireworks: { pool: 900, life: 1.1, grav: 1.45, colors: [[1.0, 0.72, 0.34], [1.0, 0.3, 0.18], [1.0, 0.46, 0.62]] },
  },
};

/* ---------- 共用时间 uniform（main.js 只更新 env.snow，其他材质共享同一对象即可同步） ---------- */
const timeU = { value: 0 };

/* ---------- 程序化纹理 ---------- */

export function canvasTex(w, h, draw) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function glowSprite(color = "255,236,170", size = 128) {
  return canvasTex(size, size, (ctx, w) => {
    const g = ctx.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
    g.addColorStop(0, `rgba(${color},0.85)`);
    g.addColorStop(0.35, `rgba(${color},0.28)`);
    g.addColorStop(1, `rgba(${color},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, w);
  });
}

/* 大柔光晕：中心实、外圈更散（月亮用） */
function softHalo(color, size = 256) {
  return canvasTex(size, size, (ctx, w) => {
    const g = ctx.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
    g.addColorStop(0, `rgba(${color},0.9)`);
    g.addColorStop(0.2, `rgba(${color},0.42)`);
    g.addColorStop(0.5, `rgba(${color},0.14)`);
    g.addColorStop(1, `rgba(${color},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, w);
  });
}

function snowflakeSprite() {
  return canvasTex(64, 64, (ctx) => {
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 30);
    g.addColorStop(0, "rgba(255,255,255,0.95)");
    g.addColorStop(0.5, "rgba(255,255,255,0.55)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(32, 32, 30, 0, Math.PI * 2); ctx.fill();
  });
}

export function barkTexture() {
  const t = canvasTex(256, 512, (ctx, w, h) => {
    ctx.fillStyle = "#6e4a30";
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) {
      const x = Math.random() * w;
      const ww = 3 + Math.random() * 10;
      const hh = 40 + Math.random() * 200;
      const y = Math.random() * h;
      const shade = 40 + Math.random() * 40;
      ctx.fillStyle = `rgba(${shade + 30},${shade + 8},${shade - 12},${0.25 + Math.random() * 0.3})`;
      ctx.beginPath();
      if (ctx.ellipse) ctx.ellipse(x, y, ww, hh / 2, (Math.random() - 0.5) * 0.2, 0, Math.PI * 2);
      else ctx.arc(x, y, ww, 0, Math.PI * 2);
      ctx.fill();
    }
    for (let i = 0; i < 26; i++) {
      ctx.strokeStyle = `rgba(52,32,18,${0.35 + Math.random() * 0.3})`;
      ctx.lineWidth = 2 + Math.random() * 3;
      ctx.beginPath();
      let x = Math.random() * w;
      ctx.moveTo(x, 0);
      for (let y = 0; y < h; y += 24) { x += (Math.random() - 0.5) * 10; ctx.lineTo(x, y); }
      ctx.stroke();
    }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

/* ---------- 顶点色合并批次（雪人/礼物/枝叶/灯笼等共用；color 为线性 RGB 数组） ---------- */

const WHITE = [1, 1, 1], ZERO3 = [0, 0, 0], ZERO4 = [0, 0, 0, 0];
const _bv = new THREE.Vector3(), _bn = new THREE.Vector3(), _bnm = new THREE.Matrix3();
const _bo = new THREE.Object3D();

/** 十六进制色（sRGB）→ 线性 RGB 三元组，供顶点色使用 */
export function linRGB(hex) {
  const c = new THREE.Color(hex);
  return [c.r, c.g, c.b];
}

/** 灰阶线性三元组（配合贴图压暗/提亮） */
export function gray(v) { return [v, v, v]; }

export class MeshBatch {
  constructor() {
    this.pos = []; this.nor = []; this.uv = []; this.col = []; this.glw = []; this.swy = [];
    this.idx = [];
    this.count = 0;
  }

  _push(x, y, z, nx, ny, nz, u, v, c, g, s) {
    this.pos.push(x, y, z);
    this.nor.push(nx, ny, nz);
    this.uv.push(u, v);
    this.col.push(c[0], c[1], c[2]);
    this.glw.push(g[0], g[1], g[2]);
    this.swy.push(s[0], s[1], s[2], s[3]);
  }

  /**
   * 追加一份几何：matrix 变换后并入。
   * color / glow / sway 为整份几何共用；cell 可把 0..1 的 UV 重映射进图集格子 { u0, v0, W, H }。
   * glow = 自发光 rgb（进 aGlow，配合叶片/灯笼材质的 shader 注入）；sway = [挂点x,y,z,相位]（0 相位表示不摆）。
   */
  add(geo, matrix, color, cell, glow, sway) {
    const pa = geo.attributes.position, na = geo.attributes.normal, ua = geo.attributes.uv;
    const c = color || WHITE, g = glow || ZERO3, s = sway || ZERO4;
    const m = matrix || IDENT;
    _bnm.getNormalMatrix(m);
    const base = this.count;
    for (let i = 0; i < pa.count; i++) {
      _bv.fromBufferAttribute(pa, i).applyMatrix4(m);
      let nx = 0, ny = 1, nz = 0;
      if (na) {
        _bn.fromBufferAttribute(na, i).applyMatrix3(_bnm).normalize();
        nx = _bn.x; ny = _bn.y; nz = _bn.z;
      }
      let u = ua ? ua.getX(i) : 0.5, v = ua ? ua.getY(i) : 0.5;
      if (cell) { u = cell.u0 + u * cell.W; v = cell.v0 + v * cell.H; }
      this._push(_bv.x, _bv.y, _bv.z, nx, ny, nz, u, v, c, g, s);
    }
    if (geo.index) for (let i = 0; i < geo.index.count; i++) this.idx.push(base + geo.index.getX(i));
    else for (let i = 0; i < pa.count; i++) this.idx.push(base + i);
    this.count += pa.count;
    return this;
  }

  /** 追加一张四边形：p0/p1 为底边，p3 = p0 + 板长方向、p2 = p1 + 板长方向；colBase→colTip 沿板长渐变 */
  quad(p0, p1, p2, p3, rect, colBase, colTip, normal, glow, sway, flipU) {
    const base = this.count;
    const u0 = flipU ? rect.u0 + rect.W : rect.u0, u1 = flipU ? rect.u0 : rect.u0 + rect.W;
    const v0 = rect.v0, v1 = rect.v0 + rect.H;
    const g = glow || ZERO3, s = sway || ZERO4;
    const n = normal || new THREE.Vector3().subVectors(p1, p0).cross(new THREE.Vector3().subVectors(p3, p0)).normalize();
    this._push(p0.x, p0.y, p0.z, n.x, n.y, n.z, u0, v0, colBase, g, s);
    this._push(p1.x, p1.y, p1.z, n.x, n.y, n.z, u1, v0, colBase, g, s);
    this._push(p2.x, p2.y, p2.z, n.x, n.y, n.z, u1, v1, colTip, g, s);
    this._push(p3.x, p3.y, p3.z, n.x, n.y, n.z, u0, v1, colTip, g, s);
    this.idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
    this.count += 4;
    return this;
  }

  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(this.nor, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(this.uv, 2));
    g.setAttribute("color", new THREE.Float32BufferAttribute(this.col, 3));
    g.setAttribute("aGlow", new THREE.Float32BufferAttribute(this.glw, 3));
    g.setAttribute("aSway", new THREE.Float32BufferAttribute(this.swy, 4));
    g.setIndex(this.idx);
    g.computeBoundingSphere();
    return g;
  }

  get triangles() { return this.idx.length / 3; }
}

const IDENT = new THREE.Matrix4();

/** 把一份几何按 位置/旋转/缩放 摆好并入批次；root 可再叠一层父矩阵（雪人整体摆位用） */
export function putGeo(batch, geo, color, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0, cell = null, glow = null, sway = null, root = null) {
  _bo.position.set(x, y, z);
  _bo.rotation.set(rx, ry, rz);
  _bo.scale.set(sx, sy, sz);
  _bo.updateMatrix();
  if (root) _bo.matrix.premultiply(root);
  batch.add(geo, _bo.matrix, color, cell, glow, sway);
}

/* ---------- 天空 / 星星 / 月亮 ---------- */

function buildSky(scene, pal) {
  const geo = new THREE.SphereGeometry(70, 32, 20);
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: {
      uTop: { value: new THREE.Color(pal.skyTop) },
      uMid: { value: new THREE.Color(pal.skyMid) },
      uHor: { value: new THREE.Color(pal.skyHorizon) },
      uWarm: { value: new THREE.Color(pal.skyWarm) },
      uWarmMix: { value: pal.skyWarmMix },
      uBand: { value: pal.skyBand || 0.17 },
      uFlash: { value: new THREE.Vector3(0, 0, 0) },     // 烟花天光微闪（rgb = 光色 × 强度）
    },
    vertexShader: `varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `
      varying vec3 vP;
      uniform vec3 uTop; uniform vec3 uMid; uniform vec3 uHor; uniform vec3 uWarm; uniform vec3 uFlash;
      uniform float uWarmMix; uniform float uBand;
      void main(){
        vec3 dir = normalize(vP);
        float h = dir.y;
        vec3 col = mix(uHor, uMid, smoothstep(0.0, 0.30, h));
        col = mix(col, uTop, smoothstep(0.24, 0.85, h));
        // 贴地一圈暖光（暖带高度由色板 skyBand 控制，元旦收窄，避免整片天发灰粉），树后（-z）更浓
        float band = smoothstep(uBand, 0.0, abs(h - 0.012));
        float behind = 0.6 + 0.4 * smoothstep(0.1, -1.0, dir.z);
        col = mix(col, uWarm, band * behind * uWarmMix);
        // 烟花炸开时整片天光提亮一下
        col += uFlash * (0.30 + 0.70 * smoothstep(-0.05, 0.45, h));
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
  const sky = new THREE.Mesh(geo, mat);
  sky.renderOrder = -10;
  scene.add(sky);
  return sky;
}

function buildStars(scene, pal, rng) {
  const N = 700;
  const pos = new Float32Array(N * 3), phase = new Float32Array(N), size = new Float32Array(N);
  const col = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const th = rng() * Math.PI * 2;
    const ph = Math.acos(rng() * 0.85 + 0.08);
    const r = 62;
    pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
    pos[i * 3 + 1] = r * Math.cos(ph);
    pos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
    phase[i] = rng() * Math.PI * 2;
    size[i] = 0.5 + rng() * 1.4;
    // 元旦夜：星星掺三成金星
    const gold = pal.goldStarRatio > 0 && rng() < pal.goldStarRatio;
    const base = gold ? pal.starGold : pal.starCool;
    const k = 0.9 + rng() * 0.2;
    col[i * 3] = base[0] * k; col[i * 3 + 1] = base[1] * k; col[i * 3 + 2] = base[2] * k;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setAttribute("aPhase", new THREE.BufferAttribute(phase, 1));
  g.setAttribute("aSize", new THREE.BufferAttribute(size, 1));
  g.setAttribute("aColor", new THREE.BufferAttribute(col, 3));
  const m = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false,
    uniforms: { uTime: timeU },
    vertexShader: `
      attribute float aPhase; attribute float aSize; attribute vec3 aColor;
      uniform float uTime; varying float vA; varying vec3 vC;
      void main(){
        vA = 0.55 + 0.45 * sin(uTime * 1.6 + aPhase);
        vC = aColor;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = aSize * 2.6;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      varying float vA; varying vec3 vC;
      void main(){
        vec2 c = gl_PointCoord - 0.5; float d = length(c);
        float a = smoothstep(0.5, 0.08, d) * vA;
        gl_FragColor = vec4(vC, a);
      }`,
  });
  const stars = new THREE.Points(g, m);
  scene.add(stars);
  return stars;
}

function buildMoon(scene, pal) {
  const grp = new THREE.Group();
  const moon = new THREE.Mesh(
    new THREE.SphereGeometry(pal.moonR, 24, 24),
    new THREE.MeshBasicMaterial({ color: pal.moonColor, fog: false })
  );
  grp.add(moon);
  // 大柔光晕（单张 sprite：中心实 + 外圈散）
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({
    map: softHalo(pal.moonHalo, 256), transparent: true,
    blending: THREE.AdditiveBlending, depthWrite: false, fog: false, opacity: 0.95,
  }));
  halo.scale.setScalar(pal.moonHaloScale);
  grp.add(halo);
  // 手机竖屏（窄视口）默认机位的水平视场只有桌面的一半左右：单独给一份更靠近画面中轴的
  // 月亮方位，否则月亮本体落在画幅外、只剩光晕（桌面机位仍用 moonPos）
  const moonAt = (pal.moonPosNarrow && innerWidth / innerHeight < 0.75) ? pal.moonPosNarrow : pal.moonPos;
  grp.position.set(moonAt[0], moonAt[1], moonAt[2]);
  scene.add(grp);
  return grp;
}

/* ---------- 雪地 + 树底光斑 + 细闪 ---------- */

function buildGround(scene, Q, pal, rng) {
  const mat = new THREE.MeshStandardMaterial({ color: pal.ground, roughness: 1.0, metalness: 0.0 });
  const ground = new THREE.Mesh(new THREE.CircleGeometry(62, 56), mat);
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = !!Q.shadows;
  scene.add(ground);

  // 树底红金光斑（元旦更浓；圣诞为淡暖冷光池）
  const glowTex = canvasTex(256, 256, (ctx, w) => {
    const g = ctx.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
    g.addColorStop(0, pal.glowStops[0]);
    g.addColorStop(0.42, pal.glowStops[1]);
    g.addColorStop(1, pal.glowStops[2]);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, w);
  });
  const glow = new THREE.Mesh(
    new THREE.PlaneGeometry(10, 10),
    new THREE.MeshBasicMaterial({
      map: glowTex, transparent: true, blending: THREE.AdditiveBlending,
      depthWrite: false, opacity: pal.glowOpacity, fog: false,
    })
  );
  glow.rotation.x = -Math.PI / 2;
  glow.position.y = 0.02;
  glow.renderOrder = 1;
  scene.add(glow);

  // 地面细闪（精致模式）
  let sparkles = null;
  if (Q.sparkle) {
    const N = 260;
    const pos = new Float32Array(N * 3), phase = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      const r = 2 + rng() * 14;
      const a = rng() * Math.PI * 2;
      pos[i * 3] = Math.cos(a) * r;
      pos[i * 3 + 1] = 0.02 + rng() * 0.03;
      pos[i * 3 + 2] = Math.sin(a) * r;
      phase[i] = rng() * Math.PI * 2;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("aPhase", new THREE.BufferAttribute(phase, 1));
    const m = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { uTime: timeU, uColor: { value: new THREE.Vector3(pal.sparkle[0], pal.sparkle[1], pal.sparkle[2]) } },
      vertexShader: `
        attribute float aPhase; uniform float uTime; varying float vA;
        void main(){
          vA = max(0.0, sin(uTime * 1.3 + aPhase));
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = 3.2;
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `
        uniform vec3 uColor;
        varying float vA;
        void main(){
          vec2 c = gl_PointCoord - 0.5;
          float a = smoothstep(0.5, 0.1, length(c)) * vA * 0.85;
          gl_FragColor = vec4(uColor, a);
        }`,
    });
    const pts = new THREE.Points(g, m);
    scene.add(pts);
    sparkles = m;
  }
  return { ground, sparkles, glow };
}

/* ---------- 飘雪（festive 混入少量红金纸屑） ---------- */

function buildSnowfall(scene, Q, pal, rng) {
  const N = Q.snowCount || 480;
  const pos = new Float32Array(N * 3), seed = new Float32Array(N);
  const tint = new Float32Array(N * 3), kind = new Float32Array(N);
  const papers = [[0.85, 0.10, 0.06], [0.95, 0.52, 0.14], [0.95, 0.28, 0.42]];   // 朱红 / 金 / 樱粉纸屑（线性色）
  for (let i = 0; i < N; i++) {
    pos[i * 3] = (rng() - 0.5) * 44;
    pos[i * 3 + 1] = rng() * 13;
    pos[i * 3 + 2] = (rng() - 0.5) * 44;
    seed[i] = rng() * 1000;
    const isPaper = pal.confetti > 0 && rng() < pal.confetti;
    kind[i] = isPaper ? 1 : 0;
    const c = isPaper ? papers[Math.floor(rng() * papers.length)] : pal.snowTint;
    tint[i * 3] = c[0]; tint[i * 3 + 1] = c[1]; tint[i * 3 + 2] = c[2];
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
  g.setAttribute("aTint", new THREE.BufferAttribute(tint, 3));
  g.setAttribute("aKind", new THREE.BufferAttribute(kind, 1));
  const m = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    blending: THREE.NormalBlending,
    uniforms: {
      uTime: timeU,
      uMap: { value: snowflakeSprite() },
      uSize: { value: Q.snowSize || 11 },
      uOpacity: { value: pal.snowOpacity },
    },
    vertexShader: `
      attribute float aSeed; attribute float aKind; attribute vec3 aTint;
      uniform float uTime; uniform float uSize;
      varying float vA; varying float vKind; varying vec3 vTint; varying float vSpin;
      void main(){
        vec3 p = position;
        float spd = mix(0.55 + fract(aSeed * 0.017) * 0.5, 0.32 + fract(aSeed * 0.013) * 0.22, aKind);
        float fall = mod(p.y - uTime * spd, 13.0);
        p.y = fall;
        float sway = mix(0.55, 1.15, aKind);
        p.x += sin(uTime * 0.7 + aSeed) * sway + sin(uTime * 0.23 + aSeed * 2.1) * aKind * 0.9;
        p.z += cos(uTime * 0.5 + aSeed * 1.3) * sway;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        vA = smoothstep(0.0, 0.6, fall) * (0.75 + 0.25 * sin(aSeed + uTime)) * smoothstep(1.3, 3.6, -mv.z);
        vKind = aKind; vTint = aTint;
        vSpin = aSeed * 6.0 + uTime * (1.8 + fract(aSeed * 0.07) * 2.6);
        gl_PointSize = min(uSize * (300.0 / -mv.z) * (0.6 + fract(aSeed * 0.031) * 0.7) * mix(1.0, 0.85, aKind), 20.0);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      uniform sampler2D uMap; uniform float uOpacity;
      varying float vA; varying float vKind; varying vec3 vTint; varying float vSpin;
      void main(){
        if (vKind > 0.5) {
          // 纸屑：翻滚的小方片
          vec2 p = gl_PointCoord - 0.5;
          float c = cos(vSpin), s = sin(vSpin);
          p = vec2(c * p.x - s * p.y, s * p.x + c * p.y);
          vec2 d = abs(p) - vec2(0.17, 0.105);
          float a = smoothstep(0.035, -0.01, max(d.x, d.y));
          if (a < 0.02) discard;
          gl_FragColor = vec4(vTint * 1.2, a * vA * 0.95);
        } else {
          vec4 s = texture2D(uMap, gl_PointCoord);
          gl_FragColor = vec4(vTint, s.a * vA * uOpacity);
        }
      }`,
  });
  const pts = new THREE.Points(g, m);
  pts.frustumCulled = false;
  scene.add(pts);
  return m;
}

/* ---------- 雪人 + 礼物盒（顶点色合并，1 次绘制；元旦加一只烫金福盒） ---------- */

function buildProps(scene, Q, rng, theme, pal) {
  const batch = new MeshBatch();
  const festive = theme === "festive";
  const SPH = new THREE.SphereGeometry(1, 14, 10);
  const SPH_S = new THREE.SphereGeometry(1, 8, 6);
  const BOX = new THREE.BoxGeometry(1, 1, 1);
  const CYL = new THREE.CylinderGeometry(1, 1, 1, 8);
  const TORUS = new THREE.TorusGeometry(1, 0.24, 6, 16);

  const C_SNOW = linRGB(0xf3f6ff);
  const C_COAL = linRGB(0x20202a);
  const C_CARROT = linRGB(0xe8862f);
  const C_RED = linRGB(pal && pal.red ? pal.red : 0xd23a2c);
  const C_RED_DEEP = linRGB(0xa92720);
  const C_GOLD = linRGB(0xf0bd63);
  const C_CREAM = linRGB(0xfff5df);
  const C_TWIG = linRGB(0x5a3a22);

  /* ----- 雪人（先按局部坐标搭，再整体摆到右侧雪地） ----- */
  const snowRoot = new THREE.Matrix4().compose(
    new THREE.Vector3(4.4, 0, -3.6),
    new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), -0.2),
    new THREE.Vector3(1, 1, 1)
  );
  const sPut = (geo, color, x, y, z, sx, sy, sz, rx = 0, ry = 0, rz = 0) =>
    putGeo(batch, geo, color, x, y, z, sx, sy, sz, rx, ry, rz, null, null, null, snowRoot);

  // 贴地雪堆：底球半埋进雪里，接地扎实不飘（顶 y=0.18、底 y=-0.04 埋入地面）
  sPut(SPH, linRGB(0xdce0ec), 0, 0.07, 0, 0.70, 0.11, 0.70);
  // 三节雪球
  sPut(SPH, C_SNOW, 0, 0.5, 0, 0.53, 0.5, 0.53);
  sPut(SPH, C_SNOW, 0, 1.14, 0, 0.37, 0.36, 0.37);
  sPut(SPH, C_SNOW, 0, 1.64, 0, 0.255, 0.25, 0.255);
  // 眼睛 / 鼻子 / 纽扣
  sPut(SPH_S, C_COAL, -0.09, 1.72, 0.215, 0.032, 0.036, 0.02);
  sPut(SPH_S, C_COAL, 0.09, 1.72, 0.215, 0.032, 0.036, 0.02);
  sPut(new THREE.ConeGeometry(0.045, 0.2, 10), C_CARROT, 0, 1.65, 0.33, 1, 1, 1, Math.PI / 2, 0, 0);
  sPut(SPH_S, C_COAL, 0, 1.28, 0.335, 0.034, 0.034, 0.02);
  sPut(SPH_S, C_COAL, 0, 1.1, 0.345, 0.034, 0.034, 0.02);
  // 红围巾 + 垂尾
  sPut(TORUS, C_RED, 0, 1.43, 0, 0.21, 0.21, 0.24, Math.PI / 2, 0, 0);   // Torus 环面在 XY，转平
  sPut(BOX, C_RED, 0.17, 1.25, 0.2, 0.1, 0.34, 0.055, 0, 0, 0.25);

  if (!festive) {
    // 圣诞款：红毛线帽 + 奶白帽檐/绒球 + 树枝手
    sPut(CYL, C_RED, 0, 1.95, 0, 0.16, 0.24, 0.16);
    sPut(TORUS, C_CREAM, 0, 1.86, 0, 0.185, 0.185, 0.185, Math.PI / 2, 0, 0);
    sPut(SPH_S, C_CREAM, 0, 2.09, 0, 0.06, 0.06, 0.06);
    sPut(CYL, C_TWIG, -0.46, 1.56, 0, 0.02, 0.62, 0.02, 0, 0, 1.2);
    sPut(CYL, C_TWIG, 0.46, 1.56, 0, 0.02, 0.62, 0.02, 0, 0, -1.2);
  } else {
    // 元旦款：红色虎头帽（帽体 + 奶白毛边 + 双耳 + 金『王』）+ 举一串小鞭炮
    const hood = new THREE.SphereGeometry(0.3, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.44);
    sPut(hood, C_RED, 0, 1.72, 0, 1.05, 1.0, 1.05);
    sPut(TORUS, C_CREAM, 0, 1.785, 0, 0.285, 0.285, 0.3, Math.PI / 2, 0, 0);
    sPut(SPH_S, C_RED, -0.145, 2.0, -0.02, 0.085, 0.09, 0.06);
    sPut(SPH_S, C_RED, 0.145, 2.0, -0.02, 0.085, 0.09, 0.06);
    sPut(SPH_S, C_GOLD, -0.145, 2.0, 0.04, 0.048, 0.052, 0.03);
    sPut(SPH_S, C_GOLD, 0.145, 2.0, 0.04, 0.048, 0.052, 0.03);
    // 虎额金『王』：三横一竖（顺着帽面倾斜）
    sPut(BOX, C_GOLD, 0, 1.928, 0.246, 0.12, 0.022, 0.02, -0.55, 0, 0);
    sPut(BOX, C_GOLD, 0, 1.9, 0.263, 0.12, 0.022, 0.02, -0.55, 0, 0);
    sPut(BOX, C_GOLD, 0, 1.87, 0.28, 0.12, 0.022, 0.02, -0.55, 0, 0);
    sPut(BOX, C_GOLD, 0, 1.9, 0.264, 0.022, 0.075, 0.02, -0.55, 0, 0);
    // 右臂平举，绳上挂 6 只小鞭炮
    sPut(CYL, C_TWIG, 0.44, 1.56, 0.02, 0.02, 0.42, 0.02, 0, 0, -1.15);
    sPut(CYL, C_RED, 0.655, 1.29, 0.05, 0.008, 0.76, 0.008, 0, 0, 0.05);
    for (let k = 0; k < 6; k++) {
      const y = 1.56 - k * 0.115;
      const side = k % 2 === 0 ? 1 : -1;
      const x = 0.655 + side * 0.05;
      const rz = side * 0.34;
      sPut(CYL, C_RED, x, y, 0.05, 0.03, 0.1, 0.03, 0, 0, rz);
      sPut(CYL, C_GOLD, x - side * 0.018, y + 0.048, 0.05, 0.033, 0.016, 0.033, 0, 0, rz);
      sPut(CYL, C_GOLD, x + side * 0.018, y - 0.048, 0.05, 0.033, 0.016, 0.033, 0, 0, rz);
    }
  }

  /* ----- 礼物盒 / 红包（圣诞绕树底；元旦绕钟楼台基外圈，避开须弥座与灯笼柱） ----- */
  const giftRing = (i, n) => {
    const a = (i / n) * Math.PI * 2 + 0.45 + (rng() - 0.5) * 0.45;
    const r = (festive ? 3.55 : 1.96) + rng() * (festive ? 0.35 : 0.55);
    return { x: Math.cos(a) * r, z: Math.sin(a) * r, ry: rng() * Math.PI };
  };
  const addGift = (x, z, ry, w, h, body, ribbon, lidK = 1.06) => {
    const d = w;
    putGeo(batch, BOX, body, x, h / 2, z, w, h, d, 0, ry, 0);
    putGeo(batch, BOX, body, x, h + 0.01, z, w * lidK, 0.06, d * lidK, 0, ry, 0);
    // 十字绸带（略宽出盒面）
    const c = Math.cos(ry), s = Math.sin(ry);
    putGeo(batch, BOX, ribbon, x, h / 2, z, w * 1.03, h * 1.01, w * 0.16, 0, ry, 0);
    putGeo(batch, BOX, ribbon, x, h / 2, z, w * 0.16, h * 1.01, d * 1.03, 0, ry, 0);
    // 蝴蝶结：两片压扁的球 + 结心
    putGeo(batch, SPH_S, ribbon, x - s * w * 0.16, h + 0.1, z - c * w * 0.16, w * 0.17, 0.055, w * 0.1, 0, ry, 0.35);
    putGeo(batch, SPH_S, ribbon, x + s * w * 0.16, h + 0.1, z + c * w * 0.16, w * 0.17, 0.055, w * 0.1, 0, ry, -0.35);
    putGeo(batch, SPH_S, ribbon, x, h + 0.11, z, w * 0.07, 0.06, w * 0.07, 0, ry, 0);
  };

  if (!festive) {
    // 圣诞款：红/森绿/金/奶白 缎带礼盒 6 只
    const palettes = [
      [linRGB(0xc8322a), C_CREAM], [linRGB(0x2f6b3a), C_GOLD], [linRGB(0xd9a441), C_RED_DEEP],
      [linRGB(0xf1e6cf), C_RED], [linRGB(0xa92720), C_GOLD], [linRGB(0x2f5f7a), C_CREAM],
    ];
    for (let i = 0; i < 6; i++) {
      const p = giftRing(i, 6);
      const w = 0.34 + rng() * 0.26, h = 0.24 + rng() * 0.22;
      addGift(p.x, p.z, p.ry, w, h, palettes[i][0], palettes[i][1]);
    }
  } else {
    // 元旦款：红金绸带锦盒 4 只 + 竖式红包 3 只（其中一只锦盒单独用烫金福字贴图）
    const palettes = [
      [linRGB(0xe0432e), C_GOLD], [linRGB(0xa92720), C_GOLD], [linRGB(0xd9a441), C_RED_DEEP], [linRGB(0xfff5df), C_RED],
    ];
    for (let i = 0; i < 4; i++) {
      const p = giftRing(i, 7);
      const w = 0.36 + rng() * 0.22, h = 0.26 + rng() * 0.18;
      addGift(p.x, p.z, p.ry, w, h, palettes[i][0], palettes[i][1]);
    }
    // 竖式红包 3 只：在钟楼台阶右前方斜排，避开台基与福盒，正面朝默认机位
    const envs = [
      [2.35, 2.85, 0.55, -0.12],
      [2.12, 3.05, 0.62, 0.10],
      [1.88, 3.25, 0.68, -0.06],
    ];
    envs.forEach(([ex, ez, ery, erz], idx) => {
      const w = 0.22, h = 0.30 + idx * 0.015;
      // 封身（底边着地，略向福盒一侧倾靠）
      putGeo(batch, BOX, C_RED, ex, h / 2 + 0.02, ez, w, h, 0.024, 0, ery, erz);
      // 金色封口带（靠上，不再与竖条交叉成「干」字）
      putGeo(batch, BOX, C_GOLD, ex, h - 0.062, ez, w * 0.92, 0.02, 0.03, 0, ery, erz);
      putGeo(batch, BOX, linRGB(0xffe9b0), ex, h - 0.062, ez, w * 0.92, 0.008, 0.033, 0, ery, erz);
      // 封口圆章
      putGeo(batch, CYL, C_GOLD, ex, h - 0.062, ez, 0.042, 0.03, 0.042, Math.PI / 2, ery, 0);
    });
  }

  const propsMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, metalness: 0.04 });
  const group = new THREE.Group();
  const mesh = new THREE.Mesh(batch.build(), propsMat);
  group.add(mesh);

  // 元旦：一只印烫金『福』的锦盒，摆在钟楼台阶右前方（红包斜靠其右侧），单独贴图材质（+1 draw）
  if (festive) {
    const w = 0.48, h = 0.42;
    const fuBox = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, w),
      new THREE.MeshStandardMaterial({ map: fuGiftTexture(), roughness: 0.5, metalness: 0.1 })
    );
    fuBox.position.set(1.35, h / 2 + 0.02, 2.95);
    fuBox.rotation.y = 0.55;
    group.add(fuBox);
  }
  scene.add(group);
  return group;
}

/* 烫金福字礼盒贴图：朱红底 + 金色描边 + 十字绸带 + 福字 */
function fuGiftTexture() {
  return canvasTex(512, 512, (ctx, S) => {
    const g = ctx.createLinearGradient(0, 0, 0, S);
    g.addColorStop(0, "#d43a28"); g.addColorStop(1, "#a92720");
    ctx.fillStyle = g; ctx.fillRect(0, 0, S, S);
    ctx.strokeStyle = "#f0bd63"; ctx.lineWidth = 18;
    ctx.strokeRect(26, 26, S - 52, S - 52);
    // 金色十字绸带
    ctx.fillStyle = "rgba(240,189,99,0.92)";
    ctx.fillRect(S * 0.44, 0, S * 0.12, S);
    ctx.fillRect(0, S * 0.44, S, S * 0.12);
    // 烫金『福』
    const tg = ctx.createLinearGradient(0, S * 0.22, 0, S * 0.78);
    tg.addColorStop(0, "#fff3cf"); tg.addColorStop(0.5, "#f6c96e"); tg.addColorStop(1, "#c08a2c");
    ctx.font = `bold ${Math.round(S * 0.46)}px "ZCOOL KuaiLe","STKaiti","KaiTi","SimSun",serif`;
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillStyle = "rgba(70,14,10,0.6)"; ctx.fillText("福", S / 2 + 6, S * 0.55 + 8);
    ctx.fillStyle = tg; ctx.fillText("福", S / 2, S * 0.55);
  });
}

/* ---------- 烟花（festive）：单 Points 粒子池，GPU 解算抛物线 + 天光微闪 ---------- */

function buildFireworks(scene, Q, rng, pal, skyMat) {
  const cfg = pal.fireworks;
  const per = Math.max(60, Math.min(150, Q.fireworksCount || (Q.tier === "refined" || Q.shadows || Q.toneMapping === "agx" ? 132 : 100)));
  const bursts = Math.max(3, Math.floor(cfg.pool / per));
  const N = bursts * per;

  const aBirth = new Float32Array(N).fill(-1000);
  const aOrigin = new Float32Array(N * 3);
  const aVel = new Float32Array(N * 3);
  const aColor = new Float32Array(N * 3);
  const aSeed = new Float32Array(N);
  for (let i = 0; i < N; i++) aSeed[i] = rng();

  const g = new THREE.BufferGeometry();
  const attr = (arr, n) => {
    const b = new THREE.BufferAttribute(arr, n);
    b.setUsage(THREE.DynamicDrawUsage);
    return b;
  };
  g.setAttribute("position", attr(new Float32Array(N * 3), 3));      // 占位（真实位置在 shader 里算）
  g.setAttribute("aBirth", attr(aBirth, 1));
  g.setAttribute("aOrigin", attr(aOrigin, 3));
  g.setAttribute("aVel", attr(aVel, 3));
  g.setAttribute("aColor", attr(aColor, 3));
  g.setAttribute("aSeed", attr(aSeed, 1));

  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 }, uLife: { value: cfg.life }, uGrav: { value: cfg.grav }, uSize: { value: 1.05 },
    },
    vertexShader: `
      attribute float aBirth; attribute vec3 aOrigin; attribute vec3 aVel; attribute vec3 aColor; attribute float aSeed;
      uniform float uTime; uniform float uLife; uniform float uGrav; uniform float uSize;
      varying vec3 vColor; varying float vA;
      void main(){
        float age = uTime - aBirth;
        float k = clamp(age / uLife, 0.0, 1.0);
        float alive = (age > 0.0 && age < uLife) ? 1.0 : 0.0;
        // 抛物线：初速带阻力衰减 + 重力下坠
        float tt = k * uLife;
        float drag = 1.0 - 0.55 * k;
        vec3 p = aOrigin + aVel * tt * drag + vec3(0.0, -0.5 * uGrav * tt * tt, 0.0);
        // 后半段随机眨眼，尾段渐隐
        float tw = mix(1.0, 0.5 + 0.5 * sin(uTime * 36.0 + aSeed * 41.0), smoothstep(0.32, 0.9, k));
        vA = alive * pow(1.0 - k, 1.35) * tw;
        vColor = aColor * (0.92 + 0.2 * (1.0 - k));   // 只轻微提亮起爆，保留金/朱红/樱粉本色（原先乘到 2.7× 被 ACES 滚成白球）
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = alive * uSize * (0.5 + 0.6 * (1.0 - k)) * 190.0 / max(5.0, -mv.z);
        gl_Position = projectionMatrix * mv;
        if (alive < 0.5) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      }`,
    fragmentShader: `
      varying vec3 vColor; varying float vA;
      void main(){
        vec2 c = gl_PointCoord - 0.5;
        float d = length(c);
        float glow = smoothstep(0.5, 0.0, d);
        float core = smoothstep(0.16, 0.0, d);
        float a = pow(glow, 2.0) * vA;
        gl_FragColor = vec4(vColor * (0.82 + core * 0.42), a);
      }`,
  });
  const points = new THREE.Points(g, mat);
  points.frustumCulled = false;
  scene.add(points);

  const flash = { r: 0, g: 0, b: 0, amt: 0 };
  let nextLaunch = 1.25 + rng() * 0.8;
  let slot = 0;
  let colorIdx = 0;

  function launch(t) {
    const base = slot * per;
    slot = (slot + 1) % bursts;
    // 树后低空：默认机位（+x,+z 方向）看过去的树后扇形，落在画面内、地平线上方
    const th = -2.2 + (rng() - 0.5) * 1.05;
    const rr = 9.5 + rng() * 4.5;
    const ox = Math.cos(th) * rr;
    const oz = Math.sin(th) * rr;
    const oy = 3.2 + rng() * 3.6;
    // 三色严格轮换（金 → 朱红 → 樱粉），肉眼可辨；不用随机抽色
    const c = cfg.colors[colorIdx++ % cfg.colors.length];
    const speed = 2.3 + rng() * 1.0;   // 初速略提，爆团更舒展
    const t0 = t;
    for (let j = 0; j < per; j++) {
      const i = base + j;
      // 球壳均匀分布 + 少量内层，立体感更好
      const u = rng() * 2 - 1, th = rng() * Math.PI * 2;
      const s = Math.sqrt(Math.max(0, 1 - u * u));
      const sp = speed * (0.52 + 0.48 * Math.sqrt(rng()));
      aOrigin[i * 3] = ox; aOrigin[i * 3 + 1] = oy; aOrigin[i * 3 + 2] = oz;
      aVel[i * 3] = s * Math.cos(th) * sp;
      aVel[i * 3 + 1] = u * sp * 0.94 + 0.12;
      aVel[i * 3 + 2] = s * Math.sin(th) * sp;
      const tint = 0.84 + rng() * 0.32;
      aColor[i * 3] = c[0] * tint; aColor[i * 3 + 1] = c[1] * tint; aColor[i * 3 + 2] = c[2] * tint;
      aBirth[i] = t0 + rng() * 0.12;   // 分批点亮，形成由内向外的放射层次
      aSeed[i] = rng();
    }
    g.attributes.aBirth.needsUpdate = true;
    g.attributes.aOrigin.needsUpdate = true;
    g.attributes.aVel.needsUpdate = true;
    g.attributes.aColor.needsUpdate = true;
    g.attributes.aSeed.needsUpdate = true;
    // 天际微光闪：颜色与烟花同色，慢慢退去
    flash.r = c[0]; flash.g = c[1]; flash.b = c[2]; flash.amt = 0.34;
  }

  function update(t, dt) {
    mat.uniforms.uTime.value = t;
    if (t >= nextLaunch) {
      launch(t);
      nextLaunch = t + 3.6 + rng() * 3.4;   // 每 4-7 秒一发
    }
    if (flash.amt > 0.001) {
      flash.amt *= Math.exp(-(dt || 0.016) * 3.2);
      if (flash.amt < 0.004) flash.amt = 0;
    }
    if (skyMat) skyMat.uniforms.uFlash.value.set(flash.r * flash.amt, flash.g * flash.amt, flash.b * flash.amt);
  }

  return { update, launch, points, mat };
}

/* ---------- 祝福墙（festive）：弧形木栅墙 + 墙缘灯串 + 烫金横批「新年快乐」 ---------- */
// 与 main.js buildWallSpots 同一套弧线（弧心方位 atan2(4.6,6.3)+PI+WALL_ARC_SHIFT、半径 4.35、张角 0.92）；
// WALL_ARC_SHIFT 与 main.js 同规则：桌面 -0.8（弧墙中段 + 横批整体绕出树冠右侧），手机竖屏 -0.42（只露右缘）。
// 墙板放在挂点后方 +0.09，cards.js 挂在 window.__NY_WALL_SPOTS 的心愿木牌正好悬在墙面前方不穿模。
const WALL_NARROW = typeof innerWidth === "number" && innerHeight > 0 && innerWidth / innerHeight < 0.75;
const WALL_ARC_SHIFT = WALL_NARROW ? -0.42 : -0.8;
const WALL_ARC = { back: Math.atan2(4.6, 6.3) + Math.PI + WALL_ARC_SHIFT, R: 4.35, span: 0.92 };

/* 横批贴图：朱红匾底 + 金描边 + 烫金「新年快乐」（圆角外透明） */
function bannerNianTexture() {
  return canvasTex(512, 160, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    const rr = (x, y, ww, hh, r) => {
      ctx.beginPath();
      if (ctx.roundRect) { ctx.roundRect(x, y, ww, hh, r); return; }
      ctx.moveTo(x + r, y); ctx.arcTo(x + ww, y, x + ww, y + hh, r); ctx.arcTo(x + ww, y + hh, x, y + hh, r);
      ctx.arcTo(x, y + hh, x, y, r); ctx.arcTo(x, y, x + ww, y, r); ctx.closePath();
    };
    rr(8, 8, w - 16, h - 16, 22);
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#c7352b"); bg.addColorStop(0.5, "#a92720"); bg.addColorStop(1, "#7a1a16");
    ctx.fillStyle = bg; ctx.fill();
    ctx.lineWidth = 9; ctx.strokeStyle = "#f0bd63"; ctx.stroke();
    rr(19, 19, w - 38, h - 38, 14);
    ctx.lineWidth = 2.5; ctx.strokeStyle = "rgba(255,232,176,0.72)"; ctx.stroke();
    // 烫金「新年快乐」
    const tg = ctx.createLinearGradient(0, h * 0.22, 0, h * 0.82);
    tg.addColorStop(0, "#fff6d6"); tg.addColorStop(0.45, "#f6c96e"); tg.addColorStop(1, "#bf8729");
    ctx.font = `bold ${Math.round(h * 0.54)}px "ZCOOL KuaiLe","STKaiti","KaiTi","SimSun",serif`;
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillStyle = "rgba(56,12,8,0.6)"; ctx.fillText("新年快乐", w / 2 + 4, h * 0.53 + 5);
    ctx.fillStyle = tg; ctx.fillText("新年快乐", w / 2, h * 0.53);
    ctx.lineWidth = 2; ctx.strokeStyle = "rgba(255,246,214,0.7)"; ctx.strokeText("新年快乐", w / 2, h * 0.53);
    ctx.fillStyle = "#f0bd63";
    for (const dx of [40, w - 40]) { ctx.beginPath(); ctx.arc(dx, h / 2, 6.5, 0, Math.PI * 2); ctx.fill(); }
  });
}

function buildBlessingWall(scene, rng, spots) {
  const RR = typeof rng === "function" ? rng : Math.random;
  const back = WALL_ARC.back, span = WALL_ARC.span;
  const R = WALL_ARC.R + 0.16;                 // 墙板半径：挂点(4.35) 后方 0.16，木牌转向机位也不穿模
  const a0 = back - span / 2 - 0.09, a1 = back + span / 2 + 0.09;
  const batch = new MeshBatch();
  const BOX = new THREE.BoxGeometry(1, 1, 1);
  const SPH2 = new THREE.SphereGeometry(1, 8, 6);
  const C_POST = linRGB(0x5a3a24), C_RAIL = linRGB(0x6a4528);
  const C_A = linRGB(0x8f623c), C_B = linRGB(0x7c5433), C_GOLD = linRGB(0xf0bd63);

  // 木板栅栏：沿弧排开，中段略高、随机高低错落
  const NP = 25;
  const tops = [];
  for (let i = 0; i < NP; i++) {
    const k = i / (NP - 1);
    const a = a0 + k * (a1 - a0);
    const arch = Math.cos((k - 0.5) * Math.PI * 0.92);         // 中段 1 → 两端 ≈0.12
    const h = 1.72 + 0.24 * arch + RR() * 0.10;
    const w = 0.105 + RR() * 0.035;
    const r = R + (RR() - 0.5) * 0.02;
    putGeo(batch, BOX, i % 2 ? C_A : C_B, Math.sin(a) * r, 0.03 + h / 2, Math.cos(a) * r, w, h, 0.048, 0, a, 0);
    tops.push({ a, h });
  }
  // 首/中/尾立柱 + 金顶珠
  for (const k of [0, 0.5, 1]) {
    const a = a0 + k * (a1 - a0);
    putGeo(batch, BOX, C_POST, Math.sin(a) * (R + 0.03), 1.13, Math.cos(a) * (R + 0.03), 0.12, 2.26, 0.12, 0, a, 0);
    putGeo(batch, SPH2, C_GOLD, Math.sin(a) * (R + 0.03), 2.31, Math.cos(a) * (R + 0.03), 0.055, 0.07, 0.055);
  }
  // 上下横档（贴木板正面的分段弦杆）
  const railN = 12;
  for (const y of [0.58, 1.74]) {
    for (let i = 0; i < railN; i++) {
      const aa = a0 + (i / railN) * (a1 - a0), ab = a0 + ((i + 1) / railN) * (a1 - a0);
      const am = (aa + ab) / 2, rr2 = R - 0.036;
      const len = 2 * rr2 * Math.sin((ab - aa) / 2) + 0.014;
      putGeo(batch, BOX, C_RAIL, Math.sin(am) * rr2, y, Math.cos(am) * rr2, len, 0.075, 0.032, 0, am, 0);
    }
  }
  // 挂点金钉（木牌绳顶系在钉上）：钉在挂点正后方墙面上
  for (const sp of (spots || [])) {
    if (!sp) continue;
    const x = +(sp[0]), y = +(sp[1]), z = +(sp[2]);
    if (!isFinite(x) || !isFinite(y) || !isFinite(z)) continue;
    const len = Math.hypot(x, z) || 1, k = (R - 0.05) / len;
    putGeo(batch, SPH2, C_GOLD, x * k, y, z * k, 0.03, 0.03, 0.03);
  }
  SPH2.dispose();

  const group = new THREE.Group();
  group.name = "blessing-wall";
  const wallMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.86, metalness: 0.04 });
  const wall = new THREE.Mesh(batch.build(), wallMat);
  group.add(wall);

  // 横批：烫金「新年快乐」朱红匾，挂在墙顶中段上方、面朝场景中心
  const banner = new THREE.Mesh(
    new THREE.PlaneGeometry(1.26, 0.40),
    new THREE.MeshBasicMaterial({ map: bannerNianTexture(), transparent: true, alphaTest: 0.05, side: THREE.FrontSide })
  );
  banner.position.set(Math.sin(back) * (R - 0.055), 2.20, Math.cos(back) * (R - 0.055));
  banner.rotation.y = back + Math.PI;     // +z 朝场景中心（默认机位）
  group.add(banner);
  scene.add(group);

  // 墙缘灯串（单 Points，additive 暖金/朱红交替；共用 timeU，main.js 更新 env.snow 即同步慢闪）
  const TOP = 30, SIDE = 10, NL = TOP + SIDE;
  const lpos = new Float32Array(NL * 3), lcol = new Float32Array(NL * 3), lph = new Float32Array(NL);
  const warm = [[1.0, 0.78, 0.42], [1.0, 0.43, 0.26]];
  for (let i = 0; i < NL; i++) {
    let a, y;
    if (i < TOP) {
      const k = i / (TOP - 1);
      a = a0 + k * (a1 - a0);
      y = 0.03 + tops[Math.min(NP - 1, Math.round(k * (NP - 1)))].h + 0.055;
    } else {
      const j = i - TOP;
      a = j % 2 === 0 ? a0 : a1;
      y = 1.86 - Math.floor(j / 2) * 0.34;       // 两端立柱各垂 5 颗
    }
    const r = R - 0.05;
    lpos[i * 3] = Math.sin(a) * r; lpos[i * 3 + 1] = y; lpos[i * 3 + 2] = Math.cos(a) * r;
    const c = warm[i % 2];
    lcol[i * 3] = c[0]; lcol[i * 3 + 1] = c[1]; lcol[i * 3 + 2] = c[2];
    lph[i] = RR() * Math.PI * 2;
  }
  const lg = new THREE.BufferGeometry();
  lg.setAttribute("position", new THREE.BufferAttribute(lpos, 3));
  lg.setAttribute("aColor", new THREE.BufferAttribute(lcol, 3));
  lg.setAttribute("aPhase", new THREE.BufferAttribute(lph, 1));
  const lmat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uTime: timeU, uPix: { value: 1 } },
    vertexShader: `
      attribute vec3 aColor; attribute float aPhase;
      uniform float uTime; uniform float uPix;
      varying vec3 vColor; varying float vTw;
      void main(){
        vColor = aColor;
        vTw = 0.74 + 0.26 * sin(uTime * 2.513 + aPhase);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = min(uPix * 130.0 * (0.6 + 0.4 * vTw) / -mv.z, 22.0);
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
  const lights = new THREE.Points(lg, lmat);
  lights.frustumCulled = false;
  group.add(lights);

  return { group, wall, banner, lights, material: wallMat, lightsMat: lmat };
}

/* ---------- 汇总 ---------- */

export function buildEnvironment(scene, Q, rng, opts = {}) {
  const R = typeof rng === "function" ? rng : Math.random;
  // opts 可传 { theme } 或直接传 "tree" / "festive" 字符串；也可用 Q.theme
  const o = typeof opts === "string" ? opts : (opts && opts.theme);
  const theme = o || (Q && Q.theme) || "tree";
  const pal = PALETTES[theme === "festive" ? "festive" : "tree"];
  const isFestive = theme === "festive";

  // 雾色随主题（与 main.js 的 LOOK.fog 同色，双保险）；灯光色由 main.js 的主题外观包配置，这里不再改动
  if (scene.fog && scene.fog.color) scene.fog.color.setHex(pal.fog);

  const sky = buildSky(scene, pal);
  const stars = buildStars(scene, pal, R);
  const moon = buildMoon(scene, pal);
  const groundR = buildGround(scene, Q || {}, pal, R);
  const snow = buildSnowfall(scene, Q || {}, pal, R);
  const props = buildProps(scene, Q || {}, R, isFestive ? "festive" : "tree", pal);
  const fireworks = isFestive ? buildFireworks(scene, Q || {}, R, pal, sky.material) : null;
  // 祝福墙（festive）：主树后方弧形木栅墙 + 横批 + 墙缘灯串；挂点与 main.js / cards.js 共用
  let wall = null;
  if (isFestive) {
    const oObj = opts && typeof opts === "object" ? opts : {};
    const spots = Array.isArray(oObj.wallSpots) ? oObj.wallSpots
      : (typeof window !== "undefined" && Array.isArray(window.__NY_WALL_SPOTS) ? window.__NY_WALL_SPOTS : []);
    wall = buildBlessingWall(scene, R, spots);
  }

  return {
    stars, snow, ground: groundR.ground, glow: groundR.glow, sparkles: groundR.sparkles,
    sky, moon, props, fireworks, wall, theme: isFestive ? "festive" : "tree", palette: pal,
  };
}
