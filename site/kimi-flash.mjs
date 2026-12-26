import {article} from './layout.mjs'

export const meta = t => ({
  path: 'blog/kimi-flash/',
  title: t('When is Kimi Flash the expensive choice?', '什么时候用 Kimi Flash 反而更贵？'),
  description: t('Try a hundred jobs. Let Flash take the first pass and send the hard ones to Pro. How many can you afford to do twice?', '给你一百份任务，先让 Flash 处理，再把难题交给 Pro。多少份返工会吃掉节省的费用？'),
  kind: t('Agent costs','智能体成本'), group: 'agents', authors: 'VI-Lab', date: '2026-12-27',
  image: 'kimi-flash', cover: 'kimi-flash', script: 'kimi-flash', style: 'kimi-flash',
  alt: t('A long curling receipt and a blue-keyed adding machine against yellow','黄色背景上，一卷长长的纸带从蓝色按键的计算器伸出'),
  demo: {id:'invoice', label:t('Route 100 jobs','分配一百份任务')}
})

export function render(ctx, post, next) {
  const {t, icon} = ctx
  const pricing = 'https://platform.kimi.ai/docs/pricing/chat'
  const flash = 'https://artificialanalysis.ai/models/kimi-k3-2-flash'
  const pro = 'https://artificialanalysis.ai/models/kimi-k3-1-pro'
  const sections = {
    receipt:t('The bill','一张账单'),
    batch:t('A hundred jobs','一百份任务'),
    parallel:t('Ten agents','十路并行'),
    audit:t('What we would measure','我们会测什么')
  }
  const body = `
    <section id="receipt">
      <h2>${t('The cheap answer keeps going', '便宜的模型，回答得更长')}</h2>
      <p>${t('You want a one-line diagnosis of a failed build. One assistant sends a paragraph. Another sends a report. If the report costs a fraction as much per word, which answer costs more?', '你只想知道构建为什么失败。一个助手回了一段话，另一个写了一份报告。报告里的每个字都便宜得多，最后哪份账单更长？')}</p>
      <p>${t('In its December 22 ','在 12 月 22 日的')}<a href="https://www.kimi.ai/resources/kimi-k3-2-flash-pricing">${t('pricing guide','定价说明')}</a>${t(', Moonshot listed Kimi K3.2 Flash output at $1.20 per million tokens. The standard ','中，月之暗面给出的 Kimi K3.2 Flash 输出报价为每百万 token 1.20 美元。标准版 ')}<a href="${pricing}">Kimi K3.1 Pro</a>${t(' rate was $10. At those rates Flash can generate 8⅓ times as much text by token count before its output charge catches up. The ',' 的对应价格为 10 美元。只算输出，Flash 要写到 Pro 的约 8.33 倍才会花掉同样的钱。')}<a href="https://www.kimi.ai/blog/kimi-k3-2-flash">${t('release notes','发布说明')}</a>${t(' flag long explanations and excessive reasoning at Max effort. So we looked up how much each model wrote.', '特别提到，Flash 可能解释过多，在 Max 档还容易思考过久。于是我们去查，两款模型实际各写了多少。')}</p>
      <figure class="experiment" id="receipt-lab">
        <h3>${t('Three ways to read the index','同一指数，换三种读法')}</h3>
        <div class="choices" role="group" aria-label="${t('Measure','比较指标')}">
          <button data-bill="length" aria-pressed="true">${t('Output tokens','输出长度')}</button>
          <button data-bill="output" aria-pressed="false">${t('Output charge','只算输出')}</button>
          <button data-bill="total" aria-pressed="false">${t('Total cost','整项费用')}</button>
        </div>
        <div class="tapes">
          <div><span>K3.2 Flash</span><strong>297,000</strong><div><i></i></div></div>
          <div><span>K3.1 Pro</span><strong>79,800</strong><div><i></i></div></div>
        </div>
        <p id="tape-text" aria-live="polite"></p>
        <figcaption>${t('Artificial Analysis Intelligence Index v5.1.1, Max effort. Figures displayed on December 26, 2026 for ','Artificial Analysis 智能指数 v5.1.1，Max 推理档。取自 2026 年 12 月 26 日页面的 ')}<a href="${flash}">Flash</a> ${t('and','和')} <a href="${pro}">Pro</a>${t('. The index weights nine evaluations, normalized by task count. Output totals include reasoning tokens. We estimate output cost from the displayed lengths and list prices. The longer bar in each pair sets that view’s scale.', '。指数将九项评测按各自任务数归一后加权。输出包含推理 token，输出费用由我们按页面展示的长度与标价估算。每组以较长的条形为满宽。')}</figcaption>
      </figure>
      <p>${t('Flash generated about 3.72 times as many output tokens. That makes the output component about $0.36 against $0.80 for Pro. Artificial Analysis reports $1.64 and $4.55 for the whole task, respectively. That total also accounts for ordinary inputs, cache reads and cache writes. A tool result or a long file can return to the model on many successive turns.', 'Flash 的输出约为 Pro 的 3.72 倍。按标价估算，仅输出部分分别约为 0.36 和 0.80 美元。评测方给出的整项费用则分别为 1.64 和 4.55 美元。整项费用还包括普通输入和缓存读写。一段工具返回值或一个很长的文件，可能在后续多轮里反复被读到。')}</p>
      <p>${t('These are benchmark workloads. They do not establish that the models would spend the same ratio on your repository. As of our snapshot, the platform listed Flash rates ahead of general API availability. A subscription is billed separately.', '这些数字来自特定评测，换到你的代码库，长度比例未必相同。我们查阅时，开放平台已列出 Flash 报价，尚未全面开放 API。个人订阅与按量计费也要分开看。')}</p>
    </section>
    <section id="batch">
      <h2>${t('What if Flash needs a second opinion?','同一份任务，为什么付了两次钱？')}</h2>
      <p>${t('Kapoor and colleagues argue for evaluating agents on cost and accuracy together[@2407.01502]. Here we turn that principle into a purchasing question. What does it cost to get a draft through the same acceptance check after paying for retries?', 'Kapoor 等人提出，应把成本和正确率放在一起评估智能体[@2407.01502]。把这个原则用到采购决策里，就得问一句，算上返工，交出一份能过同一套验收的稿子究竟要付多少钱？')}</p>
      <p>${t('Now imagine 100 issue reports with a fixed acceptance check. You can send all of them straight to Pro. Or you can ask Flash first, check the answer and pay Pro to redo the misses. What matters is the cost of the whole route.', '现在有 100 份缺陷报告，验收条件已经写好。你可以全部交给 Pro，也可以先让 Flash 处理，验收没过的再交给 Pro 重做。这时要算整条路径花了多少钱。')}</p>
      <figure class="experiment" id="invoice">
        <div class="experiment-heading"><h3>${t('Route 100 jobs','分配 100 份任务')}</h3><button class="action" id="bill-reset">${icon('swap')} ${t('Reset','复位')}</button></div>
        <div class="dots" aria-hidden="true">${'<i></i>'.repeat(100)}</div>
        <div class="handoff-key"><span>${t('Flash only','只用 Flash')}</span><span>${t('Flash then Pro','转交 Pro 重做')}</span></div>
        <div class="knobs">
          <label>${t('Jobs sent back','返工数量')}<output for="redo">25</output><input id="redo" type="range" min="0" max="100" value="25"></label>
          <label>${t('Flash output vs. Pro','Flash 输出相对 Pro 的倍数')}<output for="length">3.72×</output><input id="length" type="range" min="0.5" max="12" step="0.01" value="3.72"></label>
          <label>${t('Input cache hits','输入缓存命中率')}<output for="cache">80%</output><input id="cache" type="range" min="0" max="100" value="80"></label>
        </div>
        <div class="cost-lines">
          <div><span>${t('Flash first','先用 Flash')}</span><b id="cascade"></b><div><i></i><i></i></div></div>
          <div><span>${t('All Pro','全部用 Pro')}</span><b id="straight"></b><div><i></i></div></div>
        </div>
        <p class="difference" id="cost-summary" aria-live="polite"></p>
        <figcaption>${t('A hypothetical batch in USD. Each attempt reads 10,000 input tokens. Pro writes 1,000. Both have the same assumed cache hit rate. Every rejected first draft incurs a full, fresh Pro attempt. The check itself is free in this example. This is a different workload from the index above.', '以美元计的假想批次。每次读取 10,000 个输入 token，Pro 每次输出 1,000 个。假定两边缓存命中率相同，每份未过的初稿都要从头跑一次 Pro，验收本身免费。这组任务与上面的指数评测不同。')} [@kimiprice]</figcaption>
      </figure>
      <details class="aside-note">
        <summary>${t('Check the invoice','核对计算过程')} ${icon('plus')}</summary>
        <p>${t('For an input token cache hit fraction h, input cost per attempt is 0.01 × [(1 − h) × regular rate + h × cached rate]. Flash uses $0.30 and $0.006 per million tokens. Pro uses $2 and $0.20. Add the output charge. A five-minute cache write costs the same as an ordinary input and is counted once. We exclude one-hour writes, tools, batch discounts and human review.', '把输入 token 的缓存命中比例记为 h，每次的输入费用等于 0.01 × [(1 − h) × 普通输入单价 + h × 缓存命中单价]。每百万 token 的两种单价，Flash 为 0.30 和 0.006 美元，Pro 为 2 和 0.20 美元。再加上输出费用。默认五分钟缓存写入与普通输入同价，只计一次。此处不含一小时缓存写入、工具、批量折扣和人工审核。')}</p>
        <p>${t('Call the two per-attempt costs F and P. With r jobs sent back, Flash first costs 100F + rP. Going straight to Pro costs 100P. Break-even is r = 100 × (1 − F/P). We compare at full precision before rounding for display.', '记两种模型单次费用为 F、P。若有 r 份返工，先用 Flash 的成本是 100F + rP，直接用 Pro 是 100P。两者相等时 r = 100 × (1 − F/P)。比较时保留完整精度，显示时再取舍。')}</p>
      </details>
      <p>${t('At the default settings the 68th handoff tips the bill toward Pro. Try raising the cache hit rate to 100%. Both bills shrink, but the point where the ranking flips moves. A shared prefix does not buy the same dollar saving on two models with different input prices.', '默认设定下，第 68 份返工会让直接用 Pro 更划算。试着把缓存命中率推到 100%。两张账单都缩短了，胜负翻转的位置也变了。同样一段重复前缀，在不同输入单价下省下的钱并不相同。')}</p>
    </section>
    <section id="parallel">
      <h2>${t('Where did ten agents save time?', '十个智能体省下了哪一段时间？')}</h2>
      <p>${t('In a ','在 ')}<a href="https://www.kimi.com/en/product-updates/weekly-update-2026-12-22">${t('December 25 demonstration','12 月 25 日的演示')}</a>${t(', Kimi used Pro to coordinate ten Flash agents on a 72-scene Blender project. The team reports 3.5 hours reduced to 1.8 hours. That is about 1.94× for this example. The update does not describe the baseline model mix or worker count. It leaves open how much time came from the division of labor and how much from the choice of model.', '中，Kimi 用 Pro 协调十个 Flash 智能体，搭建一个包含 72 个场景的 Blender 项目。团队报告的工时从 3.5 小时缩短到 1.8 小时，这个案例加速了约 1.94 倍。周报没有交代原方案的模型搭配和并行度，无法拆分分工与选型各自的贡献。')}</p>
      <p>${t('Parallel work shortens the wait for the last piece. Billing still adds up every piece, including discarded drafts. We would keep two clocks for the next run, one from assignment to final approval, the other summing the work of all agents.', '并行处理可以让最后一份交付物更早到达。账单仍会累加所有工作，包括被丢掉的草稿。下一轮我们会保留两只时钟，一只记录从派发到最终验收经历了多久，一只累加每个智能体各自的工作时间。')}</p>
    </section>
    <section id="audit" class="viewpoint">
      <h2>${t('The missing row is quality','VI-Lab 还想加一行验收结果')}</h2>
      <p>${t('Our calculator assumes the final work is equally good. A cheap draft that passes a weak test can be more expensive than a visible retry. Before routing a real queue, we would randomly choose some jobs that passed on the first try, remove the model labels and have a reviewer check the work again. Compare cost per independently accepted result alongside the slowest tenth of completion times.', '计算器假定两条路径最终交付的质量相同。若验收太宽松，一份侥幸通过的草稿可能比一次明确的返工更贵。真实上线前，我们会从首次通过的任务里随机抽样，去掉模型标签，让审核者重新验收。最后同时比较每份独立验收合格结果的成本，以及完成时间最慢的那一成任务。')}</p>
    </section>`
  return article(ctx, post, sections, body, next)
}
