# 初中英语(人教版)同步学习 - 网页版

纯静态网页(HTML + CSS + 原生 JS),**无需任何构建步骤**,可以直接部署到
GitHub Pages 或 Cloudflare Pages。已做手机端适配,支持单词真人发音、
整句听力朗读、以及带自动判分和错题回顾的单元测评。

## 目录结构(多册书 · 按需加载版)

```
english-app/
├── index.html         页面结构 + 全部样式(<style> 内联)
├── manifest.json       PWA 配置(可"添加到主屏幕")
├── icon.svg             应用图标
├── js/
│   └── app.js            全部页面逻辑 + BOOKS_META(各册的书名/单元目录,体积很小)
└── data/
    ├── g7a.js             七年级上册完整数据(词汇/课文/语法/测评)
    ├── g7b.js             七年级下册完整数据
    ├── g8a.js             八年级上册完整数据
    ├── g8b.js             八年级下册完整数据
    └── g9.js              九年级上册完整数据
```

### 按需加载是怎么工作的

- `index.html` 只加载 `js/app.js`,其中包含 `BOOKS_META`——每册书的书名、
  单元标题列表这些很小的目录信息,首屏加载非常轻量。
- 首页展示的书本切换标签和单元列表,只需要 `BOOKS_META`,**不会**触发任何
  整册数据的下载。
- 只有当用户点击进入某个单元(词汇/课文/语法/听力/测评任意一个模块)时,
  才会动态加载该单元所属册的完整数据文件(如 `data/g7a.js`),并在内存里
  缓存。同一册内切换单元、切换模块,不会重复加载;切到别的册才会加载那一册
  对应的文件。
- 这个机制通过动态插入 `<script src="data/xxx.js">` 实现,每个数据文件
  内部调用 `window.__registerBook(bookId, units)` 把数据注册进缓存,逻辑
  都在 `js/app.js` 里,不需要任何构建工具或模块打包器。

> 早期版本曾把所有内容放进一个 40KB~1.4MB 的单文件,册数越多文件越大,
> 每次打开都要整体加载。现在拆分成"目录(小)+ 按册懒加载(大)"的结构后,
> 首屏只需要几十 KB,点开具体某册才按需加载那一册的数据,扩展更多册也不会
> 拖慢首屏加载。

## 功能说明

- **首页**:年级/学期切换标签 + 单元列表,点击单元进入学习。
- **词汇卡片**:单词 + 词性 + 音标 + 释义 + 例句;点击喇叭按钮播放**真人发音**
  (调用免费词典接口 [dictionaryapi.dev](https://dictionaryapi.dev/),
  查不到真人录音的词/短语会自动切换为浏览器语音合成朗读)。支持"标记已掌握"
  并本地记忆学习进度(按"册+单元"分别记录)。
- **课文**:多篇课文逐句中英对照,点击任意英文句子即可朗读,可一键隐藏/
  显示中文译文。
- **语法讲解**:围绕本单元课文提炼的语法点与高频短语讲解。
- **听力跟读**:课文重点句子逐句朗读(浏览器语音合成,支持正常速/慢速),
  可一键隐藏/显示中文译文,适合听写练习。
- **单元测评**:选择题 / 填空题 / 听力理解题混合,答题即时判分、显示讲解,
  完成后给出总分、正确率、错题回顾,并在本机保存历史最佳成绩(按"册+单元"
  分别记录)。

> 真人发音目前覆盖"单词级别"(词典接口提供的是真人录制的发音,非合成音);
> 整句/课文朗读使用的是浏览器自带的语音合成引擎(机器合成音),
> 因为目前没有可免费商用的整句真人朗读音频源。

## 当前内容范围

| 册别 | 单元 | 状态 |
|---|---|---|
| 七年级上册 | Starter Unit 1-3 + Unit 1-7(共10个) | ✅ 完整 |
| 七年级下册 | Unit 1-8 | ✅ 完整 |
| 八年级上册 | Unit 1-8 | ✅ 完整 |
| 八年级下册 | Unit 1-8 | ✅ 完整 |
| 九年级上册 | Unit 1-8 | ✅ 完整 |

每个单元均包含:词汇(带真人发音词典接口 + IPA 音标)、课文(逐句中英对照
朗读)、语法讲解(围绕本单元语法点与高频短语)、单元测评(8题,含原文定位
解析)。

> 教材原文内容受版权保护,词汇/例句/语法讲解/课文译文均整理自公开的课文
> 批注资料,仅供学习框架演示与个人学习使用。

### 如何扩充更多册(如九年级下册)

按同样的结构新增一个数据文件 `data/g9b.js`:

```js
(function(){
  var UNITS = [
    {
      id: 1,
      title: "Unit 1 ...",
      status: "ready",
      vocab: [ { word: "...", pos: "...", phonetic: "/.../", meaning: "...", example: "...", exampleCn: "..." }, ... ],
      sentences: [ { en: "...", cn: "..." }, ... ],
      grammar: { title: "...", html: `<div class="grammar-card">...</div>` },
      reading: { title: "...", passages: [ { heading: "...", sentences: [ { en: "...", cn: "..." }, ... ] }, ... ] },
      quiz: [
        { type: "choice", question: "...", options: ["...","...","...","..."], answer: 0, explain: "..." },
        ...
      ]
    },
    ...
  ];
  window.__registerBook('g9b', UNITS);
})();
```

然后在 `js/app.js` 顶部的 `BOOKS_META` 数组里新增一项:

```js
{
  id: "g9b",
  grade: "九年级下册",
  desc: "人教版（新课标版）同步学习 · 词汇 · 课文 · 语法 · 测评",
  dataFile: "data/g9b.js",
  units: [
    { id: 1, title: "Unit 1 ...", status: "ready" },
    ...
  ]
}
```

不需要改动其他任何逻辑代码。

## 本地预览

直接用浏览器打开 `index.html` 即可(建议用 VS Code 的 Live Server 或任意
本地静态服务器打开,避免部分浏览器对 `file://` 下跨文件加载 `<script src>`
和 `fetch` 词典接口的限制)。

## 部署到 GitHub Pages

1. 新建一个 GitHub 仓库,把 `english-app` 文件夹内的所有文件和文件夹
   (保持 `js/`、`data/` 子目录结构)上传/push 到仓库根目录(或 `docs/` 目录)。
2. 进入仓库 **Settings → Pages**。
3. Source 选择 **Deploy from a branch**,Branch 选择 `main`(或你的默认分支),
   目录选择 `/ (root)`(如果放在 `docs/` 目录则选择 `/docs`)。
4. 保存后等待 1-2 分钟,会生成形如
   `https://<你的用户名>.github.io/<仓库名>/` 的访问地址。

命令行方式(已安装 git):

```bash
git init
git add .
git commit -m "初中英语同步学习网页版"
git branch -M main
git remote add origin https://github.com/<你的用户名>/<仓库名>.git
git push -u origin main
```

然后按上面步骤在仓库设置里开启 Pages。

## 部署到 Cloudflare Pages

1. 把文件推送到 GitHub/GitLab 仓库(同上,保持 `js/`、`data/` 子目录)。
2. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages**
   → **创建应用** → **Pages** → **连接到 Git**。
3. 选择刚才的仓库,构建设置里:
   - **Framework preset**:None
   - **构建命令**:留空
   - **构建输出目录**:`/`(如果仓库根目录就是 `english-app` 内容)
4. 点击部署,几十秒后会得到形如
   `https://<项目名>.pages.dev` 的访问地址。

也可以不连 Git,直接用 Wrangler 命令行一键部署:

```bash
npm install -g wrangler
wrangler pages deploy ./english-app
```

## 注意事项

- 真人单词发音依赖 `api.dictionaryapi.dev` 这个公开免费接口,不同网络环境下
  访问速度可能有差异;若接口访问失败会自动降级为语音合成朗读,不影响使用。
- 语音合成(朗读整句/听力)依赖浏览器自带能力,不同浏览器/系统提供的英文
  发音人不同,建议在 Chrome / Edge / Safari 最新版上使用,效果最佳。
- 所有学习进度(已掌握单词、历史最佳成绩)保存在浏览器本地存储(localStorage),
  更换设备或浏览器不会同步。
- **本应用依赖 `js/app.js` 与 `data/*.js` 之间的相对路径引用**,部署或分享时
  请保持 `english-app` 整个文件夹结构不变(不要只拷贝 `index.html` 单个文件)。
