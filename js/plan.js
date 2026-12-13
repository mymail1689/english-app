/* ============================================================
 * plan.js - 学习计划(7 天一个周期:6 天学习 + 1 天小结)
 *  · 每天可开启 预习 / 课堂同步 / 复习,每项都可多选 书本、单元、内容
 *    (词语 / 课文 / 听力 / 语法 / 测评 / 错题本)
 *  · 根据学习记录自动打勾(也可手动打勾),当天没完成可顺延
 *  · 首页"今日计划"卡片;#/plan 计划总览;#/plan/edit 编辑
 *    #/plan/day/<0-5> 每日报告;#/plan/report 周期总结报告
 * 本地存储:
 *   zh_en_sync_plan       当前计划
 *   zh_en_sync_plan_hist  以往周期简要记录
 *   zh_en_sync_act        每天的学习记录(时长、测评、新掌握单词),保留 90 天
 *   zh_en_sync_vc         各单元词汇数(判断"已掌握 80%")
 * 依赖 app.js 的全局函数:LS_PREFIX、BOOKS_META、getBookMeta、getMastered、unitScores、
 *   readJSON、getLastUnit、shortGrade、escapeHtml、navigate、render、parseHash、bottomNavHtml、app
 * ============================================================ */
(function () {
  'use strict';
  const KEY = LS_PREFIX + 'plan', HKEY = LS_PREFIX + 'plan_hist', AKEY = LS_PREFIX + 'act', VCKEY = LS_PREFIX + 'vc';
  const CATS = [
    { k: 'preview', n: '预习', c: '#0ea5e9', d: '提前学习还没讲的新单元' },
    { k: 'sync', n: '课堂同步', c: '#6366f1', d: '跟着学校进度,课上讲什么学什么' },
    { k: 'review', n: '复习', c: '#f59e0b', d: '巩固已经学过的单元' }
  ];
  const MODS = [
    { k: 'vocab', n: '词语', i: '📇' },
    { k: 'reading', n: '课文', i: '📖' },
    { k: 'listening', n: '听力', i: '🎧' },
    { k: 'grammar', n: '语法', i: '📘' },
    { k: 'quiz', n: '测评', i: '📝' },
    { k: 'wrong', n: '错题本', i: '📕' }
  ];
  const DEF_MODS = { preview: ['vocab', 'reading'], sync: ['vocab', 'reading', 'listening', 'grammar'], review: ['quiz', 'wrong'] };
  const NEED = { vocab: 180, reading: 180, listening: 180, grammar: 120 }; // 各页面需学习的秒数
  const QK = { quiz: '综合测评', word: '单词测评', grammar: '语法测评', speak: '口语测评' };
  const catOf = k => CATS.find(c => c.k === k) || CATS[0];
  const modOf = k => MODS.find(m => m.k === k) || MODS[0];
  const clone = o => JSON.parse(JSON.stringify(o));
  const esc = s => escapeHtml(s == null ? '' : s);

  // ---------- 日期(本机时区) ----------
  const pad = n => (n < 10 ? '0' : '') + n;
  const dkey = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const parseD = k => { const a = String(k).split('-'); return new Date(+a[0], a[1] - 1, +a[2]); };
  const addD = (k, n) => { const d = parseD(k); d.setDate(d.getDate() + n); return dkey(d); };
  const today = () => dkey(new Date());
  const diffD = (a, b) => Math.round((parseD(b) - parseD(a)) / 864e5);
  const WD = '日一二三四五六';
  const wd = k => '周' + WD[parseD(k).getDay()];
  const md = k => { const d = parseD(k); return (d.getMonth() + 1) + '/' + d.getDate(); };
  const fmtD = k => { const d = parseD(k); return (d.getMonth() + 1) + '月' + d.getDate() + '日 ' + wd(k); };
  const mins = s => {
    s = Math.round(s || 0);
    if (s < 60) return s + ' 秒';
    const m = Math.round(s / 60);
    return m < 60 ? m + ' 分钟' : Math.floor(m / 60) + ' 小时 ' + (m % 60) + ' 分';
  };
  const nextMonday = () => { const d = new Date(); d.setDate(d.getDate() + ((8 - d.getDay()) % 7 || 7)); return dkey(d); };

  // ---------- 存储 ----------
  const load = (k, def) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? def : v; } catch (e) { return def; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const getPlan = () => load(KEY, null);
  const setPlan = p => save(KEY, p);

  // ---------- 学习记录:时长 / 测评 / 新掌握单词 ----------
  const act = load(AKEY, {});
  let dirty = false, beat = 0, lastInput = Date.now();
  const dayAct = k => act[k] || (act[k] = { s: 0, p: {}, q: [], m: {} });
  function flush() {
    if (!dirty) return;
    const ks = Object.keys(act).sort();
    while (ks.length > 90) delete act[ks.shift()];
    save(AKEY, act);
    dirty = false;
  }
  ['pointerdown', 'keydown', 'touchstart', 'wheel', 'scroll'].forEach(e =>
    window.addEventListener(e, () => { lastInput = Date.now(); }, { passive: true, capture: true }));
  function audioBusy() {
    try { if (currentAudio && !currentAudio.paused) return true; } catch (e) {}
    return !!(window.speechSynthesis && window.speechSynthesis.speaking);
  }
  // 每 10 秒计一次:页面可见,且 2 分钟内有操作或正在播放语音
  setInterval(() => {
    if (document.visibilityState !== 'visible') return;
    if (!audioBusy() && Date.now() - lastInput > 120000) return;
    const d = dayAct(today());
    d.s += 10;
    const r = parseHash();
    if (r.view === 'unit') {
      const k = r.bookId + '/' + r.unitId + '/' + (r.section || 'vocab');
      d.p[k] = (d.p[k] || 0) + 10;
    }
    dirty = true;
    if (++beat % 3 === 0) flush();
  }, 10000);
  window.addEventListener('pagehide', flush);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(); });

  // app.js / 单词测评 / 语法测评 发出的学习事件
  window.addEventListener('study', e => {
    const x = e.detail || {};
    if (x.t === 'visit') {
      if (x.vc == null) return;
      const vc = load(VCKEY, {}), k = x.b + '/' + x.u;
      if (vc[k] !== x.vc) { vc[k] = x.vc; save(VCKEY, vc); }
      return;
    }
    const d = dayAct(today());
    if (x.t === 'quiz') d.q.push({ k: x.k, b: x.b, u: String(x.u), sc: x.sc, w: !!x.w, at: Date.now() });
    else if (x.t === 'master') { const k = x.b + '/' + x.u; d.m[k] = (d.m[k] || 0) + (x.on ? 1 : -1); }
    else return;
    dirty = true;
    flush();
  });

  // ---------- 单元信息 ----------
  const unitMeta = (b, u) => getBookMeta(b).units.find(x => String(x.id) === String(u));
  const unitNum = u => (String(u).charAt(0) === 's' ? 'S' + String(u).slice(1) : 'U' + u);
  const unitName = (b, u) => { const m = unitMeta(b, u); return m ? (m.title.replace(/^(Starter Unit|Unit)\s+\d+\s*/, '') || m.title) : ''; };
  const unitLabel = (b, u) => shortGrade(getBookMeta(b).grade) + ' ' + unitNum(u);
  const readyUnits = b => getBookMeta(b).units.filter(x => x.status === 'ready');
  const wqWrong = (b, u) => (readJSON('wq_wrong:' + b + ':' + u) || []).length;
  const gqWrong = (b, u) => (readJSON('gq_wrong:' + b + ':' + u) || []).length;
  const wrongCount = (b, u) => wqWrong(b, u) + gqWrong(b, u);
  const tested = (b, u) => { const s = unitScores(b, u); return s.quiz != null || s.word != null || s.grammar != null; };

  // ---------- 计划结构 ----------
  // plan = { start, created, days:[6 天的设置], extra:{天:[顺延来的任务]}, from:{任务:原来第几天},
  //          moved:{任务:顺延到第几天}, manual:{任务:1}, notes:{天:心得}, summary:小结 }
  // 每天设置 = { preview|sync|review: { on, books:[册], units:{册:[单元]}, mods:[内容] } }
  // 任务 key = 天|类别|内容|册|单元
  function emptyCfg() { const c = {}; CATS.forEach(x => { c[x.k] = { on: false, books: [], units: {}, mods: [] }; }); return c; }
  function newPlan(start) {
    return { v: 1, start, created: Date.now(), days: [0, 1, 2, 3, 4, 5].map(emptyCfg), extra: {}, from: {}, moved: {}, manual: {}, notes: {}, summary: '' };
  }
  function dayItems(p, i) {
    const out = [], seen = {};
    const add = key => {
      if (seen[key] || (p.moved && p.moved[key] != null)) return;
      seen[key] = 1;
      const a = key.split('|');
      out.push({ key, day: i, cat: a[1], mod: a[2], b: a[3], u: a[4], from: p.from ? p.from[key] : undefined });
    };
    const c = p.days[i];
    if (c) CATS.forEach(cat => {
      const x = c[cat.k];
      if (!x || !x.on) return;
      (x.books || []).forEach(b => ((x.units && x.units[b]) || []).forEach(u =>
        MODS.forEach(m => { if (x.mods.indexOf(m.k) >= 0) add([i, cat.k, m.k, b, u].join('|')); })));
    });
    ((p.extra && p.extra[i]) || []).forEach(add);
    return out;
  }
  function allItems(p) { let r = []; for (let i = 0; i < 7; i++) r = r.concat(dayItems(p, i)); return r; }
  const phase = p => diffD(p.start, today()); // <0 未开始;0–5 学习日;6 小结日;>6 已结束

  // ---------- 完成判断 ----------
  function check(it, k) {
    const d = act[k] || {}, uk = it.b + '/' + it.u;
    const secs = sec => (d.p && d.p[uk + '/' + sec]) || 0;
    const qs = f => (d.q || []).filter(q => q.b === it.b && q.u === String(it.u) && f(q));
    let s;
    switch (it.mod) {
      case 'vocab': {
        s = secs('vocab');
        if (s >= NEED.vocab) return '词汇页学习 ' + mins(s);
        const m = (d.m && d.m[uk]) || 0;
        if (m >= 5) return '新掌握 ' + m + ' 个单词';
        const vc = load(VCKEY, {})[uk], got = getMastered(it.b, it.u).length;
        if (vc && got >= vc * 0.8) return '本单元已掌握 ' + got + '/' + vc + ' 个词';
        return null;
      }
      case 'reading':
      case 'listening':
        s = secs(it.mod);
        return s >= NEED[it.mod] ? (it.mod === 'reading' ? '课文页学习 ' : '听力页学习 ') + mins(s) : null;
      case 'grammar': {
        s = secs('grammar');
        if (s >= NEED.grammar) return '语法讲解学习 ' + mins(s);
        const g = qs(q => q.k === 'grammar');
        return g.length ? '语法测评 ' + g[g.length - 1].sc + ' 分' : null;
      }
      case 'quiz': {
        const q = qs(q => !q.w);
        if (!q.length) return null;
        const best = q.reduce((a, b) => (b.sc > a.sc ? b : a));
        return '测评 ' + q.length + ' 次,最好 ' + QK[best.k] + ' ' + best.sc + ' 分';
      }
      case 'wrong': {
        const w = qs(q => q.w);
        if (w.length) return '错题专练 ' + w.length + ' 次';
        if (wrongCount(it.b, it.u) === 0 && tested(it.b, it.u)) return '错题本已清空';
        return null;
      }
    }
    return null;
  }
  function hint(it) {
    const d = act[today()] || {}, s = (d.p && d.p[it.b + '/' + it.u + '/' + it.mod]) || 0;
    switch (it.mod) {
      case 'vocab': return '学满 3 分钟或新掌握 5 个词' + (s ? ',今天已学 ' + mins(s) : '');
      case 'reading': case 'listening': return '学满 3 分钟' + (s ? ',今天已学 ' + mins(s) : '');
      case 'grammar': return '学满 2 分钟或做一次语法测评' + (s ? ',今天已学 ' + mins(s) : '');
      case 'quiz': return '做一次综合 / 单词 / 语法 / 口语测评';
      case 'wrong': { const n = wrongCount(it.b, it.u); return n ? '错题本里有 ' + n + ' 个,做一次错题专练' : (tested(it.b, it.u) ? '' : '还没有测评记录,先做一次测评'); }
    }
    return '';
  }
  function evalItem(p, it) {
    const date = addD(p.start, it.day), t = today(), end = addD(p.start, 6);
    if (p.manual && p.manual[it.key]) return { done: true, manual: true, ev: '手动打勾' };
    if (date > t) return { done: false, future: true, ev: '' };
    const stop = t < end ? t : end;
    for (let k = date; k <= stop; k = addD(k, 1)) {
      const r = check(it, k);
      if (r) return { done: true, late: k !== date, ev: r, on: k };
    }
    return { done: false, ev: hint(it) };
  }
  function stat(p, items) {
    let done = 0, late = 0, due = 0, dueDone = 0;
    const ev = items.map(it => {
      const e = evalItem(p, it);
      if (e.done) { done++; if (e.late) late++; }
      if (!e.future) { due++; if (e.done) dueDone++; }
      return e;
    });
    return { total: items.length, done, late, due, dueDone, ev, pct: items.length ? Math.round(done / items.length * 100) : 0,
      duePct: due ? Math.round(dueDone / due * 100) : 100 };
  }
  const studied = k => { const d = act[k]; return !!d && (d.s >= 300 || (d.q && d.q.length > 0)); };
  const posSum = o => Object.keys(o || {}).reduce((s, k) => s + Math.max(0, o[k]), 0);
  function link(it) {
    let sec = { vocab: 'vocab', reading: 'reading', listening: 'listening', grammar: 'grammar', quiz: 'quiz' }[it.mod];
    if (!sec) sec = wqWrong(it.b, it.u) ? 'wordquiz' : gqWrong(it.b, it.u) ? 'grammarquiz' : 'wordquiz';
    return '#/unit/' + it.b + '/' + it.u + '/' + sec;
  }

  // ---------- 通用片段 ----------
  function go(h) { if (location.hash === h) render(); else navigate(h); }
  function page(title, sub, body, back) {
    document.title = title + ' - ' + SITE_TITLE;
    app.innerHTML = `
      <div class="topbar p-noprint">
        <button class="back-btn" onclick="navigate('${back || '#/home'}')">‹</button>
        <h1>${esc(title)}<span class="sub">${esc(sub)}</span></h1>
      </div>
      <div class="section p-page">${body}</div>
      ${bottomNavHtml('')}`;
  }
  const ring = (pct, inner, size) => `<div class="p-ring" style="--pct:${pct};${size ? '--sz:' + size + 'px' : ''}"><div>${inner}</div></div>`;
  const bar = (pct, color) => `<div class="p-bar"><i style="width:${Math.max(0, Math.min(100, pct))}%;${color ? 'background:' + color : ''}"></i></div>`;
  function itemRow(p, it, e) {
    const c = catOf(it.cat), m = modOf(it.mod);
    const st = e.done ? (e.manual ? 'manual' : e.late ? 'late' : 'ok') : (e.future ? 'future' : 'todo');
    const notes = [];
    if (it.from != null) notes.push('由第 ' + (it.from + 1) + ' 天顺延');
    if (e.done && e.late) notes.push('补完成');
    if (e.ev) notes.push(e.ev);
    const href = link(it);
    return `<div class="p-item p-${st}">
      <button class="p-check" title="${e.done ? (e.manual ? '取消手动打勾' : '已自动完成') : '手动打勾'}" ${e.done && !e.manual ? 'disabled' : `onclick="Plan.tick('${it.key}')"`}>${e.done ? '✓' : ''}</button>
      <div class="p-item-main" onclick="navigate('${href}')">
        <div class="p-item-title"><span class="p-tag" style="--tc:${c.c}">${c.n}</span>${m.i} ${esc(m.n)} · ${esc(unitLabel(it.b, it.u))} <span class="p-item-unit">${esc(unitName(it.b, it.u))}</span></div>
        ${notes.length ? `<div class="p-item-note">${esc(notes.join(' · '))}</div>` : ''}
      </div>
      <button class="p-go" onclick="navigate('${href}')">›</button>
    </div>`;
  }
  const sortDone = (items, S) => items.map((it, j) => [it, S.ev[j]]).sort((a, b) => (a[1].done ? 1 : 0) - (b[1].done ? 1 : 0));

  // ---------- 首页卡片 ----------
  function homeCard() {
    const p = getPlan();
    if (!p) return `<div class="p-home">
        <div class="p-home-head"><b>📅 学习计划</b><span>7 天一个周期</span></div>
        <div class="p-home-txt">还没有学习计划。6 天学习 + 1 天小结,每天可以安排预习、课堂同步和复习,完成后自动打勾,并生成每日报告和周期总结。</div>
        <div class="p-home-ops"><button class="p-btn p-primary" onclick="Plan.edit()">制定 7 天学习计划</button></div>
      </div>`;
    const ph = phase(p), end = addD(p.start, 6), range = md(p.start) + '–' + md(end);
    const all = allItems(p), S = stat(p, all);
    if (ph < 0) return `<div class="p-home">
        <div class="p-home-head"><b>📅 学习计划</b><span>${range}</span></div>
        <div class="p-home-txt">计划将于 <b>${fmtD(p.start)}</b> 开始,共 ${S.total} 项任务。</div>
        <div class="p-home-ops"><button class="p-btn" onclick="navigate('#/plan')">查看计划</button><button class="p-btn" onclick="Plan.edit()">编辑计划</button></div>
      </div>`;
    if (ph > 6) return `<div class="p-home">
        <div class="p-home-head"><b>📅 上个周期已结束</b><span>${range}</span></div>
        <div class="p-home-txt">完成 ${S.done}/${S.total} 项任务(${S.pct}%)。看看总结报告,再开始下一个周期吧。</div>
        <div class="p-home-ops"><button class="p-btn" onclick="navigate('#/plan/report')">总结报告</button><button class="p-btn p-primary" onclick="Plan.next()">开始下一周期</button></div>
      </div>`;
    const k = today(), todaySec = (act[k] || {}).s || 0;
    let items, D, title, extraTxt = '';
    if (ph === 6) {
      // 小结日:列出本周期还没完成的任务,可以补做
      items = all.filter((it, j) => !S.ev[j].done && !S.ev[j].future);
      D = stat(p, items);
      title = '🎯 小结日 · 第 7 天';
      extraTxt = `<div class="p-home-txt">本周期完成 <b>${S.done}/${S.total}</b> 项(${S.pct}%)。${items.length ? '下面是还没完成的任务,今天补上仍然算数。' : '全部完成,太棒了!'}</div>`;
    } else {
      items = dayItems(p, ph);
      D = stat(p, items);
      title = '📅 今日计划 · 第 ' + (ph + 1) + ' 天';
    }
    const behind = ph === 6 ? 0 : (S.due - S.dueDone) - (D.due - D.dueDone);
    const rows = sortDone(items, D);
    const shown = rows.slice(0, 6).map(r => itemRow(p, r[0], r[1])).join('');
    const more = rows.length > 6 ? `<button class="p-more" onclick="navigate('${ph === 6 ? '#/plan/report' : '#/plan/day/' + ph}')">还有 ${rows.length - 6} 项 ›</button>` : '';
    const top = ph === 6 ? '' : `<div class="p-home-prog">
        ${ring(D.pct, `<b>${D.done}/${D.total}</b><span>今日</span>`, 62)}
        <div class="p-home-prog-r">
          <div class="p-kv"><span>本周期进度${behind > 0 ? ' <em class="p-behind">前几天还差 ' + behind + ' 项</em>' : ''}</span><b>${S.done}/${S.total} · ${S.pct}%</b></div>
          ${bar(S.pct)}
          <div class="p-kv"><span>今天已学习</span><b>${mins(todaySec)}</b></div>
          <div class="p-days">${[0, 1, 2, 3, 4, 5, 6].map(i => {
            const dk = addD(p.start, i), cls = i === ph ? 'now' : dk < k ? (studied(dk) ? 'on' : 'miss') : '';
            return `<i class="${cls}" title="第${i + 1}天 ${md(dk)}">${i === 6 ? '结' : i + 1}</i>`;
          }).join('')}</div>
        </div>
      </div>`;
    const status = ph === 6 ? '' : (D.total === 0 ? '<div class="p-home-txt">今天没有安排任务,可以休息或自由复习。</div>'
      : D.done === D.total ? '<div class="p-home-done">🎉 今天的任务全部完成!</div>' : '');
    return `<div class="p-home">
      <div class="p-home-head"><b>${title}</b><span>${fmtD(k)}</span></div>
      ${top}${extraTxt}${status}
      <div class="p-list">${shown}${more}</div>
      <div class="p-home-ops">
        ${ph === 6 ? `<button class="p-btn p-primary" onclick="navigate('#/plan/report')">查看总结报告</button>` : `<button class="p-btn" onclick="navigate('#/plan/day/${ph}')">今日报告</button>`}
        <button class="p-btn" onclick="navigate('#/plan')">全部计划</button>
      </div>
    </div>`;
  }

  // ---------- 计划总览 ----------
  const RULES = `<details class="p-card p-rules"><summary>完成标准(自动打勾)</summary><ul>
    <li><b>词语</b>:在该单元词汇页学满 3 分钟,或当天新掌握 5 个词,或本单元已掌握 80%</li>
    <li><b>课文 / 听力</b>:在对应页面学满 3 分钟</li>
    <li><b>语法</b>:语法讲解页学满 2 分钟,或做一次语法测评</li>
    <li><b>测评</b>:完成一次综合、单词或语法测评(错题专练不算)</li>
    <li><b>错题本</b>:做一次错词 / 错题专练,或本单元错题本已清空</li>
    <li>学习时长只在页面打开、2 分钟内有操作或正在播放语音时计算</li>
    <li>当天没完成的,在本周期内补做也会打勾(记为"补完成");也可以点左边的圆圈手动打勾</li>
  </ul></details>`;
  function viewPlan() {
    const p = getPlan();
    if (!p) { location.replace('#/plan/edit'); return; }
    const ph = phase(p), end = addD(p.start, 6), t = today();
    const all = allItems(p), S = stat(p, all);
    let secs = 0, days = 0;
    for (let i = 0; i < 7; i++) { const k = addD(p.start, i); secs += (act[k] || {}).s || 0; if (i < 6 && studied(k)) days++; }
    const state = ph < 0 ? '未开始' : ph > 6 ? '已结束' : ph === 6 ? '今天是小结日' : '进行中 · 第 ' + (ph + 1) + ' 天';
    const rows = [0, 1, 2, 3, 4, 5, 6].map(i => {
      const k = addD(p.start, i), items = dayItems(p, i), D = stat(p, items);
      const cnt = CATS.map(c => { const n = items.filter(x => x.cat === c.k).length; return n ? c.n + ' ' + n : ''; }).filter(Boolean).join(' · ');
      let lab, cls = '';
      if (i === 6) { lab = '总结报告'; cls = 'sum'; }
      else if (k > t) lab = D.total ? '未开始' : '未安排';
      else if (!D.total) lab = '休息';
      else if (D.done === D.total) { lab = '已完成'; cls = 'ok'; }
      else if (k === t) { lab = D.done + '/' + D.total; cls = 'now'; }
      else { lab = '差 ' + (D.total - D.done) + ' 项'; cls = 'bad'; }
      return `<button class="p-day ${i === ph ? 'today' : ''}" onclick="navigate('${i === 6 ? '#/plan/report' : '#/plan/day/' + i}')">
        <div class="p-day-l"><b>${i === 6 ? '第7天 · 小结' : '第' + (i + 1) + '天'}</b><span>${md(k)} ${wd(k)}${k === t ? ' · 今天' : ''}</span></div>
        <div class="p-day-m">${i === 6 ? '<span>查看本周期总结,补做未完成任务</span>' : bar(D.pct) + `<span>${cnt || '没有安排任务'}</span>`}</div>
        <div class="p-day-r ${cls}">${lab}</div>
      </button>`;
    }).join('');
    const hist = load(HKEY, []);
    const histHtml = hist.length ? `<div class="p-h2">以往周期</div><div class="p-card">${hist.map(h =>
      `<div class="p-hist"><span>${md(h.start)}–${md(addD(h.start, 6))}</span>${bar(h.total ? h.done / h.total * 100 : 0)}<b>${h.done}/${h.total}</b><em>${mins(h.secs)}</em></div>`).join('')}</div>` : '';
    page('学习计划', fmtD(p.start) + ' – ' + fmtD(end), `
      <div class="p-hero">
        ${ring(S.pct, `<b>${S.pct}%</b><span>完成率</span>`, 84)}
        <div class="p-hero-r">
          <div class="p-hero-state">${state}</div>
          <div class="p-stats">
            <div><b>${S.done}/${S.total}</b><span>任务</span></div>
            <div><b>${mins(secs)}</b><span>学习时长</span></div>
            <div><b>${days}/6</b><span>学习天数</span></div>
          </div>
        </div>
      </div>
      <div class="p-h2">每日安排</div>
      <div class="p-days-list">${rows}</div>
      <div class="p-ops">
        <button class="p-btn" onclick="Plan.edit()">✏️ 编辑计划</button>
        <button class="p-btn" onclick="navigate('#/plan/report')">📊 总结报告</button>
        <button class="p-btn" onclick="Plan.fresh()">➕ 重新制定</button>
      </div>
      ${RULES}
      ${histHtml}`, '#/home');
  }

  // ---------- 编辑计划 ----------
  let draft = null, dsel = 0;
  function edit() {
    const p = getPlan();
    draft = p ? clone(p) : newPlan(today());
    dsel = p ? Math.max(0, Math.min(5, phase(p))) : 0;
    go('#/plan/edit');
  }
  function fresh() {
    if (getPlan() && !confirm('重新制定会替换当前计划(当前计划的完成情况会保存在"以往周期"里)。确定吗?')) return;
    draft = newPlan(today());
    dsel = 0;
    go('#/plan/edit');
  }
  function next() {
    const p = getPlan();
    if (!p) { edit(); return; }
    const t = today(), s = addD(p.start, 7) > t ? addD(p.start, 7) : t;
    draft = newPlan(s);
    draft.days = clone(p.days);
    dsel = 0;
    go('#/plan/edit');
  }
  const chip = (on, label, onclick, title) =>
    `<button class="p-chip ${on ? 'on' : ''}" onclick="${onclick}"${title ? ` title="${esc(title)}"` : ''}>${esc(label)}</button>`;
  function viewEdit() {
    if (!draft) { const p = getPlan(); draft = p ? clone(p) : newPlan(today()); }
    const d = draft, cfg = d.days[dsel], old = getPlan();
    const isNew = !old || old.created !== d.created;
    const strip = [0, 1, 2, 3, 4, 5, 6].map(i => {
      const k = addD(d.start, i), n = i < 6 ? dayItems(d, i).length : 0;
      return `<button class="p-pill ${i === dsel ? 'on' : ''} ${i === 6 ? 'sum' : ''}" ${i < 6 ? `onclick="Plan.ed('day',${i})"` : 'disabled'}>
        <b>${i < 6 ? '第' + (i + 1) + '天' : '小结'}</b><span>${md(k)} ${wd(k)}</span><em>${i < 6 ? (n ? n + ' 项' : '未安排') : '自动'}</em></button>`;
    }).join('');
    const blocks = CATS.map(c => {
      const x = cfg[c.k];
      const head = `<div class="p-cat-head" onclick="Plan.ed('cat','${c.k}')">
        <span class="p-switch ${x.on ? 'on' : ''}"><i></i></span><b>${c.n}</b><span class="p-cat-d">${c.d}</span></div>`;
      if (!x.on) return `<div class="p-cat off" style="--tc:${c.c}">${head}</div>`;
      const books = BOOKS_META.map(b => chip(x.books.indexOf(b.id) >= 0, shortGrade(b.grade), `Plan.ed('book','${c.k}','${b.id}')`, b.grade)).join('');
      const units = x.books.map(b => {
        const list = readyUnits(b), sel = x.units[b] || [];
        return `<div class="p-urow"><span class="p-ulab">${esc(shortGrade(getBookMeta(b).grade))}</span>
          ${list.map(u => chip(sel.indexOf(String(u.id)) >= 0, unitNum(u.id), `Plan.ed('unit','${c.k}','${b}','${u.id}')`, u.title)).join('')}
          <button class="p-chip p-chip-all" onclick="Plan.ed('allu','${c.k}','${b}')">${sel.length === list.length ? '全不选' : '全选'}</button></div>`;
      }).join('');
      const selNames = x.books.map(b => (x.units[b] || []).map(u => unitLabel(b, u) + ' ' + unitName(b, u)).join(' / ')).filter(Boolean).join(' / ');
      const mods = MODS.map(m => chip(x.mods.indexOf(m.k) >= 0, m.i + ' ' + m.n, `Plan.ed('mod','${c.k}','${m.k}')`)).join('');
      const n = dayItems({ days: [{ [c.k]: x }] }, 0).length;
      return `<div class="p-cat" style="--tc:${c.c}">${head}
        <div class="p-field"><label>书本</label><div class="p-chips">${books}</div></div>
        <div class="p-field"><label>单元</label><div class="p-units">${units || '<span class="p-muted">先选择书本</span>'}
          ${selNames ? `<div class="p-muted p-selnames">${esc(selNames)}</div>` : ''}</div></div>
        <div class="p-field"><label>内容</label><div class="p-chips">${mods}</div></div>
        <div class="p-cat-foot">${n ? '本项 ' + n + ' 个任务' : '<span class="p-warn">请选择单元和内容</span>'}</div>
      </div>`;
    }).join('');
    let total = 0;
    for (let i = 0; i < 6; i++) total += dayItems(d, i).length;
    const t = today();
    page(isNew ? '制定学习计划' : '编辑学习计划', '6 天学习 + 1 天小结', `
      <div class="p-card">
        <div class="p-field"><label style="width:auto">开始日期</label><div class="p-row">
          <input type="date" class="p-date" value="${d.start}" onchange="Plan.ed('start',this.value)">
          <button class="p-mini" onclick="Plan.ed('start','${t}')">今天</button>
          <button class="p-mini" onclick="Plan.ed('start','${addD(t, 1)}')">明天</button>
          <button class="p-mini" onclick="Plan.ed('start','${nextMonday()}')">下周一</button>
        </div></div>
        <div class="p-muted">本周期:${fmtD(d.start)} – ${fmtD(addD(d.start, 6))},第 7 天为小结日(自动生成总结报告,可补做未完成任务)</div>
      </div>
      <div class="p-strip">${strip}</div>
      <div class="p-dayhead"><b>第 ${dsel + 1} 天 · ${fmtD(addD(d.start, dsel))}</b><span>${dayItems(d, dsel).length} 项任务</span></div>
      <div class="p-muted p-tip">打开需要的类别,再选书本、单元和内容,都可以多选。</div>
      ${blocks}
      <div class="p-row p-dayops">
        <button class="p-mini" onclick="Plan.ed('copyNext')" ${dsel >= 5 ? 'disabled' : ''}>复制到下一天</button>
        <button class="p-mini" onclick="Plan.ed('copyAll')">复制到其余 5 天</button>
        <button class="p-mini" onclick="Plan.ed('clear')">清空本天</button>
      </div>
      <div class="p-savebar">
        <span>6 天共 <b>${total}</b> 项任务</span>
        <button class="p-btn" onclick="Plan.cancel()">取消</button>
        <button class="p-btn p-primary" onclick="Plan.save()">保存计划</button>
      </div>`, getPlan() ? '#/plan' : '#/home');
  }
  function sortUnits(b, list) {
    const order = readyUnits(b).map(u => String(u.id));
    list.sort((x, y) => order.indexOf(x) - order.indexOf(y));
  }
  function fillDefault(cat, c) {
    const b = currentBookId || BOOKS_META[0].id, us = readyUnits(b).map(u => String(u.id));
    const last = getLastUnit();
    let i = last && last.bookId === b ? us.indexOf(String(last.unitId)) : 0;
    if (i < 0) i = 0;
    const idx = cat === 'preview' ? Math.min(i + 1, us.length - 1) : cat === 'review' ? Math.max(i - 1, 0) : i;
    c.books = [b];
    c.units = { [b]: [us[idx]] };
    c.mods = DEF_MODS[cat].slice();
  }
  function ed(a, x, y, z) {
    const d = draft;
    if (!d) return;
    const cfg = d.days[dsel];
    if (a === 'day') dsel = x;
    else if (a === 'start') { if (/^\d{4}-\d{2}-\d{2}$/.test(x)) d.start = x; }
    else if (a === 'cat') { const c = cfg[x]; c.on = !c.on; if (c.on && !c.books.length) fillDefault(x, c); }
    else if (a === 'book') {
      const c = cfg[x], i = c.books.indexOf(y);
      if (i >= 0) { c.books.splice(i, 1); delete c.units[y]; }
      else { c.books.push(y); c.units[y] = c.units[y] || []; c.books.sort((p, q) => BOOKS_META.findIndex(b => b.id === p) - BOOKS_META.findIndex(b => b.id === q)); }
    }
    else if (a === 'unit') {
      const c = cfg[x], l = c.units[y] || (c.units[y] = []), i = l.indexOf(String(z));
      if (i >= 0) l.splice(i, 1); else l.push(String(z));
      sortUnits(y, l);
    }
    else if (a === 'allu') {
      const c = cfg[x], all = readyUnits(y).map(u => String(u.id));
      c.units[y] = (c.units[y] || []).length === all.length ? [] : all;
    }
    else if (a === 'mod') {
      const c = cfg[x], i = c.mods.indexOf(y);
      if (i >= 0) c.mods.splice(i, 1); else c.mods.push(y);
      c.mods.sort((p, q) => MODS.findIndex(m => m.k === p) - MODS.findIndex(m => m.k === q));
    }
    else if (a === 'copyNext') { if (dsel < 5) { d.days[dsel + 1] = clone(cfg); dsel++; } }
    else if (a === 'copyAll') { for (let i = 0; i < 6; i++) if (i !== dsel) d.days[i] = clone(cfg); }
    else if (a === 'clear') d.days[dsel] = emptyCfg();
    const sy = window.scrollY;
    render();
    window.scrollTo(0, a === 'day' ? Math.min(sy, 260) : sy);
  }
  function archive(p) {
    if (phase(p) < 0) return;
    const S = stat(p, allItems(p));
    let secs = 0;
    for (let i = 0; i < 7; i++) secs += (act[addD(p.start, i)] || {}).s || 0;
    const h = load(HKEY, []);
    h.unshift({ start: p.start, total: S.total, done: S.done, secs });
    save(HKEY, h.slice(0, 20));
  }
  function savePlan() {
    const d = draft;
    if (!d) return;
    let n = 0;
    for (let i = 0; i < 6; i++) n += dayItems(d, i).length;
    if (!n) { alert('还没有安排任务:请至少给一天打开"预习 / 课堂同步 / 复习"中的一项,并选好单元和内容。'); return; }
    const old = getPlan();
    if (old && old.created !== d.created) archive(old);
    setPlan(d);
    draft = null;
    navigate('#/plan');
  }
  function cancel() { draft = null; navigate(getPlan() ? '#/plan' : '#/home'); }

  // ---------- 每日报告 ----------
  const SECN = { vocab: '📇 词汇', reading: '📖 课文', grammar: '📘 语法', listening: '🎧 听力', test: '📝 测评', other: '🏠 其他' };
  function timeBars(list) {
    const by = { vocab: 0, reading: 0, grammar: 0, listening: 0, test: 0, other: 0 };
    let tot = 0;
    list.forEach(a => {
      if (!a) return;
      tot += a.s || 0;
      Object.keys(a.p || {}).forEach(key => {
        const s = key.split('/')[2], g = /quiz/.test(s) ? 'test' : s;
        if (g in by) by[g] += a.p[key];
      });
    });
    const known = by.vocab + by.reading + by.grammar + by.listening + by.test;
    by.other = Math.max(0, tot - known);
    const max = Math.max.apply(null, Object.keys(by).map(k => by[k])) || 1;
    const rows = Object.keys(by).filter(k => by[k] > 0).map(k =>
      `<div class="p-tb"><span>${SECN[k]}</span>${bar(by[k] / max * 100)}<b>${mins(by[k])}</b></div>`).join('');
    return rows || '<div class="p-muted">还没有学习记录</div>';
  }
  function quizList(qs, withDay, start) {
    if (!qs.length) return '<div class="p-muted">没有测评记录</div>';
    return qs.map(q => {
      const t = new Date(q.at), tm = pad(t.getHours()) + ':' + pad(t.getMinutes());
      const cls = q.sc >= 85 ? 'hi' : q.sc >= 60 ? 'mid' : 'lo';
      return `<div class="p-q"><span class="p-q-t">${withDay ? md(dkey(t)) + ' ' : ''}${tm}</span>
        <span class="p-q-n">${esc(unitLabel(q.b, q.u))} · ${QK[q.k] || q.k}${q.w ? '(错题专练)' : ''}</span><b class="${cls}">${q.sc}</b></div>`;
    }).join('');
  }
  function viewDay(arg) {
    const p = getPlan();
    if (!p) { location.replace('#/plan/edit'); return; }
    const i = Math.max(0, Math.min(5, parseInt(arg, 10) || 0));
    const k = addD(p.start, i), t = today(), a = act[k] || { s: 0, p: {}, q: [], m: {} };
    const items = dayItems(p, i), D = stat(p, items);
    const newWords = posSum(a.m), qs = a.q || [];
    const groups = CATS.map(c => {
      const rows = items.map((it, j) => [it, D.ev[j]]).filter(r => r[0].cat === c.k);
      if (!rows.length) return '';
      const dn = rows.filter(r => r[1].done).length;
      return `<div class="p-group"><div class="p-group-h" style="--tc:${c.c}"><b>${c.n}</b><span>${dn}/${rows.length}</span></div>
        ${rows.map(r => itemRow(p, r[0], r[1])).join('')}</div>`;
    }).join('');
    const undone = items.filter((it, j) => !D.ev[j].done && !D.ev[j].future);
    let banner;
    if (k > t) banner = '这一天还没到,下面是当天安排的任务。';
    else if (!D.total) banner = '这一天没有安排任务。';
    else if (D.done === D.total) banner = '🎉 当天任务全部完成!' + (D.late ? '(其中 ' + D.late + ' 项为补完成)' : '');
    else if (k === t) banner = '今天还剩 ' + (D.total - D.done) + ' 项,加油!';
    else banner = '有 ' + undone.length + ' 项没有完成,可以现在补做,或顺延到下一天。';
    const nav = `<div class="p-row p-daynav p-noprint">
      ${i > 0 ? `<button class="p-mini" onclick="navigate('#/plan/day/${i - 1}')">‹ 第 ${i} 天</button>` : '<span></span>'}
      <button class="p-mini" onclick="navigate('#/plan')">全部计划</button>
      ${i < 5 ? `<button class="p-mini" onclick="navigate('#/plan/day/${i + 1}')">第 ${i + 2} 天 ›</button>` : `<button class="p-mini" onclick="navigate('#/plan/report')">总结报告 ›</button>`}
    </div>`;
    page('第 ' + (i + 1) + ' 天 · 学习日报', fmtD(k), `
      <div class="p-hero">
        ${ring(D.pct, `<b>${D.done}/${D.total}</b><span>完成</span>`, 84)}
        <div class="p-hero-r">
          <div class="p-hero-state">${esc(banner)}</div>
          <div class="p-stats">
            <div><b>${mins(a.s)}</b><span>学习时长</span></div>
            <div><b>${qs.length}</b><span>测评次数</span></div>
            <div><b>${newWords}</b><span>新掌握单词</span></div>
          </div>
        </div>
      </div>
      <div class="p-h2">任务完成情况</div>
      ${groups || '<div class="p-card p-muted">这一天没有安排任务。</div>'}
      ${undone.length && k <= t ? `<button class="p-btn p-wide p-noprint" onclick="Plan.carry(${i})">把未完成的 ${undone.length} 项顺延到${i === 5 ? '小结日' : '第 ' + (i + 2) + ' 天'}</button>` : ''}
      <div class="p-h2">学习时长分布</div>
      <div class="p-card">${timeBars([act[k]])}</div>
      <div class="p-h2">测评记录</div>
      <div class="p-card">${quizList(qs)}</div>
      <div class="p-h2">今日心得</div>
      <textarea class="p-note" placeholder="今天学到了什么?哪里还不熟?(自动保存)" oninput="Plan.note(${i},this.value)">${esc((p.notes || {})[i] || '')}</textarea>
      ${nav}`, '#/plan');
  }
  function carry(i) {
    const p = getPlan();
    if (!p || i > 5) return;
    const j = i + 1;
    p.extra = p.extra || {}; p.moved = p.moved || {}; p.from = p.from || {};
    dayItems(p, i).forEach(it => {
      const e = evalItem(p, it);
      if (e.done || e.future) return;
      const nk = [j, it.cat, it.mod, it.b, it.u].join('|');
      p.moved[it.key] = j;
      p.extra[j] = p.extra[j] || [];
      if (p.extra[j].indexOf(nk) < 0) p.extra[j].push(nk);
      if (p.from[nk] == null) p.from[nk] = it.from != null ? it.from : i;
    });
    setPlan(p);
    render();
  }
  function note(i, v) { const p = getPlan(); if (!p) return; p.notes = p.notes || {}; p.notes[i] = v; setPlan(p); }
  function sum(v) { const p = getPlan(); if (!p) return; p.summary = v; setPlan(p); }

  // ---------- 周期总结报告 ----------
  function viewReport() {
    const p = getPlan();
    if (!p) { location.replace('#/plan/edit'); return; }
    const ph = phase(p), end = addD(p.start, 6), t = today();
    const all = allItems(p), S = stat(p, all);
    let secs = 0, days = 0, newWords = 0, quizzes = [];
    const perDay = [0, 1, 2, 3, 4, 5, 6].map(i => {
      const k = addD(p.start, i), a = act[k];
      const items = dayItems(p, i), D = stat(p, items);
      if (a && k <= t) {
        secs += a.s || 0;
        if (i < 6 && studied(k)) days++;
        newWords += posSum(a.m);
        quizzes = quizzes.concat(a.q || []);
      }
      return { k, D, s: (a && a.s) || 0, i };
    });
    const graded = quizzes.filter(q => !q.w);
    const avg = graded.length ? Math.round(graded.reduce((s, q) => s + q.sc, 0) / graded.length) : null;
    const lv = ph < 6 ? ['进行中', '⏳'] : S.pct >= 90 ? ['优秀', '🏆'] : S.pct >= 75 ? ['良好', '👍'] : S.pct >= 60 ? ['合格', '🙂'] : ['需加油', '💪'];
    const maxS = Math.max.apply(null, perDay.map(x => x.s)) || 1;
    const chart = `<div class="p-chart">${perDay.map(x => `<div class="p-col ${x.i === ph ? 'now' : ''}">
        <em>${x.D.total ? x.D.pct + '%' : '—'}</em>
        <div class="p-col-bars"><i class="a" style="height:${x.D.total ? Math.max(3, x.D.pct) : 0}%"></i><i class="b" style="height:${x.s ? Math.max(3, x.s / maxS * 100) : 0}%"></i></div>
        <span>${x.i === 6 ? '小结' : '第' + (x.i + 1) + '天'}</span><small>${Math.round(x.s / 60)}分</small>
      </div>`).join('')}</div>
      <div class="p-legend"><i class="a"></i>任务完成率 <i class="b"></i>学习时长</div>`;
    const groupBy = (keyFn, defs) => defs.map(df => {
      let tot = 0, dn = 0;
      all.forEach((it, j) => { if (keyFn(it) === df.k) { tot++; if (S.ev[j].done) dn++; } });
      return tot ? `<div class="p-tb"><span>${df.i ? df.i + ' ' : ''}${df.n}</span>${bar(dn / tot * 100, df.c)}<b>${dn}/${tot}</b></div>` : '';
    }).join('');
    // 涉及的单元:本周期测评最好成绩 + 当前错题数
    const units = [];
    all.forEach(it => { const k = it.b + '/' + it.u; if (units.indexOf(k) < 0) units.push(k); });
    const unitInfo = units.map(k => {
      const [b, u] = k.split('/');
      const best = {};
      quizzes.filter(q => q.b === b && q.u === u && !q.w).forEach(q => { best[q.k] = Math.max(best[q.k] || 0, q.sc); });
      const its = all.map((it, j) => [it, S.ev[j]]).filter(r => r[0].b === b && r[0].u === u);
      return { b, u, best, wrong: wrongCount(b, u), dn: its.filter(r => r[1].done).length, tot: its.length };
    });
    const sc = v => v == null ? '<span class="p-muted">—</span>' : `<b class="${v >= 85 ? 'hi' : v >= 60 ? 'mid' : 'lo'}">${v}</b>`;
    const unitTable = unitInfo.length ? `<table class="p-table"><tr><th>单元</th><th>任务</th><th>综合</th><th>单词</th><th>语法</th><th>错题</th></tr>
      ${unitInfo.map(x => `<tr onclick="navigate('#/unit/${x.b}/${x.u}/quiz')"><td><b>${esc(unitLabel(x.b, x.u))}</b><small>${esc(unitName(x.b, x.u))}</small></td>
        <td>${x.dn}/${x.tot}</td><td>${sc(x.best.quiz)}</td><td>${sc(x.best.word)}</td><td>${sc(x.best.grammar)}</td><td>${x.wrong ? '<b class="lo">' + x.wrong + '</b>' : '0'}</td></tr>`).join('')}</table>
      <div class="p-muted">成绩为本周期内的最好成绩</div>` : '<div class="p-muted">没有安排单元</div>';
    const undone = all.map((it, j) => [it, S.ev[j]]).filter(r => !r[1].done && !r[1].future);
    // 建议
    const tips = [];
    if (S.total) {
      if (ph >= 6) {
        if (S.pct >= 90) tips.push('完成得很好!下个周期可以适当增加预习或复习内容。');
        else if (S.pct < 60) tips.push('完成率偏低,下个周期可以减少每天的任务数量,先保证每天都能完成。');
      } else if (ph >= 1 && S.due && S.duePct < 60) {
        tips.push('到今天为止应完成 ' + S.due + ' 项,已完成 ' + S.dueDone + ' 项,进度有点落后,可以先把前几天的补上。');
      }
      if (ph >= 5 && days < 4) tips.push('本周期只有 ' + days + ' 天学习超过 5 分钟,建议每天固定一个时间段学习。');
      const modRate = MODS.map(m => {
        let tot = 0, dn = 0;
        all.forEach((it, j) => { if (it.mod === m.k && !S.ev[j].future) { tot++; if (S.ev[j].done) dn++; } });
        return { m, tot, dn, r: tot ? dn / tot : 1 };
      }).filter(x => x.tot >= 2 && x.r < 0.5).sort((a, b) => a.r - b.r);
      if (modRate.length) tips.push('「' + modRate[0].m.n + '」类任务只完成了 ' + modRate[0].dn + '/' + modRate[0].tot + ',是完成得最少的一类,可以换到更容易坚持的时间。');
      unitInfo.forEach(x => {
        const vals = Object.keys(x.best).map(k => x.best[k]);
        const low = vals.length && Math.min.apply(null, vals) < 85;
        if (low || x.wrong) tips.push(unitLabel(x.b, x.u) + (vals.length ? ' 本周期最低 ' + Math.min.apply(null, vals) + ' 分' : '') + (x.wrong ? (vals.length ? ',' : ' ') + '错题本还有 ' + x.wrong + ' 个' : '') + ',建议下个周期安排复习。');
      });
      if (!graded.length && ph >= 3) tips.push('本周期还没有做测评,建议每学完一个单元做一次单词测评和语法测评。');
    }
    const tipsHtml = tips.length ? '<ul class="p-tips">' + tips.slice(0, 6).map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>' : '<div class="p-muted">暂无建议</div>';
    page('周期总结报告', fmtD(p.start) + ' – ' + fmtD(end), `
      ${ph < 6 ? `<div class="p-card p-notice">周期还没结束${ph >= 0 ? '(今天是第 ' + (ph + 1) + ' 天)' : ''},以下是截至今天的数据。</div>` : ''}
      <div class="p-hero">
        ${ring(S.pct, `<b>${S.pct}%</b><span>完成率</span>`, 92)}
        <div class="p-hero-r">
          <div class="p-hero-state"><span class="p-level">${lv[1]} ${lv[0]}</span> 完成 ${S.done}/${S.total} 项${S.late ? ',其中补完成 ' + S.late + ' 项' : ''}</div>
          <div class="p-stats">
            <div><b>${mins(secs)}</b><span>总时长</span></div>
            <div><b>${mins(secs / 6)}</b><span>日均</span></div>
            <div><b>${days}/6</b><span>学习天数</span></div>
          </div>
          <div class="p-stats">
            <div><b>${quizzes.length}</b><span>测评次数</span></div>
            <div><b>${avg == null ? '—' : avg}</b><span>测评平均分</span></div>
            <div><b>${newWords}</b><span>新掌握单词</span></div>
          </div>
        </div>
      </div>
      <div class="p-h2">每日完成情况</div>
      <div class="p-card">${chart}</div>
      <div class="p-h2">分类完成</div>
      <div class="p-card">${groupBy(it => it.cat, CATS)}<div class="p-sep"></div>${groupBy(it => it.mod, MODS)}</div>
      <div class="p-h2">学习时长分布</div>
      <div class="p-card">${timeBars(perDay.filter(x => x.k <= t).map(x => act[x.k]))}</div>
      <div class="p-h2">单元成绩</div>
      <div class="p-card">${unitTable}</div>
      <div class="p-h2">未完成任务${undone.length ? '(' + undone.length + ')' : ''}</div>
      ${undone.length ? `<div class="p-list">${undone.slice(0, 15).map(r => itemRow(p, r[0], r[1])).join('')}</div>
        ${undone.length > 15 ? `<div class="p-muted">还有 ${undone.length - 15} 项,可在每日报告中查看</div>` : ''}
        ${ph <= 6 ? '<div class="p-muted">周期结束前补做仍会打勾。</div>' : ''}` : '<div class="p-card p-muted">没有未完成的任务 👏</div>'}
      <div class="p-h2">学习建议</div>
      <div class="p-card">${tipsHtml}</div>
      <div class="p-h2">本周小结</div>
      <textarea class="p-note" placeholder="这一周最大的收获、还要加强的地方……(自动保存)" oninput="Plan.sum(this.value)">${esc(p.summary || '')}</textarea>
      <div class="p-ops p-noprint">
        <button class="p-btn" onclick="window.print()">🖨 打印 / 存为 PDF</button>
        ${ph >= 6 ? '<button class="p-btn p-primary" onclick="Plan.next()">开始下一周期</button>' : '<button class="p-btn" onclick="Plan.edit()">✏️ 编辑计划</button>'}
      </div>`, '#/plan');
  }

  // ---------- 路由 ----------
  let lastView = '';
  function view(route) {
    if (route.sub !== 'edit') draft = null;
    const sig = route.sub + '/' + (route.arg || '');
    if (route.sub === 'edit') viewEdit();
    else if (route.sub === 'day') { if (String(route.arg) === '6') { location.replace('#/plan/report'); return; } viewDay(route.arg); }
    else if (route.sub === 'report') viewReport();
    else viewPlan();
    if (sig !== lastView) window.scrollTo(0, 0);
    lastView = sig;
  }

  // ---------- 样式 ----------
  const CSS = `
.p-home{position:relative;z-index:2;width:calc(100% - 32px);margin:-40px 16px 0;background:#fff;border-radius:18px;padding:14px 14px 12px;box-shadow:0 10px 28px rgba(31,35,48,.12)}
.p-home+.h-continue{margin-top:12px}
.p-home-head{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin-bottom:8px}
.p-home-head b{font-size:15px}.p-home-head span{font-size:12px;color:var(--text-muted)}
.p-home-txt{font-size:13px;color:#4b5563;line-height:1.6;margin:4px 0 8px}
.p-home-done{font-size:13px;color:#15803d;background:#f0fdf4;border-radius:10px;padding:8px 10px;margin:8px 0}
.p-home-prog{display:flex;gap:14px;align-items:center;margin:4px 0 10px}
.p-home-prog-r{flex:1;min-width:0}
.p-home-ops{display:flex;gap:8px;margin-top:10px}.p-home-ops .p-btn{flex:1}
.p-behind{font-style:normal;color:#dc2626;margin-left:4px}
.p-kv{display:flex;justify-content:space-between;font-size:12px;color:var(--text-muted);margin:2px 0}.p-kv b{color:var(--text);font-weight:600}
.p-days{display:flex;gap:4px;margin-top:6px}
.p-days i{flex:1;height:20px;border-radius:6px;background:#f1f2f6;color:#9ca3af;font-size:10px;font-style:normal;display:flex;align-items:center;justify-content:center}
.p-days i.on{background:#dcfce7;color:#15803d}.p-days i.miss{background:#fee2e2;color:#b91c1c}
.p-days i.now{background:linear-gradient(135deg,var(--c1,#6366f1),var(--c2,#8b5cf6));color:#fff;font-weight:700}
.p-ring{--sz:72px;width:var(--sz);height:var(--sz);flex-shrink:0;border-radius:50%;background:conic-gradient(var(--c1,#6366f1) calc(var(--pct)*1%),#eef0f5 0);display:flex;align-items:center;justify-content:center}
.p-ring>div{width:calc(var(--sz) - 14px);height:calc(var(--sz) - 14px);border-radius:50%;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.15}
.p-ring b{font-size:calc(var(--sz)*.21)}.p-ring span{font-size:10px;color:var(--text-muted)}
.p-bar{height:6px;border-radius:3px;background:#eef0f5;overflow:hidden;flex:1;min-width:40px}
.p-bar i{display:block;height:100%;border-radius:3px;background:linear-gradient(90deg,var(--c1,#6366f1),var(--c2,#8b5cf6))}
.p-btn{padding:9px 12px;border-radius:12px;background:#f1f2f6;font-size:13px;font-weight:600;color:#374151;white-space:nowrap}
.p-btn:active{transform:scale(.97)}.p-primary{background:linear-gradient(135deg,var(--c1,#6366f1),var(--c2,#8b5cf6));color:#fff}
.p-wide{width:100%;margin-top:8px}
.p-mini{padding:6px 10px;border-radius:9px;background:#f1f2f6;font-size:12px;color:#374151}.p-mini:disabled{opacity:.4}
.p-list{display:flex;flex-direction:column;gap:6px}
.p-item{display:flex;align-items:center;gap:8px;background:#f8f9fc;border-radius:12px;padding:8px 6px 8px 8px}
.p-check{width:24px;height:24px;flex-shrink:0;border-radius:50%;border:2px solid #cbd0da;background:#fff;color:#fff;font-size:13px;font-weight:700;display:flex;align-items:center;justify-content:center}
.p-ok .p-check,.p-late .p-check{background:#22c55e;border-color:#22c55e}.p-manual .p-check{background:#a3a3a3;border-color:#a3a3a3}
.p-ok,.p-late,.p-manual{opacity:.75}.p-ok .p-item-title,.p-manual .p-item-title{text-decoration:line-through;text-decoration-color:#9ca3af}
.p-future .p-check{border-style:dashed}
.p-item-main{flex:1;min-width:0;cursor:pointer}
.p-item-title{font-size:13px;font-weight:600;line-height:1.5}
.p-item-unit{font-weight:400;color:var(--text-muted);font-size:12px}
.p-item-note{font-size:11.5px;color:var(--text-muted);margin-top:1px}.p-late .p-item-note{color:#b45309}
.p-tag{display:inline-block;font-size:10.5px;font-weight:600;color:var(--tc);background:color-mix(in srgb,var(--tc) 12%,#fff);border-radius:6px;padding:1px 6px;margin-right:6px;vertical-align:1px}
.p-go{font-size:20px;color:#9ca3af;padding:0 4px}
.p-more{font-size:12px;color:var(--c1,#6366f1);padding:4px;text-align:center}
.p-page{padding-bottom:24px}
.p-card{background:#fff;border-radius:16px;padding:12px 14px;box-shadow:0 2px 10px rgba(31,35,48,.05);margin-bottom:10px}
.p-h2{font-size:14px;font-weight:700;margin:16px 2px 8px}
.p-muted{font-size:12px;color:var(--text-muted);line-height:1.6}
.p-notice{font-size:13px;color:#92400e;background:#fffbeb}
.p-hero{display:flex;gap:14px;align-items:center;background:#fff;border-radius:18px;padding:14px;box-shadow:0 4px 16px rgba(31,35,48,.07)}
.p-hero-r{flex:1;min-width:0}.p-hero-state{font-size:13px;color:#374151;margin-bottom:8px;line-height:1.5}
.p-level{display:inline-block;font-weight:700;color:var(--c1,#6366f1);margin-right:4px}
.p-stats{display:flex;gap:6px;margin-top:6px}.p-stats div{flex:1;background:#f8f9fc;border-radius:10px;padding:6px 4px;text-align:center}
.p-stats b{display:block;font-size:13.5px}.p-stats span{font-size:10.5px;color:var(--text-muted)}
.p-days-list{display:flex;flex-direction:column;gap:6px}
.p-day{display:flex;align-items:center;gap:10px;background:#fff;border-radius:14px;padding:10px 12px;text-align:left;box-shadow:0 2px 8px rgba(31,35,48,.04)}
.p-day.today{box-shadow:0 0 0 2px var(--c1,#6366f1)}
.p-day-l{width:74px;flex-shrink:0}.p-day-l b{display:block;font-size:13px}.p-day-l span{font-size:11px;color:var(--text-muted)}
.p-day-m{flex:1;min-width:0}.p-day-m span{display:block;font-size:11px;color:var(--text-muted);margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.p-day-r{font-size:12px;font-weight:600;color:var(--text-muted);white-space:nowrap}
.p-day-r.ok{color:#16a34a}.p-day-r.bad{color:#dc2626}.p-day-r.now{color:var(--c1,#6366f1)}.p-day-r.sum{color:#7c3aed}
.p-ops{display:flex;gap:8px;margin:14px 0 4px}.p-ops .p-btn{flex:1}
.p-rules summary{font-size:13px;font-weight:600;cursor:pointer}.p-rules ul{margin:8px 0 0;padding-left:18px;font-size:12px;color:#4b5563;line-height:1.8}
.p-hist{display:flex;align-items:center;gap:8px;font-size:12px;padding:4px 0}.p-hist span{width:80px}.p-hist em{font-style:normal;color:var(--text-muted);width:64px;text-align:right}
.p-field{display:flex;gap:10px;margin:8px 0}.p-field>label{width:34px;flex-shrink:0;font-size:12px;color:var(--text-muted);padding-top:6px}
.p-field>div{flex:1;min-width:0}
.p-row{display:flex;gap:6px;align-items:center;flex-wrap:wrap}
.p-date{padding:6px 8px;border:1px solid var(--border);border-radius:9px;font-size:13px;font-family:inherit}
.p-strip{display:flex;gap:6px;overflow-x:auto;padding:2px 2px 6px;margin:4px -2px 6px}
.p-pill{flex:1 0 64px;background:#fff;border-radius:12px;padding:7px 4px;text-align:center;box-shadow:0 2px 8px rgba(31,35,48,.05)}
.p-pill b{display:block;font-size:12.5px}.p-pill span{display:block;font-size:10.5px;color:var(--text-muted)}.p-pill em{display:block;font-style:normal;font-size:10.5px;color:var(--c1,#6366f1);margin-top:2px}
.p-pill.on{background:linear-gradient(135deg,var(--c1,#6366f1),var(--c2,#8b5cf6));color:#fff}.p-pill.on span,.p-pill.on em{color:rgba(255,255,255,.9)}
.p-pill.sum{opacity:.6;cursor:default}
.p-dayhead{display:flex;justify-content:space-between;align-items:baseline;margin:8px 2px 2px}.p-dayhead b{font-size:14px}.p-dayhead span{font-size:12px;color:var(--text-muted)}
.p-tip{margin:0 2px 8px}
.p-cat{background:#fff;border-radius:16px;padding:10px 12px;margin-bottom:8px;border-left:4px solid var(--tc);box-shadow:0 2px 10px rgba(31,35,48,.05)}
.p-cat.off{opacity:.8}
.p-cat-head{display:flex;align-items:center;gap:8px;cursor:pointer}.p-cat-head b{color:var(--tc);font-size:14px}
.p-cat-d{font-size:11.5px;color:var(--text-muted)}
.p-switch{width:34px;height:20px;border-radius:10px;background:#d1d5db;position:relative;flex-shrink:0;transition:background .15s}
.p-switch i{position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:#fff;transition:left .15s}
.p-switch.on{background:var(--tc)}.p-switch.on i{left:16px}
.p-chips{display:flex;flex-wrap:wrap;gap:6px}
.p-chip{padding:5px 10px;border-radius:999px;border:1px solid var(--border);background:#fff;font-size:12px;color:#374151}
.p-chip.on{background:var(--tc);border-color:var(--tc);color:#fff}
.p-chip-all{border-style:dashed;color:var(--text-muted)}
.p-urow{display:flex;flex-wrap:wrap;gap:5px;align-items:center;margin-bottom:6px}.p-ulab{font-size:12px;font-weight:600;width:28px}
.p-selnames{margin-top:2px}
.p-cat-foot{font-size:11.5px;color:var(--text-muted);text-align:right}.p-warn{color:#dc2626}
.p-dayops{margin:4px 0 12px}
.p-savebar{position:sticky;bottom:calc(var(--nav-h) + var(--safe-bottom) + 8px);display:flex;gap:8px;align-items:center;background:#fff;border-radius:16px;padding:10px 12px;box-shadow:0 6px 22px rgba(31,35,48,.16);z-index:5}
.p-savebar span{flex:1;font-size:12.5px;color:var(--text-muted)}.p-savebar b{color:var(--text)}
.p-group{margin-bottom:10px}.p-group-h{display:flex;justify-content:space-between;font-size:13px;margin:0 2px 6px}.p-group-h b{color:var(--tc)}.p-group-h span{color:var(--text-muted);font-size:12px}
.p-tb{display:flex;align-items:center;gap:8px;font-size:12px;padding:4px 0}.p-tb span{width:72px;flex-shrink:0}.p-tb b{width:68px;text-align:right;font-weight:600}
.p-sep{height:1px;background:#f1f2f6;margin:6px 0}
.p-q{display:flex;align-items:center;gap:8px;font-size:12.5px;padding:5px 0;border-bottom:1px dashed #f1f2f6}.p-q:last-child{border:none}
.p-q-t{color:var(--text-muted);width:48px;flex-shrink:0}.p-q-n{flex:1}
.hi{color:#16a34a}.mid{color:#d97706}.lo{color:#dc2626}
.p-note{width:100%;min-height:84px;border:1px solid var(--border);border-radius:14px;padding:10px 12px;font-size:13px;font-family:inherit;resize:vertical;background:#fff}
.p-daynav{justify-content:space-between;margin-top:14px}
.p-chart{display:flex;gap:6px;align-items:flex-end;height:150px;padding-top:4px}
.p-col{flex:1;display:flex;flex-direction:column;align-items:center;height:100%}
.p-col em{font-style:normal;font-size:10px;color:var(--text-muted);height:14px}
.p-col-bars{flex:1;width:100%;display:flex;gap:2px;align-items:flex-end;justify-content:center;background:#f8f9fc;border-radius:8px;padding:0 3px}
.p-col-bars i{width:42%;max-width:14px;border-radius:4px 4px 0 0}
.p-col-bars i.a,.p-legend i.a{background:linear-gradient(180deg,var(--c1,#6366f1),var(--c2,#8b5cf6))}.p-col-bars i.b,.p-legend i.b{background:#5eead4}
.p-col span{font-size:10.5px;margin-top:4px}.p-col small{font-size:10px;color:var(--text-muted)}
.p-col.now span{color:var(--c1,#6366f1);font-weight:700}
.p-legend{font-size:11px;color:var(--text-muted);margin-top:8px;display:flex;align-items:center;gap:4px}
.p-legend i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-left:8px}
.p-table{width:100%;border-collapse:collapse;font-size:12px}.p-table th{font-weight:600;color:var(--text-muted);text-align:center;padding:4px 2px;border-bottom:1px solid #f1f2f6}
.p-table td{text-align:center;padding:6px 2px;border-bottom:1px dashed #f1f2f6}.p-table td:first-child{text-align:left}.p-table th:first-child{text-align:left}
.p-table td small{display:block;color:var(--text-muted);font-size:10.5px;max-width:120px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.p-table tr{cursor:pointer}
.p-tips{margin:0;padding-left:18px;font-size:12.5px;line-height:1.8;color:#374151}
@media print{.bottom-nav,.p-noprint,.topbar{display:none!important}body{background:#fff}.p-card,.p-hero{box-shadow:none;border:1px solid #e5e7eb}#app{padding:0;box-shadow:none}}
`;
  const st = document.createElement('style');
  st.textContent = CSS;
  document.head.appendChild(st);

  window.Plan = { homeCard, view, tick: key => { const p = getPlan(); if (!p) return; p.manual = p.manual || {}; if (p.manual[key]) delete p.manual[key]; else p.manual[key] = 1; setPlan(p); render(); },
    ed, save: savePlan, cancel, edit, fresh, next, carry, note, sum };
})();
