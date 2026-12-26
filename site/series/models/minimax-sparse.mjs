import {article} from '../../layout.mjs'
import {bars, range, select} from './_figures.mjs'

export const meta = t => ({
  path: 'blog/minimax-sparse/',
  title: t('Where MiniMax’s 8× speedup ends', 'MiniMax 的 8 倍加速到哪一步为止'),
  description: t('Give a kernel eight times the throughput, then put the rest of a request back on the clock. Can you cut total latency in half?', '给一个算子八倍吞吐，再把请求的其余环节放回计时器。延迟能减半吗？'),
  date: '2026-12-27', group: 'models', kind: t('Long context', '长上下文'), authors: 'VI-Lab',
  demo: {id: 'sparse-time', label: t('Split the clock', '拆分耗时')},
  image: 'minimax-sparse', cover: 'minimax-sparse', alt: '',
  script: 'series/models/minimax-sparse', style: 'series/models/models'
})

export function render(ctx, post, next) {
  const {t} = ctx
  const sections = {
    question: t('The numerator', '分子是什么'),
    mechanism: t('The clock', '看总耗时'),
    insight: t('Two layers ahead', '提前两层'),
    takeaway: t('A fair comparison', '测量方式')
  }
  const body = `
    <section id="question">
      <h2>${t('Eight times as much of what?', '什么变成了八倍？')}</h2>
      <p>${t('Put two timers on a language model. Start the first when the user clicks Send and stop it when the reply finishes. Start the other only when the GPU is doing sparse attention. A spectacular improvement on the second timer can be hard to spot on the first.', '给语言模型准备两块秒表。第一块从用户点发送开始，等回答结束才停。另一块只在 GPU 执行稀疏注意力时走动。第二块秒表上的巨大改善，在第一块上却可能很难察觉。')}</p>
      <p>${t('The <a href="https://arxiv.org/abs/2612.07395">MiniMax Sparse Attention 2 paper</a>, submitted on December 4, 2026, reports an eightfold increase in useful floating-point operations per second for its FP8 decoding attention kernel relative to MSA. The distinction between a rate and an elapsed time matters here. We need to know how many operations each implementation actually has to perform.', '2026 年 12 月 4 日提交的 <a href="https://arxiv.org/abs/2612.07395">MiniMax Sparse Attention 2 论文</a>报告，FP8 解码时，稀疏注意力算子每秒完成的有效浮点运算量达到上一代 MSA 的八倍。要从速率推算耗时，还需要知道两套实现各自要做多少运算。')}</p>
      ${bars(t('Sparse attention throughput relative to MSA','相对上一代 MSA 的稀疏注意力吞吐'),[
        [t('BF16 · training forward','BF16 · 训练前向'),3.98,'3.98×'],
        [t('BF16 · training backward','BF16 · 训练反向'),1.54,'1.54×'],
        [t('FP8 · prompt prefill','FP8 · 提示词预填充'),4.48,'4.48×',true],
        [t('FP8 · token decoding','FP8 · 逐词元解码'),8,'8.00×',true]
      ],t('Figure 13 uses the head configuration of each model. The numerator includes useful attention work, including probability recomputation in the backward pass. Each row has its own MSA baseline.','图 13 采用各模型自己的注意力头配置。有效运算量包括反向传播时重新计算概率的部分。每行分别对照 MSA 在同类工作中的表现。') + ' [@2612.07395]')}
    </section>
    <section id="mechanism">
      <h2>${t('Spend 100 milliseconds', '把 100 毫秒花在哪里？')}</h2>
      <p>${t('Imagine a 100 ms decoding interval with 20 ms of attention and 80 ms of other work. Assume attention has the same arithmetic work after the change. Even at eight times the rate, the interval shrinks to 82.5 ms. The unchanged 80 ms sets a floor. Try finding the smallest original attention share that lets you halve the interval.', '假设一段解码花 100 毫秒，其中注意力占 20 毫秒，其余工作占 80 毫秒。先设改动前后的注意力运算量相同。即使速率翻到八倍，整段也只会缩短到 82.5 毫秒。那 80 毫秒给总耗时设了下限。试试注意力占比至少要多少，才能让耗时减半。')}</p>
      <figure class="experiment model-lab" id="sparse-time">
        <h3>${t('Race the 50 ms deadline','挑战 50 毫秒上限')}</h3>
        ${select('rate',t('Kernel rate ratio','算子吞吐倍数'),['8.00× · FP8 decode','4.48× · FP8 prefill','3.98× · BF16 forward','1.54× · BF16 backward'])}
        ${range('share',t('Original attention share','原先注意力占比'),0,100,20)}
        ${range('work',t('New work ÷ old work','新运算量 ÷ 旧运算量'),0.5,2,1,0.1)}
        <div class="model-well" id="sparse-bars">
          <p>${t('Before','改动前')} <b>100 ms</b></p><div><i></i><em></em></div>
          <p>${t('After','改动后')} <b id="new-time"></b></p><div><i></i><em></em></div>
        </div>
        <p id="speedup" class="model-answer" aria-live="polite"></p>
        <figcaption>${t('Blue is unchanged work. Orange is attention. The dashed line is 50 ms. We apply each reported rate to a hypothetical 100 ms interval for that workload, with no overlap. These are calculated examples.', '蓝色代表不变的工作，橙色代表注意力，虚线为 50 毫秒。把各项报告速率分别代入该类任务的假想 100 毫秒区间，假设没有并行重叠。这里展示计算示例。')}</figcaption>
      </figure>
      <p>${t('With equal work, every millisecond originally spent on attention saves seven eighths of a millisecond. Saving 50 therefore requires 50 × 8 / 7, about 57.14 ms. A slider with whole percentages first clears the target at 58%. Double the new work and that threshold rises to 67%.', '运算量相同时，原来每花 1 毫秒算注意力，现在可以省下 7/8 毫秒。想省 50 毫秒，原先至少要占 50 × 8 / 7，约 57.14 毫秒。滑块按整数调整，第一次达标在 58%。把新的运算量调成两倍，整数门槛就升到了 67%。')}</p>
    </section>
    <section id="insight">
      <h2>${t('Start fetching before you need the data', '等用到才去取，就晚了')}</h2>
      <p>${t('One detail of <a href="https://arxiv.org/html/2612.07395v1">MSA2</a> breaks the simplicity of our stopwatch example. The indexer can use a hidden state from two layers earlier. It gets a head start on selecting blocks and fetching their keys and values. Some of that work can happen while other kernels run. A millisecond of work that finishes under another operation may add nothing to the critical path.', '<a href="https://arxiv.org/html/2612.07395v1">MSA2</a> 的一项设计打破了秒表练习中的简化假设。索引器可以利用提前两层的隐藏状态，抢先挑选块并读取键和值。其中一部分工作能和其他算子同时进行。如果这一毫秒完全被别的计算覆盖，它就不一定会延长关键路径。')}</p>
      <p>${t('That is why we would look at uncovered waiting time as well as kernel throughput. A faster indexer matters most when an attention kernel is stalled behind it. Speeding it up after the stall disappears may change a profiler’s table without changing a user’s wait.', '因此我们还会看有多少等待时间没被其他计算覆盖。当注意力算子卡在索引器后面时，加速索引器很有价值。等这段等待已经消失，再优化可能只改了分析工具中的数字，用户等候的时间却没变。')}</p>
      <p>${t('There is another trap in the headline. The chart compares different head configurations. Even if attention consumed the entire original run, translating useful operations per second into elapsed time would still require measuring the change in useful work.', '标题里还有个容易忽略的条件。图中对比的是不同的注意力头配置。即使原先全部时间都花在注意力上，要把每秒有效运算量换成耗时，仍然得测清有多少有效运算发生了变化。')}</p>
    </section>
    <section id="takeaway" class="viewpoint">
      <h3>${t('Measure two boundaries', '分两段计时')}</h3>
      <p>${t('Use the same prompts, batch size and output length. Measure time to the first token and time per later token separately. Capture a GPU timeline with block selection, transfer and attention on it. Only after finding which interval delays the next token would we choose which kernel to optimize.', '固定提示词、批量和输出长度，分别记录首个词元的等待时间与随后每个词元的耗时。在同一条 GPU 时间线上标出选块、传输和注意力。先找出哪一段拖住下一个词元，再决定该优化哪个算子。')}</p>
    </section>`
  return article(ctx, post, sections, body, next)
}
