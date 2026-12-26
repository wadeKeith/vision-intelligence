import {article} from '../../layout.mjs'
import {result, cell} from './_plots.mjs'

export const meta = t => ({
  path: 'blog/agent-checklist/',
  title: t('The coding agent skipped a step', '代码智能体跳过了一步'),
  description: t('A correct patch can arrive through the wrong sequence of steps. Edit a tiny task history and discover when a skipped check counts as a pass.', '补丁可以碰巧改对，过程却漏了验证。编排一段小型工作记录，看看没做检查为什么也可能被算作合规。'),
  kind: t('Coding agents', '编程智能体'), group: 'agents',
  authors: 'VI-Lab', date: '2026-12-27',
  image: 'agent-checklist', cover: 'agent-checklist', alt: '',
  script: 'series/agents/agent-checklist', style: 'series/agents/figures',
  demo: {id: 'trace-check', label: t('Build a work log', '编排操作记录')}
})

export function render(ctx, post, next) {
  const {t} = ctx
  const sections = {
    before: t('Before the edit', '改动之前'),
    insight: t('Remove a rule', '删去一条规则'),
    takeaway: t('What to check', '怎么检查')
  }
  const body = `
    <section id="before">
      <h2>${t('The check that came too late', '来晚一步的测试')}</h2>
      <p>${t('A chart rounds 1.25 down when it should round up. The assistant edits the formatter, runs a test and reports a pass. You wanted it to demonstrate the rounding problem first. Without that first result, the new test might also have passed on the old code. The green check in the final message cannot settle the question.', '一张图表把本该向上舍入的 1.25 向下舍入了。助手改了格式化函数，跑测试，报告通过。你原本要求它先演示一次错误。少了第一条结果，新测试可能在旧代码上也能通过。最后那枚绿色对勾没法回答这个问题。')}</p>
      <p>${t('Try the following miniature log. Our rule says that any change must have a check before the first edit and another after the last. An inspection with no changes has no testing obligation. Build two histories with the same last line. See whether the histories justify the same claim.', '试试下面这份迷你日志。我们的规则要求，第一次编辑之前先检查一次，最后一次编辑之后再查一次。只读检查没有编辑，就不触发这条规则。试着造出两份最后一行相同的记录，看看它们能否支持同一个结论。')}</p>
      <figure class="ag experiment" id="trace-check">
        <h3>${t('Write an audit trail','写一段可核查的日志')}</h3>
        <div class="choices">
          <button data-step="inspect">${t('Inspect','查看')}</button>
          <button data-step="check">${t('Check','检查')}</button>
          <button data-step="edit">${t('Edit','编辑')}</button>
          <button data-step="report">${t('Report','报告')}</button>
        </div>
        <ol id="trail"></ol>
        <div class="choices">
          <button id="undo-step">${t('Undo','撤回一步')}</button>
          <button id="clear-steps">${t('Clear log','清空日志')}</button>
        </div>
        ${result}
        <figcaption>${t('Teaching rule by VI-Lab. A check records its position only. This example cannot establish that a test actually failed before a fix or passed afterward.', '教学规则由 VI-Lab 设定。这里只记录检查发生的次序，无法证明一次测试真的在修复前失败、在修复后通过。')}</figcaption>
      </figure>
      <p>${t('Clear the log and add just an inspection. You have a run with no violation and no evidence that the assistant knows how to verify an edit. That third state matters when a benchmark needs one number for each rule. A cautious assistant that only reads files could look exemplary on this measure, while leaving every requested change undone.', '清空记录，只加一条查看操作。此时没有任何违规，可也看不出助手知不知道怎么验证改动。评测需要给每条规则打一个分数时，这种第三状态就很关键。一个只读文件的谨慎助手，在这项指标上可能表现出色，却没有做完任何一项要求的改动。')}</p>
    </section>
    <section id="insight">
      <h2>${t('What would the agent do anyway?', '不写这条要求，它自己会做吗？')}</h2>
      <p>${t('A <a href="https://arxiv.org/html/2612.12229v1">December 8, 2026 preprint</a> catalogued 771 process requirements across 51 sources. The behavioral experiment was much narrower. Researchers selected 16 rules from mini-SWE-agent and the SWE-bench Pro[@2509.16941] task instructions. They set aside two advisory rules, then evaluated four models on 100 tasks using the same harness.', '一篇 <a href="https://arxiv.org/html/2612.12229v1">2026 年 12 月 8 日发布的预印本</a>从 51 个来源归纳了 771 条流程要求。行为实验的范围要小得多。研究者从 mini-SWE-agent 和 SWE-bench Pro[@2509.16941] 任务说明中挑出 16 条，排除两条建议性规则，再用同一种框架在 100 项任务上评估四个模型。')}</p>
      <figure class="ag">
        <h3>${t('What survives deletion?', '删掉要求后还剩多少？')}</h3>
        <table>
          <caption>${t('Local adherence to the selected requirement, Table 4','原文表 4，针对所选规则的局部遵守率')}</caption>
          <thead><tr><th scope="col">${t('Model','模型')}</th><th scope="col">${t('Present','有要求')}</th><th scope="col">${t('Deleted','删去后')}</th></tr></thead>
          <tbody>${[['GLM-5.3-Flash','51.8','29.1'],['GPT-5.6-Luna','72.2','34.0'],['Qwen-3.8-Flash','47.2','42.4'],['DeepSeek-V4.1-Flash','45.8','28.2']].map(([model,a,b])=>`<tr><th scope="row">${model}</th>${cell(a)}${cell(b)}</tr>`).join('')}</tbody>
        </table>
        <figcaption>${t('The deletion removed matching duplicates. The judge counted a rule as satisfied if its condition never arose. The percentages refer to process checks, independent of whether the patch solved the task.', '删除时一并去掉重复表述。判分器将未触发的规则计为满足。这里衡量流程要求的遵守情况，补丁是否解决任务另算。')} [@2612.12229]</figcaption>
      </figure>
      <p>${t('Gemini 3.5 Flash judged the recorded actions. Across the original mandatory rules, average adherence ranged from 38.4% to 52.5%. The larger numbers in the first column above concern the particular rules chosen for deletion. Those percentages answer a narrower question. Comparing a deletion score against the average over all rules would mix two different samples.', '研究者用 Gemini 3.5 Flash 审阅操作轨迹。原始强制规则的平均遵守率在 38.4% 至 52.5% 之间。上表第一列只看那些被选中做删除试验的规则，口径更窄。把删去后的分数直接和全体规则的平均值相减，就混入了两组不同的样本。')}</p>
      <p>${t('The remaining behavior after deletion might reflect habits learned during training. Some conditions might simply never occur. A model judge can also misread a trace. Counting only the score cannot tell these explanations apart, especially when different agents choose different routes through a task.', '删除后仍然出现相应行为，可能是因为模型在训练中养成了习惯，也可能只是相应条件没有发生。模型判分器还可能读错轨迹。特别是当不同智能体各走各的路线时，只看分数很难区分这些解释。')}</p>
    </section>
    <section id="takeaway" class="viewpoint">
      <h2>${t('Keep the third state', '给未触发留个位置')}</h2>
      <p>${t('We would log three counts for each conditional rule. How often did it apply? How often did the agent comply when it applied? How often was the evidence insufficient to decide? For the rounding example, save the test result on both revisions. A reviewer can then check the claim without trusting the assistant’s closing sentence.', '对每条条件式规则，我们会保留三项记录。它实际触发了多少次？触发后有多少次按要求执行？多少次证据不足，无法判断？回到舍入例子，把两个版本上的测试结果都存下来，审核者就能独立核对，不必相信助手最后一句话。')}</p>
    </section>`
  return article(ctx, post, sections, body, next)
}
