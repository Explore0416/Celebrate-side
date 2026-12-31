// 主题引擎：圣诞树（tree）↔ 新年祝福墙（festive）双主题判定 + 外观包 / 题字常量
// 判定优先级：localStorage 'ct_view' 手动记忆（'tree' / 'festive'）→ 日期窗口 → 日期窗口外默认 tree。
//   · 日期窗口按设计定稿：每年 12/26（含）→ 次年 1/6（含）为 festive。
//   · URL ?date=YYYY-MM-DD 仅用于验收测试覆盖「当前日期」（手动记忆仍优先生效）。
// 模块导入即生效：写入 <html data-ny-mode> 与 window.__NY_THEME，供场景/样式/验收读取。

/* ---------- 日期阈值（可调）：每年 12/26（含）→ 次年 1/6（含）为 festive ---------- */
const FESTIVE_START = { month: 12, day: 26 }; // 起始日（含）
const FESTIVE_END = { month: 1, day: 6 };     // 结束日（含）

/* ---------- 手动视图偏好（localStorage，下次访问按记忆优先加载） ---------- */
export const VIEW_KEY = "ct_view";
export const VIEW_TREE = "tree";
export const VIEW_FESTIVE = "festive";

/* ---------- 新年挂件与题字（设计定稿） ---------- */
export const ORNAMENTS = ["lantern", "fu", "letter"]; // 灯笼牌 / 福牌 / 心愿笺
export const ORNAMENT_LABELS = { lantern: "灯笼牌", fu: "福牌", letter: "心愿笺" };

export const COPY = {
  festive: {
    titleSuffix: "的新年钟楼",                            // 主标题后缀：{主人名} + 后缀
    sub: "烟火向暖，新岁可期，挂个新年愿望吧 ✨",
    hint: "拖动旋转 · 滚轮缩放 · 点一点小挂件",
    blessBtn: "挂个祝福 🧧",
    themeBtn: "🎄 圣诞树",                              // 右上角切换按钮
    themeBtnTip: "切换回圣诞树",
    wallTitle: "心愿木牌",
    wallSub: "来看看大家挂在木牌墙上的祝福",
    posterTitle: "来给我的新年钟楼",
    posterBig: "挂个祝福吧",
    posterPill: "🏮 挂上你的愿望，新年一起点亮",
    posterBoxHas: "新年钟楼留言箱 · 钟楼已经有 {n} 条祝福",
    posterBoxEmpty: "新年钟楼留言箱 · 等你的第一条祝福",
    // 页面文案（元旦语气）：提交 toast / 群岛地图 / 申请
    submitOk: "挂好啦！你的祝福已经挂上钟楼啦 🏮",
    submitDup: "这句话已经在钟楼上啦，去檐下找找吧 🏮",
    submitOkRefresh: "挂好啦！刷新一下就能在钟楼上看到 🏮",
    mapTitle: "新年钟楼群岛 🗺️",
    applyBtn: "🌱 申请我的钟楼",
    applyTitle: "申请我的新年钟楼 🌱",
    applySub: "填写以下信息，主人审核通过后，你就会拥有一座自己的新年钟楼，并获得专属管理链接和密码。",
    favicon: "🏮",
    // 细节文案：元旦模式下不残留「树」字样
    loader: "正在点亮新年钟楼…",
    modeTitle: "选一种看法吧 🏮",
    activityOff: "🌙 活动暂时没有开启，先看看钟楼吧",
    onlyHang: "📎 这座钟楼只接受祝福挂载，完整祝福请前往 ",
    onlyHangToast: "这座钟楼只接受祝福挂载，完整祝福请前往查看页面 📎",
    pwdTitle: "这座钟楼设置了查看密码 🔐",
    pwdErr: "密码不对哦，问问钟楼主人吧 🙈",
    hiddenTip: "勾选后这条会变成小秘密，只有钟楼主人能看到",
    lockOther: "🔒 这是 TA 的小秘密，只有钟楼主人能看到",
    homeTitle: "回到主钟楼",
    homeIcon: "🏮",
    applyReasonPh: "想把这座钟楼用在哪里？",
    islandBadge: (n) => `群岛地图 · ${n} 座别人的新年钟楼`,
    backHomeMeta: "点这里回主钟楼",
    bootFail1: "钟楼没点亮成功，点一下刷新试试 🔄",
    bootFail2: "这个浏览器画不出 3D 钟楼 🌙 换个浏览器或打开硬件加速再试试",
  },
  tree: {
    sub: "挂上你的祝福 ✨",
    hint: "拖动旋转 · 滚轮缩放 · 点一点小挂件",
    blessBtn: "挂个祝福 🎁",
    themeBtn: "🏮 新年钟楼",
    themeBtnTip: "切到新年钟楼",
    emptySub: "这棵树还空着，挂上第一份祝福吧 🎁",
    failSub: "先转一转这棵树吧 ✨",
    submitOk: "挂好啦！你的祝福已经在树上了 🎄",
    submitDup: "这句话已经在树上啦，去树边找找吧 🎄",
    submitOkRefresh: "挂好啦！刷新一下就能在树上看到 🎄",
    mapTitle: "圣诞树群岛 🗺️",
    applyBtn: "🌱 申请我的圣诞树",
    applyTitle: "申请我的圣诞树 🌱",
    applySub: "填写以下信息，树主人审核通过后，你就会拥有一棵自己的圣诞树，并获得专属管理链接和密码。",
    favicon: "🎄",
    loader: "正在点亮小树…",
    modeTitle: "选一种看法吧 🎄",
    activityOff: "🌙 活动暂时没有开启，先看看树吧",
    onlyHang: "📎 这棵树只接受祝福挂载，完整祝福请前往 ",
    onlyHangToast: "这棵树只接受祝福挂载，完整祝福请前往查看页面 📎",
    pwdTitle: "这棵树设置了查看密码 🔐",
    pwdErr: "密码不对哦，问问树主人吧 🙈",
    hiddenTip: "勾选后这条会变成小秘密，只有树主人能看到",
    lockOther: "🔒 这是 TA 的小秘密，只有树主人能看到",
    homeTitle: "回到主树",
    homeIcon: "🌲",
    applyReasonPh: "想把这棵树用在哪里？",
    islandBadge: (n) => `群岛地图 · ${n} 棵别人的圣诞树`,
    backHomeMeta: "点这里回主树",
    bootFail1: "小树没点亮成功，点一下刷新试试 🔄",
    bootFail2: "这个浏览器画不出 3D 小树 🌙 换个浏览器或打开硬件加速再试试",
  },
};

/* ---------- 场景外观包：雾色 / IBL / 灯光 / 曝光（main.js 按 THEME.mode 取用） ---------- */
export const SCENE_LOOK = {
  tree: {
    // 原雪夜：冷蓝紫夜空 + 暖橙地平线
    fog: { color: 0x1c2140, near: 11, far: 40 },
    exposure: 0.72,
    hemi: { sky: 0x8fa3d9, ground: 0x352c26, intensity: 0.24 },
    key: { color: 0xd6e0f5, intensity: 0.9 },
    fill: { color: 0x6d82d8, intensity: 0.6 },
    ibl: {
      stops: [[0, "#04060f"], [0.42, "#0e1228"], [0.62, "#1e1c38"], [0.72, "#342c44"], [0.82, "#1a1626"], [1, "#0c0a16"]],
      moon: { x: 280, y: 130, r0: 10, r1: 150, rgb: "255,240,210", a: 0.5 },
      horizon: { x: 700, y: 370, r0: 20, r1: 220, rgb: "255,190,120", a: 0.35 },
    },
  },
  festive: {
    // 酒红绛紫暖夜：--ny-ink #1a0a10 → --ny-night #2b1119 → 天际线 --ny-horizon #7e2b33，叠暖金柔光
    fog: { color: 0x2b1119, near: 11, far: 40 },
    exposure: 0.74,
    hemi: { sky: 0xffc987, ground: 0x4a1b22, intensity: 0.34 },
    key: { color: 0xffd2a1, intensity: 1.0 },
    fill: { color: 0xe0432e, intensity: 0.42 },
    ibl: {
      stops: [[0, "#1a0a10"], [0.4, "#2b1119"], [0.58, "#451720"], [0.68, "#63212a"], [0.78, "#7e2b33"], [0.86, "#40141b"], [1, "#1a0a10"]],
      moon: { x: 280, y: 130, r0: 12, r1: 190, rgb: "255,201,135", a: 0.62 },
      horizon: { x: 700, y: 370, r0: 24, r1: 260, rgb: "240,189,99", a: 0.5 },
    },
  },
};

/* ---------- 判定逻辑 ---------- */
function pad2(n) { return String(n).padStart(2, "0"); }

/** 解析 ?date=YYYY-MM-DD；非法值返回 null（回落到本机日期） */
function parseDateParam(raw) {
  const m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(String(raw || "").trim());
  if (!m) return null;
  const y = +m[1], mo = +m[2], d = +m[3];
  const dt = new Date(y, mo - 1, d);
  if (dt.getFullYear() !== y || dt.getMonth() !== mo - 1 || dt.getDate() !== d) return null; // 排除 2/30 之类
  return { year: y, month: mo, day: d };
}

function localDate() {
  const d = new Date();
  return { year: d.getFullYear(), month: d.getMonth() + 1, day: d.getDate() };
}

/** 12/26（含）→ 1/6（含）：窗口跨年，按 MMDD 数值比较（阈值改同一年内也能用） */
function inFestiveWindow({ month, day }) {
  const k = month * 100 + day;
  const start = FESTIVE_START.month * 100 + FESTIVE_START.day;
  const end = FESTIVE_END.month * 100 + FESTIVE_END.day;
  return start > end ? (k >= start || k <= end) : (k >= start && k <= end);
}

function readSavedView() {
  try { return localStorage.getItem(VIEW_KEY); } catch (e) { return null; } // 隐私模式/禁用存储
}

/* 旧版曾为「子树按创建主题展示」强制把 ct_view 写成 tree，会让访客在元旦窗口仍被钉在圣诞树。
 * 升级后首次运行释放一次旧记忆（之后手动切换仍正常记住），所有树统一按日期窗口自动进入元旦。 */
const VIEW_VER_KEY = "ct_view_ver";
const VIEW_VER = "2";
function releaseLegacyViewLock() {
  try {
    if (localStorage.getItem(VIEW_VER_KEY) === VIEW_VER) return;
    localStorage.removeItem(VIEW_KEY);
    localStorage.setItem(VIEW_VER_KEY, VIEW_VER);
  } catch (e) { /* 存储不可用时忽略 */ }
}

/** 当前判定用日期：URL ?date= 覆盖（验收）→ 本机日期；source 标明来源 */
function currentDate() {
  let override = null;
  try { override = parseDateParam(new URLSearchParams(location.search).get("date")); } catch (e) { /* 无 location 时忽略 */ }
  return override ? { date: override, source: "url-date" } : { date: localDate(), source: "local-date" };
}

function detectTheme() {
  releaseLegacyViewLock();
  const cur = currentDate();
  const date = cur.date;
  const seasonal = inFestiveWindow(date);          // 仅按日期窗口
  const saved = readSavedView();
  const manualTree = saved === VIEW_TREE;          // 用户手动切回圣诞树（窗口内也进 tree）
  const manualFestive = saved === VIEW_FESTIVE;    // 用户手动切到祝福墙（窗口外也能看，下次访问照记忆加载）
  const mode = manualTree ? "tree" : (manualFestive ? "festive" : (seasonal ? "festive" : "tree"));
  return {
    mode,
    isFestive: mode === "festive",
    seasonal,       // 日期窗口判定结果（未叠加手动偏好）
    manualTree,     // 是否因 localStorage 手动记忆为圣诞树
    manualFestive,  // 是否因 localStorage 手动记忆为祝福墙
    source: cur.source,
    date: `${date.year}-${pad2(date.month)}-${pad2(date.day)}`,
    ornaments: ORNAMENTS.slice(),
    labels: { ...ORNAMENT_LABELS },
    copy: COPY,
    look: SCENE_LOOK[mode],
  };
}

/**
 * 手动切换（点右上角主题按钮，随后刷新生效）：
 *   · 切到 tree    → 记住 'tree'（窗口内也保持圣诞树）
 *   · 切到 festive → 日期窗口内 festive 本就是默认，清掉记忆回到自动判定；
 *                    窗口外记住 'festive'，下次访问按记忆优先加载（手动切换即时生效）
 */
export function switchView(targetMode) {
  try {
    localStorage.setItem(VIEW_VER_KEY, VIEW_VER);
    if (targetMode === "tree") {
      localStorage.setItem(VIEW_KEY, VIEW_TREE);
    } else if (inFestiveWindow(currentDate().date)) {
      localStorage.removeItem(VIEW_KEY);
    } else {
      localStorage.setItem(VIEW_KEY, VIEW_FESTIVE);
    }
  } catch (e) { /* 存储不可用时忽略，仅本次重载生效 */ }
  location.reload();
}

/* ---------- 生效：<html data-ny-mode> + 验收/调试句柄 ---------- */
export const THEME = detectTheme();
if (typeof document !== "undefined") document.documentElement.dataset.nyMode = THEME.mode;
if (typeof window !== "undefined") {
  window.__NY_THEME = {
    mode: THEME.mode,
    ornaments: ORNAMENTS.slice(),
    labels: { ...ORNAMENT_LABELS },
  };
}
