/*!
 * word-quiz.js —— 单元「单词测评」模块（零依赖、纯原生 JS，样式自动注入）
 *
 * 题型：英译汉 / 汉译英 / 听音选义 / 看义拼写 / 听音写词
 * 数据：直接使用每个单元已有的 vocab 数组
 *       { word, pos, phonetic, meaning, example, exampleCn }
 *
 * 用法：
 *   WordQuiz.mount(containerEl, unit.vocab, {
 *     bookId: "g7a",            // 册 id，用于本地记录
 *     unitId: unit.id,          // 单元 id，用于本地记录
 *     unitTitle: unit.title,    // 显示用
 *     distractorPool: [],       // 可选：额外干扰项词库（如整册词汇），单元词太少时有用
 *     speak: null               // 可选：自定义发音函数 fn(word, slow)，不传则用内置
 *   });
 *
 * 本地存储（localStorage，按“册+单元”分别记录）：
 *   wq_best:<bookId>:<unitId>   历史最佳成绩
 *   wq_wrong:<bookId>:<unitId>  错词本（答错加入，之后答对自动移出）
 *   wq_settings                 上次选择的题型/题量
 */
(function (global) {
  'use strict';

  var TYPES = {
    en2cn:   { label: '英译汉',   desc: '看单词，选中文释义' },
    cn2en:   { label: '汉译英',   desc: '看中文，选英文单词' },
    listen:  { label: '听音选义', desc: '听朗读，选中文释义' },
    spell:   { label: '看义拼写', desc: '看中文，拼写单词' },
    dictate: { label: '听音写词', desc: '听朗读，写出单词' }
  };
  var TYPE_ORDER = ['en2cn', 'cn2en', 'listen', 'spell', 'dictate'];
  var CHOICE = { en2cn: 1, cn2en: 1, listen: 1 };
  var DEFAULT_SETTINGS = { types: ['en2cn', 'cn2en', 'dictate'], count: 20 };
  var LETTERS = 'ABCD';

  /* ---------------- 工具函数 ---------------- */
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  // 判分用的归一化：忽略大小写、多余空格、句末标点、中英文引号差异
  function norm(s) {
    return String(s || '').toLowerCase()
      .replace(/[\u2018\u2019\u02bc`´]/g, "'")
      .replace(/[\u2010-\u2015]/g, '-')
      .replace(/[.,!?;:。，！？；：]/g, '')
      .replace(/\s+/g, ' ').trim();
  }
  // 一个词条可接受的拼写形式：如 "(be) good at"、"colour/color"、"look after sb."
  function answerVariants(word) {
    var set = {};
    set[norm(word)] = 1;
    set[norm(word.replace(/\([^)]*\)/g, ' '))] = 1;      // 去掉括号内容
    set[norm(word.replace(/[()]/g, ' '))] = 1;            // 保留括号内容
    set[norm(word.replace(/\b(sb|sth|one's|oneself)\b\.?/gi, ' '))] = 1; // sb./sth. 可省略
    if (word.indexOf('/') > -1) {   // "colour/color"、"last name / surname" 任写其一即可
      word.split(/\s*\/\s*/).forEach(function (p) { set[norm(p)] = 1; });
    }
    delete set[''];
    return Object.keys(set);
  }
  // 拼写提示：每个单词只露首字母，sb./sth. 原样显示
  function mask(word) {
    return word.trim().split(/\s+/).map(function (tok) {
      if (/^(sb|sth|one's|oneself)\.?$/i.test(tok)) return tok;
      var first = true;
      return tok.split('').map(function (c) {
        if (/[a-z]/i.test(c)) { var r = first ? c : '_'; first = false; return r; }
        return c;
      }).join(' ');
    }).join('\u3000');
  }
  function letterCount(word) {
    return (word.replace(/\b(sb|sth)\b\.?/gi, '').match(/[a-z]/gi) || []).length;
  }
  function store(key, val) {
    try {
      if (val === undefined) { var v = localStorage.getItem(key); return v ? JSON.parse(v) : null; }
      if (val === null) { localStorage.removeItem(key); return null; }
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) { /* 隐私模式等情况忽略 */ }
    return null;
  }

  /* ---------------- 发音：真人词典音频 → 失败自动降级为语音合成 ---------------- */
  var audioCache = {};
  var curAudio = null;
  function pickVoice() {
    if (!global.speechSynthesis) return null;
    var vs = speechSynthesis.getVoices() || [];
    return vs.filter(function (v) { return /en[-_]US/i.test(v.lang); })[0] ||
           vs.filter(function (v) { return /^en/i.test(v.lang); })[0] || null;
  }
  function tts(text, slow) {
    if (!global.speechSynthesis) return;
    var u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    u.rate = slow ? 0.6 : 0.9;
    var v = pickVoice(); if (v) u.voice = v;
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
  }
  function spokenText(word) {
    return word.replace(/\bsb\b\.?/gi, 'somebody').replace(/\bsth\b\.?/gi, 'something')
               .replace(/[()]/g, '').replace(/\//g, ' or ').trim();
  }
  function playUrl(url, text, slow) {
    try {
      if (curAudio) curAudio.pause();
      curAudio = new Audio(url);
      var p = curAudio.play();
      if (p && p.catch) p.catch(function () { tts(text, slow); });
    } catch (e) { tts(text, slow); }
  }
  function speakWord(word, slow) {
    var text = spokenText(word);
    // 慢速、短语：直接用合成音（词典接口只有单词的正常语速录音）
    if (slow || /\s/.test(text) || !global.fetch) { tts(text, slow); return; }
    var key = text.toLowerCase();
    if (audioCache[key] === false) { tts(text); return; }
    if (audioCache[key]) { playUrl(audioCache[key], text); return; }
    var timer = new Promise(function (_, rej) { setTimeout(rej, 3500); });
    Promise.race([
      fetch('https://api.dictionaryapi.dev/api/v2/entries/en/' + encodeURIComponent(key))
        .then(function (r) { return r.ok ? r.json() : Promise.reject(); }),
      timer
    ]).then(function (data) {
      var urls = [];
      (data || []).forEach(function (e) {
        (e.phonetics || []).forEach(function (p) { if (p.audio) urls.push(p.audio); });
      });
      var url = urls.filter(function (u) { return /-us\./i.test(u); })[0] || urls[0];
      if (!url) throw 0;
      if (url.indexOf('//') === 0) url = 'https:' + url;
      audioCache[key] = url;
      playUrl(url, text);
    }).catch(function () { audioCache[key] = false; tts(text); });
  }

  /* ---------------- 样式（只注入一次，全部以 wq- 前缀隔离） ---------------- */
  var CSS = [
    '.wq-root{--wq-pri:var(--primary,#4f7cff);--wq-ok:#16a34a;--wq-no:#dc2626;--wq-bd:var(--border,#e5e7eb);--wq-mut:var(--text-muted,#6b7280);--wq-bg:#fff;--wq-soft:var(--primary-light,#f5f7ff);font-size:15px;line-height:1.5;color:var(--text,#1f2937)}',
    '.wq-root *{box-sizing:border-box}',
    '.wq-card{background:var(--wq-bg);border:1px solid var(--wq-bd);border-radius:16px;padding:18px;max-width:640px;margin:0 auto;box-shadow:0 1px 3px rgba(0,0,0,.06)}',
    '.wq-title{font-size:20px;font-weight:700}',
    '.wq-sub{color:var(--wq-mut);font-size:13px;margin-top:2px}',
    '.wq-best{margin-top:10px;background:#fff8e6;color:#92400e;border-radius:8px;padding:6px 10px;font-size:13px;display:inline-block}',
    '.wq-label{font-weight:600;margin:16px 0 8px;font-size:14px}',
    '.wq-types{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:8px}',
    '.wq-chip{display:flex;gap:8px;align-items:flex-start;border:1.5px solid var(--wq-bd);border-radius:10px;padding:9px 10px;cursor:pointer;user-select:none}',
    '.wq-chip:has(input:checked){border-color:var(--wq-pri);background:var(--wq-soft)}',
    '.wq-chip input{margin-top:4px;accent-color:var(--wq-pri)}',
    '.wq-chip small{display:block;color:var(--wq-mut);font-size:12px}',
    '.wq-seg{display:flex;gap:8px;flex-wrap:wrap}',
    '.wq-seg button{border:1.5px solid var(--wq-bd);background:#fff;border-radius:999px;padding:6px 16px;cursor:pointer;font-size:14px;color:inherit}',
    '.wq-seg button.on{border-color:var(--wq-pri);background:var(--wq-pri);color:#fff}',
    '.wq-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:20px}',
    '.wq-btn{border:1.5px solid var(--wq-bd);background:#fff;color:inherit;border-radius:10px;padding:10px 18px;font-size:15px;cursor:pointer}',
    '.wq-btn:hover{border-color:var(--wq-pri)}',
    '.wq-primary{background:var(--wq-pri);border-color:var(--wq-pri);color:#fff;font-weight:600}',
    '.wq-sm{padding:6px 12px;font-size:13px}',
    '.wq-link{background:none;border:none;color:var(--wq-mut);cursor:pointer;font-size:13px;padding:4px 0;text-decoration:underline}',
    '.wq-msg{color:var(--wq-no);font-size:13px;margin-top:8px;min-height:1em}',
    '.wq-wrongbook{margin-top:14px;font-size:13px;color:var(--wq-mut);word-break:break-word}',
    '.wq-top{display:flex;align-items:center;gap:10px;font-size:13px;color:var(--wq-mut)}',
    '.wq-top .wq-grow{flex:1}',
    '.wq-badge{background:var(--wq-soft);color:var(--wq-pri);border-radius:999px;padding:2px 10px;font-weight:600}',
    '.wq-bar{height:6px;background:#eef0f4;border-radius:3px;margin:10px 0 18px;overflow:hidden}',
    '.wq-bar i{display:block;height:100%;background:var(--wq-pri);transition:width .3s}',
    '.wq-prompt{text-align:center;padding:10px 0 18px}',
    '.wq-word{font-size:32px;font-weight:700;letter-spacing:.5px;word-break:break-word}',
    '.wq-cn{font-size:24px;font-weight:700;word-break:break-word}',
    '.wq-phon{color:var(--wq-mut);font-size:15px;margin-top:4px}',
    '.wq-pos{color:var(--wq-mut);font-style:italic;margin-top:4px}',
    '.wq-mask{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:20px;margin-top:10px;letter-spacing:1px;color:#374151}',
    '.wq-ask{color:var(--wq-mut);font-size:13px;margin-top:10px}',
    '.wq-icon{border:none;background:var(--wq-soft);border-radius:999px;cursor:pointer;padding:3px 8px;font-size:14px;vertical-align:middle}',
    '.wq-play{width:76px;height:76px;border-radius:50%;border:none;background:var(--wq-pri);color:#fff;font-size:32px;cursor:pointer;box-shadow:0 6px 18px rgba(79,124,255,.35)}',
    '.wq-playrow{display:flex;justify-content:center;align-items:center;gap:12px}',
    '.wq-hint{margin-top:10px;color:#374151}',
    '.wq-opts{display:grid;gap:10px}',
    '.wq-opt{display:flex;gap:10px;align-items:center;text-align:left;border:1.5px solid var(--wq-bd);background:#fff;border-radius:10px;padding:12px 14px;font-size:15px;cursor:pointer;color:inherit;width:100%}',
    '.wq-opt:hover:not(:disabled){border-color:var(--wq-pri);background:var(--wq-soft)}',
    '.wq-opt:disabled{cursor:default}',
    '.wq-key{flex:none;width:24px;height:24px;border-radius:6px;background:#eef0f4;display:inline-flex;align-items:center;justify-content:center;font-size:12px;font-weight:700}',
    '.wq-opt.wq-right{border-color:var(--wq-ok);background:#ecfdf3}',
    '.wq-opt.wq-wrong{border-color:var(--wq-no);background:#fef2f2}',
    '.wq-inrow{display:flex;gap:8px}',
    '.wq-input{flex:1;min-width:0;border:1.5px solid var(--wq-bd);border-radius:10px;padding:11px 14px;font-size:18px;outline:none}',
    '.wq-input:focus{border-color:var(--wq-pri)}',
    '.wq-input.wq-right{border-color:var(--wq-ok);background:#ecfdf3}',
    '.wq-input.wq-wrong{border-color:var(--wq-no);background:#fef2f2}',
    '.wq-shake{animation:wqShake .3s}',
    '@keyframes wqShake{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}',
    '.wq-fb{margin-top:16px}',
    '.wq-ok{color:var(--wq-ok);font-weight:700}',
    '.wq-no{color:var(--wq-no);font-weight:700}',
    '.wq-no s{color:var(--wq-mut);font-weight:400}',
    '.wq-wcard{background:#f9fafb;border-radius:10px;padding:12px 14px;margin:10px 0 14px}',
    '.wq-w{font-size:18px}',
    '.wq-wmean{margin-top:2px}',
    '.wq-wmean i{color:var(--wq-mut);margin-right:4px}',
    '.wq-ex{margin-top:6px;font-size:14px;color:#374151}',
    '.wq-ex small{color:var(--wq-mut)}',
    '.wq-score{font-size:56px;font-weight:800;text-align:center;line-height:1.1}',
    '.wq-score small{font-size:18px;margin-left:2px}',
    '.wq-score.hi{color:var(--wq-ok)}.wq-score.mid{color:#d97706}.wq-score.lo{color:var(--wq-no)}',
    '.wq-center{text-align:center}',
    '.wq-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(100px,1fr));gap:8px;margin-top:16px}',
    '.wq-stats div{background:#f9fafb;border-radius:10px;padding:8px;text-align:center;font-size:13px}',
    '.wq-stats b{display:block;font-size:16px;color:#111827}',
    '.wq-review{border-top:1px solid var(--wq-bd);padding:10px 0}',
    '.wq-meta{font-size:12px;color:var(--wq-mut);margin-top:2px}',
    '.wq-perfect{text-align:center;margin-top:16px;color:var(--wq-ok);font-weight:600}',
    '@media (max-width:480px){.wq-card{padding:14px;border-radius:12px}.wq-word{font-size:26px}.wq-cn{font-size:20px}.wq-actions .wq-btn{flex:1}}'
  ].join('\n');
  function injectCss() {
    if (document.getElementById('wq-style')) return;
    var st = document.createElement('style');
    st.id = 'wq-style';
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  /* ---------------- 测评实例 ---------------- */
  function Quiz(container, vocab, opts) {
    if (typeof container === 'string') container = document.querySelector(container);
    if (!container) throw new Error('WordQuiz: 找不到容器元素');
    if (container.__wq) container.__wq.destroy(); // 同一容器重复挂载时先清理

    var self = this;
    this.root = container;
    this.opts = opts || {};
    this.vocab = (vocab || []).filter(function (v) { return v && v.word && v.meaning; });
    this.keyBase = (this.opts.bookId || 'book') + ':' + (this.opts.unitId != null ? this.opts.unitId : 'unit');

    // 干扰项词库 = 本单元 + 额外词库（按单词去重）
    var seen = {};
    this.pool = this.vocab.concat(this.opts.distractorPool || []).filter(function (v) {
      if (!v || !v.word || !v.meaning) return false;
      var k = norm(v.word); if (seen[k]) return false; seen[k] = 1; return true;
    });

    var s = store('wq_settings') || {};
    this.settings = {
      types: (s.types || DEFAULT_SETTINGS.types).filter(function (t) { return TYPES[t]; }),
      count: s.count != null ? s.count : DEFAULT_SETTINGS.count
    };
    if (!this.settings.types.length) this.settings.types = DEFAULT_SETTINGS.types.slice();

    injectCss();
    container.classList.add('wq-root');
    container.__wq = this;

    this._onClick = function (e) {
      var t = e.target.closest ? e.target.closest('[data-act]') : null;
      if (t && self.root.contains(t)) self.act(t.getAttribute('data-act'), t);
    };
    this._onKey = function (e) { self.handleKey(e); };
    container.addEventListener('click', this._onClick);
    document.addEventListener('keydown', this._onKey);

    this.renderSetup();
  }

  Quiz.prototype.destroy = function () {
    this.root.removeEventListener('click', this._onClick);
    document.removeEventListener('keydown', this._onKey);
    if (global.speechSynthesis) speechSynthesis.cancel();
    this.root.__wq = null;
  };

  Quiz.prototype.speak = function (word, slow) {
    // opts.speak 返回 false 表示没有可用音频,改用自带的发音方式
    if (typeof this.opts.speak === 'function' && this.opts.speak(word, slow) !== false) return;
    speakWord(word, slow);
  };

  Quiz.prototype.getWrong = function () { return store('wq_wrong:' + this.keyBase) || []; };
  Quiz.prototype.setWrong = function (list) { store('wq_wrong:' + this.keyBase, list.length ? list : null); };

  /* ---------- 设置页 ---------- */
  Quiz.prototype.renderSetup = function () {
    this.mode = 'setup';
    var n = this.vocab.length;
    if (!n) { this.root.innerHTML = '<div class="wq-card wq-center">本单元暂无词汇数据</div>'; return; }

    var s = this.settings, best = store('wq_best:' + this.keyBase), wrong = this.getWrong();
    var counts = [10, 20].filter(function (c) { return c < n; }).concat([0]);
    if (counts.indexOf(s.count) < 0) s.count = 0;

    var html = '<div class="wq-card">' +
      '<div class="wq-title">📝 单词测评</div>' +
      '<div class="wq-sub">' + esc(this.opts.unitTitle || '') + (this.opts.unitTitle ? ' · ' : '') + '本单元共 ' + n + ' 个单词/短语</div>' +
      (best ? '<div class="wq-best">🏆 历史最佳：' + best.score + ' 分（' + esc(best.date) + '）</div>' : '') +
      '<div class="wq-label">题型（可多选）</div><div class="wq-types">' +
      TYPE_ORDER.map(function (t) {
        return '<label class="wq-chip"><input type="checkbox" value="' + t + '"' +
          (s.types.indexOf(t) > -1 ? ' checked' : '') + '><span><b>' + TYPES[t].label +
          '</b><small>' + TYPES[t].desc + '</small></span></label>';
      }).join('') + '</div>' +
      '<div class="wq-label">题量</div><div class="wq-seg">' +
      counts.map(function (c) {
        return '<button type="button" data-act="count" data-v="' + c + '" class="' + (s.count === c ? 'on' : '') + '">' +
          (c ? c + ' 题' : '全部 ' + n + ' 词') + '</button>';
      }).join('') + '</div>' +
      '<div class="wq-msg" data-role="msg"></div>' +
      '<div class="wq-actions"><button type="button" class="wq-btn wq-primary" data-act="start">开始测评</button>' +
      (wrong.length ? '<button type="button" class="wq-btn" data-act="start-wrong">错词专练（' + wrong.length + ' 个）</button>' : '') +
      '</div>' +
      (wrong.length ? '<div class="wq-wrongbook">📕 错词本：' + wrong.map(esc).join('、') +
        ' <button type="button" class="wq-link" data-act="clear-wrong">清空</button></div>' : '') +
      '</div>';
    this.root.innerHTML = html;
  };

  Quiz.prototype.readTypes = function () {
    var arr = [];
    Array.prototype.forEach.call(this.root.querySelectorAll('.wq-types input:checked'), function (i) { arr.push(i.value); });
    return arr;
  };

  /* ---------- 出题 ---------- */
  Quiz.prototype.makeQ = function (w, type) {
    var q = { type: type, w: w };
    if (CHOICE[type]) {
      var field = type === 'cn2en' ? 'word' : 'meaning';
      var used = {}; used[norm(w.word)] = 1; used['m:' + norm(w.meaning)] = 1;
      var picks = [];
      shuffle(this.pool).some(function (v) {
        var kw = norm(v.word), km = 'm:' + norm(v.meaning);
        if (used[kw] || used[km]) return false;      // 单词和释义都不能与已有选项重复，避免出现两个正确答案
        used[kw] = used[km] = 1; picks.push(v);
        return picks.length >= 3;
      });
      var opts = shuffle([w].concat(picks));
      q.options = opts.map(function (o) { return o[field]; });
      q.answer = opts.indexOf(w);
    }
    return q;
  };

  Quiz.prototype.start = function (words, wrongOnly) {
    var types = this.settings.types.slice();
    var n = words.length;
    var count = wrongOnly ? n : (this.settings.count || n);
    count = Math.min(count, n * types.length);

    var ws = shuffle(words), tps = shuffle(types), qs = [];
    for (var i = 0; i < count; i++) {
      var round = Math.floor(i / n), idx = i % n;
      // 同一个词多轮出现时轮换题型
      qs.push(this.makeQ(ws[idx], tps[(idx + round) % tps.length]));
    }
    this.qs = shuffle(qs);
    this.i = 0;
    this.results = [];
    this.wrongOnly = !!wrongOnly;
    this.lastWords = words;
    this.renderQuestion();
  };

  /* ---------- 答题页 ---------- */
  Quiz.prototype.renderQuestion = function () {
    this.mode = 'quiz';
    this.answered = false;
    var q = this.qs[this.i], w = q.w, total = this.qs.length;
    var right = this.results.filter(function (r) { return r.ok; }).length;
    var body = '';

    switch (q.type) {
      case 'en2cn':
        body = '<div class="wq-prompt"><div class="wq-word">' + esc(w.word) + '</div>' +
          '<div class="wq-phon">' + esc(w.phonetic || '') + ' <button type="button" class="wq-icon" data-act="speak" title="朗读">🔊</button></div>' +
          '<div class="wq-ask">选择正确的中文释义</div></div>';
        break;
      case 'listen':
        body = '<div class="wq-prompt"><div class="wq-playrow"><button type="button" class="wq-play" data-act="speak" title="再听一遍">🔊</button>' +
          '<button type="button" class="wq-btn wq-sm" data-act="speak-slow">🐢 慢速</button></div>' +
          '<div class="wq-ask">听朗读，选择正确的中文释义（可重复播放）</div></div>';
        break;
      case 'cn2en':
        body = '<div class="wq-prompt"><div class="wq-cn">' + esc(w.meaning) + '</div>' +
          (w.pos ? '<div class="wq-pos">' + esc(w.pos) + '</div>' : '') +
          '<div class="wq-ask">选择对应的英文单词 / 短语</div></div>';
        break;
      case 'spell':
        body = '<div class="wq-prompt"><div class="wq-cn">' + esc(w.meaning) + '</div>' +
          (w.pos ? '<div class="wq-pos">' + esc(w.pos) + '</div>' : '') +
          '<div class="wq-mask">' + esc(mask(w.word)) + '</div>' +
          '<div class="wq-ask">根据中文和首字母提示拼写（共 ' + letterCount(w.word) + ' 个字母）</div></div>';
        break;
      case 'dictate':
        body = '<div class="wq-prompt"><div class="wq-playrow"><button type="button" class="wq-play" data-act="speak" title="再听一遍">🔊</button>' +
          '<button type="button" class="wq-btn wq-sm" data-act="speak-slow">🐢 慢速</button></div>' +
          '<div class="wq-ask">听朗读，写出你听到的单词 / 短语</div>' +
          '<div class="wq-hint" data-role="hint"><button type="button" class="wq-link" data-act="hint">听不出来？看中文提示</button></div></div>';
        break;
    }

    if (CHOICE[q.type]) {
      body += '<div class="wq-opts">' + q.options.map(function (o, k) {
        return '<button type="button" class="wq-opt" data-act="opt" data-i="' + k + '"><span class="wq-key">' +
          LETTERS[k] + '</span><span>' + esc(o) + '</span></button>';
      }).join('') + '</div>';
    } else {
      body += '<div class="wq-inrow"><input class="wq-input" type="text" autocomplete="off" autocorrect="off" ' +
        'autocapitalize="off" spellcheck="false" placeholder="输入答案，回车提交">' +
        '<button type="button" class="wq-btn wq-primary" data-act="submit">提交</button></div>' +
        '<button type="button" class="wq-link" data-act="giveup">不会，看答案</button>';
    }

    this.root.innerHTML = '<div class="wq-card">' +
      '<div class="wq-top"><button type="button" class="wq-link" data-act="quit">✕ 退出</button>' +
      '<span class="wq-grow">第 ' + (this.i + 1) + ' / ' + total + ' 题</span>' +
      '<span class="wq-badge">' + TYPES[q.type].label + '</span><span>✔ ' + right + '</span></div>' +
      '<div class="wq-bar"><i style="width:' + (this.i / total * 100) + '%"></i></div>' +
      body + '<div class="wq-fb" data-role="fb" hidden></div></div>';

    var inp = this.root.querySelector('.wq-input');
    if (inp) inp.focus();
    if (q.type === 'listen' || q.type === 'dictate') {
      var self = this;
      setTimeout(function () { self.speak(w.word); }, 250);
    }
  };

  Quiz.prototype.wordCard = function (w) {
    return '<div class="wq-wcard"><div><b class="wq-w">' + esc(w.word) + '</b> <span class="wq-phon">' +
      esc(w.phonetic || '') + '</span> <button type="button" class="wq-icon" data-act="say" data-w="' + esc(w.word) +
      '">🔊</button></div><div class="wq-wmean">' + (w.pos ? '<i>' + esc(w.pos) + '</i>' : '') + esc(w.meaning) + '</div>' +
      (w.example ? '<div class="wq-ex">' + esc(w.example) + (w.exampleCn ? '<br><small>' + esc(w.exampleCn) + '</small>' : '') + '</div>' : '') +
      '</div>';
  };

  Quiz.prototype.choose = function (k) {
    if (this.answered) return;
    var q = this.qs[this.i], ok = k === q.answer;
    Array.prototype.forEach.call(this.root.querySelectorAll('.wq-opt'), function (b, idx) {
      b.disabled = true;
      if (idx === q.answer) b.classList.add('wq-right');
      else if (idx === k) b.classList.add('wq-wrong');
    });
    this.finish(ok, ok ? '' : q.options[k]);
  };

  Quiz.prototype.submitTyped = function (giveup) {
    if (this.answered) return;
    var q = this.qs[this.i], inp = this.root.querySelector('.wq-input');
    var val = giveup ? '' : inp.value;
    if (!giveup && !val.trim()) {
      inp.classList.remove('wq-shake'); void inp.offsetWidth; inp.classList.add('wq-shake'); inp.focus();
      return;
    }
    var ok = !giveup && answerVariants(q.w.word).indexOf(norm(val)) > -1;
    inp.disabled = true;
    inp.classList.add(ok ? 'wq-right' : 'wq-wrong');
    Array.prototype.forEach.call(this.root.querySelectorAll('[data-act="submit"],[data-act="giveup"],[data-act="hint"]'),
      function (b) { b.disabled = true; b.style.visibility = 'hidden'; });
    this.finish(ok, giveup ? '（未作答）' : val.trim());
  };

  Quiz.prototype.finish = function (ok, given) {
    this.answered = true;
    var q = this.qs[this.i];
    this.results.push({ q: q, ok: ok, given: given });
    var last = this.i === this.qs.length - 1;
    var fb = this.root.querySelector('[data-role="fb"]');
    fb.innerHTML = (ok ? '<div class="wq-ok">✔ 回答正确</div>'
      : '<div class="wq-no">✘ 回答错误' + (given && given !== '（未作答）' ? '，你的答案：<s>' + esc(given) + '</s>' : '') + '</div>') +
      this.wordCard(q.w) +
      '<button type="button" class="wq-btn wq-primary" data-act="next">' + (last ? '查看成绩' : '下一题') + ' →</button>';
    fb.hidden = false;
    // 汉译英 / 拼写题答完后读一遍，强化音形对应
    if (q.type === 'cn2en' || q.type === 'spell') this.speak(q.w.word);
  };

  Quiz.prototype.next = function () {
    this.i++;
    if (this.i >= this.qs.length) this.renderResult();
    else this.renderQuestion();
  };

  /* ---------- 成绩页 ---------- */
  Quiz.prototype.renderResult = function () {
    this.mode = 'result';
    var res = this.results, total = res.length;
    var right = res.filter(function (r) { return r.ok; }).length;
    var score = total ? Math.round(right / total * 100) : 0;

    // 历史最佳（错词专练不计入）
    var bestKey = 'wq_best:' + this.keyBase, best = store(bestKey), newBest = false;
    // 通知学习计划:完成了一次测评
    try { window.dispatchEvent(new CustomEvent('study', { detail: { t: 'quiz', k: 'word', b: this.opts.bookId, u: this.opts.unitId, sc: score, w: !!this.wrongOnly } })); } catch (e) {}
    if (!this.wrongOnly && (!best || score > best.score)) {
      newBest = true;
      store(bestKey, { score: score, date: new Date().toLocaleDateString('zh-CN') });
    }

    // 更新错词本：本次有错的词加入；本次全部答对的词移出
    var byWord = {};
    res.forEach(function (r) {
      var k = r.q.w.word;
      byWord[k] = (byWord[k] === undefined ? true : byWord[k]) && r.ok;
    });
    var wrongList = this.getWrong().filter(function (wd) { return byWord[wd] !== true; });
    Object.keys(byWord).forEach(function (wd) { if (!byWord[wd] && wrongList.indexOf(wd) < 0) wrongList.push(wd); });
    this.setWrong(wrongList);

    // 分题型统计
    var stat = {};
    res.forEach(function (r) {
      var s = stat[r.q.type] || (stat[r.q.type] = { r: 0, t: 0 });
      s.t++; if (r.ok) s.r++;
    });

    var wrongRes = res.filter(function (r) { return !r.ok; });
    var seen = {};
    this.retryWords = wrongRes.map(function (r) { return r.q.w; })
      .filter(function (w) { if (seen[w.word]) return false; seen[w.word] = 1; return true; });

    var cls = score >= 85 ? 'hi' : score >= 60 ? 'mid' : 'lo';
    var html = '<div class="wq-card">' +
      '<div class="wq-center wq-sub">' + (this.wrongOnly ? '错词专练完成' : '单词测评完成') + '</div>' +
      '<div class="wq-score ' + cls + '">' + score + '<small>分</small></div>' +
      '<div class="wq-center wq-sub">答对 ' + right + ' / ' + total + ' 题 · 正确率 ' + score + '%' +
      (!this.wrongOnly && newBest ? ' · 🎉 新纪录！' : (best ? ' · 历史最佳 ' + best.score + ' 分' : '')) + '</div>' +
      '<div class="wq-stats">' + TYPE_ORDER.filter(function (t) { return stat[t]; }).map(function (t) {
        return '<div><b>' + stat[t].r + ' / ' + stat[t].t + '</b>' + TYPES[t].label + '</div>';
      }).join('') + '</div>';

    if (wrongRes.length) {
      html += '<div class="wq-label">错题回顾（' + wrongRes.length + '）</div>' + wrongRes.map(function (r) {
        var w = r.q.w;
        return '<div class="wq-review"><div><b>' + esc(w.word) + '</b> <span class="wq-phon">' + esc(w.phonetic || '') +
          '</span> <button type="button" class="wq-icon" data-act="say" data-w="' + esc(w.word) + '">🔊</button></div>' +
          '<div>' + (w.pos ? '<i style="color:#6b7280">' + esc(w.pos) + '</i> ' : '') + esc(w.meaning) + '</div>' +
          '<div class="wq-meta">' + TYPES[r.q.type].label + ' · 你的答案：' + esc(r.given || '—') + '</div></div>';
      }).join('');
    } else {
      html += '<div class="wq-perfect">全部答对，太棒了！👏</div>';
    }

    html += '<div class="wq-actions">' +
      (this.retryWords.length ? '<button type="button" class="wq-btn wq-primary" data-act="retry-wrong">错词再练一遍（' + this.retryWords.length + '）</button>' : '') +
      '<button type="button" class="wq-btn' + (this.retryWords.length ? '' : ' wq-primary') + '" data-act="restart">再测一次</button>' +
      '<button type="button" class="wq-btn" data-act="setup">返回设置</button></div></div>';
    this.root.innerHTML = html;
  };

  /* ---------- 事件 ---------- */
  Quiz.prototype.act = function (name, el) {
    var q = this.qs && this.qs[this.i];
    switch (name) {
      case 'count':
        this.settings.count = +el.getAttribute('data-v');
        Array.prototype.forEach.call(this.root.querySelectorAll('[data-act="count"]'), function (b) { b.classList.toggle('on', b === el); });
        break;
      case 'start':
      case 'start-wrong': {
        var types = this.readTypes();
        if (!types.length) { this.root.querySelector('[data-role="msg"]').textContent = '请至少选择一种题型'; return; }
        this.settings.types = types;
        store('wq_settings', this.settings);
        if (name === 'start') { this.start(this.vocab, false); break; }
        var wl = this.getWrong();
        var words = this.vocab.filter(function (v) { return wl.indexOf(v.word) > -1; });
        if (!words.length) { this.setWrong([]); this.renderSetup(); break; }
        this.start(words, true);
        break;
      }
      case 'clear-wrong':
        if (global.confirm('确定清空本单元的错词本吗？')) { this.setWrong([]); this.renderSetup(); }
        break;
      case 'speak': if (q) this.speak(q.w.word); break;
      case 'speak-slow': if (q) this.speak(q.w.word, true); break;
      case 'say': this.speak(el.getAttribute('data-w')); break;
      case 'hint': {
        var h = this.root.querySelector('[data-role="hint"]');
        if (h && q) h.innerHTML = (q.w.pos ? '<i style="color:#6b7280">' + esc(q.w.pos) + '</i> ' : '') + esc(q.w.meaning) +
          '<div class="wq-mask" style="font-size:16px">' + esc(mask(q.w.word)) + '</div>';
        var inp = this.root.querySelector('.wq-input'); if (inp) inp.focus();
        break;
      }
      case 'opt': this.choose(+el.getAttribute('data-i')); break;
      case 'submit': this.submitTyped(false); break;
      case 'giveup': this.submitTyped(true); break;
      case 'next': this.next(); break;
      case 'quit':
        if (!this.results.length || global.confirm('退出后本次答题记录不会保存，确定退出吗？')) this.renderSetup();
        break;
      case 'retry-wrong': this.start(this.retryWords, true); break;
      case 'restart': this.start(this.wrongOnly ? this.lastWords : this.vocab, this.wrongOnly); break;
      case 'setup': this.renderSetup(); break;
    }
  };

  Quiz.prototype.handleKey = function (e) {
    if (!document.body.contains(this.root)) { this.destroy(); return; } // 容器被移除时自动清理
    if (this.mode !== 'quiz' || e.ctrlKey || e.metaKey || e.altKey) return;
    var q = this.qs[this.i];
    var tag = (e.target && e.target.tagName) || '';
    var inOther = /INPUT|TEXTAREA|SELECT/.test(tag) && !e.target.classList.contains('wq-input');
    if (inOther) return;

    if (e.key === 'Enter') {
      e.preventDefault(); // 避免回车同时触发聚焦按钮的点击
      if (this.answered) this.next();
      else if (!CHOICE[q.type]) this.submitTyped(false);
      return;
    }
    if (!this.answered && CHOICE[q.type]) {
      var k = '1234'.indexOf(e.key);
      if (k < 0) k = 'abcd'.indexOf(String(e.key).toLowerCase());
      if (k > -1 && k < q.options.length) { e.preventDefault(); this.choose(k); }
    }
  };

  /* ---------------- 可选：自动缓存各册数据 ----------------
   * 若本文件在 js/app.js 之后加载，会包装 window.__registerBook，
   * 让 WordQuiz.getUnit(bookId, unitId) 可以直接取到已加载的单元数据，
   * 不依赖 app.js 内部的缓存变量名。 */
  var bookCache = {};
  if (typeof global.__registerBook === 'function') {
    var orig = global.__registerBook;
    global.__registerBook = function (bookId, units) {
      bookCache[bookId] = units;
      return orig.apply(this, arguments);
    };
  }

  global.WordQuiz = {
    mount: function (container, vocab, opts) { return new Quiz(container, vocab, opts); },
    getUnit: function (bookId, unitId) {
      return (bookCache[bookId] || []).filter(function (u) { return String(u.id) === String(unitId); })[0] || null;
    },
    getBookVocab: function (bookId) {
      return (bookCache[bookId] || []).reduce(function (all, u) { return all.concat(u.vocab || []); }, []);
    },
    TYPES: TYPES,
    injectCss: injectCss,          // 供 grammar-quiz.js 复用同一套样式
    _answerVariants: answerVariants
  };
})(window);
