/*!
 * grammar-quiz.js —— 单元「语法测评」模块（零依赖、纯原生 JS）
 *
 * 题型：单项选择 / 词形填空 / 句型转换 / 改错
 * 题库：data/grammar/<bookId>.js，调用 window.__registerGrammar(bookId, { 单元id: { topic, qs } })
 * 样式：复用 word-quiz.js 的 wq- 样式，另注入少量 gq- 样式
 *
 * 用法：GrammarQuiz.mount(containerEl, unitBank, { bookId, unitId, unitTitle })
 *
 * 本地存储（按“册+单元”分别记录）：
 *   gq_best:<bookId>:<unitId>   历史最佳成绩
 *   gq_wrong:<bookId>:<unitId>  错题（题目下标），答错加入、之后答对自动移出
 */
(function (global) {
  'use strict';

  var CATS = {
    choice:    '单项选择',
    form:      '词形填空',
    transform: '句型转换',
    error:     '改错'
  };
  var CAT_ORDER = ['choice', 'form', 'transform', 'error'];
  var LETTERS = 'ABCD';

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
  function nl2br(s) { return esc(s).replace(/\n/g, '<br>'); }
  // 判分归一化：忽略大小写、多余空格、句末标点、中英文引号差异
  function norm(s) {
    return String(s || '').toLowerCase()
      .replace(/[\u2018\u2019\u02bc`´]/g, "'")
      .replace(/[.,!?;:。，！？；：]/g, '')
      .replace(/\s+/g, ' ').trim();
  }
  function store(key, val) {
    try {
      if (val === undefined) { var v = localStorage.getItem(key); return v ? JSON.parse(v) : null; }
      if (val === null) { localStorage.removeItem(key); return null; }
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) { /* 隐私模式等情况忽略 */ }
    return null;
  }
  // 改错题：把 "I [go] to [the beach] ..." 拆成文本段与 4 个标记段
  function parseError(sentence) {
    var segs = [], parts = [], re = /\[([^\]]+)\]/g, last = 0, m;
    while ((m = re.exec(sentence))) {
      if (m.index > last) segs.push({ t: sentence.slice(last, m.index) });
      segs.push({ t: m[1], k: parts.length });
      parts.push(m[1]);
      last = re.lastIndex;
    }
    if (last < sentence.length) segs.push({ t: sentence.slice(last) });
    return { segs: segs, parts: parts };
  }
  // 用标准答案(每空第一个)把题干补全
  function fillStem(stem, blanks, given) {
    var i = 0;
    return esc(stem).replace(/___/g, function () {
      var k = i++;
      var ans = blanks[k][0];
      if (given && given[k] != null && norm(given[k]) !== '' && blanks[k].map(norm).indexOf(norm(given[k])) < 0) {
        return '<s class="gq-bad">' + esc(given[k]) + '</s> <b class="gq-good">' + esc(ans) + '</b>';
      }
      return '<b class="gq-good">' + esc(ans) + '</b>';
    });
  }

  var CSS = [
    '.gq-q{font-size:17px;font-weight:600;line-height:1.6;margin:4px 0 14px;word-break:break-word}',
    '.gq-req{color:var(--wq-mut);font-size:13px;margin:-6px 0 10px}',
    '.gq-orig{background:#f9fafb;border-radius:10px;padding:10px 12px;margin-bottom:12px;font-size:15px}',
    '.gq-stem{font-size:17px;line-height:2.3;word-break:break-word;margin-bottom:6px}',
    '.gq-blank{display:inline-block;width:7.5em;max-width:100%;border:none;border-bottom:2px solid var(--wq-pri);background:var(--wq-soft);border-radius:6px 6px 0 0;padding:2px 6px;font-size:16px;text-align:center;outline:none;color:inherit;vertical-align:baseline}',
    '.gq-blank:focus{background:#fff;box-shadow:0 0 0 2px var(--wq-soft)}',
    '.gq-blank.wq-right{border-bottom-color:var(--wq-ok);background:#ecfdf3}',
    '.gq-blank.wq-wrong{border-bottom-color:var(--wq-no);background:#fef2f2}',
    '.gq-sent{font-size:17px;line-height:2.4;margin-bottom:12px;word-break:break-word}',
    '.gq-u{text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:4px;position:relative;padding:0 1px}',
    '.gq-u sub{font-size:11px;font-weight:700;color:var(--wq-pri);margin-left:1px}',
    '.gq-good{color:var(--wq-ok)}',
    '.gq-bad{color:var(--wq-no)}',
    '.gq-exp{background:#f9fafb;border-radius:10px;padding:10px 12px;margin:10px 0 14px;font-size:14px;line-height:1.6}',
    '.gq-exp .gq-ans{margin-bottom:6px}',
    '.gq-topic{margin-top:10px;background:var(--wq-soft);border-radius:10px;padding:10px 12px;font-size:14px}',
    '.gq-counts{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}',
    '.gq-counts span{background:#f3f4f6;border-radius:999px;padding:3px 10px;font-size:12px;color:#374151}',
    '.gq-actions-row{display:flex;gap:10px;align-items:center;margin-top:12px}'
  ].join('\n');
  function injectCss() {
    if (global.WordQuiz && global.WordQuiz.injectCss) global.WordQuiz.injectCss();
    if (document.getElementById('gq-style')) return;
    var st = document.createElement('style');
    st.id = 'gq-style';
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  function Quiz(container, bank, opts) {
    if (typeof container === 'string') container = document.querySelector(container);
    if (!container) throw new Error('GrammarQuiz: 找不到容器元素');
    if (container.__gq) container.__gq.destroy();
    var self = this;
    this.root = container;
    this.opts = opts || {};
    this.bank = bank || { topic: '', qs: [] };
    this.all = (this.bank.qs || []).map(function (q, i) { var c = Object.assign({}, q); c.id = i; return c; });
    this.keyBase = (this.opts.bookId || 'book') + ':' + (this.opts.unitId != null ? this.opts.unitId : 'unit');

    injectCss();
    container.classList.add('wq-root');
    container.__gq = this;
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
    this.root.__gq = null;
  };
  Quiz.prototype.getWrong = function () { return store('gq_wrong:' + this.keyBase) || []; };
  Quiz.prototype.setWrong = function (l) { store('gq_wrong:' + this.keyBase, l.length ? l : null); };

  /* ---------- 首页 ---------- */
  Quiz.prototype.renderSetup = function () {
    this.mode = 'setup';
    var n = this.all.length;
    if (!n) { this.root.innerHTML = '<div class="wq-card wq-center">本单元语法题库建设中</div>'; return; }
    var best = store('gq_best:' + this.keyBase), wrong = this.getWrong();
    var cnt = {};
    this.all.forEach(function (q) { cnt[q.cat] = (cnt[q.cat] || 0) + 1; });
    this.root.innerHTML = '<div class="wq-card">' +
      '<div class="wq-title">📐 语法测评</div>' +
      '<div class="wq-sub">' + esc(this.opts.unitTitle || '') + ' · 共 ' + n + ' 题</div>' +
      (this.bank.topic ? '<div class="gq-topic"><b>本单元语法：</b>' + esc(this.bank.topic) + '</div>' : '') +
      '<div class="gq-counts">' + CAT_ORDER.filter(function (c) { return cnt[c]; }).map(function (c) {
        return '<span>' + CATS[c] + ' ' + cnt[c] + '</span>';
      }).join('') + '</div>' +
      (best ? '<div class="wq-best">🏆 历史最佳：' + best.score + ' 分（' + esc(best.date) + '）</div>' : '') +
      '<div class="wq-actions"><button type="button" class="wq-btn wq-primary" data-act="start">开始测评</button>' +
      (wrong.length ? '<button type="button" class="wq-btn" data-act="start-wrong">错题专练（' + wrong.length + ' 题）</button>' : '') +
      '</div>' +
      (wrong.length ? '<div class="wq-wrongbook">📕 错题本里有 ' + wrong.length + ' 题，答对后会自动移出 ' +
        '<button type="button" class="wq-link" data-act="clear-wrong">清空</button></div>' : '') +
      '<div class="wq-wrongbook">提示：选择题可按 1–4 键作答，回车提交 / 下一题。</div>' +
      '</div>';
  };

  Quiz.prototype.start = function (list, wrongOnly) {
    // 选择题打乱选项（改错题保持 A–D 顺序）
    this.qs = shuffle(list).map(function (q) {
      if (q.cat !== 'choice') return q;
      var order = shuffle(q.options.map(function (_, i) { return i; }));
      var c = Object.assign({}, q);
      c.options = order.map(function (i) { return q.options[i]; });
      c.answer = order.indexOf(q.answer);
      return c;
    });
    this.i = 0;
    this.results = [];
    this.wrongOnly = !!wrongOnly;
    this.lastList = list;
    this.renderQuestion();
  };

  /* ---------- 答题 ---------- */
  Quiz.prototype.renderQuestion = function () {
    this.mode = 'quiz';
    this.answered = false;
    var q = this.qs[this.i], total = this.qs.length;
    var right = this.results.filter(function (r) { return r.ok; }).length;
    var body = '';

    if (q.cat === 'choice') {
      body = '<div class="gq-q">' + nl2br(q.q) + '</div>' + this.optsHtml(q.options);
    } else if (q.cat === 'error') {
      var pe = parseError(q.sentence);
      body = '<div class="gq-req">找出句中错误的一处（并想想该怎么改）</div>' +
        '<div class="gq-sent">' + pe.segs.map(function (s) {
          return s.k == null ? esc(s.t) : '<span class="gq-u">' + esc(s.t) + '<sub>' + LETTERS[s.k] + '</sub></span>';
        }).join('') + '</div>' + this.optsHtml(pe.parts);
    } else {
      var k = 0;
      var stem = nl2br(q.stem).replace(/___/g, function () {
        return '<input class="gq-blank" data-b="' + (k++) + '" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false">';
      });
      body = (q.cat === 'transform'
          ? '<div class="gq-req">按要求完成句子，每空一词（缩写算一词）</div><div class="gq-orig">' + nl2br(q.q) + '</div>'
          : '<div class="gq-req">用括号内所给词的适当形式填空</div>') +
        '<div class="gq-stem">' + stem + '</div>' +
        '<div class="gq-actions-row"><button type="button" class="wq-btn wq-primary" data-act="submit">提交</button>' +
        '<button type="button" class="wq-link" data-act="giveup">不会，看答案</button></div>';
    }

    this.root.innerHTML = '<div class="wq-card">' +
      '<div class="wq-top"><button type="button" class="wq-link" data-act="quit">✕ 退出</button>' +
      '<span class="wq-grow">第 ' + (this.i + 1) + ' / ' + total + ' 题</span>' +
      '<span class="wq-badge">' + CATS[q.cat] + '</span><span>✔ ' + right + '</span></div>' +
      '<div class="wq-bar"><i style="width:' + (this.i / total * 100) + '%"></i></div>' +
      body + '<div class="wq-fb" data-role="fb" hidden></div></div>';

    var first = this.root.querySelector('.gq-blank');
    if (first) first.focus();
  };

  Quiz.prototype.optsHtml = function (options) {
    return '<div class="wq-opts">' + options.map(function (o, k) {
      return '<button type="button" class="wq-opt" data-act="opt" data-i="' + k + '"><span class="wq-key">' +
        LETTERS[k] + '</span><span>' + esc(o) + '</span></button>';
    }).join('') + '</div>';
  };

  Quiz.prototype.choose = function (k) {
    if (this.answered) return;
    var q = this.qs[this.i], ok = k === q.answer;
    Array.prototype.forEach.call(this.root.querySelectorAll('.wq-opt'), function (b, idx) {
      b.disabled = true;
      if (idx === q.answer) b.classList.add('wq-right');
      else if (idx === k) b.classList.add('wq-wrong');
    });
    var opts = q.cat === 'error' ? parseError(q.sentence).parts : q.options;
    this.finish(ok, LETTERS[k] + '. ' + opts[k]);
  };

  Quiz.prototype.submitTyped = function (giveup) {
    if (this.answered) return;
    var q = this.qs[this.i];
    var inputs = Array.prototype.slice.call(this.root.querySelectorAll('.gq-blank'));
    var vals = inputs.map(function (i) { return i.value; });
    if (!giveup) {
      var empty = inputs.filter(function (i) { return !i.value.trim(); });
      if (empty.length) {
        empty.forEach(function (i) { i.classList.remove('wq-shake'); void i.offsetWidth; i.classList.add('wq-shake'); });
        empty[0].focus();
        return;
      }
    }
    var okEach = q.blanks.map(function (acc, k) {
      return !giveup && acc.map(norm).indexOf(norm(vals[k])) > -1;
    });
    inputs.forEach(function (inp, k) {
      inp.disabled = true;
      inp.classList.add(okEach[k] ? 'wq-right' : 'wq-wrong');
    });
    Array.prototype.forEach.call(this.root.querySelectorAll('.gq-actions-row'), function (r) { r.style.display = 'none'; });
    var ok = okEach.every(Boolean);
    this.finish(ok, giveup ? null : vals);
  };

  Quiz.prototype.answerHtml = function (q, given) {
    if (q.cat === 'choice') return '正确答案：<b class="gq-good">' + esc(q.options[q.answer]) + '</b>';
    if (q.cat === 'error') {
      var p = parseError(q.sentence).parts;
      return '错误在 <b class="gq-good">' + LETTERS[q.answer] + '（' + esc(p[q.answer]) + '）</b>，改为：<b class="gq-good">' + esc(q.fix) + '</b>';
    }
    return '正确答案：' + fillStem(q.stem, q.blanks, given).replace(/\n/g, '<br>');
  };

  Quiz.prototype.finish = function (ok, given) {
    this.answered = true;
    var q = this.qs[this.i];
    this.results.push({ q: q, ok: ok, given: given });
    var last = this.i === this.qs.length - 1;
    var fb = this.root.querySelector('[data-role="fb"]');
    fb.innerHTML = (ok ? '<div class="wq-ok">✔ 回答正确</div>' : '<div class="wq-no">✘ 回答错误</div>') +
      '<div class="gq-exp"><div class="gq-ans">' + this.answerHtml(q, Array.isArray(given) ? given : null) + '</div>' +
      '💡 ' + esc(q.explain) + '</div>' +
      '<button type="button" class="wq-btn wq-primary" data-act="next">' + (last ? '查看成绩' : '下一题') + ' →</button>';
    fb.hidden = false;
  };

  Quiz.prototype.next = function () {
    this.i++;
    if (this.i >= this.qs.length) this.renderResult();
    else this.renderQuestion();
  };

  /* ---------- 成绩 ---------- */
  Quiz.prototype.renderResult = function () {
    this.mode = 'result';
    var self = this, res = this.results, total = res.length;
    var right = res.filter(function (r) { return r.ok; }).length;
    var score = total ? Math.round(right / total * 100) : 0;

    var bestKey = 'gq_best:' + this.keyBase, best = store(bestKey), newBest = false;
    // 通知学习计划:完成了一次测评
    try { window.dispatchEvent(new CustomEvent('study', { detail: { t: 'quiz', k: 'grammar', b: this.opts.bookId, u: this.opts.unitId, sc: score, w: !!this.wrongOnly } })); } catch (e) {}
    if (!this.wrongOnly && (!best || score > best.score)) {
      newBest = true;
      store(bestKey, { score: score, date: new Date().toLocaleDateString('zh-CN') });
    }

    var wrong = this.getWrong();
    res.forEach(function (r) {
      var idx = wrong.indexOf(r.q.id);
      if (r.ok && idx > -1) wrong.splice(idx, 1);
      if (!r.ok && idx < 0) wrong.push(r.q.id);
    });
    this.setWrong(wrong);

    var stat = {};
    res.forEach(function (r) {
      var s = stat[r.q.cat] || (stat[r.q.cat] = { r: 0, t: 0 });
      s.t++; if (r.ok) s.r++;
    });
    var wrongRes = res.filter(function (r) { return !r.ok; });
    this.retryList = wrongRes.map(function (r) { return self.all[r.q.id]; });

    var cls = score >= 85 ? 'hi' : score >= 60 ? 'mid' : 'lo';
    var html = '<div class="wq-card">' +
      '<div class="wq-center wq-sub">' + (this.wrongOnly ? '错题专练完成' : '语法测评完成') + '</div>' +
      '<div class="wq-score ' + cls + '">' + score + '<small>分</small></div>' +
      '<div class="wq-center wq-sub">答对 ' + right + ' / ' + total + ' 题' +
      (!this.wrongOnly && newBest ? ' · 🎉 新纪录！' : (best ? ' · 历史最佳 ' + best.score + ' 分' : '')) + '</div>' +
      '<div class="wq-stats">' + CAT_ORDER.filter(function (c) { return stat[c]; }).map(function (c) {
        return '<div><b>' + stat[c].r + ' / ' + stat[c].t + '</b>' + CATS[c] + '</div>';
      }).join('') + '</div>';

    if (wrongRes.length) {
      html += '<div class="wq-label">错题回顾（' + wrongRes.length + '）</div>' + wrongRes.map(function (r) {
        var q = r.q, title;
        if (q.cat === 'choice') title = nl2br(q.q);
        else if (q.cat === 'error') title = esc(q.sentence.replace(/[\[\]]/g, ''));
        else title = (q.cat === 'transform' ? nl2br(q.q) + '<br>' : '') + nl2br(q.stem);
        var yours = Array.isArray(r.given) ? r.given.join(' / ') : (r.given || '（未作答）');
        return '<div class="wq-review"><div>' + title + '</div>' +
          '<div class="wq-meta">' + CATS[q.cat] + ' · 你的答案：' + esc(yours) + '</div>' +
          '<div class="gq-exp"><div class="gq-ans">' + self.answerHtml(q, null) + '</div>💡 ' + esc(q.explain) + '</div></div>';
      }).join('');
    } else {
      html += '<div class="wq-perfect">全部答对，太棒了！👏</div>';
    }
    html += '<div class="wq-actions">' +
      (this.retryList.length ? '<button type="button" class="wq-btn wq-primary" data-act="retry-wrong">错题再练一遍（' + this.retryList.length + '）</button>' : '') +
      '<button type="button" class="wq-btn' + (this.retryList.length ? '' : ' wq-primary') + '" data-act="restart">再测一次</button>' +
      '<button type="button" class="wq-btn" data-act="setup">返回</button></div></div>';
    this.root.innerHTML = html;
  };

  /* ---------- 事件 ---------- */
  Quiz.prototype.act = function (name, el) {
    var self = this;
    switch (name) {
      case 'start': this.start(this.all, false); break;
      case 'start-wrong': {
        var wl = this.getWrong();
        var list = this.all.filter(function (q) { return wl.indexOf(q.id) > -1; });
        if (!list.length) { this.setWrong([]); this.renderSetup(); break; }
        this.start(list, true);
        break;
      }
      case 'clear-wrong':
        if (global.confirm('确定清空本单元的语法错题本吗？')) { this.setWrong([]); this.renderSetup(); }
        break;
      case 'opt': this.choose(+el.getAttribute('data-i')); break;
      case 'submit': this.submitTyped(false); break;
      case 'giveup': this.submitTyped(true); break;
      case 'next': this.next(); break;
      case 'quit':
        if (!this.results.length || global.confirm('退出后本次答题记录不会保存，确定退出吗？')) this.renderSetup();
        break;
      case 'retry-wrong': this.start(this.retryList, true); break;
      case 'restart': this.start(this.wrongOnly ? this.lastList : this.all, this.wrongOnly); break;
      case 'setup': this.renderSetup(); break;
    }
    void self;
  };

  Quiz.prototype.handleKey = function (e) {
    if (!document.body.contains(this.root)) { this.destroy(); return; }
    if (this.mode !== 'quiz' || e.ctrlKey || e.metaKey || e.altKey) return;
    var q = this.qs[this.i];
    var t = e.target || {};
    var inBlank = t.classList && t.classList.contains('gq-blank');
    if (/INPUT|TEXTAREA|SELECT/.test(t.tagName || '') && !inBlank) return;

    if (e.key === 'Enter') {
      e.preventDefault();
      if (this.answered) { this.next(); return; }
      if (q.cat === 'form' || q.cat === 'transform') {
        // 回车：还有空没填就跳到下一个空，全部填完再提交
        var inputs = Array.prototype.slice.call(this.root.querySelectorAll('.gq-blank'));
        var nextEmpty = inputs.filter(function (i) { return !i.value.trim(); })[0];
        if (nextEmpty) nextEmpty.focus(); else this.submitTyped(false);
      }
      return;
    }
    if (!this.answered && (q.cat === 'choice' || q.cat === 'error') && !inBlank) {
      var k = '1234'.indexOf(e.key);
      if (k < 0) k = 'abcd'.indexOf(String(e.key).toLowerCase());
      if (k > -1 && k < 4) { e.preventDefault(); this.choose(k); }
    }
  };

  global.GrammarQuiz = {
    mount: function (container, bank, opts) { return new Quiz(container, bank, opts); },
    CATS: CATS,
    _norm: norm,
    _parseError: parseError
  };
})(window);
