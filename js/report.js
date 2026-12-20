/*!
 * report.js —— 每次测评完成后,把测评时间 / 内容 / 得分自动发到指定邮箱(通过 EmailJS)
 *
 * 配置:把下面三个值换成你自己在 emailjs.com 申请到的(都不是密码,是公开 ID,可以放在前端代码里):
 *   SERVICE_ID  —— Email Services 里连接你邮箱后得到的 ID,形如 "service_xxxxxxx"
 *   TEMPLATE_ID —— Email Templates 里新建模板后得到的 ID,形如 "template_xxxxxxx"
 *   PUBLIC_KEY  —— Account → General 页面的 Public Key
 * 三个值任意一个留空(EMAILJS_CONFIGURED = false)时,本文件什么也不做,不影响其他功能。
 *
 * 覆盖范围:综合测评 / 单词测评 / 语法测评 / 口语测评,四种测评完成时都会发送
 * (这四个模块完成时都会触发同一个 window 的 'study' 事件,detail.t === 'quiz')。
 * 「错题专练」模式完成时也会发送,标题里会注明。
 */
(function (global) {
  'use strict';

  var SERVICE_ID = 'service_wabcvui';
  var TEMPLATE_ID = 'template_ox9tkg8';
  var PUBLIC_KEY = 'OqAYwbNYTgpEOgcY_UBzL';
  var TO_EMAIL = '1095221248@qq.com';

  var EMAILJS_CONFIGURED = !!(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY);
  if (!EMAILJS_CONFIGURED) return;

  var KIND_LABEL = { quiz: '综合测评', word: '单词测评', grammar: '语法测评', speak: '口语测评' };
  var inited = false;
  function ensureInit() {
    if (inited) return true;
    if (!global.emailjs) return false;
    try { global.emailjs.init({ publicKey: PUBLIC_KEY }); } catch (e) { try { global.emailjs.init(PUBLIC_KEY); } catch (e2) { return false; } }
    inited = true;
    return true;
  }

  function findUnitTitle(bookId, unitId) {
    var meta = (global.BOOKS_META || []).find(function (b) { return b.id === bookId; });
    if (!meta) return { grade: bookId, title: '单元 ' + unitId };
    var u = meta.units.find(function (x) { return String(x.id) === String(unitId); });
    return { grade: meta.grade, title: u ? u.title : ('单元 ' + unitId) };
  }
  function fmtTime(d) {
    function p(n) { return n < 10 ? '0' + n : '' + n; }
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
  }

  var queue = [], sending = false;
  function pump() {
    if (sending || !queue.length) return;
    if (!ensureInit()) { setTimeout(pump, 500); return; }
    sending = true;
    var params = queue.shift();
    global.emailjs.send(SERVICE_ID, TEMPLATE_ID, params).then(function () {
      sending = false; pump();
    }, function (err) {
      sending = false;
      try { console.warn('[report.js] 测评报告邮件发送失败,已丢弃这一条:', err); } catch (e) {}
      pump();
    });
  }

  function onStudy(e) {
    var d = e.detail;
    if (!d || d.t !== 'quiz') return;
    var u = findUnitTitle(d.b, d.u);
    var kind = KIND_LABEL[d.k] || d.k;
    var content = u.grade + ' · ' + u.title + ' · ' + kind + (d.w ? '(错题专练)' : '');
    queue.push({
      to_email: TO_EMAIL,
      time: fmtTime(new Date()),
      content: content,
      score: d.sc + ' 分'
    });
    pump();
  }
  global.addEventListener('study', onStudy);
})(window);
