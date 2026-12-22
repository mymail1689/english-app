#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
用百度语音(默认)或微软 Azure 语音,把某一册的单词、句子一次性生成 mp3。

用法(在 english-app 的上一层目录双击 .bat 即可,或手动运行):
    py english-app/tools/gen_audio.py g8a      生成八年级上册(可重复运行,已生成的自动跳过)
    py english-app/tools/gen_audio.py sample   用几种音色各生成一段试听

配置文件:english-app 外层目录的 tts.ini(不在网站目录里,不会被上传)
    provider=baidu
    api_key=百度应用的 API Key
    secret_key=百度应用的 Secret Key
    per=0            # 发音人编号
(也兼容 provider=azure,填 key / region / voice)

输出:
    english-app/audio/<册>/w/*.mp3       单词
    english-app/audio/<册>/s/*.mp3       句子
    english-app/audio/<册>/manifest.js   文本 → 文件 的对照表(网页按它找音频)
只用 Python 标准库,不需要 pip 安装任何东西。
"""
import sys, os, re, json, time, hashlib, html, uuid, urllib.request, urllib.error, urllib.parse

HERE = os.path.dirname(os.path.abspath(__file__))
APP = os.path.dirname(HERE)                       # english-app
ROOT = os.path.dirname(APP)                       # english-app 的上一层
CFG_PATH = os.path.join(ROOT, 'tts.ini')
ROLES_PATH = os.path.join(ROOT, 'tts_roles.ini')     # 对话角色 → 男/女 音色
TOKEN_PATH = os.path.join(ROOT, 'baidu_token.json')   # access_token 缓存(30 天有效,过期自动重新获取)

WORD_RATE = '-10%'        # 单词稍慢一点,听得更清楚
SENTENCE_RATE = '0%'      # 句子正常语速(网页里的"慢速"按钮会再放慢播放)
FORMAT = 'audio-24khz-48kbitrate-mono-mp3'
SAMPLE_VOICES = ['en-US-JennyNeural', 'en-US-AvaNeural', 'en-US-AndrewNeural',
                 'en-US-GuyNeural', 'en-GB-SoniaNeural', 'en-GB-RyanNeural']


def die(msg):
    print('\n[错误] ' + msg)
    input('\n按回车键退出...')
    sys.exit(1)


def load_cfg():
    if not os.path.exists(CFG_PATH):
        die('找不到配置文件:' + CFG_PATH)
    cfg = {}
    for line in open(CFG_PATH, encoding='utf-8-sig'):
        line = line.split('#', 1)[0].strip() if not line.lstrip().startswith('#') else ''
        if not line or '=' not in line:
            continue
        k, v = line.split('=', 1)
        cfg[k.strip().lower()] = v.strip()
    cfg['provider'] = cfg.get('provider', 'baidu').lower()
    bad = lambda k: not cfg.get(k) or '在这里' in cfg[k]
    if cfg['provider'] == 'baidu':
        if bad('api_key') or bad('secret_key'):
            die('请先在 tts.ini 里填写 api_key 和 secret_key(百度智能云控制台 → 语音技术 → 应用列表 里复制)')
        cfg.setdefault('per', '0')
        cfg['voice'] = 'baidu-per' + cfg['per']
        cfg['dialogue'] = cfg.get('dialogue', '1').strip() not in ('0', 'no', 'false', 'off')
        cfg.setdefault('female_per', cfg['per'])
        cfg.setdefault('male_per', '4106')
    else:
        if bad('key') or bad('region'):
            die('请先在 tts.ini 里填写 key 和 region')
        cfg.setdefault('voice', 'en-US-JennyNeural')
    return cfg


# ---------- 百度语音 ----------
BAIDU_WORD_SPD = '4'      # 语速 0-15,默认 5;单词稍慢
BAIDU_SENT_SPD = '5'
BAIDU_SAMPLE = [('0', '度小美(基础·女)'), ('1', '度小宇(基础·男)'), ('3', '度逍遥(基础·男)'), ('4', '度丫丫(基础·童声)'),
                ('5003', '度逍遥(精品·男)'), ('5118', '度小鹿(精品·女)'), ('106', '度博文(精品·男)'), ('111', '度小萌(精品·女)'),
                ('4100', '度小雯(臻品·女)'), ('4106', '度博文(臻品·男)')]
_baidu_token = None

def baidu_token(cfg, refresh=False):
    global _baidu_token
    if _baidu_token and not refresh:
        return _baidu_token
    if not refresh and os.path.exists(TOKEN_PATH):
        try:
            t = json.load(open(TOKEN_PATH, encoding='utf-8'))
            if t.get('ak') == cfg['api_key'] and t.get('expires', 0) > time.time() + 3600:
                _baidu_token = t['token']; return _baidu_token
        except Exception:
            pass
    q = urllib.parse.urlencode({'grant_type': 'client_credentials',
                                'client_id': cfg['api_key'], 'client_secret': cfg['secret_key']})
    req = urllib.request.Request('https://aip.baidubce.com/oauth/2.0/token?' + q, data=b'', method='POST',
                                 headers={'Content-Type': 'application/json', 'Accept': 'application/json'})
    try:
        with urllib.request.urlopen(req, timeout=20) as r:
            d = json.loads(r.read().decode('utf-8'))
    except urllib.error.HTTPError as e:
        try: d = json.loads(e.read().decode('utf-8'))
        except Exception: d = {'error': 'HTTP %d' % e.code}
    except urllib.error.URLError as e:
        die('连不上百度服务器:%s\n请检查网络后重试。' % e)
    if 'access_token' not in d:
        die('获取 access_token 失败:%s\n请检查 tts.ini 里的 api_key / secret_key 是否复制完整。' %
            (d.get('error_description') or d.get('error') or d))
    _baidu_token = d['access_token']
    json.dump({'ak': cfg['api_key'], 'token': _baidu_token, 'expires': time.time() + int(d.get('expires_in', 2592000))},
              open(TOKEN_PATH, 'w', encoding='utf-8'))
    return _baidu_token

class VoiceError(Exception):
    pass

def baidu_synth(cfg, text, per, spd):
    wait, refreshed = 3, False
    for attempt in range(8):
        body = urllib.parse.urlencode({
            'tex': urllib.parse.quote_plus(text),      # 官方建议 tex 做 2 次 urlencode
            'tok': baidu_token(cfg), 'cuid': 'english-app-' + uuid.UUID(int=uuid.getnode()).hex[-12:],
            'ctp': '1', 'lan': 'zh', 'spd': spd, 'pit': '5', 'vol': '5', 'per': per, 'aue': '3',
        }).encode('utf-8')
        req = urllib.request.Request('https://tsn.baidu.com/text2audio', data=body, method='POST',
                                     headers={'Content-Type': 'application/x-www-form-urlencoded'})
        try:
            with urllib.request.urlopen(req, timeout=40) as r:
                ctype = r.headers.get('Content-Type', '')
                data = r.read()
        except (urllib.error.URLError, TimeoutError) as e:
            print('    网络问题(%s),%d 秒后重试...' % (str(e)[:60], wait))
            time.sleep(wait); wait = min(wait * 2, 60); continue
        if ctype.startswith('audio') and len(data) > 300:
            return data
        try:
            err = json.loads(data.decode('utf-8', 'replace'))
        except Exception:
            err = {'err_no': -1, 'err_msg': data[:100]}
        no, msg = err.get('err_no'), err.get('err_msg', '')
        if no in (502, 110, 111) and not refreshed:          # token 失效/过期:重新获取一次
            baidu_token(cfg, refresh=True); refreshed = True; continue
        if no in (4, 18, 503, 3301, 3303, -1):                # 限流 / 服务端繁忙:等待后重试
            print('    百度返回 %s(%s),%d 秒后重试...' % (no, msg, wait))
            time.sleep(wait); wait = min(wait * 2, 60); continue
        if no in (17, 19):
            die('今天或总调用次数已用完(%s %s)。请到百度控制台领取/购买资源包,或明天再运行(已生成的不会重复生成)。' % (no, msg))
        if no in (6, 3302, 502):
            raise VoiceError('没有该音色的权限或鉴权失败(%s %s)。如果是精品/臻品音色,需要先在控制台领取对应资源包。' % (no, msg))
        raise VoiceError('合成失败(%s %s):%s' % (no, msg, text[:40]))
    die('多次重试仍失败,请检查网络后重新运行(已生成的不会重复生成)。')


def endpoint(cfg):
    if cfg.get('endpoint'):
        return cfg['endpoint']
    r = cfg['region'].lower()
    host = 'tts.speech.azure.cn' if r.startswith('china') else 'tts.speech.microsoft.com'
    return 'https://%s.%s/cognitiveservices/v1' % (r, host)


def azure_synth(cfg, text, voice, rate):
    ssml = ("<speak version='1.0' xml:lang='en-US'><voice name='%s'>"
            "<prosody rate='%s'>%s</prosody></voice></speak>") % (voice, rate, html.escape(text, quote=False))
    req = urllib.request.Request(endpoint(cfg), data=ssml.encode('utf-8'), method='POST', headers={
        'Ocp-Apim-Subscription-Key': cfg['key'],
        'Content-Type': 'application/ssml+xml',
        'X-Microsoft-OutputFormat': FORMAT,
        'User-Agent': 'english-app-audio-gen',
    })
    wait = 3
    for attempt in range(8):
        try:
            with urllib.request.urlopen(req, timeout=40) as r:
                data = r.read()
            if len(data) < 300:
                raise RuntimeError('返回的音频太短')
            return data
        except urllib.error.HTTPError as e:
            if e.code in (401, 403):
                die('密钥或区域不对(HTTP %d)。请检查 azure_tts.ini 里的 key 和 region 是否与 Azure 门户里一致。' % e.code)
            if e.code == 400:
                die('请求被拒绝(HTTP 400),可能是音色名称写错了:%s' % voice)
            if e.code in (429, 500, 502, 503, 504):
                ra = e.headers.get('Retry-After')
                w = int(ra) if ra and ra.isdigit() else wait
                print('    服务器繁忙(HTTP %d),%d 秒后重试...' % (e.code, w))
                time.sleep(w); wait = min(wait * 2, 60)
                continue
            raise
        except (urllib.error.URLError, TimeoutError, RuntimeError) as e:
            print('    网络问题(%s),%d 秒后重试...' % (str(e)[:60], wait))
            time.sleep(wait); wait = min(wait * 2, 60)
    die('多次重试仍失败,请检查网络后重新运行(已生成的不会重复生成)。')


def synth(cfg, text, kind, per=None):
    if cfg['provider'] == 'baidu':
        try:
            return baidu_synth(cfg, text, per or cfg['per'], BAIDU_WORD_SPD if kind == 'w' else BAIDU_SENT_SPD)
        except VoiceError as e:
            die(str(e))
    voice = cfg.get('word_voice' if kind == 'w' else 'sentence_voice', cfg['voice'])
    return azure_synth(cfg, text, voice, WORD_RATE if kind == 'w' else SENTENCE_RATE)


# ---------- 从数据文件提取文本 ----------
STR = r'"((?:[^"\\]|\\.)*)"'

def js_unescape(s):
    try:
        return json.loads('"' + s + '"')
    except Exception:
        return s.replace('\\"', '"').replace("\\'", "'").replace('\\\\', '\\')

def norm(s):
    return ' '.join(str(s).split())

def spoken_word(w):
    """和网页 word-quiz.js 的 spokenText 一致:sb./sth. 读出来,括号去掉,斜杠读 or"""
    t = re.sub(r'\bsb\b\.?', 'somebody', w, flags=re.I)
    t = re.sub(r'\bsth\b\.?', 'something', t, flags=re.I)
    t = t.replace('(', '').replace(')', '').replace('/', ' or ')
    return norm(t)

def extract(book):
    path = os.path.join(APP, 'data', book + '.js')
    if not os.path.exists(path):
        die('找不到数据文件 ' + path)
    s = open(path, encoding='utf-8').read()
    words = []
    for m in re.findall(r'\bword:\s*' + STR, s):
        t = norm(js_unescape(m))
        if t and t not in words:
            words.append(t)
    sents = []
    for key in ('en', 'example', 'audioText'):
        for m in re.findall(r'\b' + key + r':\s*' + STR, s):
            t = norm(js_unescape(m))
            if t and t not in sents and t not in words:
                sents.append(t)
    # 写作范文(unit.writing.groupA[].text):满分范文正文,整篇当一条朗读。
    # 只匹配紧跟在 title 后面的 text 字段,避开 notes[].text(那是中文解析,不读)。
    for m in re.findall(r'title:\s*' + STR + r',\s*\n\s*text:\s*' + STR, s):
        t = norm(js_unescape(m[1]))
        if t and t not in sents and t not in words:
            sents.append(t)
    return words, sents

def fname(kind, text):
    return kind + '/' + hashlib.sha1(text.encode('utf-8')).hexdigest()[:12] + '.mp3'

SPEAKER = re.compile(r"^[A-Z][A-Za-z'\-]*(?:\s+[A-Za-z'\-]+){0,2}(?:\s*(?:&amp;|&)\s*[A-Z][A-Za-z'\-]*(?:\s+[A-Za-z'\-]+){0,2})?\s*:\s+")

# 冒号前不是说话人的情况(这些要照原样读出)
NOT_SPEAKER = {'Remember', 'Ingredients', 'She started thinking', 'He wondered', 'By', 'To', 'From', 'Subject'}

def spoken_sentence(t):
    """对话句去掉开头的说话人,例如 "Adam: Hi, Peter." 只读 "Hi, Peter." """
    m = SPEAKER.match(t)
    if not m or m.group(0).split(':')[0].strip() in NOT_SPEAKER:
        return t
    s = t[m.end():]
    return s if len(s) >= 2 else t


# ---------- 对话角色分配 ----------
def load_roles():
    roles = {}
    if os.path.exists(ROLES_PATH):
        for line in open(ROLES_PATH, encoding='utf-8-sig'):
            line = line.split('#', 1)[0].strip()
            if '=' in line:
                k, v = line.split('=', 1)
                roles[k.strip()] = v.strip()
    return roles

def speaker_of(t):
    m = SPEAKER.match(t)
    if not m:
        return None
    lab = m.group(0).split(':')[0].strip()
    return None if lab in NOT_SPEAKER else lab

def assign_voices(cfg, sents):
    """返回 {句子: per}。旁白/无角色用默认音色;女=female_per,男=male_per;
    "自动"或没登记的角色:取与相邻说话人相反的音色,并在本册内保持一致。"""
    base = cfg['per']
    if cfg['provider'] != 'baidu' or not cfg.get('dialogue'):
        return {t: base for t in sents}, {}
    F, M = cfg['female_per'], cfg['male_per']
    roles = load_roles()
    fixed = {}
    def known(lab):
        parts = [x.strip() for x in re.split(r'&amp;|&|\band\b|,', lab) if x.strip()]
        if len(parts) > 1:                      # 齐声:成员同性别就用该音色,否则默认
            vs = {known(x) for x in parts}
            return vs.pop() if len(vs) == 1 and None not in vs else base
        r = roles.get(lab, '自动')
        if r == '女': return F
        if r == '男': return M
        if r in ('旁白', '默认'): return base
        return fixed.get(lab)
    labs = [speaker_of(t) for t in sents]
    out, used = {}, {}
    for i, t in enumerate(sents):
        lab = labs[i]
        if not lab:
            out[t] = base; continue
        per = known(lab)
        if per is None:
            near = None
            for j in list(range(i - 1, max(-1, i - 4), -1)) + list(range(i + 1, min(len(sents), i + 4))):
                if labs[j] and labs[j] != lab:
                    near = out.get(sents[j]) if j < i else known(labs[j])
                    if near: break
            per = F if near == M else M
            fixed[lab] = per
        out[t] = per
        used[lab] = per
    return out, used


def generate(book):
    cfg = load_cfg()
    words, sents = extract(book)
    out = os.path.join(APP, 'audio', book)
    os.makedirs(os.path.join(out, 'w'), exist_ok=True)
    os.makedirs(os.path.join(out, 's'), exist_ok=True)
    voice_of, used = assign_voices(cfg, sents)
    items = [('w', t, spoken_word(t), cfg['per']) for t in words] + [('s', t, spoken_sentence(t), voice_of[t]) for t in sents]
    vpath = os.path.join(out, 'voices.json')          # 每个文件用的音色(本地记录,换音色时只重做变化的部分)
    rec = json.load(open(vpath, encoding='utf-8')) if os.path.exists(vpath) else {}
    def have(it):
        f = fname(it[0], it[1])
        return os.path.exists(os.path.join(out, f)) and str(rec.get(f, cfg['per'])) == str(it[3])
    todo = [it for it in items if not have(it)]
    chars = sum(len(it[2]) for it in todo)
    calls = sum((len(it[2].encode('gbk', 'replace')) - 1) // 120 + 1 for it in todo)   # 百度按每 120 GBK 字节计 1 次
    print('册别:%s   服务:%s   音色:%s' % (book, cfg['provider'], cfg['voice']))
    print('单词 %d 个,句子 %d 个;本次需要生成 %d 条,约 %d 字符' % (len(words), len(sents), len(todo), chars))
    if cfg['provider'] == 'baidu':
        print('按百度计费规则约消耗 %d 次调用' % calls)
        if used:
            name = {cfg['female_per']: '女声', cfg['male_per']: '男声', cfg['per']: '默认'}
            print('对话角色音色:' + ', '.join('%s=%s' % (k, name.get(v, v)) for k, v in sorted(used.items())))
    if not todo:
        print('全部已生成过,只更新对照表。')
    t0 = time.time()
    for i, (kind, key, text, per) in enumerate(todo, 1):
        data = synth(cfg, text, kind, per)
        fp = os.path.join(out, fname(kind, key))
        with open(fp + '.part', 'wb') as f:
            f.write(data)
        os.replace(fp + '.part', fp)
        rec[fname(kind, key)] = per
        if i % 20 == 0 or i == len(todo):
            json.dump(rec, open(vpath, 'w', encoding='utf-8'))
        label = '单词' if kind == 'w' else '句子'
        print('[%d/%d] %s  %s' % (i, len(todo), label, key[:60]))
        time.sleep(float(cfg.get('delay', '0.35')))   # 免费额度有 QPS 限制,稍微放慢
    # 对照表:只收录确实存在的文件
    manifest = {}
    for kind, key, *_ in items:  # noqa
        f = fname(kind, key)
        if os.path.exists(os.path.join(out, f)):
            manifest[key] = f
    with open(os.path.join(out, 'manifest.js'), 'w', encoding='utf-8') as f:
        f.write('// 由 tools/gen_audio.py 自动生成,请勿手改。音色:%s\n' % cfg['voice'])
        f.write("window.__registerAudio('%s', %s);\n" % (book, json.dumps(manifest, ensure_ascii=False, indent=0)))
    size = sum(os.path.getsize(os.path.join(out, v)) for v in manifest.values())
    print('\n完成!共 %d 条音频,%.1f MB,用时 %d 秒。' % (len(manifest), size / 1048576, time.time() - t0))
    print('输出目录:' + out)
    print('现在可以回到 AI 对话里说"音频生成好了"。')


def sample():
    cfg = load_cfg()
    out = os.path.join(ROOT, 'voice_samples')
    os.makedirs(out, exist_ok=True)
    text = "Happy Holiday. Did you go anywhere interesting last summer? Yes, I went to Yunnan with my family."
    word = "anywhere"
    if cfg['provider'] == 'baidu':
        ok = 0
        for per, name in BAIDU_SAMPLE:
            try:
                open(os.path.join(out, 'per%s_%s_句子.mp3' % (per, name)), 'wb').write(baidu_synth(cfg, text, per, BAIDU_SENT_SPD))
                open(os.path.join(out, 'per%s_%s_单词.mp3' % (per, name)), 'wb').write(baidu_synth(cfg, word, per, BAIDU_WORD_SPD))
                print('已生成试听:per=%s  %s' % (per, name)); ok += 1
            except VoiceError as e:
                print('跳过 per=%s %s:%s' % (per, name, e))
            time.sleep(0.5)
        if not ok:
            die('所有音色都失败了,请检查密钥和是否已开通“短文本在线合成”。')
        print('\n试听文件在:' + out)
        print('挑一个喜欢的,把编号填到 tts.ini 的 per= 后面即可(例如 per=5118)。')
    else:
        for v in SAMPLE_VOICES:
            open(os.path.join(out, v + '.mp3'), 'wb').write(azure_synth(cfg, text, v, '0%'))
            print('已生成试听:' + v)
        print('\n试听文件在:' + out)
    if hasattr(os, 'startfile'):
        os.startfile(out)


if __name__ == '__main__':
    arg = sys.argv[1] if len(sys.argv) > 1 else 'g8a'
    try:
        sample() if arg == 'sample' else generate(arg)
    except KeyboardInterrupt:
        print('\n已中断。重新运行会从中断处继续。')
    input('\n按回车键退出...')
