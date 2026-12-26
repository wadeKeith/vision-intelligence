import {article} from '../../layout.mjs'
import {bars, range, select} from './_figures.mjs'

export const meta = t => ({
  path: 'blog/causal-vit/',
  title: t('How many frames must CausalViT keep after a million visual tokens?', '看了百万个视觉词元，还要记住多少帧？'),
  description: t('Scrub a tiny film and look for an impossible clue from the future. Then separate the cost of watching a frame from the cost of passing it on.', '拖动一段迷你胶片，找出不该出现的未来线索。再把看一帧的开销与把它交给语言模型的开销分开。'),
  date: '2026-12-27', group: 'models', kind: t('Vision encoders', '视觉编码器'), authors: 'VI-Lab',
  demo: {id: 'frame-mask', label: t('Inspect the frames', '查看时间窗口')},
  image: 'causal-vit', cover: 'causal-vit', alt: '',
  script: 'series/models/causal-vit', style: 'series/models/models'
})

export function render(ctx, post, next) {
  const {t} = ctx
  const sections = {
    question: t('Time order', '时间顺序'),
    mechanism: t('Two memories', '两种记忆'),
    insight: t('Selection', '筛选效果'),
    takeaway: t('A replay test', '回放实验')
  }
  const body = `
    <section id="question">
      <h2>${t('Could yesterday’s picture change tomorrow?', '明天的画面能改变昨天的特征吗？')}</h2>
      <p>${t('A camera watches a cup slide across a counter. At frame six the cup is close to the edge. At frame seven a hand catches it. Ask what the system knew at frame six. If the features for the cup already incorporate the rescue, your test of anticipation has quietly become a test of hindsight.', '摄像机拍到一个杯子在台面滑动。第六帧，杯子快到边缘了。第七帧，一只手接住了它。现在问系统第六帧时知道什么。如果杯子的特征已经包含了那次接住的动作，这道预判题就悄悄变成了回顾题。')}</p>
      <p>${t('The <a href="https://arxiv.org/abs/2612.11463">CausalViT technical report</a> appeared on December 7, 2026 and was revised on December 14. Its encoder lets visual patches within a frame use each other’s information in both directions. Between frames, information flows only forward in time. A patch can use the other side of the current image without looking at tomorrow’s frame.', '<a href="https://arxiv.org/abs/2612.11463">CausalViT 技术报告</a>于 2026 年 12 月 7 日发布，12 月 14 日更新。同一帧内，图像块之间可以双向交流。跨越帧边界时，信息只能沿时间向前流动。一个图像块可以看到当前画面的另一边，同时看不到下一帧。')}</p>
      <figure class="experiment model-lab" id="frame-mask">
        <h3>${t('Stop the film at frame six','把胶片停在第六帧')}</h3>
        <p>${t('The catch happens in frame seven. Which attention rule gives it away too early?', '第七帧才接到杯子。哪种注意力规则提前泄露了结果？')}</p>
        ${select('visibility',t('Visibility rule','可见范围'),[t('All frames','全部帧'),t('Past and present','过去及当前'),t('Only this frame','仅当前帧')])}
        <div id="filmstrip" aria-hidden="true"></div>
        ${range('frame',t('Current frame','当前帧'),1,10,6)}
        <p id="frame-answer" class="model-answer" aria-live="polite"></p>
        <figcaption>${t('Blue frames may supply information. Gray frames are hidden. The orange outline marks the query frame. We draw access rules to illustrate causality, not the model’s actual attention scores or its storage layout.', '蓝色帧可以提供信息，灰色帧被挡住，橙色外框标记当前查询帧。这里画的是时间因果关系，不代表实测注意力分数或模型内部的存储布局。')}</figcaption>
      </figure>
    </section>
    <section id="mechanism">
      <h2>${t('A fixed state and a moving neighborhood', '固定状态与移动邻域')}</h2>
      <p>${t('An encoder that remembers every earlier patch could obey this rule and still exhaust memory. CausalViT uses three Kimi Delta Attention[@2510.26692] blocks per Mixture-of-Time Attention block. The former carry a fixed-size recurrent state over long stretches. The latter give a direct path to a bounded neighborhood of recent information. Older frames can influence the present even when the encoder no longer holds each of them separately.', '即便遵守时间方向，把之前每个图像块全都存下来仍然会耗尽内存。CausalViT 中 Kimi Delta Attention[@2510.26692] 与 Mixture-of-Time Attention 模块的比例为三比一。前者用固定大小的递归状态传递长期信息，后者提供直接访问近期有限邻域的路径。即使编码器早已不再逐帧保存旧画面，那些画面仍有可能影响现在。')}</p>
      <p>${t('“One million tokens” therefore gives no fixed number of frames. A stream’s resolution and tokenization decide how many visual tokens arrive per frame. A separate decision determines which of those tokens the language model gets. The paper calls the component that makes that choice PatchSelector.', '因此，“百万词元”并没有对应一个固定的帧数。每帧产生多少视觉词元，取决于分辨率和分词方式。另一个单独的决策是把哪些词元送进语言模型。论文把负责这项工作的组件称为 PatchSelector。')}</p>
    </section>
    <section id="insight">
      <h2>${t('Who learned to live with fewer tokens?', '究竟是谁学会了少看一些？')}</h2>
      ${bars(t('Mean score before and after adapting the decoder','适配语言解码器前后的平均分'),[
        [t('Before · all tokens','适配前 · 全部词元'),57.36,'57.36'],
        [t('Before · keep 40%','适配前 · 保留 40%'),55.34,'55.34',true],
        [t('After · all tokens','适配后 · 全部词元'),57.85,'57.85'],
        [t('After · keep 40%','适配后 · 保留 40%'),57.63,'57.63',true]
      ],t('Table 5 uses a Qwen3.5-4B language model and averages Video-MME[@2405.21075], MMVU[@2501.12380] and LVBench[@2406.08035]. Only the student language model is updated during D2S-OPD. The encoder, projector and selector stay frozen.', '表 5 使用 Qwen3.5-4B 语言模型，取 Video-MME[@2405.21075]、MMVU[@2501.12380] 和 LVBench[@2406.08035] 三项平均分。D2S-OPD 只更新学生语言模型，编码器、投影层与筛选器均冻结。') + ' [@2612.11463]',60)}
      <p>${t('Keeping 40% of the tokens costs 2.01 points before adaptation, using the authors’ unrounded difference. Afterwards the gap is 0.22 points against the adapted full-input model. The selector stayed the same. Its apparent quality changed because its reader learned to use a thinner stream.', '保留 40% 词元时，按作者未舍入的差值，适配前损失 2.01 分。适配后相对同一适配版本的完整输入，差距缩到 0.22 分。筛选器始终没变。变化的是读出这些信息的模型，它学会了使用更稀疏的输入。')}</p>
      <p>${t('A different experiment in <a href="https://arxiv.org/html/2612.11463v3">Table 6 and Section 6.3</a> transfers the selector to a large language model without adapting it. At 256K, the reported 2.23× gain concerns language-model prefill. It does not time the camera, visual encoder and final answer together.', '<a href="https://arxiv.org/html/2612.11463v3">表 6 与第 6.3 节</a>里的另一项实验把筛选器直接迁移到大规模语言模型，没有再适配。256K 设置下报告的 2.23 倍加速针对语言模型的预填充环节，没有把摄像头、视觉编码器和答案生成合在一起计时。')}</p>
      <p>${t('A frame can stay available in memory and still lose its most useful patch during selection. In the cup example, preserving the countertop and deleting the fingertips would leave the model with the right setting but the wrong evidence.', '一帧即使在记忆里还有痕迹，也可能在筛选时丢掉最有用的图像块。以这个杯子为例，若保留了台面却删掉指尖，模型就认得场景，却缺少判断结局需要的证据。')}</p>
    </section>
    <section id="takeaway" class="viewpoint">
      <h3>${t('Change just the ending', '只改结尾再测一次')}</h3>
      <p>${t('Make two clips identical through frame six. Catch the cup in one and let it fall in the other. Compare the features available before the split with preprocessing and random seeds fixed. Then time the full system at several retention rates. Check separately how often it preserves the few pixels where the hand first appears.', '做两段前六帧完全相同的视频。一段接住杯子，另一段让它掉下去。固定预处理和随机种子，对比分歧发生前系统能拿到的特征。随后在几档保留率下测完整系统用时，另外统计手刚出现时那一小片像素是否还能被保留。')}</p>
    </section>`
  return article(ctx, post, sections, body, next)
}
