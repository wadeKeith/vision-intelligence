import {article} from '../../layout.mjs'
import {bars, range} from './_figures.mjs'

export const meta = t => ({
  path: 'blog/nextron/',
  title: t('When NexTron moves training state to RAM, does the GPU wait?', '把训练状态放进主存，GPU 会等多久？'),
  description: t('Run an eight-block training schedule and watch the transfers. Faster compute can expose a delay that used to be invisible.', '给八个计算块排一张时间表。计算提速以后，原本看不见的搬运时间可能冒了出来。'),
  date: '2026-12-27', group: 'models', kind: t('Training', '训练系统'), authors: 'VI-Lab',
  demo: {id: 'overlap-lab', label: t('Schedule the transfers', '安排传输')},
  image: 'nextron', cover: 'nextron', alt: '',
  script: 'series/models/nextron', style: 'series/models/models'
})

export function render(ctx, post, next) {
  const {t} = ctx
  const sections = {
    question: t('Working memory', '工作内存'),
    mechanism: t('Overlap', '重叠计算'),
    insight: t('Utilization', '利用率'),
    takeaway: t('What to log', '记录什么')
  }
  const body = `
    <section id="question">
      <h2>${t('A parameter has more than one home', '一个参数住在哪里？')}</h2>
      <p>${t('Imagine loading a giant model into a machine whose GPUs cannot hold all its training state. The weights are only part of the problem. An optimizer can keep two running statistics for every trainable number, plus a higher-precision master copy of that number. They all need space, even while an unrelated layer is doing the work.', '假设机器上的 GPU 装不下一份巨型模型的全部训练状态。权重只是问题的一部分。优化器可能为每个可训练的数字保留两项动态统计量，外加一份精度更高的主副本。即使眼下正在计算完全无关的另一层，这些数字也得有地方存放。')}</p>
      <p>${t('In the <a href="https://arxiv.org/abs/2612.20313">NexTron report submitted on December 12, 2026</a>, Physion Labs puts persistent model state in host memory. GPU high-bandwidth memory holds what computation needs right now. Moving data and updating parameters on the CPU can happen while the GPU works on something else. The central engineering question is whether the next block arrives before the GPU asks for it.', 'Physion Labs 于 <a href="https://arxiv.org/abs/2612.20313">2026 年 12 月 12 日提交的 NexTron 报告</a>把长期保存的模型状态放进主机内存，GPU 的高带宽显存留给眼下的计算。数据搬运和 CPU 上的参数更新可以趁 GPU 忙于其他计算时进行。工程上的关键是，下一个计算块能否赶在 GPU 要用之前送到。')}</p>
    </section>
    <section id="mechanism">
      <h2>${t('Race the copy engine', '让传输赶上计算')}</h2>
      <p>${t('Give one worker the job of fetching eight equal blocks, and a second worker the job of computing them. A transfer can run alongside computation on the previous block. Our simplified schedule assumes a dedicated link and enough space to stage the next block. Each worker processes only one block at a time.', '让一个工人按顺序取来八个等大的块，另一个工人负责计算。上一块还在计算时，下一块就能开始搬运。简化排程假定有一条专用传输通道，并留好下一个块的暂存空间。每个工人同一时间只能处理一个块。')}</p>
      <figure class="experiment model-lab" id="overlap-lab">
        <h3>${t('Keep the blue lane busy','让蓝色这条线不停工')}</h3>
        <p>${t('Orange brings blocks in. Blue consumes them. Can you remove all gaps after the first transfer?', '橙色负责运入，蓝色负责计算。你能消除首次传输之后的所有空隙吗？')}</p>
        ${range('copy-time',t('Transfer per block','每块传输耗时'),1,12,6)}
        ${range('compute-time',t('Compute per block','每块计算耗时'),1,12,4)}
        <label class="model-check"><input id="overlap" type="checkbox" checked>${t('Overlap the two lanes','允许两个通道重叠')}</label>
        <svg id="pipeline" viewBox="0 0 450 142" role="img" aria-label="${t('Schedules of eight transfers and the eight computations that depend on them.','八次传输和依赖它们的八次计算排程。')}"></svg>
        <div id="pipe-summary" class="model-answer" aria-live="polite"></div>
        <figcaption>${t('A scheduling exercise in milliseconds. The axis spans your total time. GPU waiting includes the first copy. Optimizer updates and gradient traffic are omitted.', '毫秒级排程练习，横轴是当前总时长。GPU 等待计入首次搬运。练习省略优化器更新和梯度流量。')}</figcaption>
      </figure>
      <p>${t('At six milliseconds per transfer and four per computation the serial schedule takes 80 ms. With overlap the first result arrives at 10 ms. Seven more follow six milliseconds apart. The final result arrives at 52 ms. Halving computation time saves just two milliseconds in this schedule because the data arrive at exactly the same pace.', '每次传输 6 毫秒、计算 4 毫秒时，串行共花 80 毫秒。允许重叠后，第一份结果在第 10 毫秒出现，接下来七份各间隔 6 毫秒，最后一份在第 52 毫秒到来。现在把计算耗时减半，整段只省下 2 毫秒，因为数据送来的节奏丝毫没变。')}</p>
    </section>
    <section id="insight">
      <h2>${t('Why a busy GPU can process fewer tokens', '为什么更忙的 GPU 处理的词元反而更少？')}</h2>
      ${bars(t('Three training runs on the same eight H100s','同为八张 H100 的三组训练'),[
        ['Qwen3.5-4B',14887,'14,887 tok/s'],
        ['OLMo-3-7B',10558,'10,558 tok/s'],
        ['Qwen3.5-9B',9980,'9,980 tok/s',true]
      ],t('NexTron Table 1. Per-GPU rates on H100 SXM, BF16 computation with FP32 master weights and Adam states. The first two runs use 20K Dolci examples, the third 5K. Mean lengths are 775, 775 and 779 tokens.', 'NexTron 表 1 的单卡速率。H100 SXM，BF16 计算，FP32 主权重与 Adam 状态。前两次用 20K 条 Dolci 样本，第三次 5K 条，平均长度依次为 775、775、779 个词元。') + ' [@2612.20313]')}
      <p>${t('The last bar has the lowest token rate but the highest model FLOPs utilization of the three, 54.9% versus 44.8% for the 4B model. A larger model can spend many more operations on each token. The <a href="https://arxiv.org/html/2612.20313v1">authors</a> normalize those operations against the GPU’s dense BF16 peak. Neither this utilization figure nor the token bars tell us how long the copy engine stalled.', '最后一条的词元速率最低，模型浮点运算利用率却是三者中最高的，达到 54.9%，而 4B 模型为 44.8%。较大的模型每处理一个词元可能要多做许多运算。<a href="https://arxiv.org/html/2612.20313v1">作者</a>用显卡的稠密 BF16 峰值来归一化这些计算量。光看利用率或词元速率，都读不出搬运通道到底等了多久。')}</p>
      <p>${t('There is a useful counterexperiment. Leave transfers at six milliseconds and double computation to eight. The GPU now waits only for startup, yet the job takes 70 ms. Eliminating visible gaps by adding work is a remarkably easy way to improve the wrong metric.', '还可以反过来试。传输保持 6 毫秒，计算翻倍到 8 毫秒。GPU 现在只有最开始需要等，但总时长涨到了 70 毫秒。多做一些计算就能消掉可见的空隙，这恰好说明选错指标有多容易。')}</p>
    </section>
    <section id="takeaway" class="viewpoint">
      <h3>${t('Find the first empty interval', '从第一段空白查起')}</h3>
      <p>${t('Keep the model and token batch fixed. Log the time each block becomes available and the time its predecessor finishes. A large positive difference locates an exposed wait. Before buying more bandwidth, check whether moving the same copies earlier fills that gap at an acceptable extra memory cost.', '固定模型和每批词元量，记下每块数据备齐的时刻与上一块计算结束的时刻。前者明显晚于后者，就找到了没能隐藏的等待。添置更大带宽之前，先看能不能用可以接受的额外内存，把同样的传输提前，填上这段空白。')}</p>
    </section>`
  return article(ctx, post, sections, body, next)
}
