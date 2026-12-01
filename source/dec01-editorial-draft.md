# 科技新品雷达 · 2026.12.01 星期二 — 待验收编辑稿

**非生产版本。** 本稿仅用于补发编辑；真实配图文件、背景视频转码、正式站浏览器与构建验收尚未完成，不得直接将此稿标记为已发布。选题核对 main 的 11/28、11/29、11/30 页面，以下名称未见重复。日期以北京时间刊期为准，媒体报道与上市日期分别标注。

## 前沿雷达（6 条候选，海外 3 / 中国 3）

| 地区 | 项目 | 时间与状态 | 产品信息 | 来源及配图待选 |
|---|---|---|---|---|
| 海外 | Mistral Clipstral | 11/30 开放权重发布 | 1.24B 参数，统一图像、视频、多语言文本的 1024 维向量空间，适合跨模态检索；Apache 2.0；非消费硬件。 | [官方公告](https://mistral.ai/news/mistral-multimodal-embed/) · [官方仓库](https://github.com/mistral/mistral-multimodal-embed)，选官方模型结构/性能图 |
| 海外 | AWS Quick Docs / Sheets / Slides | 11/30 公布，Docs 预计12月预览，Sheets/Slides 预计2027年1月预览 | Agent 与人员在同一文档、表格、演示工作区协作，连接企业实时数据；不宣称全面可用。 | [官方公告](https://www.aboutamazon.com/news/aws/aws-quick-ai-for-work)，选官方产品界面 |
| 海外 | Apple (RED) 系列 | 11/30 官方公布 | 五款既有产品的特别配色或刻字款，非全新硬件世代。Apple Watch Series 12 特别版有42/46mm 两种尺寸。各型号价格与供应区域待逐项复核。 | [官方新闻稿](https://www.apple.com/newsroom/2026/11/apple-unveils-all-new-red-collection-of-products/)，选官方实物图 |
| 中国 | Qwen-Audio-3.1-Live | 11/30 官方社媒介绍，API 文档已公开；首次上线日期需复核 | 实时全双工语音对话，可接入业务 Agent 或自定义后台模型。价格按官方服务地区及计费规则为准。 | [官方中文文档](https://www.alibabacloud.com/help/zh/model-studio/qwen-audio-3-1-live) · [时间佐证](https://www.fasttoolhub.com/terms/qwen-audio-3-1-live/)，选官方交互架构或界面 |
| 中国 | LD Tech 仿生智能产品组 | 11/26 高交会开幕期间展示；11/30 企业新闻稿 | 展出智能头部、E1 全尺寸仿生人形机器人及接待机器人，涉及语音交互、情绪识别等；展品而非已上市消费品，价格未确认。 | [企业新闻稿](https://www.globenewswire.com/news-release/2026/11/30/3411638/0/en/from-interaction-to-empathy-ld-tech-debuts-at-the-28th-chtf-opening-a-new-paradigm-for-human-machine-interaction-with-bionic-intelligence.html)，选真实展会产品照片 |
| 中国 | 达尔优 Cool68 V2 | 11/30 倒计时；12/1 20:00 计划开售，截稿时未到开售时间 | 紧凑 68.1 配列磁轴键盘，公开预热价 349 元起；非已开售。 | [品牌官网](https://cn.dareu.com/keyboard/) · [IT之家报道](https://www.ithome.com/1/034/154.htm) · [品牌倒计时](https://www.sina.cn/news/detail/5370922610985268.html)，选官网对应型号图 |

## 工具实验室（2 条候选）

- [SVGOMG](https://jakearchibald.github.io/svgomg/)：在线优化 SVG，支持粘贴源码、预览与压缩参数。试用任务：导入产品界面图标，比较压缩前后体积和显示效果。
- [Google Trends](https://trends.google.com/trends/)：比较关键词随地区、时间变化的相对搜索热度。试用任务：比较三个同品类关键词；注意相对指数不是绝对销量。
- 两个工具页面可通过网页检索读取；真实浏览器截图与交互验证待完成。

## 科技洞察

1. **多模态检索走向统一入口。** Clipstral 将文本、图片和视频组织在同一检索空间。产品设计可比较跨媒介检索召回率、延迟以及错配率，不只比较参数规模。
2. **Agent 与工作成果之间的界面正在变化。** AWS Quick 将 Agent 放进协作文档，设计重点是用户授权、可追踪编辑及人工确认；尚未发布的功能不得当作现有能力。
3. **模型安全开始进入独立产品模块。** Reflection 于11月30日推出 [Project Iris](https://reflection.ai/blog/iris-safety-release) 的评测与安全分类工具。部署时应分别验证拦截率、误拦截率和运行延迟。

## 产品研习：识别而非回忆（Recognition rather than recall）

**一句话总结：** 把任务相关的可见线索放在用户面前，降低从记忆中主动提取信息的负担。

理论：Nielsen 十项可用性启发式中的第六项。识别是在看到提示时辨认相关信息，回忆则需要在没有充分提示时主动想起。适合搜索、表单、菜单、设置和低频操作。高频专业用户还需要快捷路径，不应将所有选项永久堆在界面上。

理论图（根据 NN/g 理论自行绘制的教学结构，紧随理论说明；发布版需用独立 SVG 并验证移动端显示）：

```mermaid
flowchart LR
  A[用户目标] --> B[回忆路径：自己想起完整信息]
  A --> C[识别路径：看到相关线索]
  B --> D[主动检索记忆]
  C --> E[判断并选择]
  D --> F[完成操作]
  E --> F
```

[理论来源：NN/g](https://www.nngroup.com/articles/recognition-and-recall/)

经典案例：Google 搜索自动补全。用户输入部分查询后可以从建议中选择相关词句，而不必完整回忆拼写或措辞。Google 官方说明建议受查询语言、位置、热门趋势及过去搜索影响；建议不是事实陈述。[官方功能说明](https://support.google.com/websearch/answer/7368877/)

产品经理实践：从用户需要记住的信息开始梳理；用可见选项、合理默认值或近期记录替代不必要的记忆任务。通过相同任务的完成时间、回退次数、错误率以及主观负担比较方案（此为教学实验建议，并非 Google 内部设计流程）。

## 新背景素材候选（未完成验收）

- NASA 国际空间站 4K 摄像机真实影像：[来源与署名](https://svs.gsfc.nasa.gov/30623/)。
- [官方 1920×1080 MP4](https://svs.gsfc.nasa.gov/vis/a030000/a030600/a030623/iss_red_camera_2015_1080p.mp4)；官方标注51.5 MB，实际下载失败，未测 FFprobe、哈希、帧差、动态 WebP 和浏览器播放。不要使用旧背景或把候选标成已部署。
- 发布闸门：完整配图与许可、每日独立视频及双动态 WebP/海报、日期与来源核对、生成站点、预览五视口、Vercel READY、正式域名、归档、main、实际 deployment ID、README GIF；全部完成才算发布成功。
