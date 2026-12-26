import {article} from '../../layout.mjs'
import {bars, range, select} from './_figures.mjs'

export const meta = t => ({
  path: 'blog/dflash-tree/',
  title: t('Does a bigger DFlash2 tree make a phone faster?', 'DFlash2 多猜几个词，手机就一定更快吗？'),
  description: t('Try spending three guesses on a single sentence. See why the best allocation depends as much on the chip as on the sentence.', '同一句话，先给模型三次猜测机会。试过几种分配方式，就能看出手机和笔记本为什么选了不同的树。'),
  date: '2026-12-27', group: 'models', kind: t('Inference', '推理系统'), authors: 'VI-Lab',
  demo: {id: 'draft-tree', label: t('Build a draft tree', '搭一棵候选树')},
  image: 'dflash-tree', cover: 'dflash-tree', alt: '',
  script: 'series/models/dflash-tree', style: 'series/models/models'
})

export function render(ctx, post, next) {
  const {t} = ctx
  const sections = {
    question: t('Three guesses', '三次猜测'),
    mechanism: t('Hardware', '硬件差异'),
    insight: t('The trade', '多猜的代价'),
    takeaway: t('A field test', '上机测试')
  }
  const body = `
    <section id="question">
      <h2>${t('What would you put after “turn”?', '“向”字后面接什么？')}</h2>
      <p>${t('Suppose a navigation assistant is about to say “turn”. It could continue with “left at the bridge” or “right after the bridge”. A small model gets three guesses while the expensive model is busy. Should it use all three on the most likely sentence, or reserve one for a different direction?', '导航助手刚说到“向”。接下来可能是“左转，过桥”，也可能是“右转，过桥”。趁大模型还在忙，小模型有三次猜测机会。是把三次都用来续写最可能的方向，还是留一次给另一边？')}</p>
      <p>${t('On December 21, 2026, <a href="https://www.liquid.ai/blog/lfm3-dflash2">Liquid AI released DFlash2 drafters for LFM3</a>. DFlash proposes candidates for several positions in parallel[@2602.06036]. DFlash 2 adds a selector that estimates how likely each candidate is given its parent[@dflash2]. Multiply those conditional probabilities down a path and you get the score that determines which nodes earn a place in the tree.', '2026 年 12 月 21 日，<a href="https://www.liquid.ai/blog/lfm3-dflash2">Liquid AI 为 LFM3 发布了 DFlash2 草稿模型</a>。DFlash 并行提出多个位置的候选[@2602.06036]。DFlash 2 加入选择器，估计每个候选在前一步已知时出现的概率[@dflash2]。沿路径把这些条件概率相乘，就得到筛选树节点的分数。')} ${t('The LFM3 report describes the underlying models[@2612.00514].', '基座模型家族见 LFM3 技术报告[@2612.00514]。')}</p>
      <figure class="experiment model-lab" id="draft-tree">
        <h3>${t('Cover the route the verifier wants','猜中验证模型要走的路线')}</h3>
        <p>${t('The upper branch is A and the lower one B. Keep the budget at three. Can you get both first moves into the tree?', '每处分岔上方是 A，下方是 B。把预算留在三个节点，想办法让两个开头都入选。')}</p>
        ${select('route', t('Verifier’s path','验证模型的路线'), ['A → A → A','B → A → A','A → B → A'],1)}
        <svg id="dt-graph" viewBox="0 0 458 340" role="img" aria-label="${t('Three levels of candidates, scored by path probability. Blue nodes are drafted, orange outlines trace matches.', '三层候选及其概率百分数。蓝色已入选，橙色描边是命中的路径。')}"></svg>
        ${range('confidence',t('Chance of A at each split','每次选 A 的概率'),50,95,85)}
        ${range('nodes',t('Nodes to verify','验证节点数'),1,14,3)}
        <p class="model-answer" id="draft-answer" aria-live="polite"></p>
        <figcaption>${t('Our binary example uses the same probability at each fork. Numbers are path probabilities. Blue nodes were selected. Orange outlines mark matches. We count accepted drafts only, excluding a token supplied by the verifier itself.', '教学树每次分岔使用相同概率。数字是整条路径的概率。蓝色节点已入选，橙色描边代表命中。这里只数采纳的草稿，不计验证模型自己提供的词元。')}</figcaption>
      </figure>
      <p>${t('At 85%, three nodes buy A, AA and AAA. Drop confidence to 60% and the tree buys A, B and AA. A verifier that starts with B can now keep its first guess. The tree stays connected because a child can never be more probable than its parent.', '当概率为 85% 时，三个位置给了 A、AA 和 AAA。降到 60%，入选的是 A、B 和 AA。如果验证路线从 B 开始，现在就能采纳第一个草稿。子节点的路径概率不会超过父节点，所以挑出的树天然连通。')}</p>
    </section>
    <section id="mechanism">
      <h2>${t('The phone took the wider tree', '手机选择了更大的树')}</h2>
      <p>${t('The real drafter was trained with a block size of 16, proposing up to 15 positions ahead. Several alternatives can occupy a single position. That explains how a 34-node tree can fit a 15-position horizon. During verification, a node sees the prompt and its ancestors. Letting it see a sibling would leak information from an alternative sentence.', '实际草稿模型用长度为 16 的块训练，一次前瞻 15 个位置。每个位置可以有多个候选，因此 15 个位置也能容纳 34 个节点。验证时每个节点只能看到提示和自己的祖先。若能看到兄弟节点，另一句候选的信息就混了进来。')}</p>
      ${bars(t('Text decoding at recommended sampling','推荐采样设置下的文本解码速度'),[
        [t('M5 Max · target only','M5 Max · 仅目标模型'),400,'400 tok/s'],
        [t('M5 Max · 15 nodes','M5 Max · 15 个节点'),1353,'1,353 tok/s',true],
        [t('Galaxy S26 Ultra · target only','Galaxy S26 Ultra · 仅目标模型'),40,'40 tok/s'],
        [t('Galaxy S26 Ultra · 34 nodes','Galaxy S26 Ultra · 34 个节点'),178,'178 tok/s',true]
      ],t('Liquid AI figures 4a and 5a. LFM3-1.7B at four bits, temperature 0.1, top-k 50 and repetition penalty 1.1. The five SpecForge sets receive equal weight. The phone baseline uses 50 prompts per set.', 'Liquid AI 图 4a、5a。四位 LFM3-1.7B，温度 0.1，top-k 50，重复惩罚 1.1。五组 SpecForge 测试等权，手机基线每组抽取 50 道题。') + ' [@liquidtree]')}
      <p>${t('Liquid AI tuned the tree separately for each device. The phone’s NPU had spare arithmetic capacity relative to its memory bandwidth. Verifying extra branches was comparatively cheap. The laptop moved data faster and benefited from a smaller tree. The two devices also used different four-bit formats and custom kernels.', 'Liquid AI 分别为两台设备调整了树的大小。手机 NPU 的计算能力相对内存带宽更富余，多验证几条分支的代价较小。笔记本搬运数据更快，用更小的树就很合适。两台设备的四位权重格式和定制算子也各有不同。')}</p>
    </section>
    <section id="insight">
      <h2>${t('Where did the 4.5× come from?', '4.5 倍从哪来？')}</h2>
      <p>${t('The phone goes from 40 to 178 tokens per second. The laptop goes from 400 to 1,353. The larger relative gain belongs to the slower device. Neither pair tells us how the same phone would do with 15 nodes. That comparison needs a sweep on one chip.', '手机从每秒 40 个词元升到 178 个，笔记本从 400 个升到 1,353 个。相对增幅更大的是速度较慢的设备。这两组数字都回答不了同一台手机改用 15 个节点会怎样，这需要在一块芯片上逐档测试。')}</p>
      <p>${t('Our favorite diagnostic is the time per verification round divided by the number of output tokens that survive it. A new branch helps only when the extra progress is worth its extra time. Counting accepted guesses alone rewards trees that can be expensive to check.', '我们更想看每轮验证耗时除以该轮实际推进的输出词元数。多出的进展抵得过多出的时间，新分支才有价值。只盯着采纳了几次，很容易偏爱验证起来很贵的树。')}</p>
    </section>
    <section id="takeaway" class="viewpoint">
      <h3>${t('Try it on a warm phone', '让手机热起来再测')}</h3>
      <p>${t('Replay the same prompts at several tree sizes without cooling the device between runs. Keep sampling and quantization fixed. Log time to first token separately from sustained decoding. For short navigation cues, a large throughput gain may arrive after the user has already heard the entire instruction.', '固定采样和量化方式，在同一台手机上改变树的大小，连续重放相同提示，轮次间不刻意降温。把首个词元的等待时间与持续解码速度分开记。对很短的导航提示，吞吐优势还没发挥出来，用户就已经听完整句话了。')}</p>
    </section>`
  return article(ctx, post, sections, body, next)
}
