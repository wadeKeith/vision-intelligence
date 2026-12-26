import {article} from '../../layout.mjs'
import {select, result, cell} from './_plots.mjs'

export const meta = t => ({
  path: 'blog/five-clean-runs/',
  title: t('Five failures can spoil five workflows', '五次失败，可能拖垮五条工作流'),
  description: t('Move five failures around a test sheet. The agent stays at 90% per run, yet the share of workflows you can trust changes sharply.', '把五次失误换个位置。单次成功率还是 90%，能够连续通过的工作流却可能相差近一倍。'),
  kind: t('Reliability', '可靠性'), group: 'agents',
  authors: 'VI-Lab', date: '2026-12-27',
  image: 'five-clean-runs', cover: 'five-clean-runs', alt: '',
  script: 'series/agents/five-clean-runs', style: 'series/agents/figures',
  demo: {id: 'runs', label: t('Move the failures', '重新分配失误')}
})

export function render(ctx, post, next) {
  const {t} = ctx
  const sections = {
    policy: t('Three scores', '三种分数'),
    insight: t('Place the errors', '安排错误'),
    takeaway: t('Your review queue', '审核队列')
  }
  const body = `
    <section id="policy">
      <h2>${t('Which mistakes would you rather inherit?', '你愿意接手哪种错误？')}</h2>
      <p>${t('An assistant updates a calendar and sends a short note to a customer. It does that job five times in a simulated office. On four runs, everything is correct. On one, it updates the calendar but forgets the note. What score should it receive?', '一名助手在模拟办公室里更新日历，顺便给客户发一条通知。任务重复五次，四次完全正确，有一次只更新了日历，忘记发通知。你会给它打几分？')}</p>
      <p>${t('For a person looking for a single usable draft, one good answer might be enough. The workflow passes a best-of-five test. A team paying for every execution sees an 80% success rate. A manager about to schedule this workflow without supervision sees one failure that escaped notice. Under an all-five rule, that task earns zero.', '只想挑一份可用草稿的人，拿到一个正确答案可能就够了，这项任务能通过“五次中至少成功一次”的测试。为每次执行付费的团队看到的成功率是 80%。准备把工作流交给系统无人值守运行的负责人，看到的却是一次漏发。在“五次全对”的规则下，这项任务得零分。')}</p>
      <p>${t('On December 7, 2026, <a href="https://zapier.com/blog/introducing-automationbench-1-5/">Zapier introduced AutomationBench 1.5</a>. It puts agents inside simulated businesses and checks the resulting state across applications. A message sent to the wrong customer can spoil the result. Its headline reliability measure is the fraction of tasks that pass all five attempts.', '2026 年 12 月 7 日，<a href="https://zapier.com/blog/introducing-automationbench-1-5/">Zapier 发布 AutomationBench 1.5</a>。它把智能体放进虚拟企业，检查跨应用操作之后的实际状态。即使内容正确，发错客户也可能让任务失败。核心可靠性指标统计的是五次都通过的任务占比。')}</p>
      <p>${t('The distinction has a formal counterpart in τ-bench[@2406.12045]. Its pass^k metric asks how often all k attempts succeed. The five-run example below uses that idea. The published figures come from AutomationBench 1.5[@automationbench].', 'τ-bench 论文提出了类似的度量[@2406.12045]。它的 pass^k 关心连续 k 次都成功的概率。下面的五次试验借用这个思路，图表中的实测数字则来自 AutomationBench 1.5[@automationbench]。')}</p>
      <figure class="ag">
        <h3>${t('Gemini 4 Neon under two effort settings','Gemini 4 Neon 在两档推理强度下的表现')}</h3>
        <table>
          <thead><tr><th scope="col">${t('Reported endpoint','报告中的端点')}</th><th scope="col">${t('All five','五次全对')}</th><th scope="col">Mastery</th></tr></thead>
          <tbody>
            <tr><th scope="row">${t('Lower effort','较低推理强度')}</th>${cell(43)}${cell(33)}</tr>
            <tr><th scope="row">${t('Highest effort','最高推理强度')}</th>${cell(71)}${cell(26)}</tr>
          </tbody>
        </table>
        <figcaption>${t('Zapier’s release comparison. Mastery also penalizes extra steps relative to a lean successful run. The task set changed from version 1.0.', '数据来自 Zapier 发布时的对照。Mastery 还会参照步骤精简的成功轨迹，对多余步骤扣分。任务集与 1.0 版本不同。')} [@automationbench]</figcaption>
      </figure>
      <p>${t('Checking more often can catch mistakes and still hurt the efficiency score. Those two movements describe a trade-off in this particular model. They do not reveal which individual checks were useful. For that, we would need to replay a decision with and without a check.', '增加检查可能减少错误，也可能拖累效率得分。这两项变化反映的是这款模型在这批任务上的取舍。至于具体哪一次检查起了作用，还需要在同一个决策点分别保留和移除检查，做配对回放。')}</p>
    </section>
    <section id="insight">
      <h2>${t('Five misses, two very different queues', '同样错五次，要盯的队列大不一样')}</h2>
      <figure class="experiment ag" id="runs">
        <h3>${t('Ten workflows, five attempts each','十种工作流，每种跑五次')}</h3>
        ${select('pattern',t('Place the misses','放置错误'),[['spread',t('Across five workflows','分散到五种工作流')],['cluster',t('All in one workflow','集中在同一种工作流')],['perfect',t('Clear the sheet','先设为全部成功')],['custom',t('Custom pattern','自定义分布')]])}
        <div id="run-grid">
          ${Array.from({length:10},(_,row) => `<div><b>${row+1}</b>${Array.from({length:5},(_,col) => `<button type="button" aria-label="${t('Workflow','工作流')} ${row+1}, ${t('run','尝试')} ${col+1}"></button>`).join('')}</div>`).join('')}
        </div>
        ${result}
        <figcaption>${t('Constructed examples. Each row is one workflow. Tap any cell to toggle a pass (✓) or miss (×). The five columns are repeated attempts, with no assumption of independence.', '这是构造的例子，每行是一种工作流。点击单元格，在成功（✓）和失败（×）之间切换。五列代表五次尝试，没有假设各次相互独立。')}</figcaption>
      </figure>
      <p>${t('Start with five misses spread across five rows. You get 45 successes in 50 attempts, and five perfect rows. Move all five misses into a single row. Nine rows are now perfect. Best-of-five moves the opposite way, because one workflow can no longer succeed even once.', '让五次失误分散在五行，50 次执行里有 45 次成功，五行全对。把五次失误挪到同一行，就变成九行全对。至少成功一次的任务比例却向相反方向变化，因为有一种工作流现在一次也做不对。')}</p>
      <p>${t('It is tempting to raise 0.9 to the fifth power and predict 59%. That calculation needs five independent attempts with the same 90% success probability. A missing account ID might defeat every attempt on one workflow. A transient tool delay might spoil one attempt on many workflows. A pooled success rate cannot separate them. The distinction changes the size of the review queue. In one arrangement a single team can own the recurring problem. In the other, five teams may need a fallback.', '很容易想到把 0.9 连乘五次，预测结果约为 59%。这需要五次尝试相互独立，每次成功概率都为 90%。缺失的账户编号可能让同一工作流次次失败，短暂的工具延迟却可能让许多工作流各错一次。汇总成功率无法区分两者。它们需要的复查安排也不同。前一种情况可以交给一个团队集中处理，后一种则可能需要五个团队各自准备备用方案。')}</p>
    </section>
    <section id="takeaway" class="viewpoint">
      <h2>${t('Choose the supervision policy first', '先决定哪里需要人看')}</h2>
      <p>${t('We would plot the full distribution of zero to five successes for every recurring workflow. Rows with zero successes need a redesign or missing information. Rows with four successes deserve a close look at the one exception before anyone schedules them. Even five clean attempts leave open the possibility of a rare failure on the sixth.', '我们会把重复工作流按成功零次到五次画出完整分布。零次成功的先查是不是缺了必要信息，或者需要重新设计。四次成功的，把仅有的那次失败单独拎出来看，再决定能否自动运行。即使五次都很干净，第六次仍然可能出错。')}</p>
    </section>`
  return article(ctx, post, sections, body, next)
}
