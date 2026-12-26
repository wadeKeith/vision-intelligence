import {article} from '../../layout.mjs'
import {range, select, tiles, result, cell} from './_plots.mjs'

export const meta = t => ({
  path: 'blog/agent-hours/',
  title: t('The week of work hiding in one chat', '一段对话里藏着一周的工作量'),
  description: t('A week of work can fit inside one chat. It can also fill almost the entire token budget. Count the same work two ways.', '一周的工作可以装进一段对话，也可能占掉几乎全部输出。用两种方法，把同一批工作重新数一遍。'),
  kind: t('Agent teams', '智能体协作'), group: 'agents',
  authors: 'VI-Lab', date: '2026-12-27',
  image: 'agent-hours', cover: 'agent-hours', alt: '',
  script: 'series/agents/agent-hours', style: 'series/agents/figures',
  demo: {id: 'token-share', label: t('Count the sessions', '数一数会话')}
})

export function render(ctx, post, next) {
  const {t} = ctx
  const sections = {
    one: t('The long jobs', '长任务'),
    insight: t('Change the unit', '换个单位'),
    takeaway: t('What to log', '该记哪些数')
  }
  const body = `
    <section id="one">
      <h2>${t('A very busy Tuesday', '一个忙碌的星期二')}</h2>
      <p>${t('Picture a project room with ten agents. Nine spend the morning on short reviews. The tenth writes an enormous report. By lunchtime it has written more than all its colleagues combined. When the team lead asks what most agents did today, would you answer “write reports”?', '想象一个有十个智能体的项目组。九个在做简短的审查，另一个埋头写长报告。到中午，它的输出已经超过其余九个的总和。如果负责人问今天大多数智能体做了什么，你会回答“写报告”吗？')}</p>
      <p>${t('On December 15, 2026, Anthropic published <a href="https://www.anthropic.com/institute/scaling-agents">eight months of observations</a> from its own workplace. By October, its busiest internal platform had roughly 43,000 agents active at a time. A median research employee’s daily peak was around ten. Those are two views of concurrency. Neither tells us how many projects reached a useful end.', '2026 年 12 月 15 日，Anthropic 公布了<a href="https://www.anthropic.com/institute/scaling-agents">内部八个月的观察记录</a>。到十月，使用量最大的内部平台同时约有 43,000 个智能体在运行。对研究团队的员工而言，每日并发峰值的中位数约为十个。两组数字都描述并发，至于有多少项目交付了有用成果，还得另算。')}</p>
      <figure class="ag">
        <h3>${t('Two curves with different denominators','两个相近的终点，两种分母')}</h3>
        <table>
          <thead><tr><th scope="col">${t('Measure','统计口径')}</th><th scope="col">${t('March','三月')}</th><th scope="col">${t('October','十月')}</th></tr></thead>
          <tbody>
            <tr><th scope="row">${t('Agents in teams of 10+','至少 10 个智能体组成的团队中的成员占比')}</th>${cell(1)}${cell(72)}</tr>
            <tr><th scope="row">${t('Output tokens on week-scale work','耗在周级任务上的输出 token')}</th>${cell(4,100,'≈4%')}${cell(70,100,'≈70%')}</tr>
          </tbody>
        </table>
        <figcaption>${t('Anthropic, Figures 3 and 6. Team size counts agents working together on a project. A week refers to estimated human effort.', '数据取自 Anthropic 图 3、图 6。团队规模按同时参与同一项目的智能体计算。一周指估算的人类工作量。')} [@scalingagents]</figcaption>
      </figure>
      <p>${t('The second row needs a little unpacking. The researchers sampled about 20,000 sessions per month. Claude Sonnet 5.5 estimated how long a human would need to do the work in each session. The team grouped the sessions by that estimate, then counted the output tokens in each group.', '第二行值得拆开。研究人员每月抽取约两万段会话，让 Claude Sonnet 5.5 估算一个人完成每段会话所做的工作需要多久。研究团队据此分组，再统计每组的输出 token 数。')}</p>
    </section>
    <section id="insight">
      <h2>${t('A single unknown changes the picture', '一个未知数就能改变答案')}</h2>
      <p>${t('Suppose the long sessions each produce ten times as much text on average as the short ones. Give the long group 70 out of every 100 tokens. Dividing each group’s tokens by its average length leaves seven long sessions for every thirty short ones. The long group accounts for only about 19% of sessions.', '假设长会话平均输出是短会话的十倍。每 100 个输出单位中有 70 个来自长会话。把两组输出量分别除以平均长度，得到的会话数之比是 7 比 30。这样算下来，长会话只占约 19%。')}</p>
      <figure class="experiment ag" id="token-share">
        <h3>${t('Count conversations instead of tokens','把 token 换算成会话')}</h3>
        ${select('month',t('Published token share','报告中的输出占比'),[[70,t('October · 70%','十月 · 70%')],[4,t('March · 4%','三月 · 4%')]])}
        ${range('lengths',t('Long vs. short output per session','长短会话的平均输出倍数'),1,40,10)}
        ${tiles()}
        <div class="ag-key"><span><i class="ag-blue"></i>${t('Week or more','至少一周')}</span><span><i class="ag-cloud"></i>${t('Under a week','不到一周')}</span></div>
        ${result}
        <figcaption>${t('Each square represents 1% of sessions, rounded. The length ratio is your assumption. We use the two approximate published shares as inputs.', '每格代表约 1% 的会话，按整格取舍。输出长度比由你假设，输入的两个占比取自报告的近似数。')}</figcaption>
      </figure>
      <p>${t('If the token share is s and the length ratio is r, the session share is s / [s + r(1 − s)]. Try 40. The same October headline is now consistent with roughly one session in eighteen. These are possible histories. Figure 6 alone cannot tell you which one happened.', '记输出占比为 s，长度比为 r，会话占比就是 s / [s + r(1 − s)]。把长度比拨到 40，十月的同一个数字就可能意味着每十八段会话才有一段长任务。它们是不同的可能情形，单看图 6 无法还原真实分布。')}</p>
      <p>${t('Nor does a week of human effort imply seven days of independent operation. Some sessions included guidance from staff. The estimated human duration also depends on who would have done the work and what tools they would have used.', '估计人类要花一周，也不意味着智能体独立运行了七天。部分会话有员工指导，而且人类用时取决于由谁做、用什么工具做。')}</p>
    </section>
    <section id="takeaway" class="viewpoint">
      <h2>${t('Count the handovers too', '再数一次交接')}</h2>
      <p>${t('One team in the report asked another agent for permission 61,435 times in a day. That single case gives us a useful audit question. If a project generated twice the text tomorrow, could we tell whether the extra work was progress or coordination?', '报告里有个团队一天内向另一个智能体请求了 61,435 次许可。这个个案给了我们一个检查思路。明天某个项目的输出量如果翻倍，我们能分清增加的是进展还是协调开销吗？')}</p>
      <p>${t('At VI-Lab we would keep a project ID across sessions and log the first accepted artifact, the number of human interventions and all generated tokens before acceptance. Report both the fraction of projects completed and the token share they consumed. That pair makes a verbose unfinished project visible even when the platform is growing fast.', '我们会让同一项目的不同会话共用一个编号，记录首次验收通过的产物、之前发生的人工干预和全部输出量。同时报告完成项目的比例和它们消耗的 token 占比。即使平台规模迅速扩大，一个迟迟没交付却不断输出的项目也很难隐身。')}</p>
    </section>`
  return article(ctx, post, sections, body, next)
}
