import {article} from '../../layout.mjs'
import {range, result, cell} from './_plots.mjs'

export const meta = t => ({
  path: 'blog/project-pipeline/',
  title: t('Did 14% more research starts lead to more papers?', '课题多开了 14%，半年后投稿也多了吗？'),
  description: t('A randomized trial followed social scientists for six months. Run a miniature research lab and see what a deadline hides.', '一项随机试验跟踪了社会科学研究者六个月。把实验室缩小到一张图里，看看截止时间会藏住什么。'),
  kind: t('AI and science', 'AI 与科研'), group: 'agents',
  authors: 'VI-Lab', date: '2026-12-27',
  image: 'project-pipeline', cover: 'project-pipeline', alt: '',
  script: 'series/agents/project-pipeline', style: 'series/agents/figures',
  demo: {id: 'queue', label: t('Run the lab', '模拟实验室')}
})

export function render(ctx, post, next) {
  const {t} = ctx
  const sections = {
    trial: t('The trial', '随机试验'),
    insight: t('A moving queue', '流动的队列'),
    takeaway: t('Follow the cohort', '跟踪同一批项目')
  }
  const body = `
    <section id="trial">
      <h2>${t('A new notebook is easy to count', '新开的笔记本很好数')}</h2>
      <p>${t('A graduate student spends Friday afternoon cleaning a dataset. With a coding agent, the job is done by lunch. By dinner she has begun two new analyses. Neither is ready to send anywhere. A weekly survey about project starts would record a busy Friday. A journal editor would see precisely nothing.', '一名研究生原本要用周五一下午清洗数据。有了编程智能体，午饭前就做完了。到了晚饭时，她又启动两项分析，但还没有一项能投出去。统计新课题的周报会记下一个忙碌的周五，期刊编辑却什么也看不到。')}</p>
      <p>${t('A <a href="https://www.anthropic.com/research/social-science-rct">December 7, 2026 report</a> on quantitative social scientists in the United States and Canada followed this gap for six months. Of 1,208 eligible researchers, 248 were already regular users of coding agents. The experimenters followed those early adopters separately. Among the other 960, random assignment gave 400 two free months of Claude Max with Claude Code and placed 560 in the control group.', '一份 <a href="https://www.anthropic.com/research/social-science-rct">2026 年 12 月 7 日发布的报告</a>追踪了美国和加拿大定量社会科学研究者六个月的工作。1,208 名符合条件的研究者中，有 248 人原本就经常使用编程智能体，研究团队单独跟踪了他们。其余 960 人随机分组，400 人获得两个月免费的 Claude Max 和其中的 Claude Code，560 人进入对照组。')}</p>
      <figure class="ag">
        <h3>${t('The group you compare matters','和谁比较，结果很不同')}</h3>
        <table>
          <caption>${t('Estimated difference from controls at six months','六个月后，相对对照组的估计差异')}</caption>
          <thead><tr><th scope="col">${t('Group','组别')}</th><th scope="col">${t('Starts','启动课题')}</th><th scope="col">${t('Papers out','投稿或公开')}</th></tr></thead>
          <tbody>
            <tr><th scope="row">${t('Random access offer','随机获得使用权')}</th>${cell(14,100,'+14%')}${cell(4,100,'+4%')}</tr>
            <tr><th scope="row">${t('Earlier adopters','早期采用者')}</th>${cell(24,100,'+24%')}${cell(27,100,'+27%')}</tr>
          </tbody>
        </table>
        <figcaption>${t('Figure 5 in the report. Full bar width represents a 100% increase. The working paper reports +3.5%, rounded to +4% in the chart. Its 95% interval crosses zero. Only the first comparison uses randomized assignment.', '据报告图 5。满宽代表增长 100%。工作论文的点估计为 +3.5%，图中取整为 +4%，95% 置信区间跨过零。只有第一行来自随机分组。')} [@rctreport][@socialpaper]</figcaption>
      </figure>
      <p>${t('The authors adjusted for differences including discipline and baseline output. The outcome called “papers out” includes submissions, resubmissions and publicly posted working papers. A resubmission could come from a project started last year. Dividing these two columns would not give a conversion rate for this year’s projects.', '作者校正了学科、基线产出等差异。第二列成果包括投稿、再次投稿和公开工作论文。一次再投稿可能来自去年启动的研究。两列的相对变化无法直接换算成本年度课题的转化率。')}</p>
    </section>
    <section id="insight">
      <h2>${t('Where can the extra work go?', '新增的工作可能去了哪里？')}</h2>
      <p>${t('Imagine two very large departments. For six months one starts 50 projects a month, the other 57. This preserves the 14% difference. Every project needs time before review, and editors can handle only so many in a month. Give every finished project exactly one output. Watch what happens when you extend the observation window without admitting another project.', '假想两个很大的院系。连续六个月，一个每月启动 50 个项目，另一个每月 57 个，正好相差 14%。送审前需要准备时间，审核者每月能处理的数量也有限。假设每个完成的项目正好产生一份成果。第六个月之后停止立项，延长观察窗口，看看会怎样。')}</p>
      <figure class="experiment ag" id="queue">
        <h3>${t('Follow the entering cohort','跟踪同一批新课题')}</h3>
        ${range('delay',t('Months before review','送审前准备月数'),1,8,2)}
        ${range('slots',t('Reviews per department per month','每个院系每月审核名额'),30,70,50)}
        ${range('window',t('Count through month','统计到第几个月'),6,16,6)}
        <div class="ag-key"><span><i class="ag-sea"></i>${t('Finished','已完成')}</span><span><i class="ag-sun"></i>${t('Waiting for review','等待审核')}</span><span><i class="ag-cloud"></i>${t('In preparation','准备中')}</span></div>
        <div class="ag-bars">
          ${[50,57].map(k=>`<div><span>${k*6} ${t('starts','项启动')}</span><b id="done-${k}"></b>
            <div class="ag-track" aria-hidden="true"><i class="ag-sea"></i><i class="ag-sun"></i><i class="ag-cloud"></i></div>
          </div>`).join('')}
        </div>
        ${result}
        <figcaption>${t('Both bars use a scale of 342 projects. A one-month delay sends January starts to review in February. This is a teaching model, with no old projects or abandoned work.', '两条都以 342 个项目为满刻度。准备期为一个月时，一月立项、二月可审。这是教学模型，省略了历史积压和中途放弃。')}</figcaption>
      </figure>
      <p>${t('With two months of preparation and 50 reviews a month, both departments finish 200 projects by month six. One still has 28 projects ready for review. By month nine it has cleared that queue and finished all 342. Fast starts can increase unfinished inventory before they move the output count.', '准备两个月、每月能审 50 项时，到第六个月两边都完成了 200 项。一边却还有 28 项排队等审核。到第九个月，它才清完积压，完成全部 342 项。加快立项最先增加的，可能是在途项目。')}</p>
      <p>${t('The trial cannot tell us whether that particular queue existed. Researchers described data access and writing as important constraints. Survey response at six months was 82% among those offered access and 79% in the control group. The control group could also adopt these tools. What was randomized was the offer.', '试验没有证明真的存在这条队列。研究者提到数据获取和写作是重要限制。六个月随访中，获赠组和对照组的回复率分别为 82% 和 79%。对照组也可以自行采用智能体。随机分配的是使用机会。')}</p>
    </section>
    <section id="takeaway" class="viewpoint">
      <h2>${t('Date the first decision and the last revision', '给首次决策和最后一次修改都记上日期')}</h2>
      <p>${t('We would tag each newly started project and follow it through data access, first analysis, draft and submission. At six months, publish a count still waiting at each stage. At twelve months, revisit those same projects, including the ones quietly abandoned. This separates a shorter coding phase from a shorter path to a paper.', '我们会给每个新课题编号，记录拿到数据、首次分析、初稿和投稿的时间。六个月时公布各环节有多少课题仍在等待。十二个月时回访同一批课题，把悄悄放弃的也算上。这样才容易区分写代码更快和交稿更快。')}</p>
    </section>`
  return article(ctx, post, sections, body, next)
}
