# 国家中小学智慧教育平台 · 静态克隆站（GitHub Pages 单页轻量版）

以 `https://basic.smartedu.cn/` 首页为原型制作的**纯静态**高保真克隆页：
页面结构、样式、原版图片与图标均取自官网首页快照，并补回了轮播、吸顶导航、
学段切换、温馨提示单选标签等交互（**已移除视频/音频播放功能**）。

整站只有 **一个页面 `index.html`**：页面最底部藏有一个透明入口，点击后在当前页
呼出全屏图层「Catiflytek 跳转小助手」（原 `2b2t.fun/111.html` 的全部 120 张跳转卡片，
搜索、分类筛选、随机选一个、自定义 Intent、复制、深浅主题、设置抽屉、帮助、赞助二维码等
功能全部保留，排版针对内嵌图层重做）。

- 在线地址：<https://lqh-zero.github.io/smartedu-clone/>
- 直达跳转助手：<https://lqh-zero.github.io/smartedu-clone/#jump>

> 本目录可直接作为 GitHub Pages 站点根目录使用。

---

## 一、目录结构

```
smartedu-clone/
├── index.html            # 唯一页面：克隆首页 + 内嵌跳转小助手图层（CSS/HTML/JS 全部内联）
├── css/
│   ├── app-default.css   # 官网首页样式（已剔除未使用的规则与内联大图，4.8MB → 316KB）
│   ├── theme.css         # 官网主题样式
│   ├── iconfont.css      # 官网图标字体样式（仅保留 woff2）
│   └── site.css          # 静态化补充样式（轮播、隐藏入口 #cr-secret-entry、学段面板等）
├── js/
│   └── site.js           # 静态化交互脚本（轮播/吸顶/学段切换/单选标签/返回顶部等）
├── img/                  # 官网首页图片（48 个文件，约 0.4 MB）
├── icon/                 # 图标字体 iconfont.woff2
├── cdn/                  # 官网 CDN 图片（265 个文件，约 2.6 MB）
├── favicon.ico
├── .nojekyll             # 关闭 GitHub Pages 的 Jekyll 处理
└── README.md
```

整站约 **3.2 MB（325 个文件）**，相比最初的 49 MB 已大幅瘦身：

| 轮次 | 做法 | 体积 |
| --- | --- | --- |
| 初始抓取 | 官网首页完整静态化快照 | ≈ 49 MB |
| 去视频 + 删冗余 | 移除 hls.js、m3u8 地址、播放器弹窗、Lottie 动画帧等 373 个未引用文件；图片转 1920px WebP | 12.5 MB |
| 再轻量化 | CSS 按实际用到的类名裁剪（22082 → 1983 条规则）；图片按页面实际渲染宽度二次压缩为 WebP；`jump.html` 并入 `index.html` 并删除原文件 | **≈ 3.2 MB** |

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

## 三、隐藏入口说明（单页内嵌图层）

- 位置：**页面最底部（页脚「网站声明 / 管理系统」下方正中）** 有一块
  **72 × 36 px 的全透明按钮**（`#cr-secret-entry`，`opacity: 0`，无文字、无高亮），
  位于页脚版权行的正下方居中位置。
- 点击该透明区域（或键盘 Enter / Space）→ 在当前页淡入全屏图层 `#cr-jump-app`
  （地址栏变为 `#jump`，不跳转新页面）；图层内点「← 返回首页」或按 Esc 关闭图层回到克隆首页。
- 也可以直接访问 `https://lqh-zero.github.io/smartedu-clone/#jump` 打开。
- 想调整位置/大小：改 `css/site.css` 中 `#cr-secret-entry` 的
  `left / bottom / width / height` 即可。
- 图层代码集中在 `index.html` 的 `<!-- CRJ:START --> … <!-- CRJ:END -->` 之间
  （`<style id="crj-style">` + `#cr-jump-app` 结构 + `<script id="crj-script">`），
  改动时整段替换即可。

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
| 隐藏入口 → 跳转小助手 | 底部透明按钮呼出全屏图层，功能清单见下 |

### 跳转小助手（内嵌图层，功能与原 `2b2t.fun/111.html` 一致）

- ~~首次欢迎弹窗~~ 已移除：打开图层直接进入卡片列表
- 顶栏：返回首页、标题（连续点击 5 次触发猫雨彩蛋）、方法总数 / 自定义数 / 尝试次数统计、深浅主题切换、设置按钮
- 搜索框（匹配标题 / 描述 / 路径，支持清除；自动切到「搜索」分类）
- 分类栏：全部 + 20 个分类（开发者 / 关于 / 无障碍 / 安全 / VPN / APN / 蓝牙 / WiFi / 电池 / 应用 / 显示 / 声音 / 存储 / 定位 / 通知 / 热点 / 账户 / 语言 / 系统 / 搜索 / 自定义），右侧常驻「✨ 随机选一个」
- 120 张卡片：每张含分类、类型徽标（可跳转 / 部分系统可跳转 / 疑似不可跳转 / 可用 / 部分可用 / 需系统UI）、标题、描述、Intent 命令、「跳转」「复制」「删除（仅自定义）」按钮
- 「跳转」：`window.location.href` 打开对应 Intent 命令并 toast 提示（含 ID 与随机趣味文案），累计尝试次数、每 10 次里程碑提示
- 「复制」：复制 Intent 命令（失败自动回退 `execCommand`）
- 自定义 Intent：填写包名 / 类名 / 标题，实时预览 `intent:#Intent;component=…;end`，保存后加入「自定义」分类（localStorage 键 `customIntentsBeta`，与原站一致，刷新后仍在），可删除
- 设置抽屉：色相滑块（`userHue`）、卡片缩放滑块（`userScale`）、恢复默认（原地复位）
- 帮助中心折叠面板、赞助二维码弹层（点击遮罩关闭）
- 页脚：成功数 / 尝试次数、作者信息
- Esc 键：优先关闭二维码弹层 / 设置抽屉，其余情况下直接返回首页
- 全部 localStorage 键与原站一致：`customIntentsBeta`、`theme`、`userHue`、`userScale`

### 手机端适配

- **克隆首页**：与官网手机访问时完全一致——`<meta name="viewport" content="width=1368">`，手机上整页等比缩放显示（官网给手机 UA 返回的也是同一份 `width=1368` 桌面页，未做重排），保持「完全原样」。
- **跳转小助手图层**：在触屏设备（`pointer: coarse` 或移动端 UA）上点隐藏入口时，脚本会把 viewport 临时切为 `width=device-width, initial-scale=1, viewport-fit=cover`，图层按设备宽度重新排版：390/360 宽度下卡片单列、自定义表单竖排、底栏单列，768（iPad 竖屏）下两列；关闭图层后 viewport 还原为 `width=1368` 并恢复原来的滚动位置。桌面端不会触发该切换（始终 `width=1368`）。
- **隐藏入口热区**：触屏设备上 `#cr-secret-entry` 放大为 180 × 120 px 的透明热区（`css/site.css` 末尾 `@media (pointer: coarse)`），手机上约 50 × 34 pt，方便手指点中。
- **滚动顺滑化**（`css/site.css` 第 9 节 + `js/site.js`）：
  - `html, body { overscroll-behavior: none }`：关掉滚动到顶/底时的橡皮筋回弹和 Chrome 下拉刷新；
  - 触屏设备去掉 `backdrop-filter` 毛玻璃（原样式 32 处，桌面端保留）：滚动时每帧重算背景模糊是手机上最容易掉帧的来源；
  - 吸顶头部切换阈值加迟滞（向下 >150 吸顶、向上 <90 取消），避免滚动停在阈值附近反复切换 fixed / relative 造成抖动；
  - 轮播触摸切换改为「横向为主」（`|dx| > 42 且 |dx| > |dy| × 1.5`）：首页在手机上按 0.285 倍缩放，竖向滚动的轻微斜滑会被放大成几十 px 的 dx，以前会误触发轮播翻页；
  - 跳转层 `#cr-jump-app` 加 `overscroll-behavior: contain` 与 `-webkit-overflow-scrolling: touch`，滚到列表顶/底不再把回弹传给背后页面。

### 说明与已知差异

- 导航、栏目「查看更多」等链接指向官网 `basic.smartedu.cn` 对应频道（本站只有首页）。
- **视频已去掉**：温馨提示的广播体操视频、护眼音频及播放器弹窗已全部移除，页面内不再包含
  任何 `m3u8` / 视频地址 / hls.js；「温馨提示」模块保留原版封面图与单选标签外观。
- 图片为官网原图转为 WebP 并按页面渲染宽度等比压缩（轮播图 1368px 宽，其余按显示宽度 ×1.4，最大 1368px），
  在常规桌面视口下与原图肉眼无差异；`css/app-default.css` 仅保留页面实际用到的规则与字体声明
  （DingTalk JinBuTi 字体仍按原站地址在线加载）。
- 「育小苗」原站是 Lottie 动画，这里用其原版动效帧裁出的静态头像替代。
- 原 `jump.html` 的外链背景图（`fuckiflytek.jkun.cf/picture.jpg`，域名已失效）在单页版中已不再引用，控制台无报错。
- 首页轮播、栏目内容为 2026-12-27 抓取的官网首页快照；“今天已有 … 人与你一起学习”为快照时数字。

---

## 五、素材与使用声明

- 页面设计、文案、图片、图标等素材均来自**国家中小学智慧教育平台官网**
  （`https://basic.smartedu.cn/`），版权归原平台所有。
- 跳转小助手内容来自 `https://2b2t.fun/111.html`（Catiflytek 跳转小助手，
  作者 sym / yyb / Floruit），功能与原页面一致（按要求移除了原站的首次欢迎弹窗；内嵌图层排版为自设计，并做了手机端适配）。
- 本项目仅用于学习、交流与演示，请勿用于商业用途或任何冒充官方的场景。