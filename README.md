# 国家中小学智慧教育平台 · 静态克隆站（GitHub Pages 版）

以 `https://basic.smartedu.cn/` 首页为原型制作的**纯静态**高保真克隆页：
页面结构、样式、原版图片与图标均取自官网首页快照，并补回了轮播、吸顶导航、
学段切换、温馨提示单选标签等交互（**已移除视频/音频播放功能**）。

页面最底部藏有一个透明入口，点击后进入 `jump.html`（原 `2b2t.fun/111.html`
的「Catiflytek 跳转小助手」完整页面，120 个跳转卡片与搜索、筛选、自定义、
随机选一个等功能保持原样）。

- 在线地址：<https://lqh-zero.github.io/smartedu-clone/>
- 隐藏入口页：<https://lqh-zero.github.io/smartedu-clone/jump.html>

> 本目录可直接作为 GitHub Pages 站点根目录使用。

---

## 一、目录结构

```
smartedu-clone/
├── index.html            # 克隆首页（入口）
├── jump.html             # 隐藏入口页面：Catiflytek 跳转小助手（功能与 2b2t.fun/111.html 一致）
├── css/
│   ├── app-default.css   # 官网首页样式（资源地址已改写为本地相对路径）
│   ├── theme.css         # 官网主题样式
│   ├── iconfont.css      # 官网图标字体样式
│   └── site.css          # 静态化补充样式（轮播、隐藏入口、学段面板等）
├── js/
│   └── site.js           # 静态化交互脚本（轮播/吸顶/学段切换/单选标签/返回顶部等）
├── img/                  # 官网首页原版图片（logo、栏目图、温馨提示封面等）
├── icon/                 # 图标字体文件
├── cdn/                  # 官网 CDN 图片（栏目图标、轮播大图等素材）
├── favicon.ico
├── .nojekyll             # 关闭 GitHub Pages 的 Jekyll 处理
└── README.md
```

体积约 12.5 MB（共 328 个文件）：已移除原站 Lottie 动画帧、hls.js 等未引用资源，
并将 3840px 超大原图等比缩至 1920px 宽后转为 WebP（画质 88），其余小图保持原样。

---

## 二、部署到 GitHub Pages

当前站点已推送至 <https://github.com/lqh-Zero/smartedu-clone>，
`main` 分支根目录作为 Pages 发布源。

### 自行重新部署

```bash
cd smartedu-clone
git clone https://github.com/lqh-Zero/smartedu-clone.git /tmp/repo
cp -r ./* /tmp/repo/ && cd /tmp/repo
git add -A && git commit -m "update site" && git push
```

或在仓库 `Settings → Pages` 中把 Source 设为 `Deploy from a branch` →
`main` / `/ (root)`，等待 1–2 分钟即可访问：
`https://<用户名>.github.io/<仓库名>/`。

### 本地预览

```bash
cd smartedu-clone
python3 -m http.server 8000
# 打开 http://localhost:8000/
```

也可以直接双击 `index.html` 用浏览器打开（全部资源为相对路径）。

---

## 三、隐藏入口说明

- 位置：**页面最底部（页脚「网站声明 / 管理系统」下方正中）** 有一块
  **72 × 36 px 的全透明按钮**（`#cr-secret-entry`，`opacity: 0`，无文字、无高亮），
  位于页脚版权行的正下方居中位置。
- 点击该透明区域 → 跳转到 `jump.html`（Catiflytek 跳转小助手）。
- 也可以直接访问 `/jump.html`。
- 想调整位置/大小：改 `css/site.css` 末尾 `#cr-secret-entry` 的
  `left / bottom / width / height` 即可；想换目标页改 `index.html` 里的
  `<a id="cr-secret-entry" href="jump.html">`。

---

## 四、已还原的交互

| 模块 | 说明 |
| --- | --- |
| 顶部下载条 / 导航 | 原样展示；导航可横向滚动（左右箭头），滚动后头部自动切换为吸顶紧凑模式 |
| 首页轮播 | 14 张原版大图自动轮播（5 秒）、左右箭头、圆点指示、触摸滑动、右侧「列表」按钮展开全部标题 |
| 课程教学 | 小学 / 初中 / 高中 面板点击切换，分别显示 六个年级 / 七至九年级 / 六门学科标签 |
| 栏目卡片 | 悬浮换图标、换背景、投影等均为官网原版 CSS 效果 |
| 温馨提示 | 静态封面 + 单选标签（仅切换高亮外观）；**视频/音频播放已整体移除**，封面不可点击、无弹窗 |
| 右侧悬浮栏 | 首页 / 引导 / 问答 / 应用 / 手册 / 反馈等原站图标，可折叠/展开；「育小苗」入口与提示气泡可关闭 |
| 搜索 | 回车或点放大镜 → 跳转官网搜索页 `basic.smartedu.cn/search?keyword=…` |
| 登录 / 注册 | 跳转官网统一认证登录页 / 注册页 |
| 返回顶部 | 滚动后出现，点击平滑回顶 |

### 说明与已知差异

- 导航、栏目「查看更多」等链接指向官网 `basic.smartedu.cn` 对应频道（本站只有首页）。
- **视频已去掉**：温馨提示的广播体操视频、护眼音频及播放器弹窗已全部移除，页面内不再包含
  任何 `m3u8` / 视频地址 / hls.js；「温馨提示」模块保留原版封面图与单选标签外观。
- 大尺寸原图（3840px 轮播图、页头/页脚背景）已等比缩至 1920px 宽并转 WebP，
  在 1368px 视口下与原图肉眼无差异。
- 「育小苗」原站是 Lottie 动画，这里用其原版动效帧裁出的静态头像替代。
- `jump.html` 中有一处来自原站的外链背景图（`fuckiflytek.jkun.cf/picture.jpg`）域名已失效，
  浏览器控制台会有一条加载失败提示，不影响页面显示与功能。
- 首页轮播、栏目内容为 2026-12-27 抓取的官网首页快照；“今天已有 … 人与你一起学习”为快照时数字。

---

## 五、素材与使用声明

- 页面设计、文案、图片、图标等素材均来自**国家中小学智慧教育平台官网**
  （`https://basic.smartedu.cn/`），版权归原平台所有。
- `jump.html` 内容来自 `https://2b2t.fun/111.html`（Catiflytek 跳转小助手，
  作者 sym / yyb / Floruit），功能与原页面一致。
- 本项目仅用于学习、交流与演示，请勿用于商业用途或任何冒充官方的场景。