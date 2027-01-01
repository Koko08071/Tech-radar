# 科技新品雷达 · Tech Radar

[![在线体验](https://img.shields.io/badge/在线体验-Tech%20Radar-398dff?style=flat-square)](https://tech-radar-daily.vercel.app/)
![每日更新](https://img.shields.io/badge/每日发布-06%3A00%20CST-398dff?style=flat-square)
![技术栈](https://img.shields.io/badge/HTML%20%2F%20CSS%20%2F%20JavaScript-Vercel-182c43?style=flat-square)

**[打开正式网站 →](https://tech-radar-daily.vercel.app/)**

面向产品经理、开发者、创客与科技爱好者的中文科技日报。聚焦全球真实科技新品、重要版本更新、产品体验与设计思考，提供来源链接、真实产品配图及历史刊期。

## 首页动态预览

[![科技新品雷达首页动态预览（高清，7 秒循环）](https://raw.githubusercontent.com/Koko08071/Tech-radar/146a91f8f067717c9396fe0f7db404d50574f257/docs/homepage-preview.gif)](https://tech-radar-daily.vercel.app/)

*点击动图进入正式网站。移动指针可以改变晨光的位置，选择立体环图中的任一分段可以直达对应栏目。*

## 设计参考与思路

**从地球的夜面看全球新品。** 城市灯光代表各地的产品与团队，地平线上升起的晨光呼应每天发布的节奏。TECH RADAR 的字脚隐入地平线，刊期、阅读入口和本期内容分布落在较暗的地表上。读者第一眼能认出刊名，接着就能选择从哪里开始读。

| 参考网站 | 关注的设计 | 在 Tech Radar 中的应用 |
| --- | --- | --- |
| [MotionSites · 全部模板](https://motionsites.ai/templates/all) | Cinematic 分类里 Vespera 的前后景遮挡、Duck Dive 的亮色焦点和 Ansae 的空间感 | 把星空、刊名、地球分层处理。进入页面时，刊名从地平线后升起。向下滚动时，地球靠近，刊名逐渐退到画面后方。 |
| [Framer Marketplace](https://www.framer.com/marketplace/templates/) | Spector 的红黑对比，PIXORA、CINTRA 的电影光影，Mike Bennet 的大字排版与 Sophia 的文字遮挡 | 用暖白色大字和橙红晨光构成封面。正文改用低反光的纯色底，给产品实拍、界面截图和分析图留出空间。 |
| [Bencho](https://bencho.dev/) | Budget Donut 的立体切片、悬停与数值反馈 | 按每期实际的新品、工具和分析篇数计算弧长。悬停或用键盘聚焦图例时，对应切片抬起，圆心显示该栏数量。图例与切片均可跳转。 |
| [Bolt Templates](https://bolt.new/resources/templates) | 内容索引、筛选和响应式导航 | 保留五个栏目与新品分类筛选。桌面端导航跟随阅读位置，手机端折叠成菜单，日历和往期索引可直接切换刊期。 |

### 动效与阅读

- 桌面端用 WebGL 将夜光与云层纹理映射到球面。地球缓慢转动，指针控制晨光位置和观察角度。封面离开视口或切换浏览器标签时暂停绘制。
- 小屏幕将刊名拆成两行，默认使用同一场景的静帧和轻微推近效果。系统开启减少动态效果或节省流量时，默认静止。阅读按钮旁可手动暂停或播放。
- 正文使用 Space Grotesk 与系统中文字体。章节标题和图片随滚动进入视野，正文保持稳定。深浅主题共用同一套文字层级、图注与链接规则。
- 首页与历次归档共用 `site/orbit/`。构建时从各期原有标题与正文取得日期和栏目数据，保留各期独立的内容、图片和来源。

## 最新刊期 · 2026.12.31

- Nianzu Keyboard · 分开打字，合起来用一根线充电。
- TellCAD · 餐桌加长了，买料清单跟着怎么变？
- ChipSrc · 沿着一条弧线找芯片贸易数据的出处。
- Cadence · 一屏排满十二个月，跨月计划直接拖。
- Panto · 给录屏里的关键点击补一个特写。
- ButtonMap · 同一个鼠标侧键，移到另一个窗口就换用途。

工具包括 BBBoxStudio、Loccomp、Open Stationery。产品研习讨论「表格数字对齐」。

## 日报选品与配图

- 优先选择近期公开且能核实出处的产品与设计原型。每条说明用户问题、具体设计做法和可复用的验证方法，区分已发布、预售、样品、原型和发售。
- 手机、显示器等成熟品类只有在交互、形态、制造或使用场景上有明确差异时才收录。数量服从质量。
- 产品用官方产品图、可核实的实拍或真实界面截图。理论和案例优先在相邻位置配原文图或官方演示截帧。图注与素材清单注明来源、演示截帧和裁切。配图不使用 AI 生成图。

## 创新产品选编标准

Tech Radar 定位为面向产品经理的创新产品研究日报，而非普通科技新闻汇总。

- Innovation Briefs 覆盖软件、智能硬件、AI 原生产品、AI Agent、机器人及软硬件融合产品；关注创业团队、独立开发者、真实原型与创新众筹作品，明确标注成熟度。
- 优先真实需求、新形态、新交互、新工作流、新技术应用与可迁移的产品设计决策；排除仅有常规换代、参数升级或营销包装的内容。不以数量、地域配额或品牌知名度牺牲选品质量。
- 优先过去 24 小时，必要时扩展到最近 7 天的未报道优质产品，注明实际发布日期。每期以约 6 条高质量精选为目标，宁缺毋滥。
- 每个产品回答用户需求、创新机制、设计取舍、可迁移学习价值和适用边界，并提供可验证的一手来源及对应真实产品图。
- Product Frameworks 优先选择创新性强、具有代表性且直接体现当日理论的真实软件、智能硬件、AI 产品或功能；经典与近期案例均可，避免重复或生搬硬套。案例事实与教学推演明确区分。
- 内部选品建议权重：创新性 30%、产品经理学习价值 30%、用户需求与价值 20%、代表性 10%、证据质量 10%。评分与编选过程不展示在正式日报页面。

## Technology Analysis 内容原则

- 每篇提出清楚的判断，写明证据、适用边界及验证方法。引用新品和工具时，重点分析跨产品的设计取舍或实际影响。
- 每篇优先配一幅与论点直接相关的对照图、时间轴或机制图，不重复使用当期新品和工具的封面。编辑绘制的示意图须明确区分假设与实测，并将图片、替代文字、出处与参考链接记入当期 `sources.json` 的 `analysis_images`。
- 使用 `.analysis-reader` 连续排版。每篇 `.analysis-essay` 按标题与判断、图解与图注、案例与验证方法、来源组织。桌面左图右文，手机先读判断再看图，可打开原图。无合适配图时正文居中，不保留空图列。

## Product Frameworks 内容原则

- 本栏目定位为产品经理经典理论与方法论学习，不做当日科技新闻的延伸评论。
- 每期先讲理论定义、提出背景、核心结构和适用场景，再用与理论高度匹配的经典产品或经典功能解释，例如 Amazon 1-Click、iPhone 多点触控、Google 搜索、微信红包等。
- 案例事实优先引用产品官方资料；公开资料未披露的后台流程必须标注为教学推演，不得写成企业真实内部实现。
- 理论主图选用已发表、能直接解释该理论的原理图或对照图，写清图中哪一处体现了原理，并标明作者、出处和许可。案例可用对应的实拍照片或官方界面截图，注明来源及裁切情况。桌面上正文和并排对照图沿卡片内边缘对齐，手机上对照图单列展示，图片可点开。找不到合适的理论原图时，保留文字说明。

## 视觉与功能

- 全屏动态封面、可交互的刊期环图、横向滚动的本期产品与工具入口。地区分布位于 Innovation Briefs 标题旁，未披露地区单独统计。
- 顶部雷达图标在首页返回封面，在历史日报返回最新一期。导航日期显示北京时间，封面日期标识当前阅读的刊期。
- 统一英文栏目名：Tool Directory、Innovation Briefs、Technology Analysis、Product Frameworks、Edition Archive；正文保留中文。栏目间距采用紧凑排版，归档默认展示最近 6 期，点击 Show all issues 展开全部。
- 正文居中，最大宽度为 1320px。Tool Directory 和 Innovation Briefs 每行最多两项，900px 及以下单列阅读。Innovation Briefs 封面独占一行，筛选后其余卡片重新配对。
- 产品和工具图保持原始比例，底部渐变取自同一张图。宽屏上的成对产品卡将配图与标题、简介并排，设计说明和规格接在下方。Product Frameworks 的标题、正文和对照图共用一个居中的阅读区；在 1920px 屏幕上正文约宽 1114px。桌面两幅图平分正文宽度，原理说明、对照图和实践说明依次阅读。图注和来源随图显示，手机上两图纵向排列，可点击查看原图。
- 历史日报共用已发布刊期索引，可从旧日报的 Edition Archive 打开较早、较晚或最新一期，带日历的刊期也可通过日历切换。
- 首页不展示额外副标题，突出刊期和主标题。

## 项目结构

```text
Tech-radar/
├── README.md
├── docs/
│   └── homepage-preview.gif      # 正式站首页高清动态预览
├── scripts/
│   └── capture-homepage-preview.cjs
├── .github/workflows/
│   └── capture-homepage-preview.yml
├── site/
│   ├── index.html              # 最新日报首页（2026-12-31）
│   ├── archive/                # 11 月 17 日–12 月 30 日历史日报
│   ├── assets/YYYY-MM-DD/      # 每期来源清单、图片与背景媒体
│   ├── orbit/                  # 各期共用的封面、地球渲染、环图、排版及字体
│   ├── calendar-lunar.js
│   └── *.css / *.js
├── source/
│   ├── editorial-build.js      # 每日媒体抓取与生产构建入口
│   ├── orbit-build.js          # 为首页与历史刊期接入共用设计
│   ├── editorial-media.js      # 图片布局、图源标注与文字卡回退
│   ├── EXPORT-MANIFEST.json    # Production deployment 核验清单
│   ├── vercel.json             # source 目录作为根目录时的构建配置
│   └── 历史刊期及构建脚本
└── vercel.json                 # 仓库根目录生产构建配置
```

## 本地浏览

```bash
git clone https://github.com/Koko08071/Tech-radar.git
cd Tech-radar
python -m http.server 8000 --directory site
```

打开 http://localhost:8000 。静态快照包含页面、脚本与历史归档；第三方图片保留网络来源，需要互联网连接，不保证完全离线运行。

## 每日发布与核验

- 每天北京时间 **06:00** 启动一次日更。任务在本机运行，休眠期间可能延迟。执行时先核对正式站和归档，按日期补齐漏刊并标注实际补发日。同一天已有刊期时只核验并补齐缺失的同步步骤。
- 只有 Production 部署为 READY、正式域名 HTTP 200、当天内容和关键图片可访问，才算发布成功。
- **每次更新（含日更、UI 微调、功能修复）均同步 GitHub `main`**：首页快照、实际生产源码、构建脚本、配置、部署清单和 README；不得只更新 Vercel。
- 首页视觉或交互改版后，GitHub Actions 自动录制正式站 7 秒循环动图（优先 1440 × 810、12 fps，按 25 MB 上限自适应编码），更新 `docs/homepage-preview.gif` 并同步 README；不再用静态截图代替动态背景。
- 定时任务由 Codex 执行。GitHub Actions 负责更新首页预览动图。

## Vercel 部署

从仓库根目录运行 `node source/editorial-build.js`，输出位于 `source/src`。构建从首页标题读取刊期，逐条核对新品、工具及其在 `site/assets/YYYY-MM-DD/sources.json` 声明的站内图片和来源。缺图或缺来源会中止构建。Vercel 项目单独发布，并在[正式站](https://tech-radar-daily.vercel.app/)复核。

每次日更、UI 微调和功能修复都同步 GitHub `main`，并以正式域名的 Production 部署和页面内容核验作为完成标准。

## 源码恢复说明

当前生产部署核验清单保存在 `source/EXPORT-MANIFEST.json`。历史恢复过程中有两个旧文件未纳入公开源码：`issue23-images.js` 需要进一步检查，`fogg-zh-annotated.webp` 需要核实素材再分发许可。12 月 1 日刊期已部署至正式域名，并通过 Vercel 授权接口核验首页、11 月 30 日归档、固定背景媒体与当日理论图。详细核验范围和未完成项目见部署清单。

## 图片与版权

产品图片、摄影作品、品牌标识及理论插图的权利归各自权利人。保留原始来源链接，未经许可不要将第三方图像作为独立素材再分发。日历依赖 lunar-javascript，按其上游许可使用。

封面使用 NASA Earth Observatory 的 [Black Marble 2016 夜光数据](https://assets.science.nasa.gov/content/dam/science/esd/eo/images/imagerecords/144000/144898/BlackMarble_2016_3km.jpg) 与 [Solar System Scope 的 Earth Clouds](https://www.solarsystemscope.com/textures/)（[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)）。纹理经裁切、灰度处理与球面投影，晨光和色彩为艺术处理。封面不表示实时观测结果。字体 [Anton](site/orbit/Anton-OFL.txt) 和 [Space Grotesk](site/orbit/SpaceGrotesk-OFL.txt) 遵循 SIL Open Font License 1.1。

## 背景与案例布局稳定性

- 首屏先展示本地渲染的静态地球。WebGL 生成第一帧后再平滑切换，浏览器缺少 WebGL、纹理加载失败或渲染上下文丢失时继续显示静帧。
- Product Frameworks 的案例只有正文或图片加载失败时自动使用单列，理论图正常显示；不保留空白媒体列。共用构建 `source/section-titles.js` 统一注入这些规则。

### 真实品牌 Logo 规范

科技生态与新增产品标识仅采用官方产品图标、品牌素材、官方组织头像或官网 favicon；保留原比例及颜色。来源记录于 `assets/brand-logos/sources.json`（构建输出），优先本地缓存，失败时尝试原地址，再失败则仅显示产品名称。不得生成、重绘或用字母冒充品牌 Logo。产品实拍中的原始品牌标识保持原样。

### 图片质量门禁

新品和工具采用真实产品照片、官方图表、演示截帧或真实文档截图。每条来源记录包含图片站内路径、出处、图注和替代文本。发布时在桌面和手机宽度下检查实际显示的图片、分类切换和归档展开。
