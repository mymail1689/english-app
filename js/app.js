// ============================================================
// app.js - 主逻辑(原生 JS,无依赖,可直接部署到 GitHub Pages / Cloudflare Pages)
// 多册书按需加载:首页只用 BOOKS_META(很小),
// 进入某一册的某个单元时才动态加载 data/<bookId>.js(懒加载并缓存)。
// ============================================================

const BOOKS_META = [
  {
    id: "g7a",
    grade: "七年级上册",
    desc: "人教版（新课标版）同步学习 · 词汇 · 课文 · 语法 · 测评",
    dataFile: "data/g7a.js",
    units: [
      { id: "s1", title: "Starter Unit 1 Hello!", status: "ready" },
      { id: "s2", title: "Starter Unit 2 Keep Tidy!", status: "ready" },
      { id: "s3", title: "Starter Unit 3 Welcome!", status: "ready" },
      { id: 1, title: "Unit 1 You and Me", status: "ready" },
      { id: 2, title: "Unit 2 We're Family!", status: "ready" },
      { id: 3, title: "Unit 3 My School", status: "ready" },
      { id: 4, title: "Unit 4 My Favourite Subject", status: "ready" },
      { id: 5, title: "Unit 5 Fun Clubs", status: "ready" },
      { id: 6, title: "Unit 6 A Day in the Life", status: "ready" },
      { id: 7, title: "Unit 7 Happy Birthday!", status: "ready" },
    ]
  },
  {
    id: "g7b",
    grade: "七年级下册",
    desc: "人教版（新课标版）同步学习 · 词汇 · 课文 · 语法 · 测评",
    dataFile: "data/g7b.js",
    units: [
      { id: 1, title: "Unit 1 Animal Friends", status: "ready" },
      { id: 2, title: "Unit 2 No Rules, No Order", status: "ready" },
      { id: 3, title: "Unit 3 Keep Fit", status: "ready" },
      { id: 4, title: "Unit 4 Eat Well", status: "ready" },
      { id: 5, title: "Unit 5 Here and Now", status: "ready" },
      { id: 6, title: "Unit 6 Rain or Shine", status: "ready" },
      { id: 7, title: "Unit 7 A Day to Remember", status: "ready" },
      { id: 8, title: "Unit 8 Once upon a Time", status: "ready" },
    ]
  },
  {
    id: "g8a",
    grade: "八年级上册",
    desc: "人教版（新课标版）同步学习 · 词汇 · 课文 · 语法 · 测评",
    dataFile: "data/g8a.js",
    units: [
      { id: 1, title: "Unit 1 Happy Holiday", status: "ready" },
      { id: 2, title: "Unit 2 Home Sweet Home", status: "ready" },
      { id: 3, title: "Unit 3 Same or Different?", status: "ready" },
      { id: 4, title: "Unit 4 Amazing Plants and Animals", status: "ready" },
      { id: 5, title: "Unit 5 What a Delicious Meal!", status: "ready" },
      { id: 6, title: "Unit 6 Plan for Yourself", status: "ready" },
      { id: 7, title: "Unit 7 When Tomorrow Comes", status: "ready" },
      { id: 8, title: "Unit 8 Let's Communicate!", status: "ready" },
    ]
  },
  {
    id: "g8b",
    grade: "八年级下册",
    desc: "人教版（新课标版）同步学习 · 词汇 · 课文 · 语法 · 测评",
    dataFile: "data/g8b.js",
    units: [
      { id: 1, title: "Unit 1 Time to Relax", status: "ready" },
      { id: 2, title: "Unit 2 Stay Healthy", status: "ready" },
      { id: 3, title: "Unit 3 Growing Up", status: "ready" },
      { id: 4, title: "Unit 4 The Wonders of Nature", status: "ready" },
      { id: 5, title: "Unit 5 Nature's Temper", status: "ready" },
      { id: 6, title: "Unit 6 Crossing Cultures", status: "ready" },
      { id: 7, title: "Unit 7 A Good Read", status: "ready" },
      { id: 8, title: "Unit 8 Making a Difference", status: "ready" },
    ]
  },
  {
    id: "g9",
    grade: "九年级上册",
    desc: "人教版（新课标版）同步学习 · 词汇 · 课文 · 语法 · 测评",
    dataFile: "data/g9.js",
    units: [
      { id: 1, title: "Unit 1 The Changing World", status: "ready" },
      { id: 2, title: "Unit 2 Inspiring People", status: "ready" },
      { id: 3, title: "Unit 3 Smart Learning", status: "ready" },
      { id: 4, title: "Unit 4 Our Memory", status: "ready" },
      { id: 5, title: "Unit 5 Power of Ideas", status: "ready" },
      { id: 6, title: "Unit 6 Beyond Earth", status: "ready" },
      { id: 7, title: "Unit 7 Feel the Rhythm", status: "ready" },
      { id: 8, title: "Unit 8 More than a Game", status: "ready" },
    ]
  }
];

const app = document.getElementById('app');

// ---------- 工具函数 ----------
function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

function getBookMeta(bookId) {
  return BOOKS_META.find(b => b.id === bookId) || BOOKS_META[0];
}

// 浏览器标签标题:随当前册/单元/模块变化
const SITE_TITLE = '初中英语(人教版)同步学习';
function setPageTitle(grade, unitTitle, section) {
  const parts = [];
  if (unitTitle) parts.push(unitTitle);
  if (section && sectionLabel(section)) parts.push(sectionLabel(section));
  if (grade) parts.push(grade);
  document.title = parts.length ? parts.join(' · ') + ' - ' + SITE_TITLE : SITE_TITLE;
}

function firstReadyUnitId(bookId) {
  const meta = getBookMeta(bookId);
  const u = meta.units.find(u => u.status === 'ready');
  return u ? u.id : meta.units[0].id;
}

// ---------- 懒加载:按需加载某一册的完整数据(词汇/课文/语法/测评) ----------
window.__bookDataCache = window.__bookDataCache || {};
window.__registerBook = function (bookId, units) {
  window.__bookDataCache[bookId] = units;
};
const __bookLoadPromises = {};

const DATA_VERSION = '20261222f'; // 数据文件缓存版本:内容更新后记得改这里,避免浏览器用旧缓存
function loadBookData(bookId) {
  if (window.__bookDataCache[bookId]) {
    return Promise.resolve(window.__bookDataCache[bookId]);
  }
  if (__bookLoadPromises[bookId]) {
    return __bookLoadPromises[bookId];
  }
  const meta = getBookMeta(bookId);
  const p = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = meta.dataFile + '?v=' + DATA_VERSION;
    script.onload = () => {
      if (window.__bookDataCache[bookId]) {
        resolve(window.__bookDataCache[bookId]);
      } else {
        reject(new Error('数据文件加载完成但未注册: ' + bookId));
      }
    };
    script.onerror = () => reject(new Error('加载失败: ' + meta.dataFile));
    document.body.appendChild(script);
  });
  __bookLoadPromises[bookId] = p;
  return p;
}

// 从某一册已加载的完整数据中取出指定单元(完整内容:词汇/课文/语法/测评)
async function getUnit(bookId, unitId) {
  const units = await loadBookData(bookId);
  return units.find(u => String(u.id) === String(unitId));
}

// ---------- localStorage 辅助(按 书+单元 区分) ----------
const LS_PREFIX = 'zh_en_sync_';

function lastBookKey() { return LS_PREFIX + 'last_book'; }
function getLastBookId() {
  try { return localStorage.getItem(lastBookKey()) || null; }
  catch (e) { return null; }
}
function setLastBookId(bookId) {
  try { localStorage.setItem(lastBookKey(), bookId); } catch (e) {}
}

function getMastered(bookId, unitId) {
  try { return JSON.parse(localStorage.getItem(LS_PREFIX + 'mastered_' + bookId + '_' + unitId)) || []; }
  catch (e) { return []; }
}
function setMastered(bookId, unitId, list) {
  localStorage.setItem(LS_PREFIX + 'mastered_' + bookId + '_' + unitId, JSON.stringify(list));
}
function toggleMastered(bookId, unitId, word) {
  const list = getMastered(bookId, unitId);
  const idx = list.indexOf(word);
  if (idx >= 0) list.splice(idx, 1); else list.push(word);
  setMastered(bookId, unitId, list);
  emitStudy({ t: 'master', b: bookId, u: unitId, on: idx < 0 });
}

// 学习事件:供学习计划(js/plan.js)记录 —— visit 进入单元 / master 标记掌握 / quiz 完成测评
function emitStudy(detail) {
  try { window.dispatchEvent(new CustomEvent('study', { detail })); } catch (e) {}
}

function getBestScore(bookId, unitId) {
  try { return JSON.parse(localStorage.getItem(LS_PREFIX + 'best_' + bookId + '_' + unitId)) || null; }
  catch (e) { return null; }
}
function saveBestScore(bookId, unitId, score, total) {
  const prev = getBestScore(bookId, unitId);
  if (!prev || score > prev.score) {
    localStorage.setItem(LS_PREFIX + 'best_' + bookId + '_' + unitId, JSON.stringify({ score, total, date: new Date().toISOString() }));
  }
}

// ---------- 发音:单词真人发音(词典接口) + 整句语音合成 ----------
const wordAudioCache = {};

async function fetchWordAudio(word) {
  const key = word.toLowerCase().trim();
  if (wordAudioCache[key] !== undefined) return wordAudioCache[key];
  try {
    const res = await fetch('https://api.dictionaryapi.dev/api/v2/entries/en/' + encodeURIComponent(key));
    if (!res.ok) throw new Error('not found');
    const data = await res.json();
    let audioUrl = null;
    for (const entry of data) {
      if (!entry.phonetics) continue;
      for (const p of entry.phonetics) {
        if (p.audio) {
          // 优先选美音
          if (p.audio.includes('-us.') || !audioUrl) audioUrl = p.audio.startsWith('http') ? p.audio : 'https:' + p.audio;
          if (p.audio.includes('-us.')) break;
        }
      }
      if (audioUrl) break;
    }
    wordAudioCache[key] = audioUrl;
    return audioUrl;
  } catch (e) {
    wordAudioCache[key] = null;
    return null;
  }
}

let cachedVoices = [];
function loadVoices() {
  cachedVoices = window.speechSynthesis ? window.speechSynthesis.getVoices() : [];
}
if (window.speechSynthesis) {
  loadVoices();
  window.speechSynthesis.onvoiceschanged = loadVoices;
}
function pickEnglishVoice() {
  if (!cachedVoices.length) loadVoices();
  const preferred = cachedVoices.find(v => /en-US/i.test(v.lang) && /Google|Microsoft|Samantha|Natural/i.test(v.name));
  if (preferred) return preferred;
  const anyUS = cachedVoices.find(v => /en-US/i.test(v.lang));
  if (anyUS) return anyUS;
  return cachedVoices.find(v => /^en/i.test(v.lang)) || null;
}
let ttsKeepAliveTimer = null;
function ttsStopKeepAlive() {
  if (ttsKeepAliveTimer) { clearInterval(ttsKeepAliveTimer); ttsKeepAliveTimer = null; }
}
// Chrome 系浏览器的语音合成有两个已知老毛病:①刚打开页面后第一次调用有概率不出声;
// ②长文本朗读到约 15 秒时会自己停住。用 pause/resume "踢" 一下引擎可以绕过这两个问题。
function ttsKick() { try { window.speechSynthesis.pause(); window.speechSynthesis.resume(); } catch (e) {} }
function ttsWarmUp() {
  if (!window.speechSynthesis || ttsWarmUp._done) return;
  ttsWarmUp._done = true;
  try {
    const u = new SpeechSynthesisUtterance(' ');
    u.volume = 0; u.rate = 10;
    window.speechSynthesis.speak(u);
    setTimeout(ttsKick, 60);
  } catch (e) {}
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ttsWarmUp);
else ttsWarmUp();
document.addEventListener('click', ttsWarmUp, { once: true, capture: true });

function ttsSpeak(text, rate) {
  stopAudio();
  if (!window.speechSynthesis) { alert('当前浏览器不支持语音合成朗读'); return; }
  ttsStopKeepAlive();
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'en-US';
  utter.rate = rate || 1;
  const v = pickEnglishVoice();
  if (v) utter.voice = v;
  const stopKA = () => ttsStopKeepAlive();
  utter.onend = stopKA;
  utter.onerror = stopKA;
  window.speechSynthesis.speak(utter);
  setTimeout(ttsKick, 50); // 唤醒引擎,解决"第一次不出声"
  ttsKeepAliveTimer = setInterval(ttsKick, 10000); // 长文本朗读期间定期唤醒,解决"读到一半自动停"
  return utter;
}

// 单词发音按钮点击:优先真人录音,失败则用语音合成兜底
// ---------- 预生成音频(微软 Azure 语音,由 tools/gen_audio.py 生成到 audio/<bookId>/) ----------
// 已生成音频的册登记在这里;没登记的册、或某句没有音频时,自动退回原来的发音方式
const AUDIO_BOOKS = { g7a: true, g7b: true, g8a: true, g8b: true, g9: true };
const AUDIO_VERSION = '20261222g';
window.__audioCache = window.__audioCache || {};
window.__registerAudio = function (bookId, map) { window.__audioCache[bookId] = map; };
const __audioLoadPromises = {};
function loadAudioManifest(bookId) {
  if (!AUDIO_BOOKS[bookId] || window.__audioCache[bookId]) return Promise.resolve();
  if (!__audioLoadPromises[bookId]) {
    __audioLoadPromises[bookId] = new Promise(resolve => {
      const sc = document.createElement('script');
      sc.src = 'audio/' + bookId + '/manifest.js?v=' + AUDIO_VERSION;
      sc.onload = () => resolve();
      sc.onerror = () => { delete __audioLoadPromises[bookId]; resolve(); };
      document.body.appendChild(sc);
    });
  }
  return __audioLoadPromises[bookId];
}
function findAudio(text) {
  const key = String(text || '').replace(/\s+/g, ' ').trim();
  if (!key) return null;
  const books = [currentBookId].concat(Object.keys(window.__audioCache));
  for (const b of books) {
    const m = window.__audioCache[b];
    if (m && m[key]) return 'audio/' + b + '/' + m[key];
  }
  return null;
}
let currentAudio = null;
function stopAudio() {
  if (currentAudio) { try { currentAudio.pause(); } catch (e) {} currentAudio = null; }
  if (typeof ttsStopKeepAlive === 'function') ttsStopKeepAlive();
}
// 播放预生成音频;没有对应文件返回 null。返回的 handle.onend 在播完时调用(兼容原来 utter.onend 的用法)
function playPrecomputed(text, rate, onFail) {
  const url = findAudio(text);
  if (!url) return null;
  stopAudio();
  if (window.speechSynthesis) window.speechSynthesis.cancel();
  const handle = {};
  const audio = new Audio(url);
  audio.defaultPlaybackRate = audio.playbackRate = rate || 1;
  audio.preservesPitch = audio.mozPreservesPitch = audio.webkitPreservesPitch = true; // 慢速播放不变调
  let failed = false;
  const fail = () => {
    if (failed) return;
    failed = true;
    if (currentAudio === audio) currentAudio = null;
    if (onFail) onFail(handle);
  };
  audio.onended = () => { if (currentAudio === audio) currentAudio = null; if (handle.onend) handle.onend(); };
  audio.onerror = fail;
  currentAudio = audio;
  const pr = audio.play();
  if (pr && pr.catch) pr.catch(fail);
  return handle;
}
// 整句朗读:优先预生成音频,失败或没有时用浏览器语音合成
function speak(text, rate) {
  const h = playPrecomputed(text, rate, handle => {
    const u = ttsSpeak(text, rate);
    if (u) u.onend = () => { if (handle.onend) handle.onend(); };
  });
  return h || ttsSpeak(text, rate);
}

// 单词发音:优先预生成音频;没有时用在线真人录音,再不行用语音合成
async function playWord(word, btn) {
  if (playPrecomputed(word, 1, () => playWordOnline(word, btn))) return;
  await playWordOnline(word, btn);
}
async function playWordOnline(word, btn) {
  if (btn) btn.classList.add('loading');
  const url = await fetchWordAudio(word);
  if (btn) btn.classList.remove('loading');
  if (url) {
    stopAudio();
    const audio = new Audio(url);
    currentAudio = audio;
    audio.play().catch(() => speak(word));
  } else {
    speak(word);
  }
}

// ---------- 路由 ----------
let currentBookId = null;
let currentUnitId = null;
let currentSection = 'vocab';
let listenRate = 1;
let renderToken = 0; // 防止异步加载完成时页面已经跳转到别处

function parseHash() {
  const h = location.hash.replace(/^#\/?/, '');
  const parts = h.split('/').filter(Boolean);
  if (parts[0] === 'book' && parts[1]) {
    return { view: 'home', bookId: parts[1] };
  }
  if (parts[0] === 'plan') {
    return { view: 'plan', bookId: null, sub: parts[1] || '', arg: parts[2] };
  }
  if (parts[0] === 'unit' && parts[1] && parts[2]) {
    return { view: 'unit', bookId: parts[1], unitId: parts[2], section: parts[3] || 'vocab' };
  }
  return { view: 'home', bookId: null };
}

function navigate(hash) {
  location.hash = hash;
}

window.addEventListener('hashchange', render);
window.addEventListener('DOMContentLoaded', render);

// ---------- 渲染:整体 ----------
async function render() {
  const myToken = ++renderToken;
  const route = parseHash();
  if (route.bookId) {
    currentBookId = route.bookId;
    setLastBookId(currentBookId);
  } else if (!currentBookId) {
    currentBookId = getLastBookId() || BOOKS_META[0].id;
  }

  if (route.view === 'plan') {
    currentUnitId = null;
    if (window.Plan) window.Plan.view(route); else navigate('#/home');
    return;
  }

  if (route.view === 'home') {
    renderHomeView();
    return;
  }

  // 单元视图:先展示加载中的骨架,再异步加载该册完整数据
  // 提前把 currentUnitId 设成目标单元,避免加载期间底部导航栏(bottomNavHtml)
  // 读到还未更新的旧值/null 而误把"写作"等标签指向 firstReadyUnitId(通常是 Starter Unit 1)
  currentUnitId = route.unitId;
  renderUnitLoadingSkeleton(route.bookId, route.unitId, route.section);
  let unit;
  try {
    unit = (await Promise.all([getUnit(route.bookId, route.unitId), loadAudioManifest(route.bookId)]))[0];
  } catch (e) {
    if (myToken !== renderToken) return;
    app.innerHTML = `<div class="section"><div class="empty-tip">内容加载失败,请检查网络后重试。</div></div>${bottomNavHtml('')}`;
    return;
  }
  if (myToken !== renderToken) return; // 期间用户已经跳转到别处,放弃这次渲染结果
  if (!unit) { navigate('#/home'); return; }
  currentUnitId = route.unitId;
  renderUnitView(getBookMeta(route.bookId), unit, route.section);
}

function bottomNavHtml(activeSection) {
  const items = [
    { key: 'home', icon: '🏠', label: '首页' },
    { key: 'vocab', icon: '📇', label: '词汇' },
    { key: 'reading', icon: '📖', label: '课文' },
    { key: 'grammar', icon: '📘', label: '语法' },
    { key: 'writing', icon: '✍️', label: '写作' },
    { key: 'listening', icon: '🎧', label: '听力' },
    { key: 'quiz', icon: '📝', label: '测评' }
  ];
  const targetUnit = currentUnitId || firstReadyUnitId(currentBookId);
  return `<nav class="bottom-nav">
    ${items.map(it => {
      // 单词测评(wordquiz)属于"测评"下的子页,底部导航仍高亮"测评"
      const active = activeSection === it.key || (it.key === 'quiz' && (activeSection === 'wordquiz' || activeSection === 'grammarquiz' || activeSection === 'speakquiz'));
      const href = it.key === 'home' ? '#/home' : `#/unit/${currentBookId}/${targetUnit}/${it.key}`;
      return `<button class="nav-item ${active ? 'active' : ''}" onclick="navigate('${href}')">
        <span class="icon">${it.icon}</span><span>${it.label}</span>
      </button>`;
    }).join('')}
  </nav>`;
}

// ---------- 首页(只需要 BOOKS_META,不触发任何懒加载) ----------
// 每册一套主题色(渐变起止色)
const BOOK_THEMES = {
  g7a: ['#0ea5e9', '#6366f1'],
  g7b: ['#10b981', '#0891b2'],
  g8a: ['#6366f1', '#8b5cf6'],
  g8b: ['#8b5cf6', '#ec4899'],
  g9:  ['#f97316', '#e11d48']
};
function bookTheme(id) { return BOOK_THEMES[id] || ['#6366f1', '#8b5cf6']; }
function shortGrade(g) { return String(g).replace('年级', '').replace('册', ''); } // 七年级上册 → 七上

function readJSON(key) {
  try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; }
}
// 三项测评的历史最佳(统一换算成百分制,没做过为 null)
function unitScores(bookId, unitId) {
  const q = getBestScore(bookId, unitId);
  const w = readJSON('wq_best:' + bookId + ':' + unitId);
  const g = readJSON('gq_best:' + bookId + ':' + unitId);
  const sp = readJSON('sq_best:' + bookId + ':' + unitId);
  return {
    quiz: q && q.total ? Math.round(q.score / q.total * 100) : null,
    word: w && w.score != null ? w.score : null,
    grammar: g && g.score != null ? g.score : null,
    speak: sp && sp.score != null ? sp.score : null
  };
}
function greeting() {
  const h = new Date().getHours();
  if (h < 5) return '夜深了,注意休息';
  if (h < 11) return '早上好';
  if (h < 14) return '中午好';
  if (h < 18) return '下午好';
  return '晚上好';
}
function getLastUnit() { return readJSON(LS_PREFIX + 'last_unit'); }
function setLastUnit(bookId, unitId, section) {
  try { localStorage.setItem(LS_PREFIX + 'last_unit', JSON.stringify({ bookId, unitId, section })); } catch (e) {}
}

function renderHomeView() {
  currentUnitId = null;
  const meta = getBookMeta(currentBookId);
  document.title = SITE_TITLE + ' · ' + meta.grade;
  const [c1, c2] = bookTheme(meta.id);
  const ready = meta.units.filter(u => u.status === 'ready');

  // 本册学习统计
  let mastered = 0, tested = 0, sum = 0, cnt = 0;
  ready.forEach(u => {
    mastered += getMastered(meta.id, u.id).length;
    const s = unitScores(meta.id, u.id);
    const vals = [s.quiz, s.word, s.grammar, s.speak].filter(v => v != null);
    if (vals.length) tested++;
    vals.forEach(v => { sum += v; cnt++; });
  });
  const avg = cnt ? Math.round(sum / cnt) : null;

  // 继续学习:上次学到的单元;没有记录就从本册第一个单元开始
  let cont = null;
  const last = getLastUnit();
  if (last) {
    const lb = BOOKS_META.find(b => b.id === last.bookId);
    const lu = lb && lb.units.find(u => String(u.id) === String(last.unitId) && u.status === 'ready');
    if (lu) cont = { book: lb, unit: lu, section: last.section || 'vocab', resume: true };
  }
  if (!cont && ready.length) cont = { book: meta, unit: ready[0], section: 'vocab', resume: false };
  const continueHtml = cont ? `
    <button class="h-continue" onclick="navigate('#/unit/${cont.book.id}/${cont.unit.id}/${cont.section}')">
      <div class="h-continue-icon">▶</div>
      <div class="h-continue-text">
        <span>${cont.resume ? `继续学习 · ${escapeHtml(shortGrade(cont.book.grade))} · ${escapeHtml(sectionLabel(cont.section))}` : '从这里开始'}</span>
        <b>${escapeHtml(cont.unit.title)}</b>
      </div>
      <div class="h-continue-go">›</div>
    </button>` : '';

  const bookTabs = BOOKS_META.map(b => {
    const [a, z] = bookTheme(b.id);
    return `<button class="h-book ${b.id === meta.id ? 'active' : ''}" style="--c1:${a};--c2:${z}" onclick="navigate('#/book/${b.id}')">
      <span class="h-book-dot"></span>${escapeHtml(b.grade)}</button>`;
  }).join('');

  const chip = (name, v) => `<span class="h-chip ${v == null ? '' : (v >= 85 ? 'hi' : v >= 60 ? 'mid' : 'lo')}">${name} ${v == null ? '—' : v}</span>`;
  const cards = meta.units.map((u, i) => {
    const disabled = u.status !== 'ready';
    const num = typeof u.id === 'string' && u.id.startsWith('s') ? 'S' + u.id.slice(1) : 'U' + u.id;
    const name = u.title.replace(/^(Starter Unit|Unit)\s+\d+\s*/, '') || u.title;
    const kind = /^Starter/.test(u.title) ? 'Starter' : 'Unit';
    const s = disabled ? {} : unitScores(meta.id, u.id);
    const done = [s.quiz, s.word, s.grammar, s.speak].filter(v => v != null).length;
    return `<button class="h-unit ${disabled ? 'disabled' : ''}" style="animation-delay:${i * 35}ms" ${disabled ? '' : `onclick="navigate('#/unit/${meta.id}/${u.id}/vocab')"`}>
      <div class="h-unit-top">
        <span class="h-unit-num">${num}</span>
        <span class="h-unit-kind">${kind}<br><em>${disabled ? '建设中' : (done ? `已测 ${done}/4` : '未测评')}</em></span>
      </div>
      <div class="h-unit-name">${escapeHtml(name)}</div>
      ${disabled ? '' : `<div class="h-chips">${chip('综合', s.quiz)}${chip('单词', s.word)}${chip('语法', s.grammar)}${chip('口语', s.speak)}</div>
      <div class="h-progress"><i style="width:${Math.round(done / 4 * 100)}%"></i></div>`}
    </button>`;
  }).join('');

  app.innerHTML = `
    <div class="h-wrap" style="--c1:${c1};--c2:${c2}">
      <header class="h-hero">
        <div class="h-hero-top">
          <div>
            <div class="h-hello">${greeting()} 👋</div>
            <h1 class="h-title">初中英语同步学习</h1>
            <div class="h-sub">人教版 · 新课标 · 词汇 / 课文 / 语法 / 测评</div>
          </div>
          <div class="h-logo">英</div>
        </div>
        <div class="h-stats">
          <div><b>${ready.length}</b><span>本册单元</span></div>
          <div><b>${mastered}</b><span>已掌握单词</span></div>
          <div><b>${tested}</b><span>已测评单元</span></div>
          <div><b>${avg == null ? '—' : avg}</b><span>平均得分</span></div>
        </div>
      </header>
      ${window.Plan ? window.Plan.homeCard() : ''}
      ${continueHtml}
      <div class="h-label">选择册别</div>
      <div class="h-books">${bookTabs}</div>
      <div class="h-head">
        <div class="h-label">${escapeHtml(meta.grade)}</div>
        <div class="h-legend">卡片下方为四项测评的最佳成绩</div>
      </div>
      <div class="h-units">${cards}</div>
    </div>
    ${bottomNavHtml('home')}
  `;
}

// ---------- 单元加载中骨架屏 ----------
function renderUnitLoadingSkeleton(bookId, unitId, section) {
  const meta = getBookMeta(bookId);
  const unitMeta = meta.units.find(u => String(u.id) === String(unitId));
  const title = unitMeta ? unitMeta.title : '';
  setPageTitle(meta.grade, title, section);
  app.innerHTML = `
    <div class="topbar">
      <button class="back-btn" onclick="navigate('#/home')">‹</button>
      <h1>${escapeHtml(title)}<span class="sub">${escapeHtml(meta.grade)} · ${sectionLabel(section)}</span></h1>
    </div>
    <div class="section"><div class="empty-tip">正在加载本单元内容…</div></div>
    ${bottomNavHtml(section)}
  `;
}

// ---------- 单元视图容器 ----------
function renderUnitView(book, unit, section) {
  currentUnitId = unit.id;
  currentSection = section;
  setPageTitle(book.grade, unit.title, section);
  setLastUnit(book.id, unit.id, section);
  emitStudy({ t: 'visit', b: book.id, u: unit.id, s: section, vc: (unit.vocab || []).length });
  let body = '';
  if (section === 'vocab') body = vocabHtml(book, unit);
  else if (section === 'reading') body = readingHtml(book, unit);
  else if (section === 'grammar') body = grammarHtml(unit);
  else if (section === 'writing') body = writingHtml(unit);
  else if (section === 'listening') body = listeningHtml(unit);
  else if (section === 'quiz') body = quizTabsHtml(book, unit, 'quiz') + quizHtml(book, unit);
  else if (section === 'wordquiz') body = quizTabsHtml(book, unit, 'wordquiz') + `<div id="word-quiz-mount"></div>`;
  else if (section === 'grammarquiz') body = quizTabsHtml(book, unit, 'grammarquiz') + `<div id="grammar-quiz-mount"><div class="empty-tip">正在加载语法题库…</div></div>`;
  else if (section === 'speakquiz') body = quizTabsHtml(book, unit, 'speakquiz') + `<div id="speak-quiz-mount"></div>`;
  else body = vocabHtml(book, unit);

  app.innerHTML = `
    <div class="topbar">
      <button class="back-btn" onclick="navigate('#/home')">‹</button>
      <h1>${escapeHtml(unit.title)}<span class="sub">${escapeHtml(book.grade)} · ${sectionLabel(section)}</span></h1>
    </div>
    <div class="section">${body}</div>
    ${bottomNavHtml(section)}
  `;
  afterRenderHook(unit, section, book);
}

function sectionLabel(section) {
  return { vocab: '词汇卡片', reading: '课文朗读', grammar: '语法讲解', writing: '写作范文', listening: '听力跟读', quiz: '单元测评', wordquiz: '单词测评', grammarquiz: '语法测评', speakquiz: '口语测评' }[section] || '';
}

// ---------- 词汇 ----------
let vocabFilterMastered = false;

function vocabHtml(book, unit) {
  const mastered = getMastered(book.id, unit.id);
  const list = unit.vocab.filter(v => !vocabFilterMastered || !mastered.includes(v.word));
  const cards = list.map(v => {
    const isMastered = mastered.includes(v.word);
    return `<div class="flashcard ${isMastered ? 'mastered' : ''}">
      <div class="flash-top">
        <span class="flash-word">${escapeHtml(v.word)}</span>
        <span class="flash-phonetic">${v.phonetic ? escapeHtml(v.phonetic) : ''}</span>
        <span class="flash-pos">${escapeHtml(v.pos)}</span>
        <button class="flash-audio-btn" data-word="${escapeHtml(v.word)}" onclick="onPlayWordClick(this)">🔊</button>
        <button class="flash-mic-btn" data-word="${escapeHtml(v.word)}" onclick="onSpeakVocab(this)" title="跟读评分">🎤${speakBadge(book.id, unit.id, v.word)}</button>
      </div>
      <div class="flash-meaning">${escapeHtml(v.meaning)}</div>
      <div class="flash-example">${escapeHtml(v.example)}<div class="cn">${escapeHtml(v.exampleCn)}</div></div>
      <div class="flash-bottom">
        <button class="mark-btn ${isMastered ? 'active' : ''}" data-word="${escapeHtml(v.word)}" onclick="onToggleMastered('${book.id}','${unit.id}',this.dataset.word)">
          ${isMastered ? '✓ 已掌握' : '标记已掌握'}
        </button>
      </div>
    </div>`;
  }).join('') || `<div class="empty-tip">太棒了,这个单元的单词你都标记为已掌握啦!</div>`;

  return `
    <div class="vocab-toolbar">
      <span class="progress-pill">已掌握 ${mastered.length} / ${unit.vocab.length}</span>
      <button class="toggle-chip ${vocabFilterMastered ? 'active' : ''}" onclick="onToggleVocabFilter()">只看未掌握</button>
    </div>
    <div class="flash-grid">${cards}</div>
  `;
}

function onPlayWordClick(btn) {
  playWord(btn.getAttribute('data-word'), btn);
}
function onToggleMastered(bookId, unitId, word) {
  toggleMastered(bookId, unitId, word);
  render();
}
function onToggleVocabFilter() {
  vocabFilterMastered = !vocabFilterMastered;
  render();
}

// ---------- 课文朗读 ----------
let readingShowCn = true;

function readingHtml(book, unit) {
  if (!unit.reading) return `<div class="empty-tip">本单元课文内容建设中。</div>`;
  const r = unit.reading;
  const toggleLabel = readingShowCn ? '隐藏翻译' : '显示翻译';

  // 兼容两种数据结构:passages(多篇课文,逐句对照) 或旧版 paragraphs(整段朗读)
  let bodyHtml = '';
  if (r.passages) {
    bodyHtml = r.passages.map((p, pi) => `
      <div class="reading-card">
        <div class="reading-card-head">
          <span class="title">${escapeHtml(p.heading)}</span>
          ${pi === 0 ? `<button class="reading-toggle-btn" onclick="onToggleReadingCn()">${toggleLabel}</button>` : ''}
        </div>
        ${p.sentences.map((s, si) => `
          <div class="reading-para-block">
            <div class="reading-en" onclick="onReadSentence(${pi}, ${si})">${escapeHtml(s.en)}<span class="audio-icon">🔊</span><button class="read-mic" onclick="event.stopPropagation();onSpeakReading(this, ${pi}, ${si})" title="跟读评分">🎤${speakBadge(book.id, unit.id, s.en)}</button></div>
            ${readingShowCn ? `<div class="reading-cn">${escapeHtml(s.cn)}</div>` : ''}
          </div>
        `).join('')}
      </div>
    `).join('');
  } else {
    const paras = r.paragraphs.map((p, i) => `
      <div class="reading-para-block">
        <div class="reading-en" onclick="onReadParagraph(${i})">${escapeHtml(p.en)}<span class="audio-icon">🔊</span></div>
        ${readingShowCn ? `<div class="reading-cn">${escapeHtml(p.cn)}</div>` : ''}
      </div>
    `).join('');
    bodyHtml = `
      <div class="reading-card">
        <div class="reading-card-head">
          <span class="title">${escapeHtml(r.title)}</span>
          <button class="reading-toggle-btn" onclick="onToggleReadingCn()">${toggleLabel}</button>
        </div>
        ${paras}
      </div>
    `;
  }

  return `${bodyHtml}<div class="reading-hint">👆 点击任意英文句子/段落即可朗读</div>`;
}

function onToggleReadingCn() {
  readingShowCn = !readingShowCn;
  render();
}

function onReadParagraph(idx) {
  getUnit(currentBookId, currentUnitId).then(unit => {
    speak(unit.reading.paragraphs[idx].en, 1);
  });
}

function onReadSentence(pi, si) {
  getUnit(currentBookId, currentUnitId).then(unit => {
    speak(unit.reading.passages[pi].sentences[si].en, 1);
  });
}

// ---------- 语法 ----------
function grammarHtml(unit) {
  if (!unit.grammar) return `<div class="empty-tip">本单元语法内容建设中。</div>`;
  return unit.grammar.html;
}

// ---------- 写作范文 ----------
let writingShowCn = true;

function writingHtml(unit) {
  const w = unit.writing;
  if (!w) return `<div class="empty-tip">本单元写作范文建设中。</div>`;

  const patterns = (w.patterns || []).map((p, i) => `
    <div class="wr-pattern">
      <span class="wr-pattern-num">${i + 1}</span>
      <div class="wr-pattern-body">
        <div class="wr-pattern-en">${escapeHtml(p.en)}</div>
        <div class="wr-pattern-cn">${escapeHtml(p.cn)}</div>
      </div>
      <button class="wr-play" onclick="onReadWritingPattern(${i})">🔊</button>
    </div>`).join('');

  const groupA = (w.groupA || []).map((e, i) => {
    const notes = (e.notes || []).map(n => `<div class="wr-note"><b>${n.n}</b>${escapeHtml(n.text)}</div>`).join('');
    return `
    <div class="wr-essay-card">
      <div class="wr-essay-head">
        <span class="title">${escapeHtml(e.title)}</span>
        <button class="wr-play" onclick="onReadWritingEssay('A', ${i})">🔊</button>
      </div>
      <div class="wr-essay-body">${e.html}</div>
      ${notes ? `<div class="wr-notes"><div class="wr-notes-label">亮点解析</div>${notes}</div>` : ''}
      ${writingShowCn && e.cn ? `<div class="wr-cn">${escapeHtml(e.cn)}</div>` : ''}
    </div>`;
  }).join('');

  const groupB = (w.groupB || []).map((e, i) => `
    <div class="wr-essay-card">
      <div class="wr-essay-head">
        <span class="title">${escapeHtml(e.title)}</span>
        <button class="wr-play" onclick="onReadWritingEssay('B', ${i})">🔊</button>
      </div>
      <div class="wr-essay-body"><p>${escapeHtml(e.en)}</p></div>
      ${writingShowCn ? `<div class="wr-cn">${escapeHtml(e.cn)}</div>` : ''}
    </div>`).join('');

  return `
    <div class="tip-box wr-howto">
      <b>使用方法:</b> ① 先背熟 8 条写作句型与 B 组「好背好文」,做到写得对、写得全;
      ② 再精读 A 组「满分范文」,把亮点解析里的加分句式迁移到自己的作文里;
      ③ 每篇至少仿写一次,写完对照亮点句自查。
    </div>
    <div class="wr-block">
      <div class="wr-block-head"><span class="section-title">✍️ 写作句型</span></div>
      <div class="wr-patterns">${patterns || '<div class="empty-tip">本单元写作句型建设中。</div>'}</div>
    </div>
    <div class="wr-block">
      <div class="wr-block-head">
        <span class="section-title">🌟 A组 · 满分范文</span>
        <button class="reading-toggle-btn" onclick="onToggleWritingCn()">${writingShowCn ? '隐藏译文' : '显示译文'}</button>
      </div>
      ${groupA || '<div class="empty-tip">本单元满分范文建设中。</div>'}
    </div>
    <div class="wr-block">
      <div class="wr-block-head">
        <span class="section-title">📖 B组 · 好背好文</span>
        <button class="reading-toggle-btn" onclick="onToggleWritingCn()">${writingShowCn ? '隐藏译文' : '显示译文'}</button>
      </div>
      ${groupB || '<div class="empty-tip">本单元好背好文建设中。</div>'}
    </div>
  `;
}

function onToggleWritingCn() {
  writingShowCn = !writingShowCn;
  render();
}
function onReadWritingPattern(idx) {
  getUnit(currentBookId, currentUnitId).then(unit => {
    const p = unit.writing && unit.writing.patterns[idx];
    if (p) speak(p.en, 1);
  });
}
function onReadWritingEssay(group, idx) {
  getUnit(currentBookId, currentUnitId).then(unit => {
    const w = unit.writing;
    if (!w) return;
    const e = group === 'A' ? w.groupA[idx] : w.groupB[idx];
    const text = group === 'A' ? e.text : e.en;
    if (text) speak(text, 1);
  });
}

// ---------- 听力 ----------
function listeningHtml(unit) {
  const items = (unit.sentences || []).map((s, i) => `
    <div class="listen-item">
      <button class="listen-play" data-idx="${i}" onclick="onPlaySentence(this, ${i})">▶</button>
      <div class="listen-text">
        <div class="listen-en">${escapeHtml(s.en)}</div>
        <div class="listen-cn hidden" id="cn-${i}">${escapeHtml(s.cn)}</div>
      </div>
      <button class="listen-mic" onclick="onSpeakListen(this, ${i})" title="跟读评分">🎤${speakBadge(currentBookId, unit.id, s.en)}</button>
      <button class="toggle-chip" style="flex-shrink:0" onclick="onToggleCn(${i})">译文</button>
    </div>
  `).join('') || `<div class="empty-tip">本单元听力内容建设中。</div>`;

  return `
    <div class="listen-toolbar">
      <button class="rate-btn ${listenRate === 0.7 ? 'active' : ''}" onclick="onSetRate(0.7)">慢速</button>
      <button class="rate-btn ${listenRate === 1 ? 'active' : ''}" onclick="onSetRate(1)">正常速</button>
    </div>
    ${items}
  `;
}
function onSetRate(r) { listenRate = r; render(); }
function onPlaySentence(btn, idx) {
  getUnit(currentBookId, currentUnitId).then(unit => {
    const s = unit.sentences[idx];
    document.querySelectorAll('.listen-play.playing').forEach(b => b.classList.remove('playing'));
    btn.classList.add('playing');
    const utter = speak(s.en, listenRate);
    if (utter) utter.onend = () => btn.classList.remove('playing');
  });
}
function onToggleCn(idx) {
  const el = document.getElementById('cn-' + idx);
  if (el) el.classList.toggle('hidden');
}

// ---------- 测评(quiz) ----------
const quizSessions = {}; // "bookId_unitId" -> session

function quizKey(bookId, unitId) { return bookId + '_' + unitId; }

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ---------- 测评题目自动生成:在原有阅读理解题基础上,
// 混入基于本单元词汇/课文数据自动生成的多种题型,增加测评的多样性 ----------

function pickRandomDistinct(pool, excludeValues, count) {
  const candidates = pool.filter(v => !excludeValues.includes(v));
  return shuffle(candidates).slice(0, count);
}

// 词汇 · 选义:给出单词,选出正确的中文意思
function buildVocabMeaningChoices(unit, count) {
  const vocab = (unit.vocab || []).filter(v => v.word && v.meaning);
  if (vocab.length < 2) return [];
  const picked = shuffle(vocab).slice(0, Math.min(count, vocab.length));
  return picked.map(v => {
    const distractors = pickRandomDistinct(vocab.map(x => x.meaning), [v.meaning], 3);
    const options = shuffle([v.meaning, ...distractors]);
    return {
      type: 'choice',
      category: '词汇 · 选义',
      question: `单词 "${v.word}" 的意思是:`,
      options,
      answer: options.indexOf(v.meaning),
      explain: v.example ? `例句:${v.example}${v.exampleCn ? '(' + v.exampleCn + ')' : ''}` : ''
    };
  });
}

// 词汇 · 选词:给出中文意思,选出正确的英文单词
function buildVocabWordChoices(unit, count) {
  const vocab = (unit.vocab || []).filter(v => v.word && v.meaning);
  if (vocab.length < 2) return [];
  const picked = shuffle(vocab).slice(0, Math.min(count, vocab.length));
  return picked.map(v => {
    const distractors = pickRandomDistinct(vocab.map(x => x.word), [v.word], 3);
    const options = shuffle([v.word, ...distractors]);
    return {
      type: 'choice',
      category: '词汇 · 选词',
      question: `"${v.meaning}" 对应的英文单词是:`,
      options,
      answer: options.indexOf(v.word),
      explain: v.example ? `例句:${v.example}${v.exampleCn ? '(' + v.exampleCn + ')' : ''}` : ''
    };
  });
}

// 词汇 · 填空:挖空例句中的单词,凭中文提示补全
function buildVocabFillBlanks(unit, count) {
  const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const vocab = (unit.vocab || []).filter(v => {
    if (!v.word || !v.example) return false;
    try { return new RegExp('\\b' + escapeRe(v.word) + '\\b', 'i').test(v.example); }
    catch (e) { return false; }
  });
  if (!vocab.length) return [];
  const picked = shuffle(vocab).slice(0, Math.min(count, vocab.length));
  return picked.map(v => {
    const re = new RegExp('\\b' + escapeRe(v.word) + '\\b', 'i');
    const blanked = v.example.replace(re, '____');
    return {
      type: 'fill',
      category: '词汇 · 填空',
      question: `补全句子中的单词(提示:${v.meaning}):${blanked}`,
      answer: v.word
    };
  });
}

// 听力 · 单词:播放单词真人/合成发音,选出正确的中文意思
function buildListeningWordChoices(unit, count) {
  const vocab = (unit.vocab || []).filter(v => v.word && v.meaning);
  if (vocab.length < 2) return [];
  const picked = shuffle(vocab).slice(0, Math.min(count, vocab.length));
  return picked.map(v => {
    const distractors = pickRandomDistinct(vocab.map(x => x.meaning), [v.meaning], 3);
    const options = shuffle([v.meaning, ...distractors]);
    return {
      type: 'listening',
      category: '听力 · 单词',
      audioText: v.word,
      question: '听发音,选出正确的中文意思:',
      options,
      answer: options.indexOf(v.meaning)
    };
  });
}

// 听力 · 翻译:播放课文/听力句子,选出正确的中文翻译
function buildListeningSentenceChoices(unit, count) {
  const pool = [];
  if (unit.reading && unit.reading.passages) {
    unit.reading.passages.forEach(p => (p.sentences || []).forEach(s => pool.push(s)));
  }
  (unit.sentences || []).forEach(s => pool.push(s));
  const seen = new Set();
  const uniq = [];
  pool.forEach(s => {
    if (s && s.en && s.cn && !seen.has(s.en)) { seen.add(s.en); uniq.push(s); }
  });
  if (uniq.length < 2) return [];
  const picked = shuffle(uniq).slice(0, Math.min(count, uniq.length));
  return picked.map(s => {
    const distractors = pickRandomDistinct(uniq.map(x => x.cn), [s.cn], 3);
    const options = shuffle([s.cn, ...distractors]);
    return {
      type: 'listening',
      category: '听力 · 翻译',
      audioText: s.en,
      question: '听录音,选出正确的中文翻译:',
      options,
      answer: options.indexOf(s.cn)
    };
  });
}

// 组装一次完整测评:保留原有阅读理解题,并混入自动生成的词汇/听力题型,
// 每次开始/重新测评都会重新挑选与打乱,带来新鲜感
function buildQuizQuestions(unit) {
  const original = (unit.quiz || []).map(q => ({ ...q, category: q.category || '阅读理解' }));
  const generated = [
    ...buildVocabMeaningChoices(unit, 4),
    ...buildVocabWordChoices(unit, 4),
    ...buildVocabFillBlanks(unit, 3),
    ...buildListeningWordChoices(unit, 3),
    ...buildListeningSentenceChoices(unit, 3)
  ];
  return shuffle([...original, ...generated]);
}

function startNewQuiz(bookId, unitId, unit) {
  quizSessions[quizKey(bookId, unitId)] = {
    questions: buildQuizQuestions(unit),
    current: 0, locked: false, selected: null, inputVal: '',
    correctCount: 0, answers: []
  };
}

function quizTypeLabel(q) {
  if (q.category) return q.category;
  return q.type === 'listening' ? '听力理解' : (q.type === 'fill' ? '填空题' : '选择题');
}

function quizHtml(book, unit) {
  if (!unit.quiz || !unit.quiz.length) return `<div class="empty-tip">本单元测评内容建设中。</div>`;
  const key = quizKey(book.id, unit.id);
  let session = quizSessions[key];
  if (!session) {
    // 首次进入:同步创建 session(此时 unit 已经是完整数据,不需要再异步加载)
    startNewQuiz(book.id, unit.id, unit);
    session = quizSessions[key];
  }

  const total = session.questions.length;
  if (session.current >= total) {
    return quizResultHtml(book, unit, session);
  }
  const q = session.questions[session.current];
  const pct = Math.round((session.current) / total * 100);

  const typeLabel = quizTypeLabel(q);

  let bodyHtml = '';
  if (q.type === 'fill') {
    const locked = session.locked;
    const correct = locked && session.lastCorrect;
    bodyHtml = `
      <input class="quiz-fill-input ${locked ? (correct ? 'correct' : 'wrong') : ''}"
        id="fill-input" placeholder="请输入答案" value="${escapeHtml(session.inputVal || '')}"
        ${locked ? 'disabled' : ''} oninput="onFillInput(this.value)">
      ${locked ? `<div class="quiz-feedback ${correct ? 'ok' : 'bad'}">${correct ? '✓ 回答正确!' : '✗ 正确答案:' + escapeHtml(q.answer)}</div>` : ''}
    `;
  } else {
    bodyHtml = `<div class="quiz-options">` + q.options.map((opt, i) => {
      let cls = '';
      if (session.locked) {
        if (i === q.answer) cls = 'correct';
        else if (i === session.selected) cls = 'wrong';
      } else if (i === session.selected) {
        cls = 'selected';
      }
      return `<button class="quiz-option ${cls}" ${session.locked ? 'disabled' : ''} onclick="onSelectOption(${i})">
        <span class="letter">${String.fromCharCode(65 + i)}</span><span>${escapeHtml(opt)}</span>
      </button>`;
    }).join('') + `</div>`;
    if (session.locked && q.explain) {
      bodyHtml += `<div class="quiz-feedback ${session.lastCorrect ? 'ok' : 'bad'}">${escapeHtml(q.explain)}</div>`;
    }
  }

  const listenBtn = q.type === 'listening'
    ? `<button class="quiz-listen-btn" onclick="onPlayQuizAudio()">🔊 播放录音</button>`
    : '';

  const canSubmitFill = q.type === 'fill' && !session.locked;
  const nextLabel = session.current === total - 1 ? '查看结果' : '下一题';

  return `
    <div class="quiz-progress-wrap">
      <div class="quiz-progress-bar"><div class="quiz-progress-fill" style="width:${pct}%"></div></div>
      <div class="quiz-meta"><span>第 ${session.current + 1} / ${total} 题</span><span>答对 ${session.correctCount} 题</span></div>
    </div>
    <div class="section" style="padding-left:0;padding-right:0">
      <div class="quiz-card">
        <span class="quiz-type-tag">${escapeHtml(typeLabel)}</span>
        <div class="quiz-question">${escapeHtml(q.question)}</div>
        ${listenBtn}
        ${bodyHtml}
        <div class="quiz-actions">
          ${canSubmitFill
            ? `<button class="primary-btn" onclick="onSubmitFill()">提交</button>`
            : `<button class="primary-btn" ${session.locked ? '' : 'disabled'} onclick="onNextQuestion('${book.id}','${unit.id}')">${nextLabel}</button>`}
        </div>
      </div>
    </div>
  `;
}

// 播放当前听力题的录音(从 session 取原文,避免句子里的撇号 ' 破坏 onclick)
function onPlayQuizAudio() {
  const session = quizSessions[quizKey(currentBookId, currentUnitId)];
  const q = session && session.questions[session.current];
  if (q && q.audioText) speak(q.audioText, 1);
}

function onSelectOption(i) {
  const key = quizKey(currentBookId, currentUnitId);
  const session = quizSessions[key];
  if (!session || session.locked) return;
  const q = session.questions[session.current];
  session.selected = i;
  session.locked = true;
  session.lastCorrect = (i === q.answer);
  if (session.lastCorrect) session.correctCount++;
  session.answers.push({ qIndex: session.current, correct: session.lastCorrect });
  render();
}

function onFillInput(val) {
  const session = quizSessions[quizKey(currentBookId, currentUnitId)];
  if (session) session.inputVal = val;
}

function onSubmitFill() {
  const session = quizSessions[quizKey(currentBookId, currentUnitId)];
  if (!session) return;
  const q = session.questions[session.current];
  const userVal = (session.inputVal || '').trim().toLowerCase();
  const correct = userVal === String(q.answer).trim().toLowerCase();
  session.locked = true;
  session.lastCorrect = correct;
  if (correct) session.correctCount++;
  session.answers.push({ qIndex: session.current, correct });
  render();
}

function onNextQuestion(bookId, unitId) {
  const key = quizKey(bookId, unitId);
  const session = quizSessions[key];
  session.current++;
  session.locked = false;
  session.selected = null;
  session.inputVal = '';
  if (session.current >= session.questions.length) {
    saveBestScore(bookId, unitId, session.correctCount, session.questions.length);
    emitStudy({ t: 'quiz', k: 'quiz', b: bookId, u: unitId, sc: Math.round(session.correctCount / session.questions.length * 100) });
  }
  render();
}

function quizResultHtml(book, unit, session) {
  const total = session.questions.length;
  const score = session.correctCount;
  const pct = Math.round(score / total * 100);
  const best = getBestScore(book.id, unit.id);
  const wrongItems = session.answers.filter(a => !a.correct).map(a => {
    const q = session.questions[a.qIndex];
    const correctText = q.type === 'fill' ? q.answer : q.options[q.answer];
    return `<div class="review-item">
      <div class="q">${escapeHtml(q.question)}</div>
      <div class="ans-bad">你的答案不正确</div>
      <div class="ans-ok">正确答案:${escapeHtml(correctText)}</div>
    </div>`;
  }).join('');

  return `
    <div class="result-wrap">
      <div class="result-score">${score}<small>/${total}</small></div>
      <div class="result-sub">正确率 ${pct}%${best ? ` · 历史最佳 ${best.score}/${best.total}` : ''}</div>
      <div class="result-actions">
        <button class="ghost-btn" onclick="navigate('#/home')">返回首页</button>
        <button class="primary-btn" onclick="onRetryQuiz('${book.id}','${unit.id}')">重新测评</button>
      </div>
      ${wrongItems ? `<div class="result-list"><div class="section-title" style="margin-top:6px">错题回顾</div>${wrongItems}</div>` : `<div class="empty-tip">全部正确,太棒了!🎉</div>`}
    </div>
  `;
}
function onRetryQuiz(bookId, unitId) {
  delete quizSessions[quizKey(bookId, unitId)];
  render();
}

// ---------- 单词测评(wordquiz):单元测评下的子页 ----------
// 题型:英译汉 / 汉译英 / 听音选义 / 看义拼写 / 听音写词,逻辑在 js/word-quiz.js
function quizTabsHtml(book, unit, active) {
  const tabs = [
    { key: 'quiz', label: '综合测评' },
    { key: 'wordquiz', label: '单词测评' },
    { key: 'grammarquiz', label: '语法测评' },
    { key: 'speakquiz', label: '口语测评' }
  ];
  return `<div class="quiz-tabs">${tabs.map(t => `
    <button class="quiz-tab ${active === t.key ? 'active' : ''}" onclick="navigate('#/unit/${book.id}/${unit.id}/${t.key}')">${t.label}</button>
  `).join('')}</div>`;
}

function mountWordQuiz(book, unit) {
  const el = document.getElementById('word-quiz-mount');
  if (!el) return;
  if (!window.WordQuiz) {
    el.innerHTML = `<div class="empty-tip">单词测评模块加载失败,请刷新页面重试。</div>`;
    return;
  }
  if (!unit.vocab || !unit.vocab.length) {
    el.innerHTML = `<div class="empty-tip">本单元暂无词汇数据。</div>`;
    return;
  }
  // 整册词汇作为干扰项来源,单元词较少时选项更丰富
  const bookUnits = window.__bookDataCache[book.id] || [];
  const pool = bookUnits.reduce((all, u) => all.concat(u.vocab || []), []);
  window.WordQuiz.mount(el, unit.vocab, {
    bookId: book.id,
    unitId: unit.id,
    unitTitle: unit.title,
    distractorPool: pool,
    // 有预生成音频就播放(慢速按 0.7 倍),没有返回 false,由单词测评用自带方式发音
    speak: (w, slow) => !!playPrecomputed(w, slow ? 0.7 : 1, () => playWord(w))
  });
}

// ---------- 语法测评(grammarquiz):题库按册懒加载 data/grammar/<bookId>.js ----------
// 新增某册题库时:放入 data/grammar/<bookId>.js 并在这里登记即可
const GRAMMAR_FILES = {
  g7a: 'data/grammar/g7a.js',
  g7b: 'data/grammar/g7b.js',
  g8a: 'data/grammar/g8a.js',
  g8b: 'data/grammar/g8b.js',
  g9: 'data/grammar/g9.js'
};
window.__grammarCache = window.__grammarCache || {};
window.__registerGrammar = function (bookId, units) {
  window.__grammarCache[bookId] = units;
};
const __grammarLoadPromises = {};

function loadGrammarData(bookId) {
  if (window.__grammarCache[bookId]) return Promise.resolve(window.__grammarCache[bookId]);
  if (!GRAMMAR_FILES[bookId]) return Promise.resolve(null);
  if (__grammarLoadPromises[bookId]) return __grammarLoadPromises[bookId];
  const p = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = GRAMMAR_FILES[bookId] + '?v=20261212g';
    script.onload = () => resolve(window.__grammarCache[bookId] || null);
    script.onerror = () => { delete __grammarLoadPromises[bookId]; reject(new Error('加载失败: ' + GRAMMAR_FILES[bookId])); };
    document.body.appendChild(script);
  });
  __grammarLoadPromises[bookId] = p;
  return p;
}

function mountGrammarQuiz(book, unit) {
  const el = document.getElementById('grammar-quiz-mount');
  if (!el) return;
  if (!GRAMMAR_FILES[book.id]) {
    const ready = BOOKS_META.filter(b => GRAMMAR_FILES[b.id]).map(b => b.grade).join('、');
    el.innerHTML = `<div class="empty-tip">本册语法题库建设中。<br>目前已上线:${escapeHtml(ready)}</div>`;
    return;
  }
  loadGrammarData(book.id).then(data => {
    if (!document.body.contains(el)) return; // 期间已切换到别的页面
    const bank = data && data[String(unit.id)];
    if (!window.GrammarQuiz) {
      el.innerHTML = `<div class="empty-tip">语法测评模块加载失败,请刷新页面重试。</div>`;
    } else if (!bank || !bank.qs || !bank.qs.length) {
      el.innerHTML = `<div class="empty-tip">本单元语法题库建设中。</div>`;
    } else {
      window.GrammarQuiz.mount(el, bank, { bookId: book.id, unitId: unit.id, unitTitle: unit.title });
    }
  }).catch(() => {
    if (document.body.contains(el)) el.innerHTML = `<div class="empty-tip">语法题库加载失败,请检查网络后重试。</div>`;
  });
}

function afterRenderHook(unit, section, book) {
  // 每次渲染后的附加逻辑
  if (section === 'wordquiz' && book) mountWordQuiz(book, unit);
  if (section === 'grammarquiz' && book) mountGrammarQuiz(book, unit);
  if (section === 'speakquiz' && book) mountSpeakQuiz(book, unit);
}

// ---------- 跟读录音 + 发音评分(逻辑在 js/speak.js) ----------
// 词汇卡片 / 课文 / 听力的每一条都有 🎤 按钮,弹出跟读评分面板;测评页的「口语测评」逐条跟读给出单元总分
function speakOpts(extra) {
  return Object.assign({
    bookId: currentBookId,
    unitId: currentUnitId,
    findAudio: findAudio,       // 预生成的标准音频,用于声学对比评分
    stopAudio: () => { stopAudio(); if (window.speechSynthesis) window.speechSynthesis.cancel(); },
    // 示范音:句子 / 慢速用整句朗读,单词用单词发音(都会优先用预生成音频)
    demo: (it, slow) => (it.kind === 'sentence' || slow) ? speak(it.key, slow ? 0.7 : 1) : playWord(it.key)
  }, extra || {});
}
function speakBadge(bookId, unitId, key) {
  const s = window.Speak ? window.Speak.itemBest(bookId, unitId, key) : null;
  return s == null ? '' : `<em class="sp-badge ${window.Speak.levelClass(s)}">${s}</em>`;
}
function updateSpeakBadge(btn, best) {
  if (!btn || best == null || !window.Speak || !document.body.contains(btn)) return;
  let em = btn.querySelector('em');
  if (!em) { em = document.createElement('em'); btn.appendChild(em); }
  em.className = 'sp-badge ' + window.Speak.levelClass(best);
  em.textContent = best;
}
function openSpeak(btn, item) {
  if (!window.Speak || !item) { alert('跟读模块加载失败,请刷新页面重试'); return; }
  window.Speak.open(item, speakOpts({ onScored: (sc, res, best) => updateSpeakBadge(btn, best) }));
}
function onSpeakVocab(btn) {
  const word = btn.getAttribute('data-word');
  getUnit(currentBookId, currentUnitId).then(unit => {
    const v = unit && (unit.vocab || []).find(x => x.word === word);
    if (v) openSpeak(btn, window.Speak && window.Speak.itemFromVocab(v));
  });
}
function onSpeakListen(btn, idx) {
  getUnit(currentBookId, currentUnitId).then(unit => {
    const s = unit && unit.sentences && unit.sentences[idx];
    if (s) openSpeak(btn, window.Speak && window.Speak.itemFromSentence(s));
  });
}
function onSpeakReading(btn, pi, si) {
  getUnit(currentBookId, currentUnitId).then(unit => {
    const p = unit && unit.reading && unit.reading.passages && unit.reading.passages[pi];
    const s = p && p.sentences && p.sentences[si];
    if (s) openSpeak(btn, window.Speak && window.Speak.itemFromSentence(s));
  });
}
function mountSpeakQuiz(book, unit) {
  const el = document.getElementById('speak-quiz-mount');
  if (!el) return;
  if (!window.Speak) {
    el.innerHTML = `<div class="empty-tip">口语测评模块加载失败,请刷新页面重试。</div>`;
    return;
  }
  window.Speak.mountQuiz(el, unit, speakOpts({ bookId: book.id, unitId: unit.id }));
}
