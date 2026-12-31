// 主程序：渲染管线（主题分支 + 双画质档）、交互、数据
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";

import { buildEnvironment, glowSprite } from "./scene/env.js";
import { createTree, makeMiniTree } from "./scene/tree.js";
import { createLandmark, makeMiniTower, LANDMARK_ROT } from "./scene/landmark.js";
import { CardSystem } from "./scene/cards.js";
import { initUI, toast, openDetail } from "./ui.js";
import { api } from "./api.js";
import { drawPoster } from "./poster.js";
import { DEFAULT_NAME, TREE_CARD_TYPES } from "./data.js";
import { THEME, COPY, SCENE_LOOK, switchView } from "./theme.js";

const $ = (s) => document.querySelector(s);

/* 主题外观包（theme.js 导入时已判定 THEME 并写入 <html data-ny-mode> / window.__NY_THEME） */
const LOOK = THEME.look || SCENE_LOOK[THEME.mode] || SCENE_LOOK.tree;

/* ---------- 画质配置（qualityPlan 两档：共用同一针叶图集/材质架构，只调数量参数） ----------
 * 字段速查（集成师核对用；Q 在 boot 里克隆，并按本次主题/档位补 Q.theme / Q.tier）：
 *   tier               档名 "balanced" / "refined"（env/tree/cards 按档取默认与密度；boot 必写）
 *   theme              主题名 "tree" / "festive"（boot 写入 Q.theme = THEME.mode，并作 opts.theme 传给 env/tree）
 *   maxPixelRatio      dpr 上限（均衡 1.5 / 精致 1.75），自适应分辨率也封顶到此值
 *   postfx             后期链总开关（RenderPass → UnrealBloomPass → OutputPass）；软渲染兜底关闭
 *   bloomStrength / bloomRadius / bloomThreshold   泛光参数（强度 0.22–0.28 / 半径 0.75 / 阈值 0.9）
 *   shadowTier         阴影档位：0 关 / 1 = 1024 / 2 = 2048（由 SHADOW_TIERS 映射为 shadowMapSize）
 *   shadowRadius       PCF 软阴影半径（4）
 *   boardsPerBranch    主枝交叉 alpha 针板张数（tree.js qPick：均衡 10 / 精致 16）
 *   sideBoards         侧枝针板张数（tree.js qPick：均衡 4 / 精致 6）
 *   shellLayers        内衬暗壳层数（tree.js qPick：均衡 6 / 精致 12）
 *   snowLoad           针板带雪概率（不填 → tree.js 按主题/档位取默认：tree 0.20/0.44、festive 0.14/0.32）
 *                      （tree.js 的 needlesPerBranch 仅在缺 tier 时作高低档兜底；boot 必写 tier，故不再提供）
 *   baubles / lights   三色瓷球数（14 / 22）、灯串灯珠数（120 / 200）
 *   innerLights        树心真实 PointLight（1 盏；其余暖光由灯笼/灯珠 emissive + bloom 承担）
 *   aniso              针叶图集各向异性过滤（4 / 8）
 *   snowCount / snowSize / sparkle   飘雪点数（480 / 520）、雪花尺寸、地面细闪（均衡关 / 精致开，260 点）
 *   miniTrees / miniBoards           远景小树开关、每枝针板数（4 / 5，整片远景林共享图集材质）
 *   fireworksCount     festive 烟花每发粒数（env.js 读取：100 / 140，4–7 秒一发，粒子池 900）
 */
const QUALITY = {
  balanced: {
    tier: "balanced",
    // 渲染 / 后期
    antialias: true,
    maxPixelRatio: 1.5,
    pixelRatio: Math.min(window.devicePixelRatio || 1, 1.5),
    toneMapping: "aces",
    envInt: 0.5,
    postfx: true,
    bloom: true,
    bloomStrength: 0.22,
    bloomRadius: 0.75,
    bloomThreshold: 0.9,
    msaa: 4,
    // 阴影（档位 0 = 关）
    shadowTier: 0,
    shadows: false,
    shadowMapSize: 0,
    shadowRadius: 4,
    // 树体：针叶板化 + 暗壳
    boardsPerBranch: 10,
    sideBoards: 4,
    shellLayers: 6,
    // 树身装饰
    baubles: 14,
    lights: 120,
    innerLights: 1,
    aniso: 4,
    // 环境（sparkle 开启时 env.js 画 260 点地面微闪）
    snowCount: 480,
    snowSize: 11,
    sparkle: false,
    miniTrees: true,
    miniBoards: 4,
    // 烟花（festive，env.js 读取 fireworksCount）
    fireworksCount: 100,
  },
  refined: {
    tier: "refined",
    antialias: true,
    maxPixelRatio: 1.75,
    pixelRatio: Math.min(window.devicePixelRatio || 1, 1.75),
    toneMapping: "agx",
    envInt: 0.55,
    postfx: true,
    bloom: true,
    bloomStrength: 0.28,
    bloomRadius: 0.75,
    bloomThreshold: 0.9,
    msaa: 4,
    shadowTier: 2,
    shadows: true,
    shadowMapSize: 2048,
    shadowRadius: 4,
    boardsPerBranch: 16,
    sideBoards: 6,
    shellLayers: 12,
    baubles: 22,
    lights: 200,
    innerLights: 1,
    aniso: 8,
    snowCount: 520,
    snowSize: 11,
    sparkle: true,
    miniTrees: true,
    miniBoards: 5,
    fireworksCount: 140,
  },
};
const SHADOW_TIERS = { 0: 0, 1: 1024, 2: 2048 }; // 阴影档位 → 阴影贴图边长

/* 确定性随机（保证每次加载树形一致、美观） */
function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ---------- 祝福墙挂点（festive）：主树后方弧形木栅墙，12 个「心愿木牌」挂点 ----------
 * 方位：默认机位（6.1, 3.86, 8.38，方位角同 atan2(4.6, 6.3)）正后方再向画面右侧偏 WALL_ARC_SHIFT：
 * 桌面 -0.8 rad —— 弧墙中段（含烫金横批与右侧挂点）整体绕出树冠右侧，默认首屏能看清半面墙与墙上的木牌；
 * 手机竖屏 -0.42 rad —— 画幅更窄，只把横批与右段栅栏让到画面右缘。
 * 半径 4.35 的弧面，张角约 0.92 rad；上下两排错落（y = 1.18 / 1.56），祝福越多按顺序挂得越满。
 * 场景建造器可直接读取 window.__NY_WALL_SPOTS（[x, y, z] 数组）对齐木牌与麻绳。
 * 注意：src/scene/env.js 的 WALL_ARC.back 使用同一个 WALL_ARC_SHIFT 规则，改这里要同步改那边。 */
const WALL_NARROW = typeof innerWidth === "number" && innerHeight > 0 && innerWidth / innerHeight < 0.75;
const WALL_ARC_SHIFT = WALL_NARROW ? -0.42 : -0.8; // 弧心相对「正后方」的偏移（向画面右侧绕出树冠）
function buildWallSpots(count = 12) {
  const spots = [];
  const back = Math.atan2(4.6, 6.3) + Math.PI + WALL_ARC_SHIFT; // 弧墙中心方位角
  const R = 4.35;                              // 弧墙半径（树冠半径约 1.55，留出观景距离）
  const span = 0.92;                           // 弧面张角（约 4 米宽）
  for (let i = 0; i < count; i++) {
    const k = count > 1 ? i / (count - 1) : 0.5;
    const a = back + (k - 0.5) * span;
    const y = 1.18 + (i % 2) * 0.38;
    const x = +(Math.sin(a) * R).toFixed(3), z = +(Math.cos(a) * R).toFixed(3);
    // 木牌正面朝向默认机位，祝语与署名清晰可读（readWallSpots 读取第 4 项 ry）
    const ry = +Math.atan2(6.1 - x, 8.38 - z).toFixed(3);
    spots.push([x, y, z, ry]);
  }
  return spots;
}
window.__NY_WALL_SPOTS = []; // 兜底：任何异常下也保证是数组
try {
  window.__NY_WALL_SPOTS = buildWallSpots();
} catch (e) {
  console.warn("祝福墙挂点生成失败:", e);
}

/* ---------- 主题夜空 IBL（色板渐变 → 1024×512 等距柱状图 → PMREM 环境贴图） ---------- */
function buildEnvMap(renderer, look) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const canvas = document.createElement("canvas");
  canvas.width = 1024; canvas.height = 512;
  const ctx = canvas.getContext("2d");
  const g = ctx.createLinearGradient(0, 0, 0, 512);
  look.ibl.stops.forEach(([p, c]) => g.addColorStop(p, c));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1024, 512);
  // 亮斑：月亮方向 + 地平线暖光（festive 时更强更金）
  const softSpot = ({ x, y, r0, r1, rgb, a }) => {
    const rg = ctx.createRadialGradient(x, y, r0, x, y, r1);
    rg.addColorStop(0, `rgba(${rgb},${a})`);
    rg.addColorStop(1, `rgba(${rgb},0)`);
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, 1024, 512);
  };
  softSpot(look.ibl.moon);
  softSpot(look.ibl.horizon);
  const tex = new THREE.CanvasTexture(canvas);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  const env = pmrem.fromEquirectangular(tex).texture;
  pmrem.dispose(); // 环境贴图烘好后释放 PMREM 临时资源
  tex.dispose();
  return env;
}

/* ---------- 阴影白名单（renderPlan 4）：只让「树体合并几何 + 锥壳」投射、地面接收 ----------
 * 约定 1：tree.shadowCasters（数组或单个 Object3D）；
 * 约定 2：场景内任意 userData.shadowCaster === true 的 Mesh；
 * 约定 3（兜底）：都没标时取 tree.group 里的普通 Mesh（合并树体 / 锥壳 / 主干），
 *          排除 InstancedMesh（针叶板/彩球）、Points（灯串）、Sprite（光晕）与挂件。 */
function applyShadowWhitelist(scene, tree, env) {
  const allowed = new Set();
  const add = (o) => { if (o && o.isObject3D) allowed.add(o); };
  if (tree) {
    if (Array.isArray(tree.shadowCasters)) tree.shadowCasters.forEach(add);
    else if (tree.shadowCasters) add(tree.shadowCasters);
  }
  scene.traverse((o) => {
    if (o.isMesh && o.userData && o.userData.shadowCaster === true) allowed.add(o);
  });
  if (!allowed.size && tree && tree.group) {
    // 新版 tree.js：tree.materials.foliageMat / shellMat 即「树体合并几何 + 暗壳」，只白名单这两类
    const mats = tree.materials || {};
    if (mats.foliageMat || mats.shellMat) {
      tree.group.traverse((o) => {
        if (o.isMesh && !o.isInstancedMesh && (o.material === mats.foliageMat || o.material === mats.shellMat)) allowed.add(o);
      });
    }
    if (!allowed.size) {
      tree.group.traverse((o) => { if (o.isMesh && !o.isInstancedMesh) allowed.add(o); }); // 其它实现兜底
    }
  }
  scene.traverse((o) => {
    if (o.isMesh || o.isInstancedMesh) o.castShadow = allowed.has(o);
  });
  if (env && env.ground && env.ground.traverse) {
    env.ground.traverse((o) => {
      if (o.isMesh) { o.receiveShadow = true; o.castShadow = false; } // 地面只接收树影
    });
  }
  return allowed;
}

/* 统一安全写 uTime（字段可能随主题缺席，判空后再写） */
function tickUniform(mat, t) {
  if (mat && mat.uniforms && mat.uniforms.uTime) mat.uniforms.uTime.value = t;
}

/* 新年模式主标题：沿用主人名模板换后缀（『{主人名}的新年钟楼』） */
function festiveTitle(name) {
  const base = String(name || "").replace(/\s*(的圣诞树|的祝福墙|的新年祝福墙|的新年钟楼)$/, "").trim() || "小星";
  return base + "的新年钟楼";
}

/* ---------- UI 接线：右上角主题按钮 + 题字（design.copy） ---------- */
function applyThemeChrome() {
  const copy = THEME.isFestive ? COPY.festive : COPY.tree;

  // 首屏题字/副标题先按当前主题落位（自定义主人名等 loadConfig 回来再覆盖），避免树/墙文案错位闪一下
  const h1 = document.getElementById("treeTitle");
  if (h1) h1.textContent = THEME.isFestive ? festiveTitle(DEFAULT_NAME) : DEFAULT_NAME;
  document.title = h1 ? h1.textContent : document.title;
  const sub = document.getElementById("treeSub");
  if (sub && THEME.isFestive) sub.textContent = COPY.festive.sub;
  // favicon / 群岛地图 / 申请弹窗文案跟随主题（元旦不再残留「圣诞树」字样与 🎄 图标）
  const ico = document.querySelector('link[rel="icon"]');
  if (ico && copy.favicon && ico.getAttribute("href").startsWith("data:")) {
    ico.setAttribute("href", "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>" + copy.favicon + "</text></svg>");
  }
  const mapTitle = document.getElementById("mapTitle");
  if (mapTitle) mapTitle.textContent = copy.mapTitle;
  const applyTitle = document.getElementById("applyTitle");
  if (applyTitle) applyTitle.textContent = copy.applyTitle;
  const applySub = document.getElementById("applySub");
  if (applySub) applySub.textContent = copy.applySub;
  const applyBtnInit = document.getElementById("btnApply");
  if (applyBtnInit) applyBtnInit.textContent = copy.applyBtn;

  // 细节文案主题化：活动关闭 / 只挂位 / 加载遮罩 / 密码门 / 画质选择 / 仅TA可看 / 申请理由 / 回主页按钮
  const setTxt = (id, txt) => { const el = document.getElementById(id); if (el && txt) el.textContent = txt; };
  setTxt("activityOff", copy.activityOff);
  setTxt("onlyHangPrefix", copy.onlyHang);
  setTxt("bootLoaderText", copy.loader);
  setTxt("pwdGateTitle", copy.pwdTitle);
  setTxt("modeTitle", copy.modeTitle);
  setTxt("hiddenTip", copy.hiddenTip);
  const reasonEl = document.getElementById("applyReason");
  if (reasonEl && copy.applyReasonPh) reasonEl.setAttribute("placeholder", copy.applyReasonPh);
  const homeBtn = document.getElementById("btnHome");
  if (homeBtn) { homeBtn.title = copy.homeTitle; homeBtn.textContent = copy.homeIcon; }

  // #btnTheme：festive 点击写入 ct_view='tree' 切回圣诞树；tree 点击切到祝福墙（随后刷新）
  let btn = document.getElementById("btnTheme");
  if (!btn) {
    // 页面尚未放按钮时兜底动态补一个（右上角，避开海报按钮）
    btn = document.createElement("button");
    btn.id = "btnTheme";
    btn.type = "button";
    btn.className = "chip theme-chip";
    btn.style.cssText = "position:fixed;top:18px;right:74px;z-index:7;width:auto;height:38px;padding:0 14px;border-radius:999px;font-size:13px;line-height:1;white-space:nowrap;";
    document.body.appendChild(btn);
  }
  btn.textContent = copy.themeBtn;
  btn.title = copy.themeBtnTip;
  btn.setAttribute("aria-label", copy.themeBtnTip);
  btn.addEventListener("click", () => {
    if (btn.dataset.switching) return;
    const target = THEME.isFestive ? "tree" : "festive";
    // 主题切换后重载页面时跳过一次入场运镜，直接落在新主题的默认机位（减少「闪一下→重新入场」的割裂）
    try { sessionStorage.setItem("ct_skip_intro", "1"); } catch (e) { /* 无存储时退回正常入场 */ }
    const reduce = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { switchView(target); return; }
    btn.dataset.switching = "1";
    // 切换过渡：金色光晕从按钮位置扩散盖住画面（#themeWash 见 style.css）→ 写记忆并刷新
    let wash = document.getElementById("themeWash");
    if (!wash) {
      wash = document.createElement("div");
      wash.id = "themeWash";
      document.body.appendChild(wash);
    }
    try {
      const r = btn.getBoundingClientRect();
      wash.style.setProperty("--wash-x", (r.left + r.width / 2) + "px");
      wash.style.setProperty("--wash-y", (r.top + r.height / 2) + "px");
    } catch (e) { /* 取不到位置就用 CSS 默认右上角圆心 */ }
    requestAnimationFrame(() => wash.classList.add("show"));
    setTimeout(() => switchView(target), 560);
  });

  const hint = document.getElementById("hint");
  if (hint) hint.textContent = copy.hint;
  const bless = document.getElementById("btnBless");
  if (bless) bless.textContent = copy.blessBtn;
}

let app = null;
// 以下两项在 boot() 内赋值、在模块级 onSubmit 里读取：
// onlyHangUrl —— 当前子树只接受挂载时的查看页地址（loadConfig 写入）；
// focusCardHook —— 新挂上的祝福自动聚焦到它的挂件（boot 内注册）
let onlyHangUrl = null;
let focusCardHook = null;

/* ---------- 启动参数 ---------- */
const params = new URLSearchParams(location.search);
const qualityParam = params.get("quality") || params.get("mode");
const savedQuality = (() => { try { return localStorage.getItem("ct_mode"); } catch (e) { return null; } })();
const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || "");
const pathTree = location.pathname.match(/^\/t\/([a-z0-9-]+)\/?$/);
const treeSlug = pathTree ? pathTree[1] : null;
const apiBase = treeSlug ? `/api/t/${treeSlug}` : "/api";

/* 挂祝福失败时给用户看得懂的原因，别一律说"网络不行" */
const BLESS_ERRORS = {
  activity_disabled: "活动暂时没有开启哦 🌙",
  duplicate: "这句话刚刚已经挂上去啦，换个说法再挂一次吧 ✍️",
  bad_request: "还差一点内容，检查一下再提交吧 ✍️",
  too_large: "头像太大啦，换一张小一点的 🙈",
};

const ui = initUI({
  onMode(m) {
    localStorage.setItem("ct_mode", m);
    location.reload();
  },
  uploadAvatar: (dataUrl) => api.uploadAvatar(dataUrl),
  onSubmit: async (payload) => {
    const copy = THEME.isFestive ? COPY.festive : COPY.tree;
    const r = await api.post(apiBase + "/blessings", { ...payload, theme: THEME.mode });
    // 服务端说已经挂过了：其实祝福就在树上/墙上，直接收工，别让人反复重试
    if (r && r.error === "duplicate") {
      toast(copy.submitDup, 3200);
      return true;
    }
    // 只要服务端存下了就算成功；3D 场景没就绪时刷新一下也能看到
    if (r && r.item) {
      if (app) {
        try {
          app.cards.addBlessing(r.item);
          app.items.push(r.item);
          blessingCount = app.items.length;
          if (focusCardHook) focusCardHook(r.item); // 聚焦新挂件；场景/钩子异常不影响「已成功」
        } catch (e) {
          console.warn("3D 挂卡异常（祝福已保存，刷新后可见）:", e);
        }
        toast(onlyHangUrl ? "挂好啦！记得前往查看页面看看它 📎" : copy.submitOk);
      } else {
        toast(copy.submitOkRefresh, 3200);
      }
      return true;
    }
    toast(BLESS_ERRORS[r && r.error] || "网络不太顺畅，再试一次吧 ☁️");
    return false;
  },
});

applyThemeChrome();

/* ---------- 群岛数据（地图与 3D 小树共用） ---------- */
const islands = [];        // 所有公开的子树（别人的圣诞树）
let currentTitle = null;   // 当前这棵树的名字：地图里标"你在这里"
let currentOwner = null;   // 当前这棵树的主人：海报上用
let mainTreeName = null;   // 主圣诞树的名字：子树页面上可以回主树
let syncScene = null;      // boot 里注册：岛数据变化时同步 3D 小树
let capturePosterShot = null; // boot 里注册：拍一张真实 3D 树给海报
let blessingCount = 0;     // 树上的祝福数：海报上显示

function loadIslands() {
  return api.islands(THEME.mode)
    .then((r) => {
      if (!r || !Array.isArray(r.islands)) return islands;
      islands.length = 0;
      islands.push(...r.islands.filter((it) => it.slug !== treeSlug));
      const badge = $("#btnMap");
      badge.dataset.n = String(islands.length);
      const _copy = THEME.isFestive ? COPY.festive : COPY.tree;
      badge.title = islands.length ? _copy.islandBadge(islands.length) : "群岛地图";
      if (syncScene) syncScene();
      return islands;
    })
    .catch(() => islands);
}

function mapPayload() {
  return {
    islands: treeSlug
      ? [{ slug: "", href: "/", title: mainTreeName ? (THEME.isFestive ? festiveTitle(mainTreeName) : mainTreeName) : (THEME.isFestive ? "主新年钟楼" : "主圣诞树"), meta: (THEME.isFestive ? COPY.festive : COPY.tree).backHomeMeta, owner: "", blessings: 0, needPassword: false }, ...islands]
      : islands,
    current: { slug: treeSlug, title: currentTitle && THEME.isFestive ? festiveTitle(currentTitle) : currentTitle },
    canApply: !treeSlug,
  };
}

const islandsReady = loadIslands();
if (treeSlug) {
  api.get("/api/config").then((c) => { if (c && c.name) mainTreeName = c.name; });
}

$("#btnMap").addEventListener("click", async () => {
  ui.showIslandTip(null);
  if (treeSlug && !currentTitle) {
    // 3D 场景没跑起来时（如 WebGL 不可用）也要能在地图里看到这棵树的名字
    const c = await api.get(apiBase + "/config");
    if (c && (c.title || c.name)) currentTitle = c.title || c.name;
  }
  ui.openMap(mapPayload());
  loadIslands().then(() => ui.openMap(mapPayload())); // 后台刷新一次，刚批准的树也能出现
});

/* ---------- 宣传海报 ---------- */
let posterBusy = false;
$("#btnPoster").addEventListener("click", async () => {
  if (posterBusy) return;
  posterBusy = true;
  const btn = $("#btnPoster");
  btn.disabled = true;
  try {
    if (treeSlug && !currentTitle) {
      const c = await api.get(apiBase + "/config");
      if (c && (c.title || c.name)) { currentTitle = c.title || c.name; currentOwner = c.owner || currentOwner; }
    }
    const shot = capturePosterShot ? capturePosterShot() : null;
    const name = (currentOwner || currentTitle || DEFAULT_NAME).replace(/\s*(的圣诞树|的新年祝福墙|的新年钟楼|的祝福墙)$/, "");
    await drawPoster($("#posterCanvas"), {
      treeImage: shot,
      name: name || "我",
      title: currentTitle || DEFAULT_NAME,
      url: location.origin + (treeSlug ? "/t/" + treeSlug : "/"),
      blessings: blessingCount,
      mode: THEME.mode, // 海报画师按主题取色板/文案（tree 圣诞夜 / festive 新年祝福墙）
    });
    ui.openPoster();
  } catch (e) {
    console.warn("海报生成失败:", e);
    toast("海报没生成出来，再试一次吧 🙈");
  } finally {
    posterBusy = false;
    btn.disabled = false;
  }
});

/* 画质选择：桌面首访先选均衡/精致；移动端按 UA 自动落均衡档；?quality= 或 ct_mode 可跳过 */
const chosenQuality = qualityParam || savedQuality;
if (!chosenQuality && !isMobile) {
  ui.showMode();
} else {
  const qualityName = (chosenQuality || "balanced") === "refined" ? "refined" : "balanced";
  boot(qualityName).catch((e) => {
    console.error("启动失败:", e);
    bootFail((THEME.isFestive ? COPY.festive : COPY.tree).bootFail1);
  });
  // 兜底：任何环节卡住都不要无限转圈
  setTimeout(() => {
    if (["done", "failed", "no-webgl", "pwd-gate"].includes(window.__bootStage)) return;
    bootFail("加载有点慢，点一下刷新试试 🔄");
  }, 9000);
}

/** 加载失败时的兜底提示：把加载遮罩变成可点击重试，而不是一直转圈 */
function bootFail(msg, stage = "failed") {
  window.__bootStage = stage;
  const el = document.getElementById("bootLoader");
  if (!el) { toast(msg, 6000); return; }
  el.classList.remove("hide");
  const p = el.querySelector("p");
  if (p) p.textContent = msg;
  el.style.cursor = "pointer";
  el.addEventListener("click", () => location.reload(), { once: true });
}

async function boot(qualityName) {
  window.__bootStage = "start";
  if (!checkWebGL()) {
    window.__bootStage = "no-webgl";
    bootFail((THEME.isFestive ? COPY.festive : COPY.tree).bootFail2, "no-webgl");
    return;
  }
  // 克隆一份本档配置，软渲染兜底/阴影档位归一化只影响本次运行
  const Q = { ...QUALITY[qualityName] };
  Q.theme = THEME.mode; // 场景建造器（env/tree）按 Q.theme 走主题色板
  Q.tier = qualityName;
  Q.shadows = !!Q.shadows && (SHADOW_TIERS[Q.shadowTier] || 0) > 0;
  Q.shadowMapSize = Q.shadows ? (SHADOW_TIERS[Q.shadowTier] || Q.shadowMapSize || 2048) : 0;

  window.__bootStage = "renderer";
  const canvas = document.getElementById("scene");
  const renderer = new THREE.WebGLRenderer({
    canvas, antialias: Q.antialias, alpha: false,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Q.pixelRatio);
  renderer.setSize(innerWidth, innerHeight);
  // 自适应分辨率：上限取本档 dpr 封顶（均衡 1.5 / 精致 1.75），跑不动自动降
  const prCap = Math.min(window.devicePixelRatio || 1, Q.maxPixelRatio);
  let curPR = Math.min(Q.pixelRatio, prCap);
  // 软件渲染检测（SwiftShader/llvmpipe）：跳过重量级特性，避免 HalfFloat/postfx 假死
  let _glRenderer = "";
  function isSoftwareGL() {
    try {
      const gl = renderer.getContext();
      const dbg = gl.getExtension("WEBGL_debug_renderer_info");
      _glRenderer = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : "";
      return /swiftshader|llvmpipe|software|basic render/i.test(_glRenderer);
    } catch (e) { return false; }
  }
  const softGL = isSoftwareGL();
  window.__glInfo = { renderer: _glRenderer, softGL, theme: THEME.mode, quality: qualityName };
  if (softGL) {
    renderer.setPixelRatio(1);
    curPR = 1;
    Q.msaa = 0;
    Q.shadows = false;
    Q.shadowTier = 0;
    Q.shadowMapSize = 0;
    Q.postfx = false; // UnrealBloomPass 内部 HalfFloat 目标在软件渲染下会永久假死
    Q.bloom = false;
  }
  window.__NY_QUALITY = Q; // 验收/调试：本次生效的画质档

  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = Q.toneMapping === "agx" ? THREE.AgXToneMapping : THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = LOOK.exposure;
  if (Q.shadows) {
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    // 树和挂饰变化很慢：阴影隔帧更新，画质不变但省一半阴影开销
    renderer.shadowMap.autoUpdate = false;
    renderer.shadowMap.needsUpdate = true;
  }

  const scene = new THREE.Scene();
  // 雾色随主题：tree 冷蓝雪夜 / festive 酒红暖夜
  scene.fog = new THREE.Fog(LOOK.fog.color, LOOK.fog.near, LOOK.fog.far);

  const camera = new THREE.PerspectiveCamera(45, innerWidth / innerHeight, 0.05, 160);
  const narrow = innerWidth / innerHeight < 0.75;   // 手机竖屏拉远取全景
  // 默认机位：方位角与祝福墙弧心（atan2(4.6,6.3)）保持一致，距离按 4.62m 树高取全景
  // （桌面 1440×900：树顶福星落在标题下方，右侧雪人完整入画；手机 390×844：树顶在副标题下、底部礼盒不出画）
  const camHome = narrow ? new THREE.Vector3(5.4, 3.1, 7.42) : new THREE.Vector3(6.1, 3.86, 8.38);
  const targetHome = narrow ? new THREE.Vector3(0, 2.22, 0) : new THREE.Vector3(0, 2.4, 0);
  camera.position.set(9.5, 5.2, 11.5);
  camera.lookAt(targetHome);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.copy(targetHome);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.enablePan = false;
  controls.minDistance = 1.15;
  controls.maxDistance = 14;
  controls.minPolarAngle = 0.14;
  controls.maxPolarAngle = 1.52;   // 不允许钻到地面以下
  controls.rotateSpeed = 0.85;
  controls.enabled = false;        // 入场动画期间锁定

  // 主题夜空 IBL：tree 冷蓝雪夜 / festive 酒红暖夜（PMREM 统一夜景氛围与金属/瓷面反光）
  scene.environment = buildEnvMap(renderer, LOOK);
  scene.environmentIntensity = Q.envInt;

  // 灯光：按主题取色（festive 暖红金 / tree 原雪夜）；主灯暖色、精致档兼任阴影白名单投射
  const hemi = new THREE.HemisphereLight(LOOK.hemi.sky, LOOK.hemi.ground, LOOK.hemi.intensity);
  scene.add(hemi);
  const key = new THREE.DirectionalLight(LOOK.key.color, LOOK.key.intensity);
  key.position.set(6, 9, 5);
  if (Q.shadows) {
    key.castShadow = true;
    key.shadow.mapSize.set(Q.shadowMapSize, Q.shadowMapSize); // 1024 / 2048 两档
    key.shadow.camera.left = -7; key.shadow.camera.right = 7;
    key.shadow.camera.top = 7; key.shadow.camera.bottom = -7;
    key.shadow.camera.far = 25;
    key.shadow.bias = -0.0002;
    key.shadow.normalBias = 0.02;
    key.shadow.radius = Q.shadowRadius;
    key.shadow.camera.updateProjectionMatrix(); // 改了 left/right/top/bottom/far 必须重算投影（three 不会自动算）
  }
  scene.add(key);
  const fill = new THREE.DirectionalLight(LOOK.fill.color, LOOK.fill.intensity);
  fill.position.set(-8, 11, -6);
  scene.add(fill);

  window.__bootStage = "env";
  // 三路独立固定种子：环境/主体/挂件互不干扰 → 同一祝福落在同一挂点
  const rngEnv = mulberry32(20261225);
  const rngTree = mulberry32(20261226);
  const rngCards = mulberry32(20261225);
  // 场景内容：显式传 theme（env.js 优先读 opts.theme / Q.theme）；wallSpots 供 festive 祝福墙对齐挂点
  const env = buildEnvironment(scene, Q, rngEnv, { theme: THEME.mode, wallSpots: window.__NY_WALL_SPOTS }) || {};
  window.__bootStage = "tree-build";
  // 元旦：独立「新年祈愿钟楼」；圣诞：多层冷杉圣诞树。两套主体完全不复用
  const landmark = THEME.isFestive ? createLandmark(scene, Q, rngTree, { theme: THEME.mode }) : null;
  const tree = landmark ? {} : (createTree(scene, Q, rngTree, { theme: THEME.mode }) || {});
  window.__bootStage = "cards";
  const cards = new CardSystem(scene, Q, rngCards, camera, { wall: !!(env && env.wall), landmark }); // 只有 festive 建了祝福墙，心愿笺才挂墙
  // 挂件类型：festive 用设计稿三种（灯笼牌/福牌/心愿笺），tree 用经典圣诞三挂件（圣诞老人/铃铛/贺卡）
  const cardTypes = THEME.isFestive ? THEME.ornaments.slice() : TREE_CARD_TYPES.map((t) => t.id);
  if (typeof cards.setTypes === "function") cards.setTypes(cardTypes);
  else if (THEME.isFestive) console.warn("CardSystem.setTypes 未实现，festive 暂用默认挂件");
  // 尽早暴露 app：后面场景哪怕出问题，挂祝福也照常可用（祝福以服务端为准）
  app = { cards };
  Object.defineProperty(app, "items", { get: () => items });
  window.__app = app; // 验收/调试句柄
  window.__bootStage = "mini-trees";

  // 远景小主体：前 8 个作为"群岛"——圣诞主题是小树，元旦主题是小钟楼
  const miniGroups = [];
  if (Q.miniTrees && !env.forest && !tree.forest) {
    const miniNeedleMat = tree.needleMat || new THREE.MeshStandardMaterial({ roughness: 0.9, metalness: 0.05, color: 0xffffff });
    const miniBranchMat = new THREE.MeshStandardMaterial({ color: 0x4a3120, roughness: 1 });
    const spots = [[-5.5, 0, -7, 1.15], [-8.5, 0, -4, 0.9], [6.5, 0, -8, 1.2], [9, 0, -2.5, 0.85], [-4, 0, -10, 1.05], [4, 0, -11, 1.0], [11, 0, -6, 0.95], [-9, 0, -8.5, 0.8]];
    spots.forEach(([x, y, z, s]) => {
      const t = THEME.isFestive
        ? makeMiniTower(rngTree, { boards: Q.miniBoards })
        : makeMiniTree(miniNeedleMat, miniBranchMat, rngTree, Q.miniBoards, { theme: THEME.mode, boards: Q.miniBoards });
      t.scale.setScalar(s);
      t.position.set(x, y, z);
      if (!THEME.isFestive) t.rotation.y = rngTree() * Math.PI * 2;
      scene.add(t);
      miniGroups.push(t);
    });
  }

  // 阴影白名单：只让「主体合并几何」投射、地面接收；其余对象一律关 castShadow
  if (Q.shadows) applyShadowWhitelist(scene, landmark || tree, env);

  /* ---------- 群岛：别人的圣诞树 / 新年祝福墙 ---------- */
  const islandHits = [];     // 3D 场景里可点的小主体
  const islandBeacons = [];  // 顶上缓缓浮动的光珠

  // 当前主体的遮挡体：背后的别人的主体不该被点到（看不见的碰撞体，比主体略小）
  const treeBlocker = new THREE.Mesh(
    THEME.isFestive
      ? new THREE.BoxGeometry(3.4, 4.6, 3.4)
      : new THREE.CylinderGeometry(0.32, 1.52, 3.9, 10),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  if (THEME.isFestive) {
    treeBlocker.rotation.y = LANDMARK_ROT;
    treeBlocker.position.y = 2.3;
  } else {
    treeBlocker.position.y = 2.35;
  }
  scene.add(treeBlocker);
  let islandPickables = [treeBlocker];

  // 只有真实存在的岛才挂光珠和点击热区，避免"看着能点却点不动"
  function syncIslandScene() {
    islandHits.forEach((h) => { if (h.parent) h.parent.remove(h); });
    islandBeacons.forEach((b) => { if (b.parent) b.parent.remove(b); });
    islandHits.length = 0;
    islandBeacons.length = 0;
    islands.slice(0, miniGroups.length).forEach((island, i) => {
      const host = miniGroups[i];
      const beacon = new THREE.Sprite(new THREE.SpriteMaterial({
        map: glowSprite(THEME.isFestive ? "255,201,135" : "180,220,255", 128), transparent: true,
        blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.85,
      }));
      beacon.scale.setScalar(0.5);
      beacon.position.set(0, THEME.isFestive ? 2.15 : 2.7, 0);
      beacon.userData.island = island;
      host.add(beacon);
      islandBeacons.push(beacon);

      const hit = new THREE.Mesh(
        new THREE.CylinderGeometry(0.9, 0.9, THEME.isFestive ? 2.2 : 3.4, 8),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      hit.position.set(0, THEME.isFestive ? 1.1 : 1.7, 0);
      hit.userData.island = island;
      host.add(hit);
      islandHits.push(hit);
    });
    islandPickables = [treeBlocker, ...islandHits];
  }

  islandsReady.then(() => { if (miniGroups.length) syncIslandScene(); });
  syncScene = () => { if (miniGroups.length) syncIslandScene(); };

  // 后期链：RenderPass → UnrealBloomPass（阈值 0.9 只让灯笼/灯珠/福星/烟花起晕）→ OutputPass（色调映射 + 色彩空间）
  let composer = null, bloomPass = null;

  // 后期链尺寸：泛光只做半分辨率，填充率减半，观感几乎无差
  function sizeComposer() {
    if (!composer) return;
    composer.setPixelRatio(curPR);
    composer.setSize(innerWidth, innerHeight);
    if (bloomPass) bloomPass.setSize(innerWidth * curPR * 0.55, innerHeight * curPR * 0.55);
  }

  // 自适应分辨率（封顶 Q.maxPixelRatio）
  function setPR(pr) {
    pr = Math.max(1, Math.min(prCap, Math.round(pr * 100) / 100));
    if (Math.abs(pr - curPR) < 0.02) return;
    curPR = pr;
    renderer.setPixelRatio(curPR);
    if (composer) sizeComposer();
    else renderer.setSize(innerWidth, innerHeight);
  }

  if (Q.postfx && Q.bloom) {
    try {
      if (Q.msaa && !softGL) {
        const rt = new THREE.WebGLRenderTarget(2, 2, {
          samples: Q.msaa,
          type: THREE.HalfFloatType,
        });
        composer = new EffectComposer(renderer, rt);
      } else {
        composer = new EffectComposer(renderer);
      }
    } catch (e) {
      console.warn("MSAA render target unavailable, fallback:", e);
      composer = new EffectComposer(renderer);
    }
    composer.addPass(new RenderPass(scene, camera));
    bloomPass = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), Q.bloomStrength, Q.bloomRadius, Q.bloomThreshold);
    composer.addPass(bloomPass);
    composer.addPass(new OutputPass());
    sizeComposer();
  }

  window.__bootStage = "postfx";
  /* ---------- 数据 ---------- */
  let items = [];
  let isAdmin = false;

  /* ---------- 宣传海报 ---------- */
  // 用当前场景拍一张高分辨率"英雄照"：比直接用屏幕截图清晰，且不依赖用户调的角度
  function captureTreeFrame() {
    if (!cards) return null;
    const S = 1080;
    const prevPR = renderer.getPixelRatio();
    const prevSize = renderer.getSize(new THREE.Vector2());
    const prevAspect = camera.aspect, prevFov = camera.fov;
    const prevPos = camera.position.clone(), prevQuat = camera.quaternion.clone();
    try {
      renderer.setPixelRatio(1);
      renderer.setSize(S, S, false);
      camera.aspect = 1;
      camera.fov = 42;
      if (THEME.isFestive) {
        camera.position.set(3.5, 2.9, 7.5);
        camera.lookAt(0, 2.15, 0);
      } else {
        camera.position.set(2.35, 2.3, 6.7);
        camera.lookAt(0, 1.95, 0);
      }
      camera.updateProjectionMatrix();
      if (composer) {
        composer.setPixelRatio(1);
        composer.setSize(S, S);
        if (bloomPass) bloomPass.setSize(S * 0.55, S * 0.55);
        composer.render();
      } else {
        renderer.render(scene, camera);
      }
      return renderer.domElement.toDataURL("image/png");
    } catch (e) {
      console.warn("海报截图失败:", e);
      return null;
    } finally {
      renderer.setPixelRatio(prevPR);
      renderer.setSize(prevSize.x, prevSize.y, false);
      camera.aspect = prevAspect;
      camera.fov = prevFov;
      camera.position.copy(prevPos);
      camera.quaternion.copy(prevQuat);
      camera.updateProjectionMatrix();
      if (composer) sizeComposer();
    }
  }

  // 海报按钮在模块层绑定，这里只把"拍树"能力交出去
  capturePosterShot = captureTreeFrame;

  ui.hideLoader();

  if (treeSlug) {
    $("#btnHome").style.display = "";
    $("#btnHome").addEventListener("click", () => { location.href = "/"; });
  } else {
    ui.initApply(async (payload) => {
      const r = await api.post("/api/apply", payload);
      if (r && r.ok) { toast("申请已提交，等待审核 ✨ 邮件已寄出"); return true; }
      toast(r && r.error === "too_many" ? "申请太频繁啦，明天再试 🌙" : r && r.error === "bad_contact" ? "联系方式格式不太对哦" : "提交失败，再试一次吧 ☁️");
      return false;
    });
  }

  loadConfig();
  loadBlessings();

  async function loadConfig() {
    const cfg = await api.get(apiBase + "/config");
    // 子树按创建时的主题展示：圣诞树子树看圣诞树，新年祝福墙子树看钟楼，互不混用
    if (treeSlug && cfg && cfg.theme && cfg.theme !== THEME.mode) {
      const syncKey = "ct_theme_sync_" + treeSlug;
      try {
        if (!sessionStorage.getItem(syncKey)) {
          sessionStorage.setItem(syncKey, "1");
          localStorage.setItem("ct_view", cfg.theme);
          sessionStorage.setItem("ct_skip_intro", "1");
          location.reload();
          return;
        }
      } catch (e) { /* 存储不可用时按当前主题继续 */ }
    }
    if (treeSlug && cfg && cfg.needPassword && !sessionStorage.getItem("ct_view_" + treeSlug)) {
      // 密码门：验证通过后刷新进入
      ui.showPwdGate(async (pwd) => {
        const v = await api.post(apiBase + "/verify", { password: pwd });
        if (v && v.ok) {
          sessionStorage.setItem("ct_view_" + treeSlug, "1");
          location.reload();
          return true;
        }
        return false;
      });
      window.__bootStage = "pwd-gate";
      $("#bootLoader").classList.add("hide");
      return; // 验证前不加载场景数据
    }
    const rawName = (cfg && cfg.title) || (cfg && cfg.name) || DEFAULT_NAME;
    currentTitle = rawName;
    currentOwner = (cfg && cfg.owner) || null;
    // 题字：festive 主标题沿用主人名模板换后缀（『{主人名}的新年祝福墙』），副标题按 design.copy
    const shownName = THEME.isFestive ? festiveTitle(rawName) : rawName;
    document.title = shownName;
    $("#treeTitle").textContent = shownName;
    if (THEME.isFestive) {
      const sub = $("#treeSub");
      if (sub) sub.textContent = COPY.festive.sub;
    }
    if (cfg && cfg.enabled === false) {
      document.body.classList.add("activity-off");
      $("#activityOff").style.display = "";
    }
    if (treeSlug && cfg && cfg.onlyHangUrl) {
      onlyHangUrl = cfg.onlyHangUrl;
      $("#onlyHangLink").href = onlyHangUrl;
      $("#onlyHangBar").style.display = "";
    }
  }

  async function loadBlessings() {
    const r = await api.get(apiBase + "/blessings?theme=" + encodeURIComponent(THEME.mode));
    if (r && r.items) {
      items = r.items;
      blessingCount = items.length;
      isAdmin = items.some((i) => i.hidden);
      cards.setBlessings(items.filter((i) => !i.hidden || isAdmin));
    } else {
      $("#treeSub").textContent = THEME.isFestive ? COPY.festive.sub : COPY.tree.failSub;
    }
    if (items.length === 0) {
      // festive 保持设计副标题（「…挂个新年愿望吧 ✨」）；tree 沿用空树提示
      if (!THEME.isFestive) $("#treeSub").textContent = COPY.tree.emptySub;
    }
  }

  if (!treeSlug) api.visit(); // 主树访问计数

  /* ---------- 交互 ---------- */
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let downInfo = null;
  let focusState = null;   // { prevP, prevT, tween }
  let hoverCooldown = 0, mouseMoved = false;

  function castAt(x, y) {
    pointer.set((x / innerWidth) * 2 - 1, -(y / innerHeight) * 2 + 1);
    raycaster.setFromCamera(pointer, camera);
    return cards.raycast(raycaster);
  }

  // 命中的别人家的树；若视线先撞上当前这棵树（遮挡体），则视为点在树上
  function islandAt(x, y) {
    pointer.set((x / innerWidth) * 2 - 1, -(y / innerHeight) * 2 + 1);
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(islandPickables, false);
    if (!hits.length || hits[0].object === treeBlocker) return null;
    return hits[0].object.userData.island || null;
  }

  renderer.domElement.addEventListener("pointerdown", (e) => {
    downInfo = { x: e.clientX, y: e.clientY, t: performance.now() };
  });

  renderer.domElement.addEventListener("pointerup", (e) => {
    if (!downInfo) return;
    const dx = e.clientX - downInfo.x, dy = e.clientY - downInfo.y;
    const dt = performance.now() - downInfo.t;
    downInfo = null;
    if (Math.hypot(dx, dy) > 9 || dt > 700) return;   // 是拖动，不是点击
    // 群岛：点别人的小树直接切过去（被当前这棵树挡住时不触发）
    const island = islandAt(e.clientX, e.clientY);
    if (island) {
      ui.showIslandTip(null);
      toast(`正在前往「${island.title}」…`, 1200);
      location.href = "/t/" + island.slug;
      return;
    }
    const hit = castAt(e.clientX, e.clientY);
    if (hit) {
      focusOnCard(hit);
      if (onlyHangUrl) {
        toast((THEME.isFestive ? COPY.festive : COPY.tree).onlyHangToast);
      } else {
        // wall：挂在祝福墙上的心愿木牌 → 弹层显示「心愿木牌」副题
        openDetail(hit.item, { isAdmin, wall: !!hit.wall });
      }
    } else {
      $("#detailModal").classList.remove("show");
      restoreCamera();
    }
  });

  renderer.domElement.addEventListener("pointermove", (e) => {
    mouseMoved = true;
    lastMouse.x = e.clientX; lastMouse.y = e.clientY;
  });

  renderer.domElement.addEventListener("pointerleave", () => ui.showIslandTip(null));

  $("#detailClose").addEventListener("click", () => restoreCamera());
  $("#detailModal").addEventListener("click", (e) => {
    if (e.target === $("#detailModal")) { $("#detailModal").classList.remove("show"); restoreCamera(); }
  });

  function focusCardByItem(item) {
    const c = cards.cards.find((c) => c.item === item);
    if (c) focusOnCard(c);
  }
  focusCardHook = focusCardByItem; // 供模块级 onSubmit 在新祝福挂上后聚焦

  function focusOnCard(card) {
    const wp = new THREE.Vector3();
    card.pivot.getWorldPosition(wp);
    const prevP = camera.position.clone();
    const prevT = controls.target.clone();
    const dir = new THREE.Vector3().subVectors(camera.position, wp).normalize();
    const dist = 1.45;
    const toT = wp.clone();
    const toP = wp.clone().addScaledVector(dir, dist);
    toP.y = Math.max(wp.y + 0.1, Math.min(toP.y, wp.y + 0.9));
    // 已在聚焦状态（连点另一张牌）时保留最初的归位坐标，关闭后才能回到原来的机位
    if (!focusState || !focusState.prevP) focusState = { prevP, prevT };
    focusState.returning = false;
    tweenCamera(toP, toT, 0.9);
  }

  function restoreCamera() {
    if (!focusState || !focusState.prevP) return;
    const p = focusState.prevP.clone(), tt = focusState.prevT.clone();
    tweenCamera(p, tt, 0.9);
    focusState.returning = true; // 归位 tween 结束后清空状态（tick 里处理），避免下次点空处再取 prevP
  }

  function tweenCamera(toP, toT, dur) {
    focusState = focusState || {}; // 注意：调用前若已有 { prevP, prevT }，这里只追加 tween 字段，不能覆盖
    focusState.tween = {
      t: 0, dur,
      fromP: camera.position.clone(), toP: toP.clone(),
      fromT: controls.target.clone(), toT: toT.clone(),
    };
    controls.enabled = false;
  }

  /* ---------- 入场动画 ---------- */
  const shotMode = params.has("shot");
  // 主题切换（点右上角按钮）后刷新回来时跳过一次入场运镜，直接停在新主题默认机位
  let skipIntro = false;
  try {
    skipIntro = sessionStorage.getItem("ct_skip_intro") === "1";
    if (skipIntro) sessionStorage.removeItem("ct_skip_intro");
  } catch (e) { skipIntro = false; }
  const intro = { t: 0, dur: (shotMode || skipIntro) ? 0 : 2.4, fromP: camera.position.clone() };
  if (shotMode) {
    const az = parseFloat(params.get("az") || "35");
    const el = parseFloat(params.get("el") || "16");
    const dist = parseFloat(params.get("dist") || "8.4");
    const phi = THREE.MathUtils.degToRad(90 - el);
    const theta = THREE.MathUtils.degToRad(az);
    camera.position.setFromSphericalCoords(dist, phi, theta).add(targetHome);
    camera.lookAt(targetHome);
    controls.enabled = true;
  } else if (skipIntro) {
    // 不上入场运镜：直接落在默认机位并解锁轨道控制
    camera.position.copy(camHome);
    camera.lookAt(targetHome);
    controls.target.copy(targetHome);
    controls.enabled = true;
  }

  /* ---------- 循环 ---------- */
  const clock = new THREE.Clock();
  const tmpP = new THREE.Vector3(), tmpT = new THREE.Vector3();
  const lastMouse = { x: -999, y: -999 };
  const easeInOut = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
  const easeOut = (k) => 1 - Math.pow(1 - k, 3);

  let shotFrames = 0;
  let lastFrameAt = 0, perfT = 0, perfN = 0, shadowTick = 0, renderEma = 0;
  // 顶部光晕：圣诞树顶星 / 新年钟楼宝顶，做呼吸但不压过 bloom
  const haloObj = landmark ? landmark.halo : (tree.star && tree.star.halo);
  const starHaloMat = haloObj && haloObj.material ? haloObj.material : null;
  const starHaloBase = starHaloMat && typeof starHaloMat.opacity === "number" ? starHaloMat.opacity : 0.8;
  function tick(ts) {
    if (shotMode && shotFrames >= 4) return;   // 截图模式只渲染几帧
    requestAnimationFrame(tick);
    const now = ts || performance.now();
    // 高刷屏锁 60fps：再快也只是重复画同一帧
    if (now - lastFrameAt < 15.5) return;
    lastFrameAt = now;
    const dt = Math.min(clock.getDelta(), 0.1);
    const t = clock.elapsedTime;

    // 自适应分辨率：帧率富余就提清晰度，吃力就降，兼顾精致与占用
    if (!shotMode && !softGL && dt < 0.05) {
      perfT += dt; perfN++;
      if (perfT > 1.2) {
        const avgMs = (perfT / perfN) * 1000;
        if (avgMs > 21) setPR(curPR - 0.15);
        else if (renderEma < 5.5 && avgMs < 18) setPR(curPR + 0.1);
        perfT = 0; perfN = 0;
      }
    }

    // 阴影隔帧更新（树和挂饰变化慢，画质无损但省一半阴影开销）
    if (Q.shadows && (shadowTick++ % 2 === 0)) renderer.shadowMap.needsUpdate = true;

    // 时间 uniform（与场景契约对齐：全部判空后再更新；缺失字段自动跳过）
    tickUniform(landmark ? landmark.lights : (tree.lights && tree.lights.mat), t); // 灯串（元旦钟楼无灯串 uniform）
    tickUniform(env.snow, t);                                                // 飘雪
    tickUniform(env.stars && (env.stars.material || env.stars), t);          // 星星
    tickUniform(env.sparkles && (env.sparkles.material || env.sparkles), t); // 地面微闪（可选，精致档）
    if (env.fireworks && typeof env.fireworks.update === "function") env.fireworks.update(t, dt); // 烟花粒子池（festive）
    if (landmark) {
      // 元旦钟楼：宝顶光晕呼吸 + 铜钟轻微摆动（跨年钟声的余韵）
      if (starHaloMat) starHaloMat.opacity = Math.max(0, Math.min(1, starHaloBase + Math.sin(t * 1.8) * 0.14));
      if (landmark.bell) landmark.bell.rotation.z = Math.sin(t * 0.6) * 0.012;
    } else if (tree.star && tree.star.star) {
      tree.star.star.rotation.y += dt * 0.6;
      if (starHaloMat) starHaloMat.opacity = Math.max(0, Math.min(1, starHaloBase + Math.sin(t * 1.8) * 0.14));
    }

    cards.update(t, dt);

    // 群岛光珠浮动
    for (let i = 0; i < islandBeacons.length; i++) {
      const b = islandBeacons[i];
      if (b && b.material) {
        b.position.y = 2.7 + Math.sin(t * 1.6 + i) * 0.12;
        b.material.opacity = 0.55 + Math.sin(t * 2.1 + i * 1.3) * 0.25;
      }
    }

    // 入场
    if (intro.t < intro.dur) {
      intro.t += dt;
      const k = easeOut(Math.min(1, intro.t / intro.dur));
      tmpP.lerpVectors(intro.fromP, camHome, k);
      camera.position.copy(tmpP);
      camera.lookAt(targetHome);
      if (intro.t >= intro.dur) { controls.enabled = true; controls.target.copy(targetHome); }
    } else if (focusState && focusState.tween) {
      const tw = focusState.tween;
      tw.t += dt;
      const k = easeInOut(Math.min(1, tw.t / tw.dur));
      camera.position.lerpVectors(tw.fromP, tw.toP, k);
      controls.target.lerpVectors(tw.fromT, tw.toT, k);
      if (tw.t >= tw.dur) {
        focusState.tween = null;
        controls.enabled = true;
        if (focusState.returning) focusState = null; // 归位完成：清掉 prevP/returning，后续点空处不再触发
      }
    } else {
      controls.update();
    }

    // 悬停（节流）
    hoverCooldown -= dt;
    if (controls.enabled && mouseMoved && hoverCooldown <= 0) {
      hoverCooldown = 0.1;
      mouseMoved = false;
      const hit = castAt(lastMouse.x, lastMouse.y);
      cards.setHover(hit);
      const island = hit ? null : islandAt(lastMouse.x, lastMouse.y);
      ui.showIslandTip(island, lastMouse.x, lastMouse.y);
      renderer.domElement.style.cursor = (hit || island) ? "pointer" : "";
    }

    const r0 = performance.now();
    if (composer) composer.render();
    else renderer.render(scene, camera);
    const rms = performance.now() - r0;
    renderEma = renderEma ? renderEma * 0.9 + rms * 0.1 : rms;
    shotFrames++;
    if (shotMode && shotFrames === 4) {
      try {
        const gl = renderer.getContext();
        console.log("[DBG] drawingBuffer:", gl.drawingBufferWidth, "x", gl.drawingBufferHeight);
        const c2 = document.createElement("canvas");
        c2.width = 32; c2.height = 32;
        const cx2 = c2.getContext("2d");
        cx2.drawImage(renderer.domElement, 0, 0, 32, 32);
        const px = [...cx2.getImageData(16, 16, 1, 1).data];
        const px2 = [...cx2.getImageData(8, 24, 1, 1).data];
        console.log("[DBG] centerPixel:", px.join(","), " lowerPixel:", px2.join(","));
      } catch (e) { console.log("[DBG] probe fail:", e.message); }
      const wp = new THREE.Vector3();
      console.log("[DBG] theme:", THEME.mode, "quality:", JSON.stringify(window.__NY_QUALITY));
      console.log("[DBG] render:", JSON.stringify(renderer.info.render));
      console.log("[DBG] cam:", camera.position.toArray().map((n) => n.toFixed(2)).join(","),
        "target:", controls.target.toArray().map((n) => n.toFixed(2)).join(","));
      console.log("[DBG] sceneChildren:", scene.children.length,
        "cards:", cards.cards.length,
        "treePos:", tree.group ? tree.group.position.toArray().join(",") : "none");
      if (tree.group) {
        tree.group.traverse((o) => { if (o.isMesh) { o.getWorldPosition(wp); console.log("[DBG] mesh:", o.type, "worldY:", wp.y.toFixed(2), "visible:", o.visible); } });
      }
    }
  }
  tick();

  /* ---------- 自适应 ---------- */
  addEventListener("resize", () => {
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(innerWidth, innerHeight);
    sizeComposer();
  });

  window.__bootStage = "app-ready";
  ui.hideLoader();
  if (treeSlug) {
    const hb = document.getElementById("btnHome");
    if (hb) hb.style.display = "";
  }
  window.__bootStage = "done";
}

/* ---------- WebGL 支持 ---------- */
function checkWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl")));
  } catch (e) { return false; }
}
