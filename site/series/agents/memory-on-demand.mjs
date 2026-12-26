import {article} from '../../layout.mjs'
import {result, cell} from './_plots.mjs'

export const meta = t => ({
  path: 'blog/memory-on-demand/',
  title: t('Should a device organize every memory immediately?', '每段记忆都值得立刻整理吗？'),
  description: t('Build a twelve-drawer archive. Revisit the same drawer or keep opening new ones. A memory system that saves work on Monday can waste it by Friday.', '给设备装上十二个记忆抽屉。可以反复查同一个，也可以换着打开。周一还在省算力的办法，到周五可能反而费事。'),
  kind: t('Agent memory', '智能体记忆'), group: 'agents',
  authors: 'VI-Lab', date: '2026-12-27',
  image: 'memory-on-demand', cover: 'memory-on-demand', alt: '',
  script: 'series/agents/memory-on-demand', style: 'series/agents/figures',
  demo: {id: 'drawers', label: t('Open the drawers', '打开记忆抽屉')}
})

export function render(ctx, post, next) {
  const {t} = ctx
  const sections = {
    arrival: t('First use', '第一次访问'),
    insight: t('Energy and delay', '耗能与等待'),
    takeaway: t('A device test', '设备测试')
  }
  const body = `
    <section id="arrival">
      <h2>${t('A year of messages and one lost receipt', '一年的消息，一张找不到的收据')}</h2>
      <p>${t('Your assistant keeps a year of receipts, notes and conversations on a small device. It could turn each new item into a polished memory entry as soon as it arrives. Then the first search feels almost instant. But imagine discovering in December that every question you asked was about the same two trips. What paid for the other ten months of indexing?', '小设备上的助手存了一整年的收据、笔记和对话。每来一条记录，它都可以立刻整理成规整的记忆条目，第一次查询就能迅速响应。可是到了十二月，你发现全年提问都围绕同两次旅行。其他十个月的整理工作，有多少真正派上了用场？')}</p>
      <p>${t('The December 14, 2026 preprint <a href="https://arxiv.org/html/2612.21580v1">Build on Recall</a> proposes keeping raw records and grouping them into regions. A query can find a raw record before a language model has summarized the region. The first request triggers construction and subsequent requests reuse the result. This shifts the important question from how many records arrived to how many distinct regions anyone touched.', '2026 年 12 月 14 日的预印本 <a href="https://arxiv.org/html/2612.21580v1">Build on Recall</a> 提出先保存原始记录，按区域组织。即使语言模型还没替某个区域做摘要，查询也能找到原始条目。第一次访问触发整理，后续查询复用结果。关键问题从一共收到多少条记录，变成实际访问了多少个不同区域。')}</p>
      <figure class="ag experiment" id="drawers">
        <h3>${t('Ask the archive','查询档案')}</h3>
        <p>${t('Choose any drawer. The number on it counts visits. Try asking twelve questions about one trip, then one question per trip.','点选抽屉，数字显示访问次数。试试围绕一次旅行提十二个问题，再试试每次旅行只问一个。')}</p>
        <div id="memory-wall">${Array.from({length:12},(_,i)=>`<button data-region="${i}">${t('Trip','旅行')} ${i+1}<b>0</b></button>`).join('')}</div>
        <div class="choices">
          <button id="repeated">${t('One trip × 12','一处问 12 次')}</button>
          <button id="all-regions">${t('All 12 trips','每处各问一次')}</button>
          <button id="empty-wall">${t('Reset','清空')}</button>
        </div>
        <div class="ag-flow">
          <div><b id="eager"></b>${t('Eager tokens','提前整理 token')}</div>
          <div><b id="lazy"></b>${t('On-demand tokens','按需整理 token')}</div>
        </div>
        ${result}
        <figcaption>${t('Illustration with invented costs. Each drawer takes 100 tokens to organize, and each answer costs 20. Using a raw record on the first visit adds 30 tokens. Storage, retrieval and token reuse are omitted.', '教学假设。整理一个抽屉用 100 个 token，每次作答用 20 个。首次读取原始记录额外用 30 个。忽略存储、检索和 token 复用成本。')}</figcaption>
      </figure>
      <p>${t('After twelve visits to a single drawer, the eager approach has spent 1,440 tokens and the on-demand approach 370. Spread those same visits across all twelve drawers and the latter spends 1,800. Here, the tenth distinct drawer tips the result. Every new drawer costs 130 extra tokens and the initial saving was 1,200. A report that only counts questions would miss the reversal.', '同一个抽屉查十二次，提前整理耗费 1,440 个 token，按需整理只要 370 个。把这十二次分散到所有抽屉，按需方案就得花 1,800 个。这个例子里，每个新抽屉多花 130 个 token，最初节省的 1,200 个在第十个抽屉就被用完了。只看问题总数会错过这次反转。')}</p>
    </section>
    <section id="insight">
      <h2>${t('Where does the user wait?', '用户在哪一步等待？')}</h2>
      <p>${t('The paper also separates two schedules. In the synchronous version the user waits for the first construction. In the asynchronous version the system answers using available material and organizes new regions afterward. A shared prefix lets the later call reuse part of the earlier computation. That can shorten perceived delay even when both versions organize the same number of regions.', '论文还区分了两种调度。同步版本让用户等第一次整理完成。异步版本先用手头的信息作答，随后再整理新区域。利用两次调用的共同前缀，后一次可以复用部分计算。即使最终处理的区域数量相同，用户感受到的等待也可能缩短。')}</p>
      <figure class="ag">
        <h3>${t('The savings depend on the archive','同一种方法，两种档案')}</h3>
        <table class="ag-device">
          <caption>${t('Table 2 · Jetson AGX Orin, 50 W mode, INT4-AWQ Qwen3-4B','表 2 · Jetson AGX Orin，50 W 模式，INT4-AWQ Qwen3-4B')}</caption>
          <thead><tr><th scope="col">${t('Workload','数据集')}</th><th scope="col">${t('Schedule','调度')}</th><th scope="col">${t('Wait (s)','等待（秒）')}</th><th scope="col">kJ / ${t('sample','样本')}</th></tr></thead>
          <tbody>${[['LoCoMo',.87,37.26,9.50,37.02,1,36.76],['LifeBench',3.25,261.23,17.19,87.38,3.98,90.89]].map(([name,...v])=>[t('Eager','提前'),t('Sync','同步'),t('Async','异步')].map((label,i)=>`<tr><th scope="row">${name}</th><td>${label}</td>${cell(v[i*2],20,v[i*2].toFixed(2))}${cell(v[i*2+1],300,v[i*2+1].toFixed(2))}</tr>`).join('')).join('')}</tbody>
        </table>
        <figcaption>${t('Wait measures query arrival to answer completion. Energy is the reported total per sample. The two scales run from zero to 20 seconds and 300 kJ per sample.', '等待从问题到达到回答完成。能耗采用论文中每个样本的总能量，两列满宽分别为 20 秒和每样本 300 千焦。')} [@2612.21580]</figcaption>
      </figure>
      <p>${t('On LifeBench[@2603.03781], switching from eager to asynchronous construction saved about 65% of total energy per sample. On LoCoMo[@2402.17753] it saved about 1%. The authors found that LoCoMo queries eventually visit most regions. Quality also deserves a separate check. On-device LifeBench judge accuracy fell from 0.5237 to 0.4958 in that same comparison. A battery saving does not settle whether the trade is worthwhile.', '从提前整理改为异步按需整理，LifeBench[@2603.03781] 的每样本总能耗节省约 65%，LoCoMo[@2402.17753] 却只有约 1%。作者观察到，LoCoMo 的查询最终覆盖了大部分区域。还要单独检查质量。同一对比下，设备端 LifeBench 的模型判分准确率从 0.5237 降至 0.4958。只看省下的电量，还不能判断是否划算。')}</p>
    </section>
    <section id="takeaway" class="viewpoint">
      <h2>${t('Replay a real week in order', '按原顺序回放真实的一周')}</h2>
      <p>${t('Before adopting this design, we would plot the cumulative number of distinct regions visited over a normal week. Measure the first response after an overnight gap separately from repeat visits. Keep the energy meter running until background work finishes. Otherwise a fast reply can push the largest part of the bill outside your measurement window.', '在采用这种方案前，我们会按一周内的实际查询顺序，画出累计访问过的不同区域数。把隔夜后的第一次作答与重复访问分开测量，等后台整理真正结束后才停止统计能耗。否则，一次很快的应答可能把最贵的那部分计算移到了测量窗口之外。')}</p>
    </section>`
  return article(ctx, post, sections, body, next)
}
