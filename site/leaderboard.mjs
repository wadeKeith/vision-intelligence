import { article } from './layout.mjs'

export const meta = t => ({
  path: 'blog/leaderboard/',
  title: t('Why Claude and Gemini trade places', 'Claude 和 Gemini 为什么会互换名次？'),
  description: t('Give coding half the vote. Two tests pick different winners. Then see how one cheap newcomer can cost a rival 24 points.', '把一半权重给编程，两套测试会选出不同的第一名。再看一个低成本新对手，如何让老选手掉了 24 分。'),
  authors: 'VI-Lab',
  date: '2026-12-27',
  kind: t('Evaluation', '模型评测'),
  group: 'agents',
  image: 'leaderboard', cover: 'leaderboard', script: 'leaderboard', style: 'leaderboard',
  alt: t('Two runners in orange and blue crossing the finish line', '身着橙色和蓝色运动服的两名田径选手冲过终点线'),
  demo: {id: 'score-mix', label: t('Change the weights', '调整权重')}
})

const models = [
  ['Opus 5.6', 57.6, 73.0, 63.0],
  ['Sonnet 5.6', 52.1, 67.9, 50.0],
  ['Gemini 4 Neon', 46.2, 65.2, 71.0]
]
// Harness Leaderboard v0.1.24, All models / All efforts. Rounded API inputs.
const tools = [
  ['goose', 51.59, 0.07989],
  ['Oppi', 53.65, 0.10420],
  ['RLM', 18.86, 0.01548]
]
const source = 'https://huggingface.co/spaces/harness-hub/harness-leaderboard/blob/cac8a2c7e1864bc4b8dd9b9191e29ae1f7e857c1'

function mix(t) {
  return `<figure class="experiment lb" id="score-mix" data-models='${JSON.stringify(models)}'>
    <h3>${t('Which model gets the job?', '这份工作交给谁？')}</h3>
    <div class="lb-controls">
      <label>${t('Claude model', 'Claude 型号')}
        <select id="lb-model"><option value="0">Opus 5.6</option><option value="1">Sonnet 5.6</option></select>
      </label>
      <label>${t('Coding test', '编程测试')}
        <select id="lb-test"><option value="1">FrontierCode 2.0 Main</option><option value="2">Terminal-Bench 4.1</option></select>
      </label>
    </div>
    <div class="lb-legend">
      <span><i></i><span id="lb-name">Opus 5.6</span><b id="lb-a">60.3</b></span>
      <span><i></i>Gemini 4 Neon<b id="lb-b">58.6</b></span>
    </div>
    <div class="lb-plot" aria-hidden="true">
      <span class="lb-axis">${t('Weighted points', '加权分数')}</span>
      <div class="lb-graph">
        ${[80,70,60,50,40].map((n,i) => `<span style="top:${25*i}%">${n}</span>`).join('')}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          <path id="lb-line-a" d="M0 42.5L100 56"/>
          <path id="lb-line-b" d="M0 22.5L100 84.5"/>
        </svg>
        <i id="lb-equal"></i>
        <div id="lb-cursor"><i></i><i></i></div>
      </div>
      <div class="lb-labels"><span>0%</span><span>50%</span><span>100%</span></div>
    </div>
    <label class="lb-range" for="lb-weight">${t('Coding weight', '编程权重')} <output for="lb-weight">50%</output></label>
    <input id="lb-weight" type="range" min="0" max="100" value="50">
    <div class="lb-call" aria-live="polite">
      <strong id="lb-lead"></strong>
      <span id="lb-break"></span>
    </div>
    <figcaption>${t('The solid cursor marks your choice. The dotted line marks the tie. AutomationBench 1.5 gets the remaining weight. Try switching tests at 50%.', '实线是你选的权重，虚线是两者打平的位置。剩余权重给 AutomationBench 1.5。把编程权重设为 50%，再换一套编程测试。')} [@claudecard]</figcaption>
  </figure>`
}

function field(t) {
  return `<figure class="experiment lb" id="cost-race" data-harnesses='${JSON.stringify(tools)}'>
    <h3>${t('Add a cheaper competitor', '让低成本选手加入')}</h3>
    <div class="lb-switch">
      <label><input type="checkbox" id="lb-rlm"> ${t('Include RLM', '加入 RLM')}</label>
      <span>${t('Lowest cost', '最低成本')} <b id="lb-low">$0.07989</b></span>
    </div>
    <div class="lb-key"><span>${t('Performance points', '成绩得分')}</span><span>${t('Cost points', '成本得分')}</span></div>
    <div class="lb-race">
      ${tools.map(([name, rate, usd], i) => `<div class="lb-lane" ${i === 2 ? 'hidden' : ''}>
        <div><b>${name}</b><small>${rate}% &nbsp; $${usd.toFixed(5)}</small><strong></strong></div>
        <div class="lb-bar" aria-hidden="true"><i></i><i></i></div>
      </div>`).join('')}
    </div>
    <label class="lb-range" for="lb-quality">${t('Performance weight', '成绩权重')} <output for="lb-quality">70%</output></label>
    <input id="lb-quality" type="range" min="0" max="100" step="10" value="70">
    <div class="lb-call" id="lb-result" aria-live="polite"></div>
    <figcaption>${t('Each row lists the macro score and cost per scored attempt. Bars show their contributions to the index. We recalculate point estimates for the entries shown using rounded public inputs, so hundredths may differ from the release notes.', '每行列出宏平均成绩和每次计分尝试的成本。条形长度表示两项各自贡献的分数。这里仅比较图中的选手，使用公开的舍入数据重算点估计，与更新日志可能有细微的舍入差异。')} [@harnessdata][@harnesscode]</figcaption>
  </figure>`
}

export function render(ctx, post, next) {
  const {t, icon} = ctx
  const sections = {
    mix: t('The job mix', '任务权重'),
    margin: t('A tenth of a point', '零点一分'),
    cost: t('The new entrant', '新对手加入'),
    decision: t('Our take', '我们的看法')
  }
  const body = `
    <section id="mix">
      <h2>${t('What counts as coding?', '什么才算编程？')}</h2>
      <p>${t('On Monday morning, your team needs an agent to fix a bug in a large codebase. By lunch, the same agent has to update a spreadsheet and notify a customer. You care equally about both jobs. Which model do you choose?', '周一上午，团队要让智能体修复大型代码库里的一个缺陷。午饭前，它还得更新表格，通知客户。两件事同样重要，你选哪个模型？')}</p>
      <p>${t('On December 21, 2026, <a href="https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6">Anthropic released Claude Opus 5.6 and Sonnet 5.6</a>. In its comparison table, Opus leads Gemini 4 Neon by 11.4 points on FrontierCode 2.0 Main. Gemini leads by 8 on AutomationBench 1.5. Split the weight evenly, and Opus wins by 1.7 points.', '2026 年 12 月 21 日，<a href="https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6">Anthropic 发布 Claude Opus 5.6 和 Sonnet 5.6</a>。在它给出的对比表中，Opus 在 FrontierCode 2.0 Main 上领先 Gemini 4 Neon 11.4 分，Gemini 在 AutomationBench 1.5 上反超 8 分。各占一半，Opus 领先 1.7 分。')}</p>
      ${mix(t)}
      <p>${t('Keep the 50–50 split and switch to Terminal-Bench 4.1[@terminalbench]. Opus still wins the coding test, but its lead shrinks to 7.8 points. The same 8-point workflow deficit now tips the result. <strong>Gemini edges ahead, 68.1 to 68.0.</strong>', '权重仍然五五开，编程测试换成 Terminal-Bench 4.1[@terminalbench]。Opus 在编程上依然领先，但优势缩小到 7.8 分。这次没能抵消业务流程上的 8 分劣势。<strong>Gemini 以 68.1 比 68.0 反超。</strong>')}</p>
      <details class="aside-note lb-data" id="lb-inputs">
        <summary>${t('Check the inputs and the arithmetic', '核对原始分数和计算过程')} ${icon('plus')}</summary>
        <table>
          <caption>${t('Percentages from Anthropic’s launch table', 'Anthropic 发布表中的百分数')}</caption>
          <thead><tr><th scope="col">${t('Model','模型')}</th><th scope="col">FC 2.0</th><th scope="col">TB 4.1</th><th scope="col">AB 1.5</th></tr></thead>
          <tbody>${models.map(([name,...values]) => `<tr><th scope="row">${name}</th>${values.map(n => `<td>${n.toFixed(1)}</td>`).join('')}</tr>`).join('')}</tbody>
        </table>
        <p>${t('FC is FrontierCode Main, TB is Terminal-Bench and AB is AutomationBench. For coding weight w between 0 and 1, we use w × coding + (1 − w) × AB. With Opus and FC, the lead over Gemini is 11.4w − 8(1 − w). It reaches zero at 8 / 19.4, about 41.24%. With TB the threshold becomes 8 / 15.8, about 50.63%.', 'FC 指 FrontierCode Main，TB 指 Terminal-Bench，AB 指 AutomationBench。编程权重 w 介于 0 和 1 之间，总分为 w × 编程分 + (1 − w) × AB 分。使用 FC 时，Opus 相比 Gemini 的领先幅度为 11.4w − 8(1 − w)。令它等于零，得到 8 / 19.4，约为 41.24%。换用 TB，临界值变成 8 / 15.8，约为 50.63%。')}</p>
      </details>
    </section>
    <section id="margin">
      <h2>${t('Would you switch for a tenth of a point?', '差零点一分，值得换模型吗？')}</h2>
      <p>${t('We wouldn’t. <a href="https://cognition.com/blog/frontier-code-2.0">FrontierCode</a> awards weighted rubric points subject to mandatory checks. <a href="https://zapier.com/blog/introducing-automationbench-1-5/">AutomationBench</a> uses a reliability test that counts a task only if all five runs succeed. Giving those scales equal weight is a choice we made. Our index cannot tell you how many customer requests an agent will finish.', '我们不会。<a href="https://cognition.com/blog/frontier-code-2.0">FrontierCode</a> 先检查必过项，再把评分细则中的各项加权。<a href="https://zapier.com/blog/introducing-automationbench-1-5/">AutomationBench</a> 的可靠性指标要求同一项任务连续运行五次，全部成功才算通过。把两个分数等权相加，是我们自己定的规则。用这个指数推算智能体能处理多少客户请求，并没有依据。')}</p>
      <p>${t('Anthropic labels both Claude models Xhigh on FrontierCode and Gemini High. Unless noted, the table uses each model’s highest reported effort. Those labels do not guarantee equal compute. The table gives us no matched spending limit or paired uncertainty estimate for this composite. Treat the reversal as a warning about the choice of test.', '推理预算也需要单独看。FrontierCode 一栏，两款 Claude 标注为 Xhigh，Gemini 标注为 High。其他项目除特别注明外，Anthropic 采用各模型已报告的最高推理强度。光看这些档位，无法判断双方用了多少算力。这张表没有给出统一的费用上限，也无法据此计算这个综合分的配对置信区间。名次翻转提醒我们，结论对测试的选择很敏感。')}</p>
    </section>
    <section id="cost">
      <h2>${t('A newcomer changes everyone’s score', '新选手入场，老选手也跟着掉分')}</h2>
      <p>${t('On December 25, something stranger happened on the <a href="https://huggingface.co/spaces/harness-hub/harness-leaderboard">Harness Leaderboard</a>. The board compares the software that gives open models their prompts, tools and execution loop. Its tasks come from Terminal-Bench 2.1 and DeepSWE v1.1. It tests a different set of models from our first chart.', '12 月 25 日，另一个独立榜单 <a href="https://huggingface.co/spaces/harness-hub/harness-leaderboard">Harness Leaderboard</a> 出现了更有意思的变化。它比较的是为开放权重模型提供提示词、工具和执行循环的智能体框架。任务来自 Terminal-Bench 2.1 和 DeepSWE v1.1。上文的 Claude 5.6 和 Gemini 4 Neon 都没有参加。')}</p>
      <p>${t('The <a href="' + source + '/CHANGELOG.md#L19">v0.1.24 release notes</a> report that goose fell from <strong>97.32 to 73.14</strong> on the default index without losing a single task. Try adding RLM at the default 70% performance weight. Which of the original two finishes ahead?', '据 <a href="' + source + '/CHANGELOG.md#L19">v0.1.24 更新日志</a>，goose 的任务成绩没变，默认综合分却从 <strong>97.32 降到了 73.14</strong>。把成绩权重留在默认的 70%，加入 RLM。原来两位选手中，谁会领先？')}</p>
      ${field(t)}
      <p>${t('At 70%, the board gives up to 70 points for performance relative to the best score, and up to 30 for the cheapest attempt divided by your cost per attempt. RLM brings the minimum down from $0.07989 to $0.01548. The cost bonus for goose falls from 30 to 5.81 points. Oppi had less bonus to lose. It passes goose even though RLM trails both.', '在默认设置下，成绩分最高 70 分，按各自成绩与最高成绩之比计算。成本分最高 30 分，按最低成本与自身单次成本之比计算。RLM 把最低成本从 0.07989 美元降到 0.01548 美元。goose 的成本分从 30 分缩到 5.81 分。Oppi 原先拿到的成本分较少，损失也较小。它反超了 goose，而 RLM 自己排在两者之后。')}</p>
      <p>${t('Set performance to 100% and the effect disappears for both incumbents. At 50%, RLM itself takes the lead in our three-way race. A low cost per attempt can reward giving up early. The release notes say most RLM attempts on DeepSWE ended before it committed a fix.', '把成绩权重调到 100%，两位老选手都不再受影响。调到 50%，RLM 自己就排在这三者之首。按单次尝试的成本打分，有时会奖励过早结束。更新日志显示，RLM 在 DeepSWE 上的大多数尝试都在提交修复之前就结束了。')}</p>
      <details class="aside-note" id="lb-method">
        <summary>${t('Did Oppi win outright?', 'Oppi 可以独占第一吗？')} ${icon('plus')}</summary>
        <p>${t('At the default weights, Oppi’s published 74.46 was the highest point estimate. It shared the top group with Bionic, goose, OpenCode and mini-swe-agent. The <a href="https://harness-hub-harness-leaderboard.hf.space/#method">board resamples tasks</a> and recalculates both anchors. A 95% interval for the paired difference that includes zero puts a contender in the leader’s group.', '默认权重下，Oppi 公布的 74.46 分是最高点估计。它与 Bionic、goose、OpenCode 和 mini-swe-agent 同处第一组。<a href="https://harness-hub-harness-leaderboard.hf.space/#method">榜单对任务重新抽样</a>，每次重算最高成绩与最低成本。若与领跑者分差的配对 95% 置信区间包含零，该选手就和领跑者分在同一组。')}</p>
        <p>${t('We used the December 26 <a href="https://harness-hub-harness-leaderboard.hf.space/api/index">public data</a> for All models and All efforts, and the <a href="' + source + '/space/static/board.html#L1984">published formula</a>. Our subset retains the best performance and the minimum cost for each comparison. We vary the weight and RLM’s inclusion without recalculating confidence intervals. The live data can change.', '我们采用 12 月 26 日 All models、All efforts 视图的<a href="https://harness-hub-harness-leaderboard.hf.space/api/index">公开数据</a>和<a href="' + source + '/space/static/board.html#L1984">榜单公式</a>。图中子集保留了比较所需的最高成绩和最低成本，可切换权重和 RLM 是否参赛，没有重新计算置信区间。线上数据会更新。')}</p>
      </details>
    </section>
    <section id="decision">
      <h2>${t('Our test for a useful ranking', '什么排名值得拿来做决定？')}</h2>
      <aside class="viewpoint"><h3>${t('VI-Lab’s take','VI-Lab 的看法')}</h3>
        <p>${t('Try adding an option you would never buy. If that alone reverses your shortlist, the score depends on who showed up. For a purchasing decision, we’d set a spending limit and a deadline before seeing the entries. Then we’d count how many of the same real tasks each system finishes within both limits, charging retries and human review to the same budget.', '试着加入一个你根本不会买的备选项。如果仅此一项就让候选名单的排序反转，分数便取决于谁来参赛。真要做采购决策，我们会在看名单之前定好费用上限和截止时间。把重试和人工复核也算进预算，再用同一批真实任务，数一数各系统在两项限制内完成了多少。')}</p>
      </aside>
    </section>`
  return article(ctx, post, sections, body, next)
}
