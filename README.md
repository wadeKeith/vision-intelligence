# Vision Intelligence · VI-Lab

[English](https://yincheng429.cn/vision-intelligence/) / [中文](https://yincheng429.cn/vision-intelligence/zh/)

Bilingual, interactive writing about AI and robotics. The first article, [What happens after a robot misses?](https://yincheng429.cn/vision-intelligence/blog/balanced-sampling/), accompanies the Vision Intelligence preprint [Balanced Sampling for Long-Horizon Decisions in Contact Tasks](papers/balanced-sampling.pdf) by Cheng Yin and Peng Zheng.

## 本地预览

使用 Node.js 20 或更新版本，无需安装 npm 依赖。

```sh
node build.mjs
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
```

打开 [localhost:8080](http://localhost:8080/)。改动后重新运行构建命令。推送到 `main` 后，GitHub Pages 会构建并发布 `dist/`，无需提交生成的 HTML。

## 内容与数据

- `site/` 存放页面内容和共享模板。每个语言版本都是独立的静态 HTML，英文默认，中文位于 `/zh/`。
- `assets/experiment/insertion.json` 是论文图 2 用于可视化的数据。深度取自同一初始位姿的三条模拟轨迹，每毫秒一个读数，单位为毫米。每个位姿记录尖端横向偏移 x、y（微米），以及快速腕和柔顺腕是否插入成功。两张剖面图对应图 1a。
- 两次尝试的交互示例来自论文引言。示例概率和仿真测量分别标注。封面及点云插画为 AI 生成的概念图。
- Manrope 拉丁字体由站内托管，许可见 [SIL Open Font License](assets/fonts/OFL.txt)。
