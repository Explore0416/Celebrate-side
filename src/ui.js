// 页面 UI v3：元旦挂件选择、统一瓦片预览、头像上传、Emoji/表情包/新年提问
import { EMOJIS, STICKERS, QUESTIONS, AVATARS, AVATAR_BG, CARD_TYPES, TREE_CARD_TYPES } from "./data.js";
import {
  paintLanternTile, paintFuTile, paintLetterTile,
  paintSantaClassic, paintGreetClassic, paintBellTileClassic,
  loadAvatarImage,
} from "./scene/cards.js";
import { THEME, COPY } from "./theme.js";

const $ = (s) => document.querySelector(s);

/* 选择页挂件清单：festive 用元旦三挂件，tree 用经典圣诞三挂件（index.html 静态瓦片在初始化时按清单重写） */
const PICK_LIST = THEME.isFestive ? CARD_TYPES : TREE_CARD_TYPES;
const DEFAULT_TYPE = (PICK_LIST[0] && PICK_LIST[0].id) || "lantern";

/* ---------- Toast ---------- */
let toastTimer = null;
export function toast(msg, ms = 2600) {
  const el = $("#toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), ms);
}

/* ---------- 挂件瓦片画师映射 ----------
 * 按挂件自身类型取画师：元旦三挂件（lantern/fu/letter）用新画师，圣诞经典挂件（santa/bell/card）
 * 用 Classic 画师——历史祝福在两种模式下都按原样渲染。
 * 虚拟坐标：元旦牌类 512×512（4:5 竖框里垂直居中），其余 512×640（满框）。 */
const ART_FESTIVE = {
  lantern: { paint: paintLanternTile,  w: 512, h: 512 },
  fu:      { paint: paintFuTile,       w: 512, h: 512 },
  letter:  { paint: paintLetterTile,   w: 512, h: 640 },
};
const ART_TREE = {
  santa: { paint: paintSantaClassic,    w: 512, h: 640 },
  bell:  { paint: paintBellTileClassic, w: 512, h: 640 },
  card:  { paint: paintGreetClassic,    w: 512, h: 640 },
};

function artOf(type) {
  if (ART_TREE[type]) return ART_TREE[type];
  if (ART_FESTIVE[type]) return ART_FESTIVE[type];
  return THEME.isFestive ? ART_FESTIVE.letter : ART_TREE.card; // 未知类型兜底
}

/** 把挂件瓦片画进指定画布（选择页 120×150 / 详情 200×250 共用）：按虚拟 512 宽等比缩放，牌类垂直居中 */
function paintTile(canvas, type, item, avatarImg, boxW, boxH) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = boxW * dpr; canvas.height = boxH * dpr;
  canvas.style.width = boxW + "px"; canvas.style.height = boxH + "px";
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, boxW, boxH);
  const art = artOf(type);
  ctx.save();
  ctx.scale(boxW / 512, boxW / 512);
  // 牌类 512×512 在 4:5 竖框内垂直居中：(150-120)/2 ÷ (120/512) = 64 虚拟像素（详情框同理）
  if (art.h === 512) ctx.translate(0, 64);
  art.paint(ctx, art.w, art.h, item, avatarImg);
  ctx.restore();
}

/* ---------- 卡片预览绘制（统一竖版 120x150） ---------- */
const PREV_W = 120, PREV_H = 150;

function drawPreview(canvas, type) {
  const sample = THEME.isFestive
    ? { text: "新年快乐 万事顺意", nickname: "小星", hidden: false }
    : { text: "圣诞快乐 平安喜乐", nickname: "小雪", hidden: false };
  // 福牌瓦片画的是烫金『福』字 + 头像圆章，不依赖具体祝语：item 传 null 也能画
  const item = type === "fu" ? null : sample;
  paintTile(canvas, type, item, null, PREV_W, PREV_H);
}

/* ---------- 音乐（WebAudio 轻快小铃铛） ---------- */
class Music {
  constructor() { this.on = false; this.ctx = null; this.timer = null; }
  notes = [
    ["E5", 1], ["E5", 1], ["E5", 2], ["E5", 1], ["E5", 1], ["E5", 2],
    ["E5", 1], ["G5", 1], ["C5", 1.5], ["D5", 0.5], ["E5", 4],
    ["F5", 1], ["F5", 1], ["F5", 1.5], ["F5", 0.5], ["F5", 1], ["E5", 1],
    ["E5", 1], ["E5", 0.5], ["E5", 0.5], ["E5", 1], ["D5", 1], ["D5", 1], ["E5", 1],
    ["D5", 2], ["G5", 2], ["G5", 1],
  ];
  freq = { E5: 659.25, G5: 783.99, C5: 523.25, D5: 587.33, F5: 698.46 };
  _play() {
    if (!this.on) return;
    const ac = this.ctx || (this.ctx = new (window.AudioContext || window.webkitAudioContext)());
    if (ac.state === "suspended") ac.resume();
    const beat = 0.42;
    let t = ac.currentTime + 0.1;
    this.notes.forEach(([n, d]) => {
      const dur = d * beat;
      const f = this.freq[n];
      this._bell(ac, f, t, dur);
      t += dur;
    });
    this.timer = setTimeout(() => this._play(), (t - ac.currentTime) * 1000 + 1200);
  }
  _bell(ac, f, t, dur) {
    [[1, 0.5], [2.0, 0.16], [2.99, 0.06]].forEach(([mult, amp]) => {
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = "sine";
      o.frequency.value = f * mult;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(amp * 0.16, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + Math.min(dur * 1.4, 1.5));
      o.connect(g).connect(ac.destination);
      o.start(t); o.stop(t + Math.min(dur * 1.4, 1.6));
    });
  }
  toggle() {
    this.on = !this.on;
    if (this.on) { this._play(); toast("🎵 小铃铛响起来啦~"); }
    else { clearTimeout(this.timer); }
    return this.on;
  }
}
export const music = new Music();

/* ---------- 表单状态 ---------- */
let state = { type: DEFAULT_TYPE, question: "", avatar: "", hidden: false, uploadDataUrl: null };

/* 祝福弹窗文案：按主题分支（festive 新年语气 / tree 圣诞语气；旧骨架里的文案在 buildBlessForm 里统一收口） */
const BLESS_COPY = THEME.isFestive
  ? { pickTitle: "挑一个新年挂件 🏮", submit: "挂上祝福墙 🏮" }
  : { pickTitle: "挑一张圣诞挂件 🎄", submit: "挂上圣诞树 🎄" };

/* 圣诞树的提问（tree 模式用圣诞语气；festive 模式用 data.js 的 10 条新年提问） */
const TREE_QUESTIONS = [
  "今年圣诞节，你最想和谁一起过？",
  "圣诞袜里最想收到什么小礼物？",
  "你记忆里最暖的一个圣诞节是什么样的？",
  "平安夜准备许一个什么愿望？",
  "今年最想对 TA 说的一句圣诞祝福是？",
  "圣诞树下你最想拆到哪一份惊喜？",
  "这个冬天，哪件小事让你觉得被治愈了？",
  "如果可以和圣诞老人要一样东西，你选什么？",
  "今年你最想感谢的人是谁？",
  "新的一年，想送给自己一句什么话？",
];

/* ---------- 初始化 ---------- */

export function initUI(opts) {
  const overlay = $("#modeOverlay");
  function showMode() {
    overlay.classList.add("show");
  }
  $("#modeBalanced").addEventListener("click", () => opts.onMode("balanced"));
  $("#modeRefined").addEventListener("click", () => opts.onMode("refined"));
  $("#btnMode").addEventListener("click", () => {
    localStorage.removeItem("ct_mode");
    showMode();
    setTimeout(() => toast("选择后页面会刷新一次哦"), 900);
  });
  $("#btnMusic").addEventListener("click", () => {
    $("#btnMusic").textContent = music.toggle() ? "🔔" : "🎵";
  });

  $("#btnBless").addEventListener("click", () => {
    if (document.body.classList.contains("activity-off")) {
      toast((THEME.isFestive ? COPY.festive : COPY.tree).activityOff.replace(/^🌙\s*/, "") + " 🌙");
      return;
    }
    openBless();
  });
  $("#blessClose").addEventListener("click", closeBless);
  $("#detailClose").addEventListener("click", () => $("#detailModal").classList.remove("show"));

  // 群岛地图：点空白处或 ✕ 关闭，点岛卡前往
  const mapModal = $("#mapModal");
  $("#mapClose").addEventListener("click", () => mapModal.classList.remove("show"));
  mapModal.addEventListener("click", (e) => {
    if (e.target === mapModal) { mapModal.classList.remove("show"); return; }
    const node = e.target.closest("[data-href]");
    if (node) location.href = node.dataset.href;
  });

  // 宣传海报：关闭 + 保存图片
  const posterModal = $("#posterModal");
  $("#posterClose").addEventListener("click", () => posterModal.classList.remove("show"));
  posterModal.addEventListener("click", (e) => {
    if (e.target === posterModal) posterModal.classList.remove("show");
  });
  $("#posterSave").addEventListener("click", savePoster);

  buildBlessForm(opts);
  buildPickers();

  // 字体就绪后重绘预览（canvas 不触发 webfont 加载）
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      document.querySelectorAll(".card-pick").forEach((el) => {
        drawPreview(el.querySelector("canvas"), el.dataset.type);
      });
    });
  }

  // 调试/截图用：?ui=bless 直接打开祝福弹窗
  const qp = new URLSearchParams(location.search);
  if (qp.get("ui") === "bless") {
    setTimeout(() => openBless(), 600);
  }

  return { showMode, toast, hideLoader, initApply, showPwdGate, openMap, showIslandTip, openPoster };
}

function buildPickers() {
  // index.html 的静态瓦片按当前主题重写：festive 元旦三挂件 / tree 圣诞经典三挂件
  const nodes = Array.from(document.querySelectorAll(".card-pick"));
  nodes.forEach((el, i) => {
    const def = PICK_LIST[i % PICK_LIST.length];
    el.dataset.type = def.id;
    const label = el.querySelector("span");
    if (label) label.textContent = def.label;
    el.title = def.desc || "";
  });
  nodes.forEach((el) => {
    drawPreview(el.querySelector("canvas"), el.dataset.type);
    el.addEventListener("click", () => {
      state.type = el.dataset.type;
      document.querySelectorAll(".card-pick").forEach((x) => x.classList.toggle("active", x === el));
    });
  });
}

function openBless() {
  $("#blessModal").classList.add("show");
  document.querySelectorAll(".card-pick").forEach((el) => {
    el.classList.toggle("active", el.dataset.type === state.type);
  });
}

function closeBless() {
  $("#blessModal").classList.remove("show");
}

function buildBlessForm(opts) {
  state.avatar = AVATARS[Math.floor(Math.random() * AVATARS.length)];
  state.type = DEFAULT_TYPE;
  state.uploadDataUrl = null;

  // 弹窗静态文案换成年味语气（挂件标题 / 提交按钮）
  const blessModal = $("#blessModal");
  const pickTitle = blessModal && blessModal.querySelector("h2");
  if (pickTitle) pickTitle.textContent = BLESS_COPY.pickTitle;
  const submitBtn = $("#blessSubmit");
  if (submitBtn) submitBtn.textContent = BLESS_COPY.submit;

  // Emoji 面板
  const emojiGrid = $("#emojiPanel");
  EMOJIS.forEach((e) => {
    const b = document.createElement("button");
    b.className = "emoji-item"; b.type = "button"; b.textContent = e;
    b.addEventListener("click", () => insertAtCursor($("#blessText"), e));
    emojiGrid.appendChild(b);
  });
  // 表情包（颜文字）
  const stList = $("#stickerPanel");
  STICKERS.forEach((s) => {
    const b = document.createElement("button");
    b.className = "sticker-item"; b.type = "button"; b.textContent = s;
    b.addEventListener("click", () => insertAtCursor($("#blessText"), " " + s + " "));
    stList.appendChild(b);
  });
  // 温馨问题（按主题：festive 新年提问 / tree 圣诞提问）
  const qRow = $("#questionRow");
  (THEME.isFestive ? QUESTIONS : TREE_QUESTIONS).forEach((q) => {
    const b = document.createElement("button");
    b.className = "q-chip"; b.type = "button"; b.textContent = q;
    b.addEventListener("click", () => {
      if (state.question === q) {
        state.question = ""; b.classList.remove("active");
      } else {
        state.question = q;
        qRow.querySelectorAll(".q-chip").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
      }
    });
    qRow.appendChild(b);
  });
  // 头像（emoji 预设）
  const avRow = $("#avatarRow");
  AVATARS.forEach((a) => {
    const b = document.createElement("button");
    b.className = "avatar-item" + (a === state.avatar ? " active" : "");
    b.type = "button"; b.textContent = a;
    b.style.background = AVATAR_BG[a] || "#eee";
    b.addEventListener("click", () => {
      state.avatar = a;
      state.uploadDataUrl = null;
      avRow.querySelectorAll(".avatar-item").forEach((x) => x.classList.remove("active"));
      b.classList.add("active");
    });
    avRow.appendChild(b);
  });
  // 头像上传（真实文件上传，D1 去重存储）
  const upBtn = document.createElement("button");
  upBtn.className = "avatar-item avatar-upload"; upBtn.type = "button";
  upBtn.textContent = "＋"; upBtn.title = "上传头像";
  upBtn.addEventListener("click", () => $("#avatarFile").click());
  avRow.appendChild(upBtn);
  $("#avatarFile").addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (file.size > 8 * 1024 * 1024) { toast("图片太大啦，换一张小一点的 🙈"); return; }
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const S = 96;
        const c = document.createElement("canvas");
        c.width = S; c.height = S;
        const cx2 = c.getContext("2d");
        const s = Math.max(S / img.width, S / img.height);
        const w = img.width * s, h = img.height * s;
        cx2.drawImage(img, (S - w) / 2, (S - h) / 2, w, h);
        state.uploadDataUrl = c.toDataURL("image/jpeg", 0.85);
        upBtn.style.backgroundImage = `url(${state.uploadDataUrl})`;
        upBtn.classList.add("has-img", "active");
        avRow.querySelectorAll(".avatar-item:not(.avatar-upload)").forEach((x) => x.classList.remove("active"));
        toast("头像好啦，挂祝福时会用上 ✨");
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  });
  // Emoji 面板开关
  $("#btnEmoji").addEventListener("click", (e) => {
    e.stopPropagation();
    $("#emojiPanel").classList.toggle("show");
    $("#stickerPanel").classList.remove("show");
  });
  $("#btnSticker").addEventListener("click", (e) => {
    e.stopPropagation();
    $("#stickerPanel").classList.toggle("show");
    $("#emojiPanel").classList.remove("show");
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest("#emojiPanel") && !e.target.closest("#btnEmoji")) $("#emojiPanel").classList.remove("show");
    if (!e.target.closest("#stickerPanel") && !e.target.closest("#btnSticker")) $("#stickerPanel").classList.remove("show");
  });

  // 字数
  const textEl = $("#blessText");
  textEl.addEventListener("input", () => {
    $("#charCount").textContent = `${textEl.value.length}/120`;
  });

  // 仅 TA 可看
  $("#hiddenCheck").addEventListener("change", (e) => { state.hidden = e.target.checked; });

  // 提交
  $("#blessSubmit").addEventListener("click", async () => {
    const text = $("#blessText").value.trim();
    const nickname = $("#blessNick").value.trim();
    if (!text) { toast("写点什么再挂上去嘛 ✍️"); return; }
    if (!nickname) { toast("留下你的名字吧 🐾"); return; }
    const btn = $("#blessSubmit");
    btn.disabled = true; btn.textContent = "挂上去中…";
    let ok = false;
    try {
      let avatar = state.avatar;
      if (state.uploadDataUrl) {
        if (typeof opts.uploadAvatar === "function") {
          const up = await opts.uploadAvatar(state.uploadDataUrl);
          if (up && up.id) avatar = up.id;
          else toast("头像上传失败，先用小动物头像吧 🐻");
        } else {
          toast("头像上传失败，先用小动物头像吧 🐻");
        }
      }
      ok = await opts.onSubmit({
        type: state.type,
        text: text.slice(0, 120),
        question: state.question || null,
        nickname: nickname.slice(0, 16),
        avatar,
        hidden: state.hidden,
      });
    } catch (e) {
      console.warn("提交异常:", e);
      toast("出了点小状况，再试一次吧 🙏");
      ok = false;
    } finally {
      btn.disabled = false; btn.textContent = BLESS_COPY.submit;
    }
    if (ok) {
      $("#blessText").value = "";
      $("#charCount").textContent = "0/120";
      closeBless();
    }
  });
}

function insertAtCursor(el, text) {
  const s = el.selectionStart || el.value.length;
  const e = el.selectionEnd || el.value.length;
  el.value = el.value.slice(0, s) + text + el.value.slice(e);
  el.selectionStart = el.selectionEnd = s + text.length;
  el.focus();
  el.dispatchEvent(new Event("input"));
}

/* ---------- 详情弹窗 ---------- */

export function openDetail(item, opts = {}) {
  const modal = $("#detailModal");
  const canvas = $("#detailCard");
  const W = 200, H = 250;

  // 祝福墙上的心愿木牌：弹层副题（design.copy：留言挂牌标题『心愿木牌』/ 副题『来看看大家挂在墙上的祝福』）
  // 注意 CSS 默认 #detailSub{display:none}，显示时须写明确值，style.display="" 会回落到 CSS 的 none
  const subEl = $("#detailSub");
  if (subEl) {
    if (opts.wall) {
      subEl.textContent = "心愿木牌 · 来看看大家挂在墙上的祝福";
      subEl.style.display = "block";
    } else {
      subEl.style.display = "none";
      subEl.textContent = "";
    }
  }

  // 按挂件类型画对应瓦片：灯笼牌 / 福牌（512×512 居中）、心愿笺（512×640 满框），旧类型自动兼容
  const drawWith = (img) => paintTile(canvas, item.type, item, img, W, H);
  drawWith(null);

  if (item.avatar && item.avatar.startsWith("u_")) {
    loadAvatarImage(item.avatar).then((img) => { if (img) drawWith(img); });
  }

  // 长祝福在弹窗里滚动，不把署名、提问挤出视野
  const textEl = $("#detailText");
  textEl.textContent = item.text;
  textEl.style.maxHeight = "32vh";
  textEl.style.overflowY = "auto";
  $("#detailNick").textContent = `${item.nickname}`;
  const avEl = $("#detailAvatar");
  if (item.avatar && item.avatar.startsWith("u_")) {
    avEl.innerHTML = `<img src="/api/avatar?id=${encodeURIComponent(item.avatar)}" alt="">`;
    avEl.classList.add("is-img");
  } else {
    avEl.textContent = item.avatar || "⛄";
    avEl.style.background = AVATAR_BG[item.avatar] || "#eee";
    avEl.classList.remove("is-img");
  }
  $("#detailTime").textContent = fmtTime(item.ts);
  const q = $("#detailQuestion");
  if (item.question) { q.textContent = "💭 " + item.question; q.style.display = ""; }
  else q.style.display = "none";
  const lock = $("#detailLock");
  if (item.hidden) {
    lock.textContent = opts.isAdmin ? "🔒 小秘密 · 只有你能看到" : (THEME.isFestive ? COPY.festive : COPY.tree).lockOther;
    lock.style.display = "";
  } else lock.style.display = "none";
  modal.classList.add("show");
}

function fmtTime(ts) {
  if (!ts) return "";
  const d = new Date(ts);
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getMonth() + 1}月${d.getDate()}日 ${p(d.getHours())}:${p(d.getMinutes())}`;
}


/* ---------- 加载遮罩 ---------- */
export function hideLoader() {
  const el = document.getElementById("bootLoader");
  if (el) {
    el.classList.add("hide");
    setTimeout(() => el.remove(), 800);
  }
}

/* ---------- 申请我的圣诞树 ---------- */
export function initApply(onSubmitApply) {
  const btn = document.getElementById("btnApply");
  if (!btn) return;
  btn.addEventListener("click", () => {
    document.getElementById("applyModal").classList.add("show");
  });
  document.getElementById("applyClose").addEventListener("click", () => {
    document.getElementById("applyModal").classList.remove("show");
  });
  document.getElementById("applySubmit").addEventListener("click", async () => {
    const name = document.getElementById("applyName").value.trim();
    const contact = document.getElementById("applyContact").value.trim();
    const reason = document.getElementById("applyReason").value.trim();
    if (!name) { toast("写下你的名字吧 🌱"); return; }
    if (!contact) { toast("留个联系方式，方便通知你 📮"); return; }
    if (!reason) { toast(THEME.isFestive ? "说说是想把祝福墙用在哪里呀 🏮" : "说说是想把这棵树用在哪里呀 🎄"); return; }
    const btn = document.getElementById("applySubmit");
    btn.disabled = true; btn.textContent = "投递中…";
    let ok = false;
    try {
      ok = await onSubmitApply({ name, contact, reason, theme: THEME.mode });
      if (ok) document.getElementById("applyModal").classList.remove("show");
    } catch (e) {
      toast("出了点小状况，再试一次吧 🙏");
    } finally {
      btn.disabled = false; btn.textContent = "提交申请 💌";
    }
  });
}

/* ---------- 树查看密码门 ---------- */
export function showPwdGate(verify) {
  const gate = document.getElementById("pwdGate");
  if (!gate) return;
  gate.classList.add("show");
  const go = async () => {
    const pwd = document.getElementById("treePwd").value;
    if (!pwd) return;
    const btn = document.getElementById("treePwdGo");
    btn.disabled = true; btn.textContent = "验证中…";
    const ok = await verify(pwd);
    btn.disabled = false; btn.textContent = "进入";
    if (!ok) document.getElementById("treePwdErr").textContent = (THEME.isFestive ? COPY.festive : COPY.tree).pwdErr;
  };
  document.getElementById("treePwdGo").addEventListener("click", go);
  document.getElementById("treePwd").addEventListener("keydown", (e) => { if (e.key === "Enter") go(); });
}

/* ---------- 群岛地图 ---------- */

/** 渲染并打开群岛地图：当前所在树 + 所有公开子树，点一下直接前往 */
export function openMap({ islands, current, canApply }) {
  const modal = document.getElementById("mapModal");
  const board = document.getElementById("mapBoard");
  if (!modal || !board) return;

  const meSlug = (current && current.slug) || "";
  const others = (islands || [])
    .filter((it) => it.slug !== meSlug)
    .sort((a, b) => (b.blessings || 0) - (a.blessings || 0) || String(a.title).localeCompare(String(b.title), "zh"));

  const festive = THEME.isFestive;
  const mkNode = ({ title, meta, href, current: isMe, lock }) => {
    const el = document.createElement(href !== undefined ? "button" : "div");
    el.className = "map-node" + (isMe ? " current" : "");
    if (href !== undefined) { el.type = "button"; el.dataset.href = href; }
    const icon = document.createElement("span");
    icon.className = "map-tree";
    icon.textContent = isMe ? (festive ? "🏮" : "🌲") : (festive ? "🧧" : "🎄");
    const name = document.createElement("b");
    name.className = "map-name";
    name.textContent = title || (festive ? "祝福墙" : "圣诞树");
    const info = document.createElement("small");
    info.className = "map-meta";
    info.textContent = meta;
    el.append(icon, name, info);
    if (lock) {
      const lk = document.createElement("span");
      lk.className = "map-lock";
      lk.textContent = "🔐";
      el.append(lk);
    }
    return el;
  };

  board.innerHTML = "";
  board.appendChild(mkNode({
    title: (current && current.title) || (festive ? "我的新年祝福墙" : "你的圣诞树"),
    meta: "你在这里",
    current: true,
  }));
  others.forEach((it) => {
    board.appendChild(mkNode({
      title: it.title,
      meta: it.meta || `by ${it.owner || "神秘人"} · ${it.blessings || 0} 条祝福`,
      href: it.href || "/t/" + it.slug,
      lock: it.needPassword,
    }));
  });
  if (!others.length) {
    const empty = document.createElement("p");
    empty.className = "map-empty";
    empty.innerHTML = festive
      ? "还没有别的祝福墙入驻群岛 🏝️<br>把链接发给朋友，或批准一份申请，他们的祝福墙就会出现在这里"
      : "还没有别的圣诞树入驻群岛 🏝️<br>把链接发给朋友，或批准一份申请，他们的树就会出现在这里";
    board.appendChild(empty);
  }

  const sub = document.getElementById("mapSub");
  if (sub) {
    sub.textContent = others.length
      ? (festive ? `共 ${others.length} 面别人的祝福墙，点一面就去串门 ✨` : `共 ${others.length} 棵别人的树，点一棵就去串门 ✨`)
      : "群岛还在等第一位客人";
  }
  const applyBtn = document.getElementById("btnApply");
  if (applyBtn) {
    applyBtn.textContent = (festive ? COPY.festive : COPY.tree).applyBtn;
    applyBtn.style.display = canApply ? "" : "none";
  }
  modal.classList.add("show");
}

/** 3D 场景里悬停小树时的提示气泡 */
export function showIslandTip(island, x = 0, y = 0) {
  const tip = document.getElementById("islandTip");
  if (!tip) return;
  if (!island) { tip.classList.remove("show"); return; }
  const fallback = THEME.isFestive ? "祝福墙" : "圣诞树";
  tip.textContent = `🏝️ ${island.title || fallback} · 点击前往`;
  const w = tip.offsetWidth || 160;
  tip.style.left = Math.max(8, Math.min(x + 16, innerWidth - w - 12)) + "px";
  tip.style.top = Math.min(y + 18, innerHeight - 52) + "px";
  tip.classList.add("show");
}

/* ---------- 宣传海报 ---------- */
export function openPoster() {
  const modal = document.getElementById("posterModal");
  if (modal) modal.classList.add("show");
}

function savePoster() {
  const c = document.getElementById("posterCanvas");
  if (!c || !c.width) return;
  // 保存文件名跟随当前主题（theme.js 会把 festive / tree 写到 <html data-ny-mode>）
  const festive = document.documentElement.dataset.nyMode === "festive";
  const fname = (festive ? "新年祝福墙海报" : "圣诞树海报") + ".png";
  const done = () => toast("海报已保存，去相册看看 🎫");
  try {
    if (c.toBlob) {
      c.toBlob((blob) => {
        if (!blob) { toast("保存失败，长按图片试试 🙈"); return; }
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = fname;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 4000);
        done();
      }, "image/png");
    } else {
      const a = document.createElement("a");
      a.href = c.toDataURL("image/png");
      a.download = fname;
      a.click();
      done();
    }
  } catch (e) {
    toast("保存失败，长按图片试试 🙈");
  }
}
