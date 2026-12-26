# Vision Intelligence · VI-Lab

[English](https://yincheng429.cn/vision-intelligence/) / [中文](https://yincheng429.cn/vision-intelligence/zh/)

Interactive essays and experiments on how machines see, learn, and act. Every story is available in English and Chinese.

| 内容 | English | 中文 |
| --- | --- | --- |
| 创刊研究 | [What happens after a robot misses?](https://yincheng429.cn/vision-intelligence/blog/balanced-sampling/) | [机器人失手之后，还能再试一次吗？](https://yincheng429.cn/vision-intelligence/zh/blog/balanced-sampling/) |
| 互动文章 | [What does JEPA see behind a mask?](https://yincheng429.cn/vision-intelligence/blog/jepa/) | [遮住画面之后，JEPA 看见了什么？](https://yincheng429.cn/vision-intelligence/zh/blog/jepa/) |
| 专题 | [JEPA, from images to actions](https://yincheng429.cn/vision-intelligence/topics/jepa/) | [JEPA，从图像到行动](https://yincheng429.cn/vision-intelligence/zh/topics/jepa/) |

## 本地预览与发布

在仓库根目录使用 Node.js 20 或更新版本，无需安装 npm 依赖。网站构建和访问都无需模型权重。

```sh
node build.mjs
node checks.mjs
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
```

打开 [localhost:8080](http://localhost:8080/)。编辑后重新构建。每次推送到 `main`，GitHub Pages 会验证双语页面、内部链接与文章数据，然后发布 `dist/`。不用提交生成的 HTML。

### 新增双语文章

1. 参照 [观点文章](site/jepa.mjs) 或 [研究文章](site/balanced-sampling.mjs)，在 `site/` 新建模块。`meta(t)` 提供文章信息，`render(ctx, post, next)` 返回正文。各段用 `t(英文, 中文)` 并列编写。两版共用相同的章节 ID，切换语言可定位到对应章节。
2. 路径采用 `blog/<slug>/`。封面、分享图、交互脚本和公开实验数据放在 `assets/`。用 `ctx.root` 引用资源，用 `ctx.home` 引用当前语言下的其他页面。研究文章可附 `pdf` 和 `citation`，观点文章可独立发布或关联 `topic`。
3. 在 [build.mjs](build.mjs) 导入模块并加入 `posts` 数组。数组顺序即首页顺序。构建并执行检查后，分别预览桌面和手机页面。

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
