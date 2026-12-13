/*!
 * speak.js —— 跟读录音 + 发音评分模块(零依赖、纯原生 JS,样式自动注入)
 *
 * 用法:
 *   Speak.open(item, opts)            弹出「跟读评分」面板(单词 / 短语 / 句子通用)
 *   Speak.mountQuiz(el, unit, opts)   单元「口语测评」:逐条跟读,最后给出总分
 *   Speak.itemFromVocab(v)            由词汇条目 { word, phonetic, meaning } 生成跟读条目
 *   Speak.itemFromSentence(s)         由句子 { en, cn } 生成跟读条目(自动去掉 "Emma: " 这类说话人)
 *
 *   opts = {
 *     bookId, unitId,                 用于本地记录
 *     findAudio(text) -> url|null     查预生成的标准音频(用于声学对比)
 *     demo(item, slow)                播放示范音
 *     stopAudio()                     停止正在播放的示范音
 *     onScored(score, result, best)   每次评分后回调
 *   }
 *
 * 评分(0-100)由三部分组成(权重 70% / 20% / 10%,可切换 宽松 / 标准 / 严格):
 *   内容准确  浏览器语音识别(Web Speech API)把录音转成文字,与原文逐词比对(容忍同音词、英美拼写、缩写)
 *   发音相似  录音与预生成的标准音频做声学对比(MFCC + DTW),完全在本地计算,不上传录音
 *   语速流利  有效发音时长与标准音的比例
 *   浏览器不支持或连不上语音识别时(例如国内网络下的 Chrome),自动只用后两项评分。
 *
 * 本地存储(localStorage):
 *   sp_best:<bookId>:<unitId>   每个单词 / 句子的最佳得分 { 原文: 分数 }
 *   sq_best:<bookId>:<unitId>   口语测评历史最佳 { score, n, date }
 *   sq_settings                 口语测评上次选择的内容 / 题量
 */
(function (global) {
  'use strict';

  /* ================= 通用工具 ================= */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function readJSON(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function writeJSON(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function uniq(a) { var s = {}, o = []; a.forEach(function (x) { if (x && !s[x]) { s[x] = 1; o.push(x); } }); return o; }
  function levelOf(s) {
    if (s >= 90) return { t: '优秀', c: '#16a34a', k: 'hi' };
    if (s >= 75) return { t: '良好', c: '#0ea5e9', k: 'good' };
    if (s >= 60) return { t: '及格', c: '#f59e0b', k: 'mid' };
    return { t: '加油', c: '#ef4444', k: 'lo' };
  }
  var KIND = { word: '单词', phrase: '短语', sentence: '句子' };

  /* ================= 文本处理 ================= */
  // 与 tools/gen_audio.py 一致:对话句开头的说话人不读
  var SPEAKER_RE = /^[A-Z][A-Za-z'\-]*(?:\s+[A-Za-z'\-]+){0,2}(?:\s*(?:&amp;|&)\s*[A-Z][A-Za-z'\-]*(?:\s+[A-Za-z'\-]+){0,2})?\s*:\s+/;
  var NOT_SPEAKER = { 'Remember': 1, 'Ingredients': 1, 'She started thinking': 1, 'He wondered': 1, 'By': 1, 'To': 1, 'From': 1, 'Subject': 1 };
  function splitSpeaker(t) {
    t = String(t || '');
    var m = SPEAKER_RE.exec(t);
    if (!m) return { speaker: '', text: t };
    var lab = m[0].split(':')[0].trim();
    if (NOT_SPEAKER[lab]) return { speaker: '', text: t };
    var s = t.slice(m[0].length);
    return s.length >= 2 ? { speaker: lab, text: s } : { speaker: '', text: t };
  }
  function spokenWord(w) {
    return String(w).replace(/\bsb\b\.?/gi, 'somebody').replace(/\bsth\b\.?/gi, 'something')
      .replace(/[()]/g, '').replace(/\//g, ' or ').replace(/\s+/g, ' ').trim();
  }
  // 一个词条可接受的读法:"(be) good at" 读不读 be 都算对;"colour/color" 读其一即可;sb./sth. 可读可省
  function wordVariants(w) {
    var out = {};
    function add(s) {
      s = s.replace(/[()]/g, ' ').replace(/\s+/g, ' ').trim();
      if (s && tokens(s).length) out[s] = 1;
    }
    var base = String(w).replace(/\bsb\b\.?/gi, 'somebody').replace(/\bsth\b\.?/gi, 'something');
    var forms = [base, base.replace(/\([^)]*\)/g, ' '),
      String(w).replace(/\b(sb|sth)\b\.?/gi, ' '), String(w).replace(/\b(sb|sth)\b\.?/gi, ' ').replace(/\([^)]*\)/g, ' ')];
    forms.forEach(function (f) {
      if (/\s\/\s/.test(f)) f.split(/\s+\/\s+/).forEach(add);
      else if (f.indexOf('/') > -1) { add(f.replace(/(\S+)\/(\S+)/g, '$1')); add(f.replace(/(\S+)\/(\S+)/g, '$2')); }
      else add(f);
    });
    return Object.keys(out);
  }

  var ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ');
  var TENS = ',,twenty,thirty,forty,fifty,sixty,seventy,eighty,ninety'.split(',');
  function numWords(str) {
    var n = parseInt(str, 10);
    if (isNaN(n)) return '';
    if (n < 20) return ONES[n];
    if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? ' ' + ONES[n % 10] : '');
    if (n < 1000) return ONES[Math.floor(n / 100)] + ' hundred' + (n % 100 ? ' ' + numWords(n % 100) : '');
    return String(str).split('').map(function (d) { return ONES[+d]; }).join(' ');
  }
  // 同音词 / 英美拼写 / 口语变体,比对时视为同一个词
  var HOMO = ['to too two', 'for four', 'there their', 'right write', 'here hear', 'see sea', 'no know', 'new knew',
    'one won', 'eight ate', 'by buy bye', 'hi high', 'meet meat', 'week weak', 'son sun', 'where wear', 'red read',
    'i eye', 'be bee', 'our hour', 'flower flour', 'whole hole', 'night knight', 'pair pear', 'peace piece',
    'plane plain', 'sail sale', 'tail tale', 'wait weight', 'way weigh', 'weather whether', 'would wood',
    'mom mum', 'mommy mummy', 'okay ok', 'math maths', 'gray grey', 'program programme',
    'ms miss', 'mr mister', 'mrs missus', 'tv television'];
  var CANON = {};
  HOMO.forEach(function (g) { var ws = g.split(' '); ws.forEach(function (w) { CANON[w] = ws[0]; }); });
  function canon(w) {
    if (CANON[w]) return CANON[w];
    var c = w.replace(/^([a-z]{2,})our(s|ed|ing|ite|ites|hood|ly)?$/, '$1or$2')   // colour → color
      .replace(/^([a-z]{3,})tre(s)?$/, '$1ter$2')                                 // centre → center
      .replace(/^([a-z]{3,})is(e|ed|es|ing)$/, '$1iz$2')                          // organise → organize
      .replace(/^([a-z]{3,})ll(ed|ing|er)$/, '$1l$2');                            // travelling → traveling
    return CANON[c] || c;
  }
  function tokens(s) {
    s = String(s || '').toLowerCase()
      .replace(/&amp;/g, ' and ').replace(/&/g, ' and ')
      .replace(/[\u2018\u2019\u02bc`\u00b4]/g, "'")
      .replace(/\blet'?s\b/g, 'let us').replace(/\bits\b/g, "it's")
      .replace(/\bwon't\b/g, 'will not').replace(/\bcan't\b/g, 'can not').replace(/\bshan't\b/g, 'shall not')
      .replace(/\bcannot\b/g, 'can not')
      .replace(/n't\b/g, ' not').replace(/'m\b/g, ' am').replace(/'re\b/g, ' are').replace(/'ll\b/g, ' will')
      .replace(/'ve\b/g, ' have').replace(/'d\b/g, ' would').replace(/'s\b/g, ' is')
      .replace(/\d+/g, function (m) { return ' ' + numWords(m) + ' '; })
      .replace(/[^a-z\s]+/g, ' ');
    return s.split(/\s+/).filter(Boolean).map(canon);
  }
  // 合写 / 分写不算错:原文 schoolbag 读成 school bag,或原文 ice cream 识别成 icecream
  function mergeSplit(R, H) {
    var set = {}, out = [], i;
    R.forEach(function (r) { set[r] = 1; });
    for (i = 0; i < H.length; i++) {
      if (i + 1 < H.length && !set[H[i]] && set[H[i] + H[i + 1]]) { out.push(H[i] + H[i + 1]); i++; continue; }
      var split = null;
      if (!set[H[i]]) {
        for (var k = 0; k + 1 < R.length; k++) if (R[k] + R[k + 1] === H[i]) { split = [R[k], R[k + 1]]; break; }
      }
      if (split) out.push(split[0], split[1]); else out.push(H[i]);
    }
    return out;
  }
  function lev(a, b) {
    var m = a.length, n = b.length, prev = [], cur = [], i, j;
    for (j = 0; j <= n; j++) prev[j] = j;
    for (i = 1; i <= m; i++) {
      cur = [i];
      for (j = 1; j <= n; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      prev = cur;
    }
    return prev[n];
  }
  function wsim(a, b) {
    if (a === b) return 1;
    var m = Math.max(a.length, b.length);
    return m ? 1 - lev(a, b) / m : 1;
  }
  // 原文 R 与识别结果 H 逐词对齐:ok=读对 near=接近 miss=漏读/读错;ins=多读的词数
  function align(R, H) {
    var n = R.length, m = H.length, D = [], P = [], i, j;
    for (i = 0; i <= n; i++) { D.push(new Float32Array(m + 1)); P.push(new Uint8Array(m + 1)); }
    for (j = 1; j <= m; j++) { D[0][j] = j * 0.8; P[0][j] = 2; }
    for (i = 1; i <= n; i++) { D[i][0] = i; P[i][0] = 1; }
    for (i = 1; i <= n; i++) {
      for (j = 1; j <= m; j++) {
        var s = wsim(R[i - 1], H[j - 1]);
        var c = s === 1 ? 0 : (s >= 0.67 && R[i - 1].length >= 3 ? 0.5 : 1);
        var d = D[i - 1][j - 1] + c, del = D[i - 1][j] + 1, ins = D[i][j - 1] + 0.8;
        if (d <= del && d <= ins) { D[i][j] = d; P[i][j] = c === 0 ? 3 : (c === 0.5 ? 4 : 5); }
        else if (del <= ins) { D[i][j] = del; P[i][j] = 1; }
        else { D[i][j] = ins; P[i][j] = 2; }
      }
    }
    var st = new Array(n), insN = 0;
    i = n; j = m;
    while (i > 0 || j > 0) {
      var p = P[i][j];
      if (i > 0 && j > 0 && p >= 3) { st[i - 1] = p === 3 ? 'ok' : (p === 4 ? 'near' : 'miss'); i--; j--; }
      else if (i > 0 && (p === 1 || j === 0)) { st[i - 1] = 'miss'; i--; }
      else { insN++; j--; }
    }
    return { st: st, ins: insN };
  }
  function textScore(refStr, hyps) {
    var words = String(refStr).split(/\s+/).filter(Boolean), R = [], owner = [], wt = [];
    // 人名(句中大写开头的词,如 Teng Fei / Yaming)语音识别很难认准,只算半个词的分量,读错也只标成"接近"
    var isName = words.map(function (w, wi) {
      var prev = wi ? words[wi - 1] : '';
      return wi > 0 && /^[A-Z][a-z]/.test(w) && !/[.!?:]$/.test(prev) && !/^(I|I'm|I'll|I've|I'd)$/.test(w.replace(/[^A-Za-z']/g, ''));
    });
    words.forEach(function (w, wi) { tokens(w).forEach(function (t) { R.push(t); owner.push(wi); wt.push(isName[wi] ? 0.5 : 1); }); });
    if (!R.length || !hyps.length) return null;
    var best = null, W = 0;
    wt.forEach(function (x) { W += x; });
    hyps.forEach(function (h) {
      var a = align(R, mergeSplit(R, tokens(h))), got = 0, n = R.length;
      a.st.forEach(function (s, i) {
        if (wt[i] < 1 && s === 'miss') s = a.st[i] = 'near';
        got += wt[i] * (s === 'ok' ? 1 : (s === 'near' ? 0.7 : 0));
      });
      var acc = got / W * 100 - Math.max(0, a.ins - Math.max(1, Math.round(n * 0.25))) * 5;
      acc = clamp(acc, 0, 100);
      if (!best || acc > best.acc) best = { acc: acc, st: a.st, hyp: h };
    });
    var rank = { ok: 0, near: 1, miss: 2 };
    var ws = words.map(function (w) { return { w: w, s: null }; });
    best.st.forEach(function (s, i) { var o = ws[owner[i]]; if (o.s == null || rank[s] > rank[o.s]) o.s = s; });
    ws.forEach(function (o) { if (o.s == null) o.s = 'ok'; });
    best.words = ws;
    best.ref = refStr;
    return best;
  }

  /* ================= 声学对比:MFCC + DTW(本地计算) ================= */
  var DSP = null;
  function dsp() {
    if (DSP) return DSP;
    var N = 400, NFFT = 512, NM = 26, SR = 16000, i, j, k;
    var ham = new Float32Array(N);
    for (i = 0; i < N; i++) ham[i] = 0.54 - 0.46 * Math.cos(2 * Math.PI * i / (N - 1));
    var mel = function (f) { return 2595 * Math.log(1 + f / 700) / Math.LN10; };
    var imel = function (x) { return 700 * (Math.pow(10, x / 2595) - 1); };
    var lo = mel(80), hi = mel(7600), bins = [];
    for (i = 0; i < NM + 2; i++) bins.push(Math.floor((NFFT + 1) * imel(lo + (hi - lo) * i / (NM + 1)) / SR));
    var fb = [];
    for (i = 0; i < NM; i++) {
      var a = bins[i], b = bins[i + 1], c = bins[i + 2], w = [];
      for (k = a; k < b; k++) w.push([k, (k - a) / Math.max(1, b - a)]);
      for (k = b; k < c; k++) w.push([k, (c - k) / Math.max(1, c - b)]);
      fb.push(w);
    }
    var dct = [];
    for (i = 1; i <= 12; i++) {
      var row = new Float32Array(NM);
      for (j = 0; j < NM; j++) row[j] = Math.cos(Math.PI * i * (j + 0.5) / NM);
      dct.push(row);
    }
    var rev = new Uint16Array(NFFT), bits = Math.round(Math.log(NFFT) / Math.LN2);
    for (i = 0; i < NFFT; i++) {
      var r = 0;
      for (j = 0; j < bits; j++) r = (r << 1) | ((i >> j) & 1);
      rev[i] = r;
    }
    var cs = new Float32Array(NFFT / 2), sn = new Float32Array(NFFT / 2);
    for (i = 0; i < NFFT / 2; i++) { cs[i] = Math.cos(2 * Math.PI * i / NFFT); sn[i] = -Math.sin(2 * Math.PI * i / NFFT); }
    DSP = { N: N, NFFT: NFFT, NM: NM, ham: ham, fb: fb, dct: dct, rev: rev, cs: cs, sn: sn,
      re: new Float32Array(NFFT), im: new Float32Array(NFFT), pw: new Float32Array(NFFT / 2 + 1) };
    return DSP;
  }
  function fftPower(d, src, off) {
    var NFFT = d.NFFT, re = d.re, im = d.im, i, k;
    for (i = 0; i < NFFT; i++) { re[d.rev[i]] = i < d.N ? src[off + i] * d.ham[i] : 0; im[d.rev[i]] = 0; }
    for (var size = 2; size <= NFFT; size <<= 1) {
      var half = size >> 1, step = NFFT / size;
      for (var s = 0; s < NFFT; s += size) {
        for (k = 0; k < half; k++) {
          var c = d.cs[k * step], sn = d.sn[k * step], a = s + k, b = a + half;
          var tr = re[b] * c - im[b] * sn, ti = re[b] * sn + im[b] * c;
          re[b] = re[a] - tr; im[b] = im[a] - ti; re[a] += tr; im[a] += ti;
        }
      }
    }
    for (k = 0; k <= NFFT / 2; k++) d.pw[k] = re[k] * re[k] + im[k] * im[k];
    return d.pw;
  }
  // x: 16kHz 单声道 → { f: 每帧 12 维 MFCC(已去均值), dur: 有效发音时长(秒) },首尾静音自动裁掉
  function features(x) {
    var d = dsp(), N = d.N, H = 160, i, k;
    if (!x || x.length < N + H) return null;
    var y = new Float32Array(x.length);
    y[0] = x[0];
    for (i = 1; i < x.length; i++) y[i] = x[i] - 0.97 * x[i - 1];
    var nfr = 1 + Math.floor((y.length - N) / H), en = new Float32Array(nfr), mx = -1e9;
    for (var f = 0; f < nfr; f++) {
      var s = 0, o = f * H;
      for (i = 0; i < N; i++) s += y[o + i] * y[o + i];
      en[f] = 10 * Math.log(s / N + 1e-10) / Math.LN10;
      if (en[f] > mx) mx = en[f];
    }
    var sorted = Array.prototype.slice.call(en).sort(function (a, b) { return a - b; });
    var thr = Math.max(mx - 35, sorted[Math.floor(0.1 * (nfr - 1))] + 8), first = -1, last = -1;
    for (f = 0; f < nfr; f++) if (en[f] > thr) { if (first < 0) first = f; last = f; }
    if (first < 0) return null;
    var a = Math.max(0, first - 3), b = Math.min(nfr, last + 4), out = [], mean = new Float64Array(12);
    var lm = new Float32Array(d.NM);
    for (f = a; f < b; f++) {
      var pw = fftPower(d, y, f * H);
      for (i = 0; i < d.NM; i++) {
        var e = 0, w = d.fb[i];
        for (k = 0; k < w.length; k++) e += pw[w[k][0]] * w[k][1];
        lm[i] = Math.log(e + 1e-8);
      }
      var c = new Float32Array(12);
      for (k = 0; k < 12; k++) {
        var row = d.dct[k], v = 0;
        for (i = 0; i < d.NM; i++) v += lm[i] * row[i];
        c[k] = v; mean[k] += v;
      }
      out.push(c);
    }
    for (k = 0; k < 12; k++) mean[k] /= out.length;
    out.forEach(function (c) { for (var k2 = 0; k2 < 12; k2++) c[k2] -= mean[k2]; });
    return { f: out, dur: (b - a) * H / 16000, peak: mx };
  }
  function dtwDist(A, B) {
    if (A.length * B.length > 3e6) {          // 太长就隔帧抽样,控制计算量
      A = A.filter(function (_, i) { return i % 2 === 0; });
      B = B.filter(function (_, i) { return i % 2 === 0; });
    }
    var n = A.length, m = B.length, prev = new Float64Array(m + 1), cur = new Float64Array(m + 1), i, j, k;
    for (j = 1; j <= m; j++) prev[j] = Infinity;
    prev[0] = 0;
    for (i = 1; i <= n; i++) {
      cur[0] = Infinity;
      var ai = A[i - 1];
      for (j = 1; j <= m; j++) {
        var bj = B[j - 1], s = 0;
        for (k = 0; k < 12; k++) { var t = ai[k] - bj[k]; s += t * t; }
        var best = prev[j - 1];
        if (prev[j] < best) best = prev[j];
        if (cur[j - 1] < best) best = cur[j - 1];
        cur[j] = Math.sqrt(s) + best;
      }
      var tmp = prev; prev = cur; cur = tmp;
    }
    return prev[m] / (n + m);
  }
  // 评分标准(可在面板底部切换,记在 localStorage 的 sp_level)
  var LEVELS = { loose: { t: '宽松', off: 2, cap: 80 }, std: { t: '标准', off: 0, cap: 70 }, strict: { t: '严格', off: -2.5, cap: 60 } };
  function curLevel() { var k = null; try { k = localStorage.getItem('sp_level'); } catch (e) {} return LEVELS[k] ? k : 'std'; }
  // 距离 → 0-100。用 10 种不同音色(男/女/童声)标定:读同一个词距离约 10~17,读别的词约 17~23;
  // 句子同内容约 11~17,不同内容 28 以上。所以不同嗓音、口音读对了也能拿到高分
  var AC_CENTER = { word: 19.5, phrase: 21, sentence: 24 };
  function acScore(dist, kind) {
    var c = (AC_CENTER[kind] || 19.5) + LEVELS[curLevel()].off, sc = kind === 'sentence' ? 2 : 1.5;
    return 100 / (1 + Math.exp((dist - c) / sc));
  }
  // 有效发音时长 / 标准音时长:0.6~2 倍都算正常(初学者读得慢一些很正常)
  function fluency(r) {
    if (r >= 0.6 && r <= 2.0) return 100;
    if (r < 0.6) return clamp(100 * (r - 0.25) / 0.35, 0, 100);
    return clamp(100 * (3.5 - r) / 1.5, 0, 100);
  }
  function to16k(x, sr) {
    if (sr === 16000) return x;
    var ratio = sr / 16000, n = Math.floor(x.length / ratio), out = new Float32Array(n);
    for (var i = 0; i < n; i++) {
      var a = Math.floor(i * ratio), b = Math.max(a + 1, Math.floor((i + 1) * ratio)), s = 0, c = 0;
      for (var k = a; k < b && k < x.length; k++) { s += x[k]; c++; }
      out[i] = c ? s / c : 0;
    }
    return out;
  }

  /* ================= 音频:录音 / 标准音解码 / WAV ================= */
  var _ctx = null;
  function getCtx() {
    if (!_ctx) {
      var AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return null;
      _ctx = new AC();
    }
    return _ctx;
  }
  function decodeAudio(ctx, ab) {
    return new Promise(function (res, rej) {
      var p = ctx.decodeAudioData(ab, res, rej);
      if (p && p.then) p.then(res, rej);
    });
  }
  var refCache = {};
  function loadRef(url) {
    if (!url) return Promise.resolve(null);
    if (!refCache[url]) {
      refCache[url] = fetch(url).then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.arrayBuffer(); })
        .then(function (ab) { return decodeAudio(getCtx(), ab); })
        .then(function (buf) { return features(to16k(buf.getChannelData(0), buf.sampleRate)); })
        .catch(function () { delete refCache[url]; return null; });
    }
    return refCache[url];
  }
  function wavBlob(pcm, sr) {
    var n = pcm.length, buf = new ArrayBuffer(44 + n * 2), v = new DataView(buf), i;
    function str(o, s) { for (var k = 0; k < s.length; k++) v.setUint8(o + k, s.charCodeAt(k)); }
    str(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); str(8, 'WAVE'); str(12, 'fmt ');
    v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, sr, true); v.setUint32(28, sr * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true);
    str(36, 'data'); v.setUint32(40, n * 2, true);
    for (i = 0; i < n; i++) { var s = Math.max(-1, Math.min(1, pcm[i])); v.setInt16(44 + i * 2, s < 0 ? s * 0x8000 : s * 0x7fff, true); }
    return new Blob([buf], { type: 'audio/wav' });
  }

  // 录音器:直接采集 PCM(不依赖 MediaRecorder,各浏览器格式一致),带简单的静音检测自动结束
  function Recorder(cb) { this.cb = cb || {}; }
  Recorder.prototype.start = function (o) {
    var self = this, ctx = getCtx();
    o = o || {};
    if (!ctx) return Promise.reject(new Error('unsupported'));
    var resumed = ctx.resume ? ctx.resume() : null;   // 必须在点击事件里同步调用
    return navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } })
      .then(function (stream) {
        return Promise.resolve(resumed).catch(function () {}).then(function () { return stream; });
      })
      .then(function (stream) {
        if (self.aborted) { stream.getTracks().forEach(function (t) { t.stop(); }); throw new Error('aborted'); }
        self.stream = stream; self.sr = ctx.sampleRate; self.chunks = []; self.len = 0;
        var src = ctx.createMediaStreamSource(stream), proc = ctx.createScriptProcessor(4096, 1, 1), mute = ctx.createGain();
        mute.gain.value = 0;
        src.connect(proc); proc.connect(mute); mute.connect(ctx.destination);
        self.nodes = [src, proc, mute];
        var floor = 1, loud = 0, quiet = 0;
        self.started = false;
        proc.onaudioprocess = function (e) {
          if (self.stopped) return;
          var c = new Float32Array(e.inputBuffer.getChannelData(0)), s = 0, i;
          for (i = 0; i < c.length; i++) s += c[i] * c[i];
          var rms = Math.sqrt(s / c.length), dt = c.length / self.sr;
          self.chunks.push(c); self.len += c.length;
          var t = self.len / self.sr;
          if (t < 0.35) floor = Math.min(floor, rms);
          var thr = Math.max(0.012, Math.min(floor, 0.05) * 3);
          if (rms > thr) { loud += dt; quiet = 0; if (loud > 0.12) self.started = true; }
          else { loud = 0; if (self.started) quiet += dt; }
          if (self.cb.level) self.cb.level(Math.min(1, rms / 0.2), t);
          var why = null;
          if (self.started && quiet >= (o.silence || 1.5)) why = 'silence';
          else if (!self.started && t > (o.noSpeech || 6)) why = 'nospeech';
          else if (t >= (o.max || 10)) why = 'max';
          if (why && self.cb.auto) self.cb.auto(why);
        };
      });
  };
  Recorder.prototype.stop = function () {
    this.stopped = true; this.aborted = true;
    if (this.nodes) {
      this.nodes[1].onaudioprocess = null;
      this.nodes.forEach(function (n) { try { n.disconnect(); } catch (e) {} });
      this.nodes = null;
    }
    if (this.stream) { this.stream.getTracks().forEach(function (t) { t.stop(); }); this.stream = null; }
    var out = new Float32Array(this.len || 0), off = 0;
    (this.chunks || []).forEach(function (c) { out.set(c, off); off += c.length; });
    this.chunks = null;
    return { pcm: out, sr: this.sr || 16000, heard: !!this.started };
  };

  /* ================= 语音识别(Web Speech API) ================= */
  var SRClass = global.SpeechRecognition || global.webkitSpeechRecognition;
  // 这些错误说明本浏览器 / 网络下识别服务不可用,本次会话内不再尝试(可手动重试)
  var SR_FATAL = { 'network': 1, 'service-not-allowed': 1, 'language-not-supported': 1, 'audio-capture': 1, 'not-allowed': 1 };
  function srState() {
    if (!SRClass) return 'none';
    var off = null;
    try { off = sessionStorage.getItem('sp_sr_off'); } catch (e) {}
    return off ? 'off:' + off : 'ok';
  }
  function Recog(continuous) {
    var self = this;
    this.finals = []; this.all = ''; this.err = null; this.ended = false;
    try {
      var r = this.r = new SRClass();
      r.lang = 'en-US'; r.interimResults = true; r.maxAlternatives = 5; r.continuous = !!continuous;
      r.onresult = function (e) {
        var all = [];
        for (var i = 0; i < e.results.length; i++) {
          var res = e.results[i];
          all.push(res[0].transcript);
          if (res.isFinal) {
            var alts = [];
            for (var k = 0; k < res.length; k++) alts.push(res[k].transcript);
            self.finals[i] = alts;
          }
        }
        self.all = all.join(' ');
        if (self.onupdate) self.onupdate(self.all);
      };
      r.onerror = function (e) { self.err = e.error || 'error'; };
      r.onend = function () { self.ended = true; if (self._done) self._done(); };
      r.start();
    } catch (e) { this.err = 'start'; this.ended = true; }
  }
  Recog.prototype.finish = function () {
    var self = this;
    return new Promise(function (res) {
      var done = function () { res(self.result()); };
      if (self.ended) return done();
      self._done = done;
      try { self.r.stop(); } catch (e) { done(); }
      setTimeout(done, 2500);
    });
  };
  Recog.prototype.result = function () {
    var segs = this.finals.filter(Boolean), hyps = [];
    if (segs.length === 1) hyps = segs[0].slice();
    else if (segs.length > 1) hyps = [segs.map(function (s) { return s[0]; }).join(' ')];
    if (this.all && hyps.indexOf(this.all) < 0) hyps.push(this.all);
    hyps = hyps.map(function (h) { return String(h || '').trim(); }).filter(Boolean);
    return { hyps: hyps, err: this.err };
  };
  Recog.prototype.abort = function () { this._done = null; try { if (this.r) this.r.abort(); } catch (e) {} };

  /* ================= 评分 ================= */
  function computeScore(item, user, ref, srRes, heard) {
    var r = { kind: item.kind, acc: null, ac: null, flu: null, score: null, st: null, ratio: null };
    var hyps = (srRes && srRes.hyps) || [];
    var srTried = !!srRes && !(srRes.err && SR_FATAL[srRes.err]);
    if (!heard && !hyps.length) { r.note = 'nospeech'; return r; }
    if (hyps.length) {
      item.refs.forEach(function (rf) { var t = textScore(rf, hyps); if (t && (!r.st || t.acc > r.st.acc)) r.st = t; });
      if (r.st) { r.acc = Math.round(r.st.acc); r.heardText = r.st.hyp; }
    } else if (srTried) r.srEmpty = true;
    if (user && ref && ref.f.length >= 4 && user.f.length >= 4) {
      r.ac = Math.round(acScore(dtwDist(ref.f, user.f), item.kind));
      r.ratio = user.dur / ref.dur;
      r.flu = Math.round(fluency(r.ratio));
    }
    if (r.acc != null) {
      var acx = r.ac;
      if (acx != null && r.acc >= 90) acx = Math.max(acx, 60);   // 内容全读对时,嗓音 / 口音不同不再大幅扣分
      var tot = acx != null ? r.acc * 0.7 + acx * 0.2 + r.flu * 0.1 : r.acc;
      if (r.acc < 40) tot = Math.min(tot, r.acc + 20);   // 内容基本不对时,声音再像也不给高分
      r.score = Math.round(tot);
    } else if (r.ac != null) {
      r.score = Math.round(r.ac * 0.85 + r.flu * 0.15);
      if (r.srEmpty) r.score = Math.min(r.score, LEVELS[curLevel()].cap); else r.acOnly = true;
    } else if (r.srEmpty) r.note = 'unrecognized';
    return r;
  }
  function tipOf(r) {
    var s = r.score, t;
    if (s >= 90) t = '读得非常棒,发音清晰标准!';
    else if (s >= 75) t = '不错!' + (r.st && r.st.words.some(function (w) { return w.s !== 'ok'; }) ? '注意一下标了颜色的词会更好。' : '再模仿一下示范的语调会更好。');
    else if (s >= 60) t = '基本读对了。多听几遍示范,模仿重音和语调。';
    else t = '再听一遍示范,放慢速度,一个词一个词读清楚。';
    if (r.ratio != null) {
      if (r.ratio > 1.8) t += '语速偏慢,试着读得连贯一些。';
      else if (r.ratio < 0.7) t += '好像读得太快,或者没读完整。';
    }
    if (r.srEmpty) t += '这一遍语音识别没听清内容,试着读得更清楚、完整一些。';
    if (r.acOnly) t += '(当前只按与标准音的声学相似度评分,仅供参考)';
    return t;
  }

  /* ================= 本地记录 ================= */
  function itemBest(b, u, key) {
    var m = readJSON('sp_best:' + b + ':' + u) || {};
    return m[key] != null ? m[key] : null;
  }
  function saveItemBest(b, u, key, sc) {
    var k = 'sp_best:' + b + ':' + u, m = readJSON(k) || {};
    if (m[key] == null || sc > m[key]) { m[key] = sc; writeJSON(k, m); }
    return m[key];
  }

  /* ================= 跟读条目 ================= */
  function itemFromVocab(v) {
    var sp = spokenWord(v.word), refs = wordVariants(v.word);
    return { key: v.word, text: v.word, refs: refs.length ? refs : [sp], kind: /\s/.test(sp) ? 'phrase' : 'word',
      phonetic: v.phonetic || '', cn: v.meaning || '' };
  }
  function itemFromSentence(s) {
    var p = splitSpeaker(s.en);
    return { key: s.en, text: p.text, speaker: p.speaker, refs: [p.text], kind: 'sentence', cn: s.cn || '' };
  }

  /* ================= 环境检查 / 提示 ================= */
  function envProblem() {
    if (location.protocol === 'file:') return '直接双击打开的本地网页不能使用麦克风。请用 GitHub Pages 网址,或本地服务器(http://localhost)打开。';
    if (global.isSecureContext === false) return '录音需要通过 HTTPS 网址访问(例如 GitHub Pages 网址)。';
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return '当前浏览器不支持录音,请使用新版 Edge / Chrome / Safari。';
    if (!(global.AudioContext || global.webkitAudioContext)) return '当前浏览器不支持音频处理,请使用新版 Edge / Chrome / Safari。';
    return null;
  }
  function micError(e) {
    var n = e && e.name;
    if (n === 'NotAllowedError' || n === 'PermissionDeniedError' || n === 'SecurityError')
      return '没有麦克风权限:请点浏览器地址栏左侧的图标,允许本网站使用麦克风,然后再试。';
    if (n === 'NotFoundError' || n === 'DevicesNotFoundError') return '没有找到麦克风,请检查耳机 / 麦克风是否接好。';
    if (n === 'NotReadableError' || n === 'TrackStartError') return '麦克风被其他程序占用,请关闭其他使用麦克风的程序后再试。';
    return '无法打开麦克风:' + ((e && (e.message || e.name)) || '未知错误');
  }
  function engineNote() {
    var s = srState();
    if (s === 'ok') return '评分方式:语音识别比对内容 + 与标准音对比发音 · 录音只在本机处理';
    if (s === 'none') return '当前浏览器不支持语音识别,只按与标准音的声学相似度评分(仅供参考)。用 Edge 浏览器或 iPhone 的 Safari 可以获得更准确的评分。';
    return '语音识别服务暂时连不上(' + esc(s.slice(4)) + '),已改用声学对比评分。国内网络下 Chrome 的识别服务通常无法使用,可以换 Edge 浏览器或 iPhone 的 Safari。' +
      '<button data-sp="srretry">重试识别</button>';
  }

  /* ================= 跟读面板 ================= */
  var ACTIVE = [];
  function Practice(el, item, opts) {
    injectCss();
    var self = this;
    this.el = el; this.item = item; this.o = opts || {}; this.state = 'idle'; this.res = null; this.msg = '';
    this.best = itemBest(this.o.bookId, this.o.unitId, item.key);
    this.onClick = function (e) {
      var b = e.target.closest ? e.target.closest('[data-sp]') : null;
      if (!b || !self.el.contains(b)) return;
      self.act(b.getAttribute('data-sp'), b);
    };
    el.addEventListener('click', this.onClick);
    ACTIVE.push(this);
    this.render();
  }
  Practice.prototype.act = function (a, b) {
    var it = this.item, busy = this.state === 'rec' || this.state === 'starting';
    if (a === 'mic') {
      if (this.state === 'rec') this.finish('manual');
      else if (!busy && this.state !== 'busy') this.startRec();
    } else if (a === 'demo' || a === 'slow') {
      if (busy) return;
      this.stopMine();
      if (this.o.demo) this.o.demo(it, a === 'slow');
      else ttsFallback(it.text, a === 'slow');
    } else if (a === 'mine') {
      if (busy || !this.wavUrl) return;
      if (this.o.stopAudio) this.o.stopAudio();
      this.stopMine();
      this.player = new Audio(this.wavUrl);
      var p = this.player.play();
      if (p && p.catch) p.catch(function () {});
    } else if (a === 'word') {
      var w = b.getAttribute('data-w');
      if (w && !busy) { this.stopMine(); if (this.o.demo) this.o.demo({ kind: 'word', key: w, text: w }, false); else ttsFallback(w); }
    } else if (a === 'lv') {
      try { localStorage.setItem('sp_level', b.getAttribute('data-v')); } catch (e) {}
      if (this.last && this.state === 'done') this.score(); else this.render();
    } else if (a === 'srretry') {
      try { sessionStorage.removeItem('sp_sr_off'); } catch (e) {}
      this.render();
    }
  };
  Practice.prototype.stopMine = function () { if (this.player) { try { this.player.pause(); } catch (e) {} this.player = null; } };
  Practice.prototype.startRec = function () {
    var self = this, it = this.item, sent = it.kind === 'sentence';
    if (this.o.stopAudio) this.o.stopAudio();
    this.stopMine();
    var env = envProblem();
    if (env) { this.msg = env; this.render(); return; }
    this.state = 'starting'; this.msg = ''; this.res = null; this.live = '';
    var url = this.o.findAudio && it.key ? this.o.findAudio(it.key) : null;
    this.refP = loadRef(url);
    var nWords = (it.refs[0] || '').split(/\s+/).length;
    var rec = this.rec = new Recorder({
      level: function (lv, t) { self.updateLevel(lv, t); },
      auto: function () { if (self.state === 'rec') self.finish('auto'); }
    });
    var startP = rec.start({ silence: sent ? 1.8 : 1.3, noSpeech: 6, max: sent ? Math.min(30, 6 + nWords * 1.2) : 6 });
    this.render();
    startP.then(function () {
      if (self.dead || self.state !== 'starting') { rec.stop(); return; }
      self.state = 'rec';
      self.sr = srState() === 'ok' ? new Recog(sent) : null;
      if (self.sr) self.sr.onupdate = function (txt) {
        self.live = txt;
        var h = self.el.querySelector('.sp-live');
        if (h) h.textContent = txt;
      };
      self.render();
    }).catch(function (e) {
      if (self.dead || (e && e.message === 'aborted')) return;
      self.state = 'idle'; self.msg = micError(e); self.render();
    });
  };
  Practice.prototype.updateLevel = function (lv, t) {
    var bar = this.el.querySelector('.sp-level i'), tm = this.el.querySelector('.sp-t');
    if (bar) bar.style.width = Math.round(lv * 100) + '%';
    if (tm) tm.textContent = t.toFixed(1);
  };
  Practice.prototype.finish = function () {
    var self = this;
    if (this.state !== 'rec') return;
    this.state = 'busy';
    var audio = this.rec.stop();
    this.render();
    var srP = this.sr ? this.sr.finish() : Promise.resolve(null);
    if (this.wavUrl) URL.revokeObjectURL(this.wavUrl);
    this.wavUrl = audio.pcm.length ? URL.createObjectURL(wavBlob(audio.pcm, audio.sr)) : null;
    Promise.all([srP, this.refP]).then(function (r) {
      if (self.dead) return;
      var srRes = r[0], ref = r[1];
      if (srRes && srRes.err && SR_FATAL[srRes.err]) { try { sessionStorage.setItem('sp_sr_off', srRes.err); } catch (e) {} }
      self.last = { user: features(to16k(audio.pcm, audio.sr)), ref: ref, srRes: srRes, heard: audio.heard };
      self.state = 'done';
      self.score();
    }).catch(function (e) {
      if (self.dead) return;
      self.state = 'idle'; self.msg = '评分出错:' + ((e && e.message) || e); self.render();
    });
  };
  Practice.prototype.score = function () {
    var L = this.last;
    this.res = computeScore(this.item, L.user, L.ref, L.srRes, L.heard);
    if (this.res.score != null) {
      this.best = saveItemBest(this.o.bookId, this.o.unitId, this.item.key, this.res.score);
      if (this.o.onScored) this.o.onScored(this.res.score, this.res, this.best);
    }
    this.render();
  };
  Practice.prototype.destroy = function () {
    this.dead = true;
    if (this.rec && (this.state === 'rec' || this.state === 'starting')) { try { this.rec.stop(); } catch (e) {} }
    if (this.sr) this.sr.abort();
    this.stopMine();
    this.el.removeEventListener('click', this.onClick);
    if (this.wavUrl) { URL.revokeObjectURL(this.wavUrl); this.wavUrl = null; }
    var i = ACTIVE.indexOf(this);
    if (i >= 0) ACTIVE.splice(i, 1);
  };
  Practice.prototype.cancelRec = function () {
    if (this.state === 'rec' || this.state === 'starting') {
      try { this.rec.stop(); } catch (e) {}
      if (this.sr) this.sr.abort();
      this.state = 'idle'; this.render();
    }
  };
  function targetHtml(it, r) {
    if (!r || !r.st) return esc(it.text);
    if (it.kind === 'word') {
      var s = r.acc >= 80 ? 'ok' : (r.acc >= 40 ? 'near' : 'miss');
      return '<span class="sp-w ' + s + '">' + esc(it.text) + '</span>';
    }
    return r.st.words.map(function (w) { return '<span class="sp-w ' + w.s + '">' + esc(w.w) + '</span>'; }).join(' ');
  }
  function cleanWord(w) { return String(w).replace(/^[^A-Za-z0-9']+|[^A-Za-z0-9']+$/g, ''); }
  function resultHtml(r, best) {
    if (r.note === 'nospeech') return '<div class="sp-warn">没有听到声音。请靠近麦克风、大声一点再试一次。</div>';
    if (r.note === 'unrecognized') return '<div class="sp-warn">没听清楚,请读得更清楚、完整一些再试一次。</div>';
    if (r.score == null) return '<div class="sp-warn">这一条暂时无法自动评分(没有标准音频,浏览器语音识别也不可用)。可以点「我的录音」和示范对比着听。</div>';
    var lv = levelOf(r.score);
    var bar = function (name, v) {
      if (v == null) return '';
      return '<div class="sp-bar"><label>' + name + '</label><span class="t"><i style="width:' + v + '%;background:' + levelOf(v).c + '"></i></span><b>' + v + '</b></div>';
    };
    var html = '<div class="sp-res"><div class="sp-ring" style="--p:' + r.score + ';--c:' + lv.c + '"><div><b>' + r.score + '</b><span>' + lv.t + '</span></div></div>' +
      '<div class="sp-bars">' + bar('内容准确', r.acc) + bar('发音相似', r.ac) + bar('语速流利', r.flu) + '</div></div>';
    if (r.heardText != null) html += '<div class="sp-heard">识别到:<b>' + esc(r.heardText) + '</b></div>';
    else if (r.srEmpty) html += '<div class="sp-heard">识别到:<b>(没有识别出内容)</b></div>';
    html += '<div class="sp-tipline">' + esc(tipOf(r)) + '</div>';
    var weak = r.st && r.kind !== 'word' ? uniq(r.st.words.filter(function (w) { return w.s !== 'ok'; }).map(function (w) { return cleanWord(w.w); })) : [];
    if (weak.length) html += '<div class="sp-miss">点词听发音:' + weak.slice(0, 8).map(function (w) { return '<button data-sp="word" data-w="' + esc(w) + '">' + esc(w) + '</button>'; }).join('') + '</div>';
    if (best != null) html += '<div class="sp-best">本条最佳 ' + best + ' 分</div>';
    return html;
  }
  Practice.prototype.render = function () {
    var it = this.item, st = this.state, r = this.res, hasMine = !!this.wavUrl;
    var hint = {
      idle: this.best != null ? '点击麦克风开始跟读' : '先听一遍示范,再点击麦克风跟读',
      starting: '正在打开麦克风…',
      rec: '正在录音 <span class="sp-t">0.0</span> 秒 · 读完停顿一下会自动结束,也可以再点一下结束',
      busy: '正在评分…',
      done: '点击麦克风可以再读一次'
    }[st];
    var lock = st === 'rec' || st === 'starting';
    this.el.innerHTML = '<div class="sp-panel">' +
      '<div class="sp-target">' +
        (it.speaker ? '<div class="sp-speaker">' + esc(it.speaker) + ':</div>' : '') +
        '<div class="sp-text ' + it.kind + '">' + targetHtml(it, r) + '</div>' +
        (it.phonetic ? '<div class="sp-ph">' + esc(it.phonetic) + '</div>' : '') +
        (it.cn ? '<div class="sp-cn">' + esc(it.cn) + '</div>' : '') +
      '</div>' +
      '<div class="sp-controls">' +
        '<button class="sp-side" data-sp="demo"' + (lock ? ' disabled' : '') + '>🔊<span>听示范</span></button>' +
        '<button class="sp-mic' + (st === 'rec' ? ' rec' : (st === 'busy' || st === 'starting' ? ' busy' : '')) + '" data-sp="mic" aria-label="录音">' +
          (st === 'rec' ? '<i class="sp-mic-stop"></i>' : '🎤') + '</button>' +
        '<button class="sp-side" data-sp="mine"' + (hasMine && !lock ? '' : ' disabled') + '>▶<span>我的录音</span></button>' +
      '</div>' +
      '<div class="sp-level' + (st === 'rec' ? ' on' : '') + '"><i></i></div>' +
      '<div class="sp-hint">' + (this.msg ? '' : hint) + (lock ? '' : ' · <button class="sp-link" data-sp="slow">慢速示范</button>') + '</div>' +
      ((st === 'rec' || st === 'busy') && this.sr ? '<div class="sp-live">' + esc(this.live || '') + '</div>' : '') +
      (this.msg ? '<div class="sp-warn">' + esc(this.msg) + '</div>' : '') +
      (st === 'done' && r ? resultHtml(r, this.best) : '') +
      levelHtml('data-sp') +
      '<div class="sp-engine">' + engineNote() + '</div>' +
    '</div>';
  };
  function levelHtml(attr) {
    var k = curLevel();
    return '<div class="sp-lvs">评分标准:' + Object.keys(LEVELS).map(function (x) {
      return '<button ' + attr + '="lv" data-v="' + x + '"' + (x === k ? ' class="on"' : '') + '>' + LEVELS[x].t + '</button>';
    }).join('') + '</div>';
  }
  function ttsFallback(text, slow) {
    if (!global.speechSynthesis) return;
    global.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US'; u.rate = slow ? 0.7 : 1;
    global.speechSynthesis.speak(u);
  }

  /* ================= 弹出面板 ================= */
  var sheet = null;
  function open(item, opts) {
    close();
    injectCss();
    opts = opts || {};
    var mask = document.createElement('div');
    mask.className = 'sp-mask';
    mask.innerHTML = '<div class="sp-sheet" role="dialog" aria-label="跟读评分">' +
      '<div class="sp-sheet-head"><span class="sp-tag">' + KIND[item.kind] + '跟读</span><b>跟读评分</b>' +
      '<button class="sp-x" data-x="1" aria-label="关闭">×</button></div><div class="sp-sheet-body"></div></div>';
    document.body.appendChild(mask);
    var p = new Practice(mask.querySelector('.sp-sheet-body'), item, opts);
    mask.addEventListener('click', function (e) {
      if (e.target === mask || (e.target.getAttribute && e.target.getAttribute('data-x'))) close();
    });
    sheet = { mask: mask, p: p, onClose: opts.onClose };
    setTimeout(function () { mask.classList.add('show'); }, 10);
  }
  function close() {
    if (!sheet) return;
    var s = sheet;
    sheet = null;
    s.p.destroy();
    if (s.mask.parentNode) s.mask.parentNode.removeChild(s.mask);
    if (s.onClose) s.onClose();
  }

  /* ================= 单元口语测评 ================= */
  function buildPools(unit) {
    var pools = { word: [], phrase: [], sentence: [] }, seen = {};
    (unit.vocab || []).forEach(function (v) {
      if (!v || !v.word || seen['v' + v.word]) return;
      seen['v' + v.word] = 1;
      var it = itemFromVocab(v);
      pools[it.kind].push(it);
    });
    var sents = (unit.sentences || []).slice();
    if (sents.length < 6 && unit.reading && unit.reading.passages) {
      unit.reading.passages.forEach(function (p) { (p.sentences || []).forEach(function (s) { sents.push(s); }); });
    }
    sents.forEach(function (s) {
      if (!s || !s.en || seen['s' + s.en]) return;
      seen['s' + s.en] = 1;
      var it = itemFromSentence(s), n = tokens(it.text).length;
      if (n >= 2 && n <= 30) pools.sentence.push(it);
    });
    return pools;
  }
  function SpeakQuiz(el, unit, opts) {
    injectCss();
    var self = this, s = readJSON('sq_settings') || {};
    this.el = el; this.unit = unit; this.o = opts || {}; this.pools = buildPools(unit);
    this.set = { types: s.types && s.types.length ? s.types : ['word', 'phrase', 'sentence'], count: s.count != null ? s.count : 10 };
    this.view = 'setup';
    el.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-q]') : null;
      if (b && el.contains(b)) self.act(b.getAttribute('data-q'), b);
    });
    this.render();
  }
  SpeakQuiz.prototype.act = function (a, b) {
    var v = b.getAttribute('data-v'), self = this;
    if (a === 'type') {
      var i = this.set.types.indexOf(v);
      if (i >= 0) { if (this.set.types.length > 1) this.set.types.splice(i, 1); }
      else this.set.types.push(v);
      writeJSON('sq_settings', this.set); this.render();
    } else if (a === 'count') {
      this.set.count = +v; writeJSON('sq_settings', this.set); this.render();
    } else if (a === 'lv') {
      try { localStorage.setItem('sp_level', v); } catch (e) {}
      this.render();
    } else if (a === 'start') {
      this.begin(this.pick(), false);
    } else if (a === 'skip' || a === 'next') {
      if (this.scores[this.i] == null) this.scores[this.i] = 0;
      this.i++;
      if (this.i >= this.items.length) this.finishQuiz();
      this.render();
    } else if (a === 'setup') {
      this.view = 'setup'; this.render();
    } else if (a === 'weak') {
      var weak = this.items.filter(function (it, k) { return (self.scores[k] || 0) < 75; });
      if (weak.length) this.begin(weak, true);
    } else if (a === 'retry') {
      this.begin(this.items.slice(), this.isWeak);
    } else if (a === 'row') {
      var it = this.items[+v];
      if (it) open(it, this.o);
    }
  };
  SpeakQuiz.prototype.pick = function () {
    var P = this.pools, types = ['word', 'phrase', 'sentence'].filter(function (t) { return this.set.types.indexOf(t) >= 0 && P[t].length; }, this);
    var total = 0, out = [];
    types.forEach(function (t) { total += P[t].length; });
    var want = this.set.count && this.set.count < total ? this.set.count : total;
    types.forEach(function (t) {
      var n = want === total ? P[t].length : Math.max(1, Math.round(want * P[t].length / total));
      out = out.concat(shuffle(P[t]).slice(0, n));
    });
    return out.slice(0, want);
  };
  SpeakQuiz.prototype.begin = function (items, isWeak) {
    if (!items.length) return;
    this.items = items; this.scores = []; this.i = 0; this.isWeak = !!isWeak; this.view = 'run';
    this.render();
  };
  SpeakQuiz.prototype.finishQuiz = function () {
    var n = this.items.length, sum = 0, self = this;
    this.items.forEach(function (_, k) { sum += self.scores[k] || 0; });
    var avg = Math.round(sum / n), o = this.o;
    this.avg = avg; this.view = 'result';
    this.prevBest = readJSON('sq_best:' + o.bookId + ':' + o.unitId);
    if (!this.isWeak && (!this.prevBest || avg > this.prevBest.score)) {
      writeJSON('sq_best:' + o.bookId + ':' + o.unitId, { score: avg, n: n, date: new Date().toISOString() });
    }
    try { global.dispatchEvent(new CustomEvent('study', { detail: { t: 'quiz', k: 'speak', b: o.bookId, u: o.unitId, sc: avg, w: this.isWeak } })); } catch (e) {}
  };
  SpeakQuiz.prototype.render = function () {
    var self = this, o = this.o;
    if (this.p) { this.p.destroy(); this.p = null; }
    if (this.view === 'setup') {
      var P = this.pools, total = P.word.length + P.phrase.length + P.sentence.length;
      if (!total) { this.el.innerHTML = '<div class="empty-tip">本单元暂无可跟读的内容。</div>'; return; }
      var best = readJSON('sq_best:' + o.bookId + ':' + o.unitId);
      var chipsT = ['word', 'phrase', 'sentence'].map(function (t) {
        var n = P[t].length;
        return '<button class="sp-chip' + (self.set.types.indexOf(t) >= 0 && n ? ' on' : '') + '" data-q="type" data-v="' + t + '"' + (n ? '' : ' disabled') + '>' + KIND[t] + '<em>' + n + '</em></button>';
      }).join('');
      var chipsC = [[10, '10 条'], [20, '20 条'], [0, '全部']].map(function (c) {
        return '<button class="sp-chip' + (self.set.count === c[0] ? ' on' : '') + '" data-q="count" data-v="' + c[0] + '">' + c[1] + '</button>';
      }).join('');
      var env = envProblem();
      this.el.innerHTML = '<div class="sp-card">' +
        '<div class="sp-h">🎤 口语测评</div>' +
        '<div class="sp-desc">逐条跟读本单元的单词、短语和句子,每条读完自动打分,可以反复读,取最好的一次。最后给出本单元口语总分。</div>' +
        '<div class="sp-label">跟读内容</div><div class="sp-chips">' + chipsT + '</div>' +
        '<div class="sp-label">数量</div><div class="sp-chips">' + chipsC + '</div>' +
        (best ? '<div class="sp-desc" style="margin-top:14px">历史最佳:<b style="color:' + levelOf(best.score).c + '">' + best.score + ' 分</b></div>' : '') +
        (env ? '<div class="sp-warn">' + esc(env) + '</div>' : '') +
        '<button class="sp-primary sp-start" data-q="start">开始测评</button>' + levelHtml('data-q') +
        '<div class="sp-engine">' + engineNote().replace(/<button[^>]*>.*?<\/button>/, '') + '</div>' +
      '</div>';
      return;
    }
    if (this.view === 'run') {
      var it = this.items[this.i], n = this.items.length, done = 0, sum = 0;
      this.scores.forEach(function (s) { if (s != null) { done++; sum += s; } });
      var cur = this.scores[this.i];
      this.el.innerHTML =
        '<div class="sp-q-bar"><i style="width:' + Math.round(this.i / n * 100) + '%"></i></div>' +
        '<div class="sp-q-meta"><span>' + (this.isWeak ? '低分项练习 · ' : '') + '第 ' + (this.i + 1) + ' / ' + n + ' 条 · ' + KIND[it.kind] + '</span><span>' + (done ? '平均 ' + Math.round(sum / done) + ' 分' : '') + '</span></div>' +
        '<div class="sp-q-mount"></div>' +
        '<div class="sp-q-actions"><button class="sp-ghost" data-q="skip">跳过</button>' +
        '<button class="sp-primary" data-q="next"' + (cur == null ? ' disabled' : '') + '>' + (this.i === n - 1 ? '查看结果' : '下一条') + '</button></div>';
      var idx = this.i;
      this.p = new Practice(this.el.querySelector('.sp-q-mount'), it, Object.assign({}, o, {
        onScored: function (sc) {
          self.scores[idx] = Math.max(self.scores[idx] || 0, sc);
          var nb = self.el.querySelector('[data-q="next"]');
          if (nb) nb.disabled = false;
        }
      }));
      return;
    }
    // 结果
    var lv = levelOf(this.avg), cnt = { hi: 0, good: 0, mid: 0, lo: 0 };
    this.items.forEach(function (_, k) { cnt[levelOf(self.scores[k] || 0).k]++; });
    var rows = this.items.map(function (it, k) {
      var s = self.scores[k] || 0, l = levelOf(s);
      return '<button class="sp-row" data-q="row" data-v="' + k + '"><span class="k">' + KIND[it.kind] + '</span><span class="x">' + esc(it.text) + '</span><b style="color:' + l.c + '">' + s + '</b></button>';
    }).join('');
    var weakN = cnt.mid + cnt.lo;
    var pb = this.prevBest;
    this.el.innerHTML = '<div class="sp-card">' +
      '<div class="sp-sum"><div class="big" style="color:' + lv.c + '">' + this.avg + '</div>' +
      '<div class="sub">' + (this.isWeak ? '低分项练习 · ' : '本单元口语得分 · ') + lv.t + ' · 共 ' + this.items.length + ' 条' +
      (!this.isWeak && pb ? (this.avg > pb.score ? ' · 🎉 刷新最佳(原 ' + pb.score + ')' : ' · 历史最佳 ' + pb.score) : '') + '</div>' +
      '<div class="sp-dist"><span class="sp-lv-hi">优秀 ' + cnt.hi + '</span><span class="sp-lv-good">良好 ' + cnt.good + '</span><span class="sp-lv-mid">及格 ' + cnt.mid + '</span><span class="sp-lv-lo">加油 ' + cnt.lo + '</span></div></div>' +
      '<div class="sp-actions">' +
        (weakN ? '<button class="sp-primary" data-q="weak">练习低分项(' + weakN + ')</button>' : '') +
        '<button class="sp-ghost" data-q="retry">再测一次</button><button class="sp-ghost" data-q="setup">重新选择</button></div>' +
      '</div>' +
      '<div class="sp-desc" style="margin:16px 4px 0">点任意一条可以单独再练:</div>' +
      '<div class="sp-list">' + rows + '</div>';
  };

  /* ================= 全局:切换页面 / 切到后台时停止录音 ================= */
  function stopAll() {
    close();
    ACTIVE.slice().forEach(function (p) { p.destroy(); });
  }
  global.addEventListener('hashchange', stopAll);
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) ACTIVE.forEach(function (p) { p.cancelRec(); });
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && sheet) close(); });

  /* ================= 样式 ================= */
  var cssDone = false;
  function injectCss() {
    if (cssDone) return;
    cssDone = true;
    var css = [
      '.flash-mic-btn,.listen-mic,.read-mic{position:relative;display:inline-flex;align-items:center;justify-content:center;border-radius:50%;background:#fff1f2;color:#e11d48;flex-shrink:0}',
      '.flash-mic-btn{width:32px;height:32px;font-size:15px;margin-left:8px}',
      '.listen-mic{width:36px;height:36px;font-size:16px}',
      '.read-mic{width:26px;height:26px;font-size:13px;margin-left:6px;vertical-align:middle}',
      '.flash-mic-btn:active,.listen-mic:active,.read-mic:active{background:#e11d48;color:#fff}',
      '.sp-badge{position:absolute;top:-7px;right:-9px;font-style:normal;font-size:9.5px;font-weight:700;line-height:1;padding:2px 4px;border-radius:999px;color:#fff;background:#9ca3af;box-shadow:0 0 0 1.5px #fff;pointer-events:none}',
      '.sp-badge.hi{background:#16a34a}.sp-badge.good{background:#0ea5e9}.sp-badge.mid{background:#f59e0b}.sp-badge.lo{background:#ef4444}',
      '.sp-mask{position:fixed;inset:0;z-index:100;background:rgba(17,24,39,0);display:flex;align-items:flex-end;justify-content:center;transition:background .2s}',
      '.sp-mask.show{background:rgba(17,24,39,.45)}',
      '.sp-sheet{width:100%;max-width:600px;max-height:92vh;overflow:auto;background:var(--bg,#f5f6fb);border-radius:22px 22px 0 0;padding-bottom:calc(16px + env(safe-area-inset-bottom,0px));transform:translateY(100%);transition:transform .25s ease}',
      '.sp-mask.show .sp-sheet{transform:none}',
      '.sp-sheet-head{position:sticky;top:0;z-index:1;display:flex;align-items:center;gap:8px;padding:14px 16px 12px;background:var(--bg,#f5f6fb)}',
      '.sp-sheet-head b{flex:1;font-size:16px}',
      '.sp-tag{font-size:11px;color:#e11d48;background:#fff1f2;padding:2px 8px;border-radius:999px}',
      '.sp-x{font-size:26px;line-height:1;color:var(--text-muted,#6b7280);width:36px;height:36px;border-radius:50%}',
      '.sp-x:active{background:#e5e7eb}',
      '.sp-sheet-body{padding:0 16px}',
      '.sp-panel{background:#fff;border-radius:18px;padding:20px 16px 16px;box-shadow:0 1px 3px rgba(0,0,0,.06)}',
      '.sp-target{text-align:center}',
      '.sp-speaker{font-size:12px;color:var(--text-muted,#6b7280);margin-bottom:4px}',
      '.sp-text{font-size:20px;font-weight:700;line-height:1.55;word-break:break-word}',
      '.sp-text.word,.sp-text.phrase{font-size:28px}',
      '.sp-w{display:inline-block;padding:0 3px;border-radius:6px}',
      '.sp-w.ok{color:#16a34a}.sp-w.near{color:#d97706;background:#fffbeb}.sp-w.miss{color:#dc2626;background:#fef2f2}',
      '.sp-ph{font-size:14px;color:var(--text-muted,#6b7280);margin-top:4px}',
      '.sp-cn{font-size:13px;color:var(--text-muted,#6b7280);margin-top:6px;line-height:1.5}',
      '.sp-controls{display:flex;align-items:center;justify-content:center;gap:28px;margin:22px 0 6px}',
      '.sp-side{display:flex;flex-direction:column;align-items:center;gap:4px;font-size:20px;color:var(--primary,#4f46e5);width:60px}',
      '.sp-side span{font-size:11px;color:var(--text-muted,#6b7280);white-space:nowrap}',
      '.sp-side[disabled]{opacity:.3;pointer-events:none}',
      '.sp-mic{position:relative;width:78px;height:78px;border-radius:50%;background:linear-gradient(135deg,#fb7185,#e11d48);color:#fff;font-size:32px;box-shadow:0 8px 20px rgba(225,29,72,.35);display:flex;align-items:center;justify-content:center;transition:transform .1s}',
      '.sp-mic:active{transform:scale(.95)}',
      '.sp-mic.rec{background:linear-gradient(135deg,#ef4444,#b91c1c)}',
      '.sp-mic.rec::before,.sp-mic.rec::after{content:"";position:absolute;inset:-8px;border-radius:50%;border:2px solid rgba(239,68,68,.5);animation:spPulse 1.4s ease-out infinite}',
      '.sp-mic.rec::after{animation-delay:.7s}',
      '.sp-mic.busy{opacity:.55}',
      '.sp-mic-stop{width:24px;height:24px;border-radius:6px;background:#fff}',
      '@keyframes spPulse{from{transform:scale(.92);opacity:1}to{transform:scale(1.4);opacity:0}}',
      '.sp-level{height:4px;border-radius:2px;background:#f1f2f6;overflow:hidden;margin:12px auto 0;width:60%;visibility:hidden}',
      '.sp-level.on{visibility:visible}',
      '.sp-level i{display:block;height:100%;width:0;background:linear-gradient(90deg,#fb7185,#e11d48);transition:width .08s}',
      '.sp-hint{text-align:center;font-size:12px;color:var(--text-muted,#6b7280);margin-top:8px;min-height:18px;line-height:1.6}',
      '.sp-link{font-size:12px;color:var(--primary,#4f46e5);text-decoration:underline}',
      '.sp-live{text-align:center;font-size:14px;color:var(--primary,#4f46e5);min-height:20px;margin-top:6px}',
      '.sp-warn{margin-top:12px;font-size:13px;color:#92400e;background:#fffbeb;border:1px solid #fde68a;border-radius:10px;padding:10px 12px;line-height:1.6}',
      '.sp-res{display:flex;align-items:center;gap:16px;margin-top:16px;padding-top:16px;border-top:1px dashed var(--border,#e5e7eb)}',
      '.sp-ring{--p:0;--c:#16a34a;position:relative;width:86px;height:86px;flex-shrink:0;border-radius:50%;background:conic-gradient(var(--c) calc(var(--p) * 3.6deg),#eef0f5 0);display:flex;align-items:center;justify-content:center}',
      '.sp-ring::before{content:"";position:absolute;inset:7px;border-radius:50%;background:#fff}',
      '.sp-ring div{position:relative;text-align:center;line-height:1.15}',
      '.sp-ring b{display:block;font-size:27px;color:var(--c)}',
      '.sp-ring span{font-size:11px;color:var(--text-muted,#6b7280)}',
      '.sp-bars{flex:1;min-width:0;display:flex;flex-direction:column;gap:9px}',
      '.sp-bar{display:flex;align-items:center;gap:8px;font-size:12px;color:var(--text-muted,#6b7280)}',
      '.sp-bar label{width:50px;flex-shrink:0}',
      '.sp-bar .t{flex:1;height:6px;border-radius:3px;background:#eef0f5;overflow:hidden}',
      '.sp-bar .t i{display:block;height:100%;border-radius:3px}',
      '.sp-bar b{width:26px;text-align:right;color:var(--text,#1f2330)}',
      '.sp-heard{margin-top:12px;font-size:13px;color:var(--text-muted,#6b7280);background:#f8fafc;border-radius:10px;padding:8px 10px;line-height:1.5}',
      '.sp-heard b{color:var(--text,#1f2330);font-weight:600}',
      '.sp-tipline{margin-top:10px;font-size:13px;line-height:1.6}',
      '.sp-miss{margin-top:8px;display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:12px;color:var(--text-muted,#6b7280)}',
      '.sp-miss button{font-size:13px;color:#dc2626;background:#fef2f2;border-radius:999px;padding:4px 10px}',
      '.sp-best{margin-top:8px;font-size:12px;color:var(--text-muted,#6b7280);text-align:right}',
      '.sp-lvs{margin-top:12px;display:flex;align-items:center;flex-wrap:wrap;gap:6px;font-size:12px;color:#9499a6}',
      '.sp-lvs button{font-size:12px;padding:3px 11px;border-radius:999px;background:#f1f2f6;color:var(--text-muted,#6b7280)}',
      '.sp-lvs button.on{background:var(--primary-light,#eef2ff);color:var(--primary,#4f46e5);font-weight:600}',
      '.sp-engine{margin-top:12px;font-size:11.5px;color:#9499a6;line-height:1.6}',
      '.sp-engine button{color:var(--primary,#4f46e5);font-size:11.5px;text-decoration:underline;margin-left:4px}',
      '.sp-card{background:#fff;border-radius:18px;padding:18px 16px;box-shadow:0 1px 3px rgba(0,0,0,.06)}',
      '.sp-h{font-size:17px;font-weight:700}',
      '.sp-desc{font-size:13px;color:var(--text-muted,#6b7280);margin-top:6px;line-height:1.6}',
      '.sp-label{font-size:13px;font-weight:600;margin:16px 0 8px}',
      '.sp-chips{display:flex;flex-wrap:wrap;gap:8px}',
      '.sp-chip{font-size:13px;padding:7px 14px;border-radius:999px;background:#f1f2f6;color:var(--text-muted,#6b7280);border:1.5px solid transparent}',
      '.sp-chip.on{background:var(--primary-light,#eef2ff);color:var(--primary,#4f46e5);border-color:var(--primary,#4f46e5);font-weight:600}',
      '.sp-chip[disabled]{opacity:.4;pointer-events:none}',
      '.sp-chip em{font-style:normal;font-size:11px;opacity:.75;margin-left:4px}',
      '.sp-primary{background:var(--primary,#4f46e5);color:#fff;padding:12px 22px;border-radius:12px;font-size:14px;font-weight:600}',
      '.sp-primary[disabled]{background:#c7c9d9}',
      '.sp-ghost{padding:12px 18px;border-radius:12px;font-size:14px;font-weight:600;color:var(--primary,#4f46e5);border:1.5px solid var(--primary-light,#eef2ff);background:#fff}',
      '.sp-start{width:100%;margin-top:20px}',
      '.sp-q-bar{height:6px;border-radius:999px;background:var(--border,#e5e7eb);overflow:hidden}',
      '.sp-q-bar i{display:block;height:100%;background:var(--primary,#4f46e5);transition:width .25s}',
      '.sp-q-meta{display:flex;justify-content:space-between;font-size:12px;color:var(--text-muted,#6b7280);margin:6px 0 12px}',
      '.sp-q-actions{display:flex;gap:10px;margin-top:14px}',
      '.sp-q-actions .sp-primary{flex:1}',
      '.sp-sum{text-align:center;padding:6px 0 4px}',
      '.sp-sum .big{font-size:54px;font-weight:800;line-height:1.1}',
      '.sp-sum .sub{font-size:13px;color:var(--text-muted,#6b7280);margin-top:4px}',
      '.sp-dist{display:flex;justify-content:center;flex-wrap:wrap;gap:6px;margin-top:12px}',
      '.sp-dist span{font-size:12px;padding:3px 10px;border-radius:999px}',
      '.sp-lv-hi{background:#dcfce7;color:#15803d}.sp-lv-good{background:#e0f2fe;color:#0369a1}.sp-lv-mid{background:#fef3c7;color:#b45309}.sp-lv-lo{background:#fee2e2;color:#b91c1c}',
      '.sp-actions{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:18px}',
      '.sp-list{margin-top:8px;display:flex;flex-direction:column;gap:8px}',
      '.sp-row{display:flex;align-items:center;gap:10px;width:100%;background:#fff;border-radius:12px;padding:11px 12px;box-shadow:0 1px 3px rgba(0,0,0,.05);text-align:left}',
      '.sp-row .k{font-size:10.5px;color:var(--text-muted,#6b7280);background:#f1f2f6;padding:1px 6px;border-radius:6px;flex-shrink:0}',
      '.sp-row .x{flex:1;min-width:0;font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
      '.sp-row b{font-size:15px;flex-shrink:0}'
    ].join('\n');
    var st = document.createElement('style');
    st.id = 'speak-css';
    st.textContent = css;
    (document.head || document.documentElement).appendChild(st);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', injectCss);
  else injectCss();

  global.Speak = {
    open: open,
    close: close,
    mountQuiz: function (el, unit, opts) { return new SpeakQuiz(el, unit, opts); },
    itemFromVocab: itemFromVocab,
    itemFromSentence: itemFromSentence,
    itemBest: itemBest,
    levelClass: function (s) { return levelOf(s).k; },
    stopAll: stopAll,
    // 以下供调试 / 测试
    _tokens: tokens, _textScore: textScore, _features: features, _dtw: dtwDist, _acScore: acScore,
    _wordVariants: wordVariants, _splitSpeaker: splitSpeaker, _computeScore: computeScore
  };
})(window);
