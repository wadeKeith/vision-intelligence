import {article} from '../../layout.mjs'
import {bars, range} from './_figures.mjs'

export const meta = t => ({
  path: 'blog/laptop-gap/',
  title: t('How far behind is a 48 GB laptop?', '48 GB 笔记本离前沿模型还有几个月？'),
  description: t('Move a score threshold across three years of releases. A tiny change in the target can move the first qualifying laptop model by months.', '在三年的发布记录上移动一条分数线。标准只提高一点，第一款达标的端侧模型却可能晚几个月才出现。'),
  date: '2026-12-27', group: 'models', kind: t('Local AI', '端侧模型'), authors: 'VI-Lab',
  demo: {id: 'record-date', label: t('Move the threshold', '移动分数线')},
  image: 'laptop-gap', cover: 'laptop-gap', alt: '',
  script: 'series/models/laptop-gap', style: 'series/models/models'
})

// Epoch AI's record holders at the 21 December 2026 ECI refit.
const releases = [
  [
    ["GPT-4 Turbo","2024-01-25",125],
    ["Claude 3 Opus","2024-02-29",125.9],
    ["GPT-4 Turbo (Apr 2024)","2024-04-09",126.3],
    ["GPT-4o (May 2024)","2024-05-13",128.6],
    ["Claude 3.5 Sonnet","2024-06-20",130],
    ["o1-mini","2024-09-12",135.2],
    ["o1","2024-12-17",141.1],
    ["Claude 3.7 Sonnet","2025-02-24",141.3],
    ["Gemini 2.5 Pro (Mar 2025)","2025-03-31",144.3],
    ["o3","2025-04-16",146.9],
    ["o3-pro","2025-06-10",147.3],
    ["GPT-5","2025-08-07",150],
    ["GPT-5 Pro","2025-10-07",151.5],
    ["Gemini 3 Pro","2025-11-18",152.7],
    ["GPT-5.2 Pro","2025-12-11",157.2],
    ["GPT-5.4 Pro","2026-03-05",160.3],
    ["GPT-5.5 Pro","2026-04-23",163],
    ["Claude Fable 5","2026-06-09",163.6],
    ["Claude Opus 5","2026-07-24",164.3],
    ["Claude Fable 5.1","2026-09-01",166.2],
    ["GPT-6 Astra","2026-09-03",169.4],
    ["Claude Fable 5.2","2026-11-09",172.1],
    ["GPT-6.3 Astra","2026-12-11",174.8],
    ["GPT-Ada","2026-12-21",177.4]
  ],
  [
    ["phi-3-small 7.4B","2024-04-23",116.1],
    ["Gemma 2 27B","2024-06-24",119],
    ["Phi-4","2024-12-12",129.7],
    ["QwQ-32B","2025-03-05",136.4],
    ["Qwen3-32B","2025-04-29",136.7],
    ["Qwen3-30B-A3B-Thinking","2025-07-30",138.1],
    ["Qwen3.5-35B-A3B","2026-02-24",143.9],
    ["Gemma 4 31B IT","2026-04-02",145.9],
    ["Qwen3.6 27B","2026-04-22",146.7],
    ["Qwen 3.8 27B","2026-08-14",150.7],
    ["Inkling 2 Mini","2026-11-20",151],
    ["Muse Glimmer 1.5","2026-12-18",156.3]
  ]
]

export function render(ctx, post, next) {
  const {t} = ctx
  const sections = {
    question: t('A finish line', '达标日期'),
    mechanism: t('The trend', '趋势线'),
    insight: t('A moving target', '移动的目标'),
    takeaway: t('Before buying', '买设备之前')
  }
  const body = `
    <section id="question">
      <h2>${t('When did a laptop cross 150?', '笔记本何时跨过 150 分？')}</h2>
      <p>${t('Imagine your coding assistant has to work on a train without a network connection. You have a 48 GB laptop and remember being quite happy with GPT-5. How long did you have to wait for a small open model with a comparable overall score?', '设想你要在一趟没有网络的列车上写代码。手头有台 48 GB 笔记本，印象中 GPT-5 已经够好。要等多久，才有综合得分相当的小型开放权重模型可供选择？')}</p>
      <p>${t('We took the record holders in <a href="https://epoch.ai/data-insights/laptop-open-models-eci-gap">Epoch AI’s December 22, 2026 analysis</a>. Its Epoch Capabilities Index, or ECI[@ecimethod], put GPT-5 at 150.0 on August 7, 2025. Among open models below 40 billion parameters, Qwen 3.8 27B crossed that threshold on August 14, 2026. That particular wait was 372 days.', '我们取出 <a href="https://epoch.ai/data-insights/laptop-open-models-eci-gap">Epoch AI 于 2026 年 12 月 22 日发布的分析</a>中的历任纪录保持者。在 Epoch 能力指数 ECI[@ecimethod] 上，GPT-5 于 2025 年 8 月 7 日达到 150.0 分。在参数量低于 400 亿的开放权重模型中，Qwen 3.8 27B 于 2026 年 8 月 14 日越过这条线。这一次足足等了 372 天。')}</p>
      <figure class="experiment model-lab" id="record-date" data-scores='${JSON.stringify(releases)}'>
        <h3>${t('Pick a score to beat','设一个达标分数')}</h3>
        <svg id="eci-plot" viewBox="0 0 460 260" role="img" aria-label="${t('Dated ECI records. Both lines rise. The open-weight series trails the overall frontier.', '两条 ECI 纪录阶梯都在上升。小型开放模型落后于整体前沿。')}"></svg>
        ${range('threshold',t('Minimum ECI','最低 ECI 分数'),130,160,150,0.1)}
        <div class="eci-list" aria-live="polite"></div>
        <p id="wait" class="model-answer"></p>
        <figcaption>${t('Our calculation uses the first published record at or above your score in each series. Blue is the overall frontier. Orange is open weights below 40B. The data end on December 21, 2026. A missing crossing is left open.', '我们分别查找每组首次达到或超过指定分数的纪录。蓝线表示整体前沿，橙线表示低于 400 亿参数的开放模型。记录截至 2026 年 12 月 21 日，没跨过的分数线不外推。')} [@epochgap]</figcaption>
      </figure>
      <p>${t('Try 150.7 and then 150.8. That extra tenth excludes Qwen. It moves the next qualifying open model to Inkling 2 Mini in November. The frontier also moves, from GPT-5 to GPT-5 Pro if you started at 150.0. A score threshold can make a smooth improvement in capability feel like a long, uneven wait.', '先试 150.7，再试 150.8。多出的 0.1 分把 Qwen 排除在外，下一款达标的开放模型变成了 11 月的 Inkling 2 Mini。如果从 150.0 开始调，前沿一侧的达标模型也会从 GPT-5 变成 GPT-5 Pro。模型能力逐步提升，等到达标产品的时间却会跳跃式变化。')}</p>
    </section>
    <section id="mechanism">
      <h2>${t('How Epoch got 11.2 months', '11.2 个月是怎么算出来的？')}</h2>
      <p>${t('Epoch asked a different question. It fitted one straight line to each group of record setters. For each day since January 2024, the researchers read the frontier trend’s score and found the date on which the small-model trend would reach it. They averaged those daily lags. This includes projected crossings beyond the last observed release.', 'Epoch 换了一个问法。研究者为两组纪录分别拟合直线。从 2024 年 1 月起，每天读取前沿趋势线上的分数，再找出小模型趋势线何时会达到同一水平，最后把每天的时间差取平均。部分达标日期落在最后一次已知发布之后，需要外推。')}</p>
      ${bars(t('Time between the fitted trends','两条拟合曲线相隔多久'),[
        [t('January 2024','2024 年 1 月'),6.3,t('6.3 months','6.3 个月')],
        [t('Period average','区间平均'),11.2,t('11.2 months','11.2 个月')],
        [t('December 2026','2026 年 12 月'),16.2,t('16.2 months','16.2 个月'),true]
      ],t('Epoch AI reports a 90% confidence interval of 9.8–12.2 months for the period average. The endpoints describe two dates on the fitted trends.', 'Epoch AI 给出的区间平均值的 90% 置信区间为 9.8–12.2 个月。首尾两行描述趋势线上两个日期的差距。') + ' [@epochgap]')}
      <p>${t('The December 21 refit estimates that frontier records gained about 17.2 points a year while the small open models gained 13.5. Both improved quickly. A buyer who keeps targeting the newest frontier capability can therefore face a longer wait than one who fixes a target today.', '按 12 月 21 日这次重新拟合的结果，前沿纪录每年约涨 17.2 分，小型开放模型每年约涨 13.5 分。两条线都在快速上升。如果买家总是盯着最新的前沿水平，等待时间可能比今天就固定目标更长。')}</p>
    </section>
    <section id="insight">
      <h2>${t('The 48 GB shortcut', '48 GB 这个标签的局限')}</h2>
      <p>${t('Epoch used parameter count as a screen and checked a coding workflow on a 48 GB MacBook Pro with the three top-scoring qualifying models. A 30B checkpoint stored entirely in two-byte weights would need about 60 GB for weights alone. Quantization, available context and runtime buffers matter. You cannot infer a working memory requirement from an ECI score.', 'Epoch 先按参数量筛选，再拿达标范围内得分最高的三个模型，在 48 GB MacBook Pro 上实际试验编程工作流。假如 300 亿个参数都用双字节保存，光权重就要约 60 GB。量化、能留给上下文的空间和运行时缓冲都会影响结果。ECI 分数推不出实际内存要求。')}</p>
      <p>${t('Task choice matters even more. In a separate point-in-time comparison Epoch found roughly five to seven months for several coding and science tests, against about 28 months[@epochgap] on SimpleQA Verified[@2509.07968]. An offline assistant loses the option of checking a missing fact on the web.', '任务也会改变判断。在另一组针对单个时间点的比较中，Epoch 发现几项编程和科学评测的差距约为五到七个月，SimpleQA Verified[@2509.07968] 上却约为 28 个月[@epochgap]。偏偏在离线时，助手没法上网核实自己不知道的事实。')}</p>
    </section>
    <section id="takeaway" class="viewpoint">
      <h3>${t('Make the train ride the test', '把列车场景搬进测试')}</h3>
      <p>${t('Save one repository, its documentation and a task with a known passing test. Disconnect the network and time the whole job with your intended context length. Keep a separate count of mistakes that required outside information. That count will tell you whether to pack a larger model or a better reference library.', '准备一份代码库、配套文档和一个有明确通过条件的任务。断开网络，按打算实际使用的上下文长度计时。单独记下有多少错误必须靠外部信息才能修正。这个数字会告诉你，出门时更该带上一个大模型，还是一套更完整的本地资料。')}</p>
    </section>`
  return article(ctx, post, sections, body, next)
}
