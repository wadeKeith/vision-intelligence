import {article} from '../../layout.mjs'
import {range, result, bars} from './_plots.mjs'

export const meta = t => ({
  path: 'blog/swarm-clock/',
  title: t('Can 32 agents beat one long run?', '32 个智能体，能跑赢一场长任务吗？'),
  description: t('A large study gave three strategies the same spending limit. Find out when parallel work can save time and when another teammate makes the finish later.', '一次大规模研究给三种策略设了相同的费用上限。试试什么时候并行能省时间，什么时候多一个队友反而拖慢交付。'),
  kind: t('Agent teams', '智能体协作'), group: 'agents',
  authors: 'VI-Lab', date: '2026-12-27',
  image: 'swarm-clock', cover: 'swarm-clock', alt: '',
  script: 'series/agents/swarm-clock', style: 'series/agents/figures',
  demo: {id: 'swarm', label: t('Set the team size', '调节团队规模')}
})

export function render(ctx, post, next) {
  const {t} = ctx
  const sections = {
    budget: t('One problem', '一道题'),
    insight: t('The clock', '时间账'),
    takeaway: t('A fair race', '公平比较')
  }
  const body = `
    <section id="budget">
      <h2>${t('Thirty-two desks and one assignment', '三十二张桌子，一份作业')}</h2>
      <p>${t('Imagine arriving at a contest with 32 seats and a single envelope. Everyone gets the same question. You could ask each person for a separate answer. You could let everyone write on a shared board. Or you could send 31 people home and give one person the whole time allowance. Which choice gives the best chance of a correct submission before the deadline?', '想象一场比赛，现场有 32 个座位，桌上只有一个信封。大家拿到的是同一道题。你可以让每个人独立提交答案，可以让大家共用一块白板，也可以请 31 个人回家，把全部额度留给一人。怎样最有可能在截止前交出正确答案？')}</p>
      <p>${t('On December 16, 2026, <a href="https://epoch.ai/publications/inference-scaling-research-mathematics">Epoch AI reported a comparison</a> over 68 research questions from FrontierMath Erdős[@2609.25050]. The full allocation per question was $9,600 metered at GPT-6 Astra prices. That is 32 times the usual $300. A long trajectory received the whole allocation. A leaderless swarm split it evenly and shared a workspace. Independent attempts each got a separate allowance and no shared notes.', '2026 年 12 月 16 日，<a href="https://epoch.ai/publications/inference-scaling-research-mathematics">Epoch AI 公布了一项对照研究</a>，覆盖 FrontierMath Erdős[@2609.25050] 的 68 道研究问题。以 GPT-6 Astra 的价格计量，每题完整额度为 9,600 美元，相当于常规 300 美元的 32 倍。长轨迹独享额度，无领队的协作组平分额度并共享工作区，独立尝试则各自拿一份，彼此看不到笔记。')}</p>
      <figure class="ag">
        <h3>${t('Share solved with GPT-6.2 Astra','GPT-6.2 Astra 的解题比例')}</h3>
        ${bars([[t('32 independent attempts','32 次独立尝试'),15,'cloud'],[t('One long trajectory','单条长轨迹'),21],[t('One team of 32','32 个智能体组成一队'),25,'sea']],30)}
        <figcaption>${t('Epoch AI, Figures 1–2. Approximate endpoints, with a 0–30% scale. Attempts are combined per problem. The chart does not give the success rate of a single attempt.', '据 Epoch AI 图 1、图 2。近似终点，横轴为 0–30%。同一问题的多次尝试合并计算，这些比例不能用作单次尝试的成功率。')} [@epochmath]</figcaption>
      </figure>
      <p>${t('A price detail matters. The later model had lower release prices, so an equal metered budget cost roughly $6,300 per problem at those prices, varying with token mix. The median long trajectory ran for 21 days. The percentages above count problems solved. There is no basis for turning their ratio into a time saving.', '价格口径会影响比较。新版模型发布时的费率更低，按新费率折算，同样的计量额度约为每题 6,300 美元，还取决于各类 token 的构成。长轨迹的运行时间中位数是 21 天。上图统计的是解出的问题占比，两根柱子相除并不能得到节省的时间。')}</p>
    </section>
    <section id="insight">
      <h2>${t('How much work can actually overlap?', '到底有多少工作能同时进行？')}</h2>
      <p>${t('Suppose a separate job takes 320 minutes alone. You can divide the independent part perfectly. One coordinator must still do the serial work, then inspect each extra person’s handover. Try staffing this imaginary project. Every bar is a different team size under the same assumptions.', '另有一个人单独做需要 320 分钟的任务。假设独立部分能完美均分，但串行部分还得由一位协调者亲自完成，随后还要逐一检查每位新增成员的交接。给这个假想项目配个团队。同一组条件下，每根柱子对应一种团队规模。')}</p>
      <figure class="experiment ag" id="swarm">
        <h3>${t('Find the shortest finish time','试着找到最短交付时间')}</h3>
        <div id="team-bars" aria-hidden="true">${'<i></i>'.repeat(32)}</div>
        <div class="ag-ends"><span>${t('1 agent','1 个智能体')}</span><span>${t('32 agents','32 个智能体')}</span></div>
        ${range('team',t('Team size','团队规模'),1,32,16)}
        ${range('serial',t('Share that must run in sequence','必须串行的部分'),0,100,20)}
        ${range('review',t('Handover minutes per extra agent','每位新成员交接的分钟数'),0,12,2)}
        ${result}
        <figcaption>${t('VI-Lab timing exercise. Shorter bars mean earlier finishes. Orange marks your team. Each bar shows minutes relative to the slowest arrangement in this view. No model is timed here.', 'VI-Lab 时间练习。柱子越短，交付越早。橙色是你选的团队。柱长按当前最慢方案的用时缩放。这里没有实测模型耗时。')}</figcaption>
      </figure>
      <p>${t('At 20% serial work, the first 64 minutes cannot be divided. Eight workers need another 32 minutes for the rest and 14 minutes for handovers at two minutes each. Total time is 110 minutes. For 32 workers, the parallel portion falls to eight minutes but handovers take 62. That makes 134 minutes.', '串行占 20% 时，最初的 64 分钟无法拆分。八位成员合力完成余下工作需要 32 分钟，七次交接每次两分钟，再加 14 分钟，共 110 分钟。换成 32 位成员，能并行的部分只用八分钟，交接却要花 62 分钟，总计 134 分钟。')}</p>
      <p>${t('Real teams can do something this toy cannot. A colleague’s failed approach can save everyone hours of duplicate work. In the GPT-6.2 Astra study the swarm covered every problem solved by the long trajectory. On the earlier GPT-6 Astra, the swarm solved five and the long attempt solved six. Neither ordering is a scheduling law.', '真实团队还有一个模型里没体现的优势。一个人走过的弯路可能帮其他人省去数小时重复劳动。研究中，GPT-6.2 Astra 协作组覆盖了长轨迹解出的所有问题。在更早的 GPT-6 Astra 上，协作组解出五题，长轨迹解出六题。谁领先都不能直接变成调度定律。')}</p>
    </section>
    <section id="takeaway" class="viewpoint">
      <h2>${t('Keep the first useful handover', '找到第一次真正有用的交接')}</h2>
      <p>${t('We would compare a shared board with isolated workers on matched tasks, under both a spending cap and a deadline. Mark the first note that actually changes a teammate’s plan. If useful notes arrive after most work is complete, earlier checkpoints may help more than extra seats.', '我们会在相同任务、费用上限和截止时间下，对比共享白板与独立工作的团队。标记第一条真正改变队友计划的消息。如果有用的消息大都来得太晚，提前安排一次同步可能比多加几个座位更有价值。')}</p>
    </section>`
  return article(ctx, post, sections, body, next)
}
