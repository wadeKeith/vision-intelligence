import {article} from '../../layout.mjs'
import {bars, range} from './_figures.mjs'

export const meta = t => ({
  path: 'blog/ling-hybrid/',
  title: t('Inside the nine layers that set Ling 3.3 apart', '拆开 Ling 3.3 里特殊的九层'),
  description: t('Count the attention layers, then assign each one a price. A small minority can consume most of the budget.', '先数注意力层，再给每种层标一个价格。数量上的少数，可能占掉大半预算。'),
  date: '2026-12-27', group: 'models', kind: t('Architecture', '模型架构'), authors: 'VI-Lab',
  demo: {id: 'hybrid-meter', label: t('Price the layers', '给每层计价')},
  image: 'ling-hybrid', cover: 'ling-hybrid', alt: '',
  script: 'series/models/ling-hybrid', style: 'series/models/models'
})

export function render(ctx, post, next) {
  const {t} = ctx
  const sections = {
    question: t('The pattern', '排列规律'),
    mechanism: t('The split', '成本分布'),
    insight: t('A comparison', '版本对比'),
    takeaway: t('Where to start', '从哪里测起')
  }
  const body = `
    <section id="question">
      <h2>${t('Seven steps, then a lookup', '七步之后，查一次历史')}</h2>
      <p>${t('Suppose a model has read the first 900 pages of a manual. Its next token could depend on the overall topic of the chapter, or on a part number printed exactly once. Carrying forward a summary and looking up earlier positions offer two very different ways to use those pages.', '设想模型已经读完一本手册的前 900 页。下一个词元可能取决于整章在讲什么，也可能取决于只印过一次的零件编号。持续更新一份摘要、回头查找某个位置，是使用这些页面的两种不同方式。')}</p>
      <p>${t('InclusionAI published <a href="https://huggingface.co/inclusionAI/Ling-3.3-flash/commits/main">Ling-3.3-flash on December 24, 2026</a>. Its <a href="https://huggingface.co/inclusionAI/Ling-3.3-flash">model card</a> describes 63 KDA[@2510.26692] layers and nine CSA layers. The <a href="https://huggingface.co/inclusionAI/Ling-3.3-flash/blob/main/config.json">layer_group_size array</a> repeats seven ones and a zero nine times. Counting from one, the exceptions land at 8, 16 and every eighth layer through 72.', 'inclusionAI 在 <a href="https://huggingface.co/inclusionAI/Ling-3.3-flash/commits/main">2026 年 12 月 24 日发布 Ling-3.3-flash</a>。<a href="https://huggingface.co/inclusionAI/Ling-3.3-flash">模型卡</a>列出 63 层 KDA[@2510.26692] 和 9 层 CSA。<a href="https://huggingface.co/inclusionAI/Ling-3.3-flash/blob/main/config.json">配置中的 layer_group_size</a> 把七个 1 加一个 0 重复了九次。从 1 开始计数，特殊位置就落在第 8、16 层，一直到第 72 层。')}</p>
      <p>${t('KDA carries a recurrent state forward. Sparse attention has a different option. Its indexer can select a subset of earlier information for attention to read directly. The card lists 32 indexer heads, a compression ratio of four and a top-k of 2,048. Those are settings for selection. They tell us little about whether the right part number made it into the selection.', 'KDA 把递归状态一路往后传。稀疏注意力另有办法。索引器可以从先前的信息中选出一部分，供注意力直接读取。模型卡列出 32 个索引头、4 倍压缩比和 2,048 的 top-k。它们描述选择机制，至于那个零件编号有没有刚好被选中，还得另测。')}</p>
    </section>
    <section id="mechanism">
      <h2>${t('The small group can dominate', '少数层也能占大头')}</h2>
      <p>${t('Imagine a profiler that charges one unit for each KDA attention operation. Give a CSA operation a price of your choosing. How expensive would it have to be for those nine orange layers to use half the attention budget?', '假设每层 KDA 的注意力运算花一个单位。现在由你给 CSA 标价。橙色的九层要多贵，才会吃掉一半注意力预算？')}</p>
      <figure id="hybrid-meter" class="experiment model-lab">
        <h3>${t('Find the equal split','找到五五开的价格')}</h3>
        <div class="hybrid-layers" role="img" aria-label="${t('Nine groups of seven KDA layers and one CSA layer. Read each row from left to right.', '九组，每组含七层 KDA 与一层 CSA。每行由左向右读。')}">
          ${Array.from({length:72},(_,i)=>`<span>${i+1}</span>`).join('')}
        </div>
        ${range('price',t('Price per CSA layer in KDA units','一层 CSA 相当于几层 KDA'),1,16,4,0.5)}
        <div class="model-kpis"><span>KDA <b id="kda-share"></b></span><span>CSA <b id="csa-share"></b></span></div>
        <div class="hybrid-strip" aria-hidden="true"><i></i></div>
        <p id="hybrid-answer" class="model-answer" aria-live="polite"></p>
        <figcaption>${t('The arrangement follows the released configuration. Prices are hypothetical. This sum covers attention operations alone and assumes no overlap across layers.', '排列采用发布配置，单价由读者假设。这里只把注意力运算逐层相加，不考虑重叠。')} [@lingconfig]</figcaption>
      </figure>
      <p>${t('At a relative price of seven, nine CSA operations cost 63 units together. That matches the 63 KDA operations. At ten, CSA takes almost 59%. Layer counts alone cannot predict latency because the price can change with sequence length, batch size and the implementation of the indexer.', '相对单价设成 7 时，九层 CSA 一共花 63 个单位，刚好和 63 层 KDA 持平。设成 10 时，CSA 占比接近 59%。光数层没法推断耗时，因为序列长度、批量大小和索引器的具体实现都会改变这个价格。')}</p>
    </section>
    <section id="insight">
      <h2>${t('Was the ratio responsible for the improvement?', '能把涨分归功于这个比例吗？')}</h2>
      <p>${t('The <a href="https://huggingface.co/inclusionAI/Ling-3.2-flash">previous Ling-3.2-flash</a> also had 63 KDA layers. Its other nine used gated MLA[@2405.04434]. Both releases list 560 billion total parameters and 25 billion active per token. The same split survived a change in the actual operation filling those nine positions.', '上一版 <a href="https://huggingface.co/inclusionAI/Ling-3.2-flash">Ling-3.2-flash</a> 也有 63 层 KDA，另外九层用的是带门控的 MLA[@2405.04434]。两个版本都列出 5,600 亿总参数，每个词元激活 250 亿。比例没有动，填进那九个位置的运算却变了。')}</p>
      ${bars(t('Two ways to score factual answers','回答事实问题的两种分数'),[
        [t('3.2 · accuracy','3.2 · 正确率'),31.8,'31.8%'],
        [t('3.3 · accuracy','3.3 · 正确率'),34,'34.0%'],
        [t('3.2 · hallucination rate','3.2 · 幻觉率'),34.7,'34.7%',true],
        [t('3.3 · hallucination rate','3.3 · 幻觉率'),20.8,'20.8%',true]
      ],t('AA-Omniscience results reported on the Ling-3.3-flash model card. Lower is better for the orange bars. The chart starts at zero and ends at 40%.','Ling-3.3-flash 模型卡报告的 AA-Omniscience 成绩。橙色指标越低越好，横轴为 0%–40%。') + ' [@lingcard]',40)}
      <p>${t('Accuracy rose by 2.2 percentage points. The hallucination rate fell by 13.9 points. Calling the latter a 40% reduction is correct in relative terms. Calling it a 40-point jump in knowledge would turn a different metric into a different claim. These release comparisons cannot isolate the contribution of CSA either.', '正确率提高了 2.2 个百分点，幻觉率下降了 13.9 个百分点。把后者说成相对降低约 40% 是合理的。若把它写成知识水平提高 40 个百分点，换了指标，也换了结论。仅凭这两版的成绩，同样分离不出 CSA 的贡献。')}</p>
      <p>${t('At a scale of one million positions, even a perfectly functioning selector has to prioritize. A useful stress case places two similar part numbers close together, then asks for just one of them after a long unrelated passage.', '面对百万级的位置，即使选择器运行完全正常，也必须排出优先级。可以把两个非常相似的零件编号写在一起，隔一大段无关文字后，只追问其中的一个。')}</p>
    </section>
    <section id="takeaway" class="viewpoint">
      <h3>${t('Run the part-number test', '真的试一次零件编号')}</h3>
      <p>${t('Plant a unique part number once, move it through the manual and hold the final question fixed. Record retrieval accuracy and attention time separately. A rising latency curve calls for profiling the nine layers. A falling accuracy curve calls for checking which positions the indexer actually selected.', '只放入一次独特的零件编号，改变它在手册里的位置，最后的问题保持不动。把检索正确率和注意力耗时分开记录。若耗时上升，就去测九层各自的时间。若正确率下降，则去核对索引器实际选择了哪些位置。')}</p>
    </section>`
  return article(ctx, post, sections, body, next)
}
