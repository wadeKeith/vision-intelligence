import {article} from '../../layout.mjs'
import {bars, select, range, tiles, result} from './_plots.mjs'

export const meta = t => ({
  path: 'blog/research-decisions/',
  title: t('Who decides the next experiment?', '谁来决定下一轮实验？'),
  description: t('An AI can build an experiment and read the result. Does it also pick the question? Line up two stages of a research project and count what overlaps.', '智能体能搭好实验、读懂结果，下一步研究什么也归它决定吗？把研究流程中的两个环节配起来，看看能推断出多少。'),
  kind: t('Research practice', '研究方法'), group: 'agents',
  authors: 'VI-Lab', date: '2026-12-27',
  image: 'research-decisions', cover: 'research-decisions', alt: '',
  script: 'series/agents/research-decisions', style: 'series/agents/figures',
  demo: {id: 'pair-stages', label: t('Pair two stages', '配对研究环节')}
})

export function render(ctx, post, next) {
  const {t} = ctx
  const sections = {
    level: t('What delegation means', '委派到哪一步'),
    insight: t('The overlap', '重叠有多少'),
    takeaway: t('A decision log', '记录决策权')
  }
  const work = [[t('Analyze','分析'),78], [t('Build','构建'),74], [t('Communicate','沟通'),70], [t('Run','运行'),64], [t('Design','设计'),32], [t('Decide','决策'),14]]
  const body = `
    <section id="level">
      <h2>${t('A finished chart and an empty calendar', '图画好了，下一轮做什么？')}</h2>
      <p>${t('An experiment ends at midnight. By breakfast an agent has checked the logs, drawn the learning curves and identified three runs that diverged. It can restart those runs with a lower learning rate. Should it? Perhaps the result already rules out the hypothesis, and the next week of compute belongs to a different project.', '实验午夜结束。早餐前，智能体已经查完日志、画好学习曲线，找到了三次发散的训练。它能把学习率调低再跑一遍。可还要跑吗？也许现有结果已经足够否掉假设，下周的算力更应该留给另一个课题。')}</p>
      <p>${t('In <a href="https://www.anthropic.com/research/ai-changing-ai-research">a December 21, 2026 report</a>, Anthropic separated the steps of its own research work. At automation level four, or AL4, a human sets direction and supervises while an AI drives the work. Level five allows little or no human involvement. A chart can be produced at level five inside a project that still needs a manager.', 'Anthropic 在 <a href="https://www.anthropic.com/research/ai-changing-ai-research">2026 年 12 月 21 日的报告</a>里，拆开了自己的研究流程。自动化等级 AL4 表示人负责定方向和监督，AI 推动工作完成。到了 AL5，人才很少介入，甚至不介入。一个仍需人管理的项目，也可能包含完全自动出图的环节。')}</p>
      <figure class="ag">
        <h3>${t('Which tasks reached AL4 or higher in October?', '十月各类任务达到 AL4 及以上的比例')}</h3>
        ${bars(work.map(([name, n]) => [name,n,n<40?'sun':'blue']))}
        <figcaption>${t('Anthropic’s internal task estimates, October 2026. Each percentage uses the tasks in that category as its denominator. The categories do not partition a single 100%.','Anthropic 内部任务估计，2026 年十月。每行的分母是该类别的任务数，各项百分比不能相加当作总体。')} [@airesearch]</figcaption>
      </figure>
      <p>${t('The team classified work that left a trace in internal channels, using agents and classifiers to help rate it. Some private work was missing. The authors caution that individual estimates are approximate. Their broader index also tracks 542 workstreams. None had reached a point where full autonomy was the norm.', '研究团队用智能体和分类器辅助评定内部沟通渠道里留下记录的工作，部分私下完成的任务没有被覆盖。作者提醒，单项数字只是估计。在另一个粒度更粗、跟踪 542 条工作流的指数中，尚没有一条工作流常态化地实现了完全自治。')}</p>
    </section>
    <section id="insight">
      <h2>${t('Two percentages leave a blank space', '两个百分比之间，缺了一张配对表')}</h2>
      <p>${t('Imagine a lab running 100 projects. Give every project one analysis and one decision. Apply the published rates to this invented lab. An agent leads 78 analyses and 14 decisions. How many projects have both stages delegated?', '假想有一家实验室开展了 100 个项目，每个项目包含一次分析和一次决策。把报告中的比例套到这个虚拟实验室，得到 78 次由智能体主导的分析和 14 次由它主导的决策。两步都交给智能体的项目有多少？')}</p>
      <figure class="experiment ag" id="pair-stages">
        <h3>${t('Pair 100 hypothetical projects','给 100 个虚拟项目配对')}</h3>
        ${select('partner',t('Pair analysis with','与分析配对的环节'),work.slice(1).reverse().map(([name,n])=>[n,name+' · '+n+'%']))}
        ${range('overlap',t('Projects with both at AL4+','两步均达 AL4 或更高的项目数'),0,14,11)}
        ${tiles()}
        <div class="ag-key">${[['sea',t('Both','两步都达到')],['blue',t('Analysis only','仅分析达到')],['sun',t('Other only','仅另一步达到')],['cloud',t('Neither','都没达到')]].map(([color,label],i)=>`<span><i class="ag-${color}"></i>${label} <b id="part-${i}"></b></span>`).join('')}</div>
        ${result}
        <figcaption>${t('The two rates stay fixed. Each tile is a made-up project with exactly one task of each kind. No project-level pairs were inferred from staff records.', '两个比例保持不变。每格是假想项目，两类任务各有一个。配对来自构造，没有使用员工的逐项目记录。')}</figcaption>
      </figure>
      <p>${t('All fourteen decisions could belong to the 22 projects where people stayed close to the analysis. Or all fourteen could follow delegated analyses. Multiplying 0.78 by 0.14 gives 10.92% only if you add independence. Shared tools, a capable manager or unusually well-defined goals could change both stages together.', '14 次决策完全可以落在另外 22 个由人紧密参与分析的项目中，也可以全部跟在自动化分析之后。把 0.78 乘以 0.14 得到 10.92%，还得额外假设两步相互独立。工具、项目负责人和目标是否清晰，都可能同时影响两个环节。')}</p>
      <p>${t('Try pairing analysis with building. There are now 152 delegated tasks in 100 projects. You must put at least 52 pairs together. The bounds tighten purely through counting. Actual projects vary in how many tasks of each kind they contain, so these bounds apply only to the exercise.', '再把分析和构建配在一起。现在 100 个项目里要容纳 152 个至少达到 AL4 的任务，至少得有 52 个项目两步都达到。仅靠计数就能缩小范围。真实项目包含的各类任务数量不同，这个界限只适用于练习。')}</p>
    </section>
    <section id="takeaway" class="viewpoint">
      <h2>${t('Record the moment the plan changes', '记录计划在哪一刻改变')}</h2>
      <p>${t('For our next experiment we would save the agent’s proposed follow-up before the lab meeting. Afterward we would record the actual choice, who had authority to make it, and what evidence changed the plan. Pair those entries with the analysis that prompted them. That would let us distinguish a team that delegates its plotting from a team that also delegates its priorities.', '下一轮实验中，我们会在组会前存下智能体建议的后续动作。会后再记下实际选择、谁有决定权，以及哪条证据改变了计划。将这些记录与引发讨论的分析配对，就能区分一个只把作图交出去的团队，和一个连优先级也交出去的团队。')}</p>
    </section>`
  return article(ctx, post, sections, body, next)
}
