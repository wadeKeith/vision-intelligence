# Vision Intelligence · VI-Lab

[English](https://yincheng429.cn/vision-intelligence/) / [中文](https://yincheng429.cn/vision-intelligence/zh/)

Interactive essays and experiments on how machines see, learn, and act. Every story is available in English and Chinese.

## 2026 年 12 月 27 日新增文章

| 研究 | English | 中文 | 试一试 |
| --- | --- | --- | --- |
| WebsiteBench | [Can an AI-built box office sell seat D6 twice?](https://yincheng429.cn/vision-intelligence/blog/websitebench/) | [AI 搭的售票网站，会把 D6 卖两次吗？](https://yincheng429.cn/vision-intelligence/zh/blog/websitebench/) | [检验同一笔订单](https://yincheng429.cn/vision-intelligence/zh/blog/websitebench/#box-office) |
| AlienLab | [Three laws fit the pendulum. What would you test next?](https://yincheng429.cn/vision-intelligence/blog/alienlab/) | [三条定律都能解释这只摆，下一步测什么？](https://yincheng429.cn/vision-intelligence/zh/blog/alienlab/) | [选择能区分定律的测量](https://yincheng429.cn/vision-intelligence/zh/blog/alienlab/#separation) |

## 50 AI experiments to try · 50 个 AI 互动实验

[English collection](https://yincheng429.cn/vision-intelligence/topics/ai-50/) / [中文专题目录](https://yincheng429.cn/vision-intelligence/zh/topics/ai-50/)

| 方向 | 篇数 | English | 中文 |
| --- | ---: | --- | --- |
| 模型架构 | 12 | [Models](https://yincheng429.cn/vision-intelligence/topics/ai-50/#models) | [在手机上分配 DFlash2 的猜测预算](https://yincheng429.cn/vision-intelligence/zh/blog/dflash-tree/#draft-tree) |
| 智能体 | 12 | [Agents](https://yincheng429.cn/vision-intelligence/topics/ai-50/#agents) | [从模拟星图找移动的暗点](https://yincheng429.cn/vision-intelligence/zh/blog/moving-dot/#stack) |
| 多模态 | 12 | [Multimodal](https://yincheng429.cn/vision-intelligence/topics/ai-50/#vision) | [追踪十个镜头里的行李箱](https://yincheng429.cn/vision-intelligence/zh/blog/clip-contract/#cuts) |
| 机器人 | 14 | [Robotics](https://yincheng429.cn/vision-intelligence/topics/ai-50/#robotics) | [重排 WAM 与 VLA 的真机任务](https://yincheng429.cn/vision-intelligence/zh/blog/wam-score/#try) |

专题收录 50 篇中英双语文章。目录中每篇都有一句判断和三个锚点，分别通往可操作的图解、分析和实践建议。首页可跨语言搜索，分类、关键词和页码保存在网址中。切换语言时，当前实验的设置通过同一标签页的会话存储传递一次。搜索和计算都在本地浏览器内完成。

论文或团队报告的数据在文内链接到原始来源。读者操作的是公开数字的重算、机制示意和自制练习，无需在线模型服务。封面为 AI 生成的概念插画。每篇的图注解释数据范围，站内发布日期按北京时间计算。

## 创刊研究、其他文章与专题

| 内容 | English | 中文 |
| --- | --- | --- |
| 机器人智能体 | [Why did OpenETA‑RL lose 11 points?](https://yincheng429.cn/vision-intelligence/blog/eta-rl/) | [OpenETA‑RL 为何相差 11 个百分点？](https://yincheng429.cn/vision-intelligence/zh/blog/eta-rl/) |
| 智能体成本 | [When is Kimi Flash the expensive choice?](https://yincheng429.cn/vision-intelligence/blog/kimi-flash/) | [什么时候用 Kimi Flash 反而更贵？](https://yincheng429.cn/vision-intelligence/zh/blog/kimi-flash/) |
| 模型架构 | [How does GLM-5.4 turn 78 layers into 106 steps?](https://yincheng429.cn/vision-intelligence/blog/glm-loop/) | [GLM-5.4 的 78 层怎样跑出 106 层？](https://yincheng429.cn/vision-intelligence/zh/blog/glm-loop/) |
| 实时视频 | [Can a live AI catch a 120 ms splash?](https://yincheng429.cn/vision-intelligence/blog/live-video/) | [全双工 AI 会错过 120 毫秒的水花吗？](https://yincheng429.cn/vision-intelligence/zh/blog/live-video/) |
| 模型评测 | [Why Claude and Gemini trade places](https://yincheng429.cn/vision-intelligence/blog/leaderboard/) | [Claude 和 Gemini 为什么会互换名次？](https://yincheng429.cn/vision-intelligence/zh/blog/leaderboard/) |
| 世界模型 | [Martel, GPT-Ada and the world you come back to](https://yincheng429.cn/vision-intelligence/blog/persistent-worlds/) | [从 Martel 到 GPT-Ada，绕回来还是同一个世界吗？](https://yincheng429.cn/vision-intelligence/zh/blog/persistent-worlds/) |
| 模型架构 | [What does Nested-MoE lose at half capacity?](https://yincheng429.cn/vision-intelligence/blog/nested-moe/) | [Nested-MoE 少存一半专家，丢掉多少能力？](https://yincheng429.cn/vision-intelligence/zh/blog/nested-moe/) |
| 创刊研究 | [What happens after a robot misses?](https://yincheng429.cn/vision-intelligence/blog/balanced-sampling/) | [机器人失手之后，还能再试一次吗？](https://yincheng429.cn/vision-intelligence/zh/blog/balanced-sampling/) |
| 互动文章 | [What does JEPA see behind a mask?](https://yincheng429.cn/vision-intelligence/blog/jepa/) | [遮住画面之后，JEPA 看见了什么？](https://yincheng429.cn/vision-intelligence/zh/blog/jepa/) |
| 专题 | [Has JEPA been solved?](https://yincheng429.cn/vision-intelligence/topics/jepa/) | [JEPA 真的解决了吗？](https://yincheng429.cn/vision-intelligence/zh/topics/jepa/) |

## 本地预览与发布

在仓库根目录使用 Node.js 20 或更新版本，无需安装 npm 依赖。网站构建和访问都无需模型权重。

```sh
node build.mjs
node checks.mjs
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
```

打开 [localhost:8080](http://localhost:8080/)。编辑后重新构建。每次推送到 `main`，GitHub Pages 会验证双语页面、内部链接与文章数据，然后发布 `dist/`。不用提交生成的 HTML。

### 新增双语文章

1. 参照 [观点文章](site/jepa.mjs) 或 [研究文章](site/balanced-sampling.mjs)，在 `site/` 新建模块。`meta(t)` 提供文章信息，`render(ctx, post, next)` 通过 `article()` 返回正文与阅读分钟数。各段用 `t(英文, 中文)` 并列编写。两版共用相同的章节 ID，切换语言可定位到对应章节。
2. 路径采用 `blog/<slug>/`。封面、分享图、交互脚本和公开实验数据放在 `assets/`。专题样式由 `style` 指定，列表缩略图位于 `assets/thumbs/`。如有中文分享图，使用 `<cover>-zh.jpg`。用 `ctx.root` 引用资源，用 `ctx.home` 引用当前语言下的其他页面。研究文章可附 `pdf` 和 `citation`，观点文章可独立发布或关联 `topic`。
3. 在 [build.mjs](build.mjs) 导入模块并加入 `posts` 数组。数组顺序即首页顺序。`group` 从 `models`、`agents`、`vision`、`robotics` 中选择。构建并执行检查后，分别预览桌面和手机页面。

构建时，[阅读时长估算](site/reading.mjs) 按各语言版本的导语、正文、小标题和图注分别统计。按每分钟 200 个英文词、350 个汉字估算，每幅正文图另加 15 秒，合计向上取整到分钟。播放视频和动手实验的时间另计，无须手填时长。

## 参考文献

每篇文章和 JEPA 专题的文末均有参考文献。正文和图注里的编号按首次出现顺序排列，点击编号可跳到文献，再点「返回正文」回到引用位置。每条可展开复制 BibTeX，也可以下载单篇书目或[全站 BibTeX 文献库](https://yincheng429.cn/vision-intelligence/references/vi-lab.bib)。

1. 在[书目数据](site/references.json)里按原文顺序填写完整作者、原题、日期、来源类型和持久链接。个人姓名用 `姓, 名`，机构署名用花括号保护。超过六位作者时，页面简写为第一作者和 `et al.`，BibTeX 保留全体作者。公开发表版按该版本的作者、会议或期刊、页码和 DOI 著录。仅有预印本时标明版本，动态网页记录访问日。
2. [引用生成器](site/references.mjs)为已登记的正文外链添加编号，同篇论文的摘要、图表和 PDF 页码共用一个编号。引用同一资源的其他网址放在 `aliases` 中。无链接的文字、图注可写 `[@2612.41454]` 或 `[@yin2026balanced]`，两种语言放在对应的论断旁，保留原始表格与附录定位。
3. 单独标注基准原论文、实际报告数值的实验来源、代码与数据版本。VI-Lab 自拟演示在图注说明。构建时会检查双语书目，`node checks.mjs` 会校验引文顺序、回链以及页面和下载文件的一致性。

## 维护互动专题

[目录数据](site/series/index.mjs) 记录 50 篇的编辑顺序、检索词、双语图片描述和目录短评。四组正文位于 [site/series](site/series)，同名的实验脚本和分组样式位于 [assets/series](assets/series)。专题内的文章沿用普通文章模板，保留独立的 `#insight` 与 `#takeaway`。`meta(t).demo.id` 必须与正文可交互图的锚点一致，文章与专题目录需要同步更新。

运行 `node checks.mjs` 会核对两种语言的页面路径与章节锚点、引用资源、交互控件、目录入口及各语言的分享图。更新实验时，另用浏览器检查边界输入、键盘操作、切语后的读数与小屏布局。

## 2026 年 12 月 27 日双语专栏

本批文章以北京时间标注站内发布日，引用的外部资料和价格快照核对至 12 月 26 日。新文使用原始论文、技术文档、模型卡、榜单或代码库，文中标明原始证据与教学演示的区别。封面为 AI 生成的编辑插画。读者使用交互图时无需登录，也不会调用模型接口。

- [OpenETA-RL 复算脚本](experiments/check-eta.mjs) 读取固定版本的模型卡和 Full-Bench 任务清单。运行 `node experiments/check-eta.mjs` 可复算六项基准的计数与两种均值，需联网，未重新运行机器人模型。
- Kimi 的美元费率、Artificial Analysis v5.1.1 快照及假想订单分开标注。Claude 与 Gemini 的综合分是读者自选权重，工具榜的重算使用公开舍入输入。
- GLM-5.4 以发布配置计算层访问次数。Nested-MoE 的八档结果来自论文附表。全双工视频和灯塔场景在浏览器内计算，不是对相关产品的在线测速或原模型渲染。

## 更新 JEPA 专题

[讨论与实验](site/jepa-debate.mjs) 负责原帖、时间线、真机录像和论文表格，[背景阅读](site/jepa-topic.mjs) 保留五条技术路线和驾驶实验。每次更新先确认作者是否明确关联了 12 月 13 日的公开承诺。X 时间线按 UTC 展示。当前核对日期为 2026 年 12 月 26 日。

- [INTACT-Zero 原始录像](https://roboparty.github.io/INTACT-Zero/#cotrain)由项目方托管，播放器在读者点击后加载。三种任务分别从 2、149、245 秒开始。若项目方更换路径，需同时复查各段的起止时间。
- 秩下降计数和控制成功率对应 [SADL v2 表 13](https://arxiv.org/html/2611.21596v2#A4.T13)。方格表示汇总计数。滑块用独立同分布的假设演示十次试验都没有事件的概率。
- 社区结果引用 [LatentBench-Robo 固定版本](https://github.com/WayneJin0918/LatentLab/blob/93311c18ca37773dd6e0c6e7821a1afc0b2f649d/benchmarks/v20_robo_v2_with_lewam_sft.json)。它的仿真分数不能用于评价录像中策略的真机成功率。
- 点击语言入口时，实验控件和拼图进度会通过当前标签页的 `sessionStorage` 传给另一种语言的同一页面。网站不会把答题记录传给服务器。

## 图像与实验证据

- 创刊文章对应 Cheng Yin 和 Peng Zheng 的 [Balanced Sampling for Long-Horizon Decisions in Contact Tasks](papers/balanced-sampling.pdf)。[插接数据](assets/experiment/insertion.json) 来自图 2。三条轨迹每毫秒读取一次深度，单位为毫米。每个位姿记录尖端横向偏移 x、y（微米），以及快速腕和柔顺腕是否插入成功。两张剖面图对应图 1a。两次尝试的示例来自引言。
- JEPA 文章使用 [V-JEPA 2 ViT-L](https://huggingface.co/facebook/vjepa2-vitl-fpc64-256) 冻结权重。用相同的三张合成图各测试三种遮挡范围。结果仅描述这九个拼图，不代表视频评测或机器人控制能力。
- JEPA 专题中的船按匀速运动方程行驶，便于比较相同或不同扰动下的动作。它是教学模拟。
- 站点封面、点云图和拼图场景由 AI 生成。论文仿真帧、数据图和模型分数另行标明。Manrope 字体许可见 [SIL Open Font License](assets/fonts/OFL.txt)。

### 复算 JEPA 拼图

[实验脚本](experiments/score_jepa.py) 固定了模型版本。可在独立 Python 环境中安装脚本开头列出的依赖后运行以下命令。首次运行会下载约 1.3 GB 权重，也可在脚本后传入本地权重目录。

```sh
python3 experiments/score_jepa.py
node build.mjs
node checks.mjs
```

[结果文件](assets/experiment/jepa.json) 按场景及遮挡边长组织。五个候选依次为原图、水平镜像、异图、保留一圈原图的镜像、保留一圈原图的异图。普通模式比较下标 0、1、2，保留外沿时比较 0、3、4。

- `cosine` 为被遮挡位置的平均特征余弦相似度，`cells` 是逐格相似度乘 1,000 后取整，按行排列。
- `seam`、`inner_seam` 是外沿及向内 16 像素处的平均 RGB 绝对色差，数值越低越连贯。
- `max_prediction_delta` 检查同一场景与遮挡下，五种隐藏内容是否影响预测。上下文分支在第一次注意力运算前移除隐藏位置，评分分支才读取完整候选图。
