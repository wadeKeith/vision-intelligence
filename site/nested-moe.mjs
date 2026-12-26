import {article} from './layout.mjs'

export const meta = t => ({
  path: 'blog/nested-moe/',
  title: t('What does Nested‑MoE lose at half capacity?', 'Nested‑MoE 少存一半专家，丢掉多少能力？'),
  description: t('Choose a model that fits your memory budget. A score that looks reassuring on average can hide a very different result on the task you care about.', '先挑一个内存放得下的模型，再检查你最在乎的那项任务。平均分保住了，单项表现也能保住吗？'),
  authors: 'VI-Lab',
  date: '2026-12-27',
  kind: t('Architecture', '模型架构'),
  group: 'models',
  demo: {id: 'memory-lab', label: t('Try the memory challenge', '挑战内存预算')},
  image: 'nested-moe', cover: 'nested-moe', script: 'nested-moe', style: 'nested-moe',
  alt: t('A modular cabinet of blue and orange drawers', '由蓝色和橙色抽屉组成的模块柜')
})

// Qwen3.5-35B-A3B, arXiv:2612.37744v1, Tables 1 and S20.
// Fields: expert count, BF16 GiB, nine benchmark scores, published mean.
const tests = ['MMStar', 'MathVision mini', 'MMMU', 'MMBench EN', 'MathVista mini',
  'ChartX QA', 'OmniSpatial', 'FrontierScience', 'GPQA Diamond']
const teacher = [256, 65.39, 78.71, 71.05, 80.56, 93.33, 86.40, 80.56, 59.03, 33.12, 75.25, 73.11]
const tiers = [
  [16, 9.11, 58.70, 34.21, 31.56, 75.64, 65.84, 56.42, 40.44, 0.00, 12.63, 41.72],
  [32, 12.86, 65.80, 58.88, 44.44, 80.61, 77.05, 69.01, 51.99, 1.88, 24.24, 52.66],
  [48, 16.61, 72.42, 63.16, 50.22, 84.82, 80.61, 70.92, 53.95, 6.88, 23.74, 56.30],
  [64, 20.36, 74.43, 70.07, 57.22, 86.71, 80.60, 73.44, 55.64, 9.38, 37.88, 60.60],
  [96, 27.87, 77.31, 72.37, 67.78, 89.45, 82.47, 74.05, 56.95, 26.25, 66.16, 68.09],
  [128, 35.37, 78.98, 70.72, 71.67, 91.74, 83.09, 73.70, 59.10, 32.50, 77.27, 70.97],
  [192, 50.38, 78.05, 72.04, 78.78, 92.67, 83.18, 75.00, 59.17, 38.12, 83.84, 73.43],
  [256, 65.39, 78.58, 71.71, 79.44, 93.09, 85.37, 75.09, 57.27, 41.88, 83.33, 73.97]
]

export function render(ctx, post, next) {
  const {t, icon} = ctx
  const paper = 'https://arxiv.org/html/2612.37744v1'
  const sections = {
    storage: t('Eight of 256', '每次挑 8 个'),
    recover: t('The training trick', '如何恢复性能'),
    scores: t('Nine different answers', '九个不同的答案'),
    choose: t('Picking a model', '怎么选模型')
  }
  const body = `
    <section id="storage">
      <h2>${t('Eight experts work. Why keep 256?', '每次只用 8 个专家，为什么要存 256 个？')}</h2>
      <p>${t('A token passing through a mixture-of-experts layer meets a router. For Qwen3.5-35B-A3B, that router picks eight specialists from a pool of 256. The next token might need a different eight. If you want all those options available immediately, you have to make room for the whole pool.', '一个词元经过混合专家层时，路由器会替它挑选专家。在 Qwen3.5-35B-A3B 里，路由器每次从 256 个专家中挑 8 个。下一个词元可能用到另一组。想让每种组合都能随时上场，就得给整个专家池留出空间。')}</p>
      <p>${t('The authors of <a href="https://arxiv.org/abs/2612.37744">Nested-MoE</a>, a preprint submitted on December 22, 2026, asked a more practical question. Can one checkpoint serve machines with very different memory budgets? They trained a family whose smaller members keep a subset of the larger members’ experts. Each token still gets eight.', '2026 年 12 月 22 日提交的预印本 <a href="https://arxiv.org/abs/2612.37744">Nested-MoE</a> 问了一个部署时常遇到的问题。能否只训练一份权重，给内存大小各异的设备使用？作者让小模型保留大模型专家的一部分，形成一组层层嵌套的模型。每个词元依然用 8 个专家。')}</p>
      <figure id="memory-lab" class="experiment nested-figure">
        <h3>${t('Can you fit under 30 GiB?', '能把权重装进 30 GiB 吗？')}</h3>
        <p>${t('Keep the nine-task mean at 68 or higher. Slide between the eight published exports and try to satisfy both conditions.', '九项平均分还要达到 68 分。拖动滑块，在论文给出的八档模型中找出同时满足两个条件的一档。')}</p>
        <div class="nm-machine">
          <div>
            <svg viewBox="0 0 256 256" role="img" aria-labelledby="pool-caption">
              <title id="pool-caption">${t('The set of retained experts in one layer. Eight orange squares illustrate one possible routing decision.', '一层中保留的专家。橙色方块表示一次示意路由选中的 8 个专家。')}</title>
              ${Array.from({length:256}, (_, i) => `<rect x="${16*(i%16)+1}" y="${16*Math.floor(i/16)+1}" width="14" height="14" rx="3" />`).join('')}
            </svg>
          </div>
          <div>
            <label for="pool">${t('Experts kept per layer', '每层保留的专家数')}</label>
            <output id="pool-count" for="pool">128 / 256</output>
            <div class="nm-legend"><i></i>${t('8 used by this token', '本次用到的 8 个专家')}</div>
            <button id="route-token" class="action">${icon('swap')} ${t('Try another token', '换一个词元')}</button>
          </div>
        </div>
        <input type="range" id="pool" min="0" max="7" step="1" value="5">
        <div class="nm-ticks" aria-hidden="true">${tiers.map(row => `<span>${row[0]}</span>`).join('')}</div>
        <div class="nm-limits" aria-live="polite">
          <div>${t('BF16 weights','BF16 权重')} <b id="nm-size">35.37 GiB</b></div>
          <div>${t('Mean score','九项均分')} <b id="nm-mean">70.97</b></div>
          <p id="nm-status"></p>
        </div>
        <figcaption>${t('The grid illustrates one layer. Blue and orange squares stay in memory. Gray experts are absent. The orange selection is illustrative. Changing it does not rerun a benchmark. The readouts use published scores and weight sizes for the entire model.', '方格代表一层。蓝色和橙色专家都留在内存中，灰色专家已移除。橙色分组仅作路由示意，换词元不会重新跑评测。下方读数取自论文报告的整模型权重大小和得分。')} <a href="${paper}#A5.T20">${t('Table S20','表 S20')}</a></figcaption>
      </figure>
      <p>${t('At 96 experts the weights occupy 27.87 GiB and the mean reaches 68.09. Try making room for just 32 more experts per layer. The score rises to 70.97, but the weights now take 35.37 GiB. Those last 2.88 points cost 7.50 GiB.', '保留 96 个专家时，权重占 27.87 GiB，均分刚好有 68.09。试着每层再加 32 个专家。分数上升到 70.97，权重也涨到 35.37 GiB。多出的 2.88 分，花了 7.50 GiB。')}</p>
      <p>${t('Why does half a pool still need more than half the memory? The image encoder, embeddings and shared parts stay in place. <a href="' + paper + '#A1.SS2">Appendix A.2</a> estimates 5.35 GiB in fixed weights plus about 0.2345 GiB per unit of expert budget across all layers. These numbers exclude the KV cache, activations and auxiliary multi-token prediction tensors.', '专家少了一半，为什么内存仍超过原来的一半？图像编码器、嵌入层等共享部分都还在。按<a href="' + paper + '#A1.SS2">附录 A.2</a> 的近似公式，固定权重占 5.35 GiB，每层各多留 1 个专家，整个模型就再增加约 0.2345 GiB。这个口径排除了 KV 缓存、激活和多词元预测辅助张量。')}</p>
    </section>
    <section id="recover">
      <h2>${t('Which expert would you give up first?', '先舍弃哪个专家？')}</h2>
      <p>${t('Counting how often each expert fires misses something important. Two experts can reinforce each other or cancel each other out. The authors begin with the full set and estimate how removing an expert would change the layer’s output, taking previous removals into account. They recalibrate on 300 multimodal reasoning traces at each budget transition and protect positions near the end of answers.', '只看调用次数会漏掉一个关键信息。两个专家的输出可能互相加强，也可能相互抵消。作者从完整集合开始，逐一估计移除某个专家会给层输出带来多大变化，同时把此前已经移除的专家算进去。每跨一档预算都用 300 条多模态推理轨迹重新校准，并特别保护回答收尾阶段的位置。')}</p>
      <p>${t('Once the order is fixed, two sizes train together on the same teacher responses. If the smaller one independently produces a verified answer, the larger one cannot directly update the expert weights they share on that prompt. The router can still learn. After 125 updates with the vision encoder frozen, the team exports all eight sizes from the same checkpoint.', '确定排序后，两个不同大小的子模型一起学习相同的教师回答。如果小模型自己作答并通过校验，大模型在这道题上的梯度就不能直接改写双方重叠的专家权重。路由器仍可以学习。作者冻结视觉编码器，做了 125 次更新，再从同一份权重中导出八种尺寸。')} <a href="${paper}#A1.T1">${t('Training procedure, Table S1', '训练步骤见表 S1')}</a></p>
    </section>
    <section id="scores">
      <h2>${t('What did the average hide?', '平均分藏起了什么？')}</h2>
      <p>${t('With 128 experts, the weights shrink by 45.9% and the model retains 97.1% of the frozen teacher’s mean score. Divide 70.97 by 73.11 to check it. Now compare the same export with the full model after recovery training. Its mean reached 73.97. The very same 128-expert model now retains 95.9%.', '专家池减半至 128 个后，权重体积减少 45.9%，模型保住了冻结教师平均分的 97.1%。拿 70.97 除以 73.11 就能验证。再把参照换成恢复训练之后的完整模型，它的均分达到了 73.97。同一个 128 专家模型，保留率就变成了 95.9%。')}</p>
      <figure class="experiment nested-figure" id="nm-comparison">
        <h3>${t('Change the reference model','换一个参照模型')}</h3>
        <div class="nm-switch">
          <label for="nm-tier">${t('Export','导出模型')}
            <select id="nm-tier">${tiers.map(([n],i) => `<option value="${i}"${n===128?' selected':''}>M${n}</option>`).join('')}</select>
          </label>
          <label for="nm-ref">${t('Compare with','对比对象')}
            <select id="nm-ref">
              <option value="teacher">${t('Frozen teacher','冻结教师')}</option>
              <option value="full">${t('Recovered M256','恢复后的 M256')}</option>
            </select>
          </label>
        </div>
        <p id="nm-ratio" aria-live="polite"></p>
        <div class="nm-deltas">
          <div class="nm-axis"><div><span id="nm-low">−10</span><span>0</span><span id="nm-high">+10</span></div></div>
          ${tests.map(name => `<div class="nm-row">
            <span>${name}</span><i aria-hidden="true"><em></em></i><b></b>
          </div>`).join('')}
        </div>
        <figcaption>${t('Each bar shows the export’s score minus the reference in points. The two ends of the scale adjust to the largest gap in the selected comparison. Each benchmark has one vote in the mean. The authors evaluated 12,034 examples per export across seven multimodal and two text-only benchmarks, without retries.', '每条柱表示导出模型得分减去参照得分，单位为分。坐标轴按当前比较中最大的绝对分差调整。九项评测在均分中权重相同。作者对每个模型评估 12,034 道题，覆盖七项多模态和两项纯文本评测，不重试。')} <a href="${paper}#S4.T1">${t('Table 1','表 1')}</a> · <a href="${paper}#A2.T4">${t('Table S4','表 S4')}</a> · <a href="${paper}#A5.T20">${t('Table S20','表 S20')}</a></figcaption>
      </figure>
      <p>${t('Against the frozen teacher, M128 drops 8.89 points on MMMU[@2311.16502] and 6.86 on ChartX QA[@2402.12185], yet gains 2.02 on GPQA Diamond[@2311.12022]. The mean loses 2.14 points. The last decimal can distract from how differently these tasks responded.', '相比冻结教师，M128 在 MMMU[@2311.16502] 上少了 8.89 分，在 ChartX QA[@2402.12185] 上少了 6.86 分，GPQA Diamond[@2311.12022] 却高了 2.02 分。合起来看，均分只降了 2.14 分。盯着小数点后的保留率，容易忽视不同任务的差异。')}</p>
      <details class="aside-note" id="nm-source">
        <summary>${t('Inspect the reported scores','查看论文报告的分数')} ${icon('plus')}</summary>
        <div class="nm-table" tabindex="0" role="region" aria-label="${t('Benchmark scores, scroll horizontally', '各项评测分数，可横向滚动')}">
          <table>
            <thead><tr><th scope="col">${t('Model','模型')}</th><th scope="col">GiB</th>${tests.map(n=>`<th scope="col">${n}</th>`).join('')}<th scope="col">${t('Mean','均分')}</th></tr></thead>
            <tbody>${[teacher,...tiers].map(([n,...values], i)=>`<tr><th scope="row">${i ? 'M' + n : t('Teacher','冻结教师')}</th>${values.map(x=>`<td>${x.toFixed(2)}</td>`).join('')}</tr>`).join('')}</tbody>
          </table>
        </div>
        <p>${t('The means come directly from the paper. Rounding individual benchmark scores before averaging can shift the last digit.', '均分直接取自论文。把各项已舍入的分数再平均，末位可能有差别。')}</p>
      </details>
    </section>
    <section id="choose">
      <h2>${t('Which model would we ship?', '我们会选哪一档？')}</h2>
      <aside class="viewpoint">
        <h3>${t('Our take','VI-Lab 的看法')}</h3>
        <p>${t('For a chart-reading assistant, we would start by testing M96 against M128. In this table the smaller export actually edges ahead on ChartX QA, 74.05 to 73.70. A gap that small needs a second look on our own charts. We would spend the saved memory on higher-resolution inputs only if a side-by-side test showed fewer mistakes reading small labels.', '如果要做一个读图表的助手，我们会先对比 M96 和 M128。表中更小的那档在 ChartX QA 上还略高，74.05 对 73.70。差距这么小，值得拿自己的图表再测一次。我们还想用省下来的内存换更高的输入分辨率，看看能否减少小字号标签的误读，再决定怎么部署。')}</p>
      </aside>
      <p>${t('For a closer look, the authors share their','想继续复算，可以查看作者公开的')} <a href="https://github.com/Transl9/Nested-MoE">${t('code','代码')}</a> ${t('and','和')} <a href="https://huggingface.co/collections/Transl/nested-moe">${t('checkpoints','模型权重')}</a>${t('. The figures here use the paper’s published measurements.', '。这里的图表采用论文公开数值。')}</p>
    </section>`
  return article(ctx, post, sections, body, next)
}
