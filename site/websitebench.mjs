import {article} from './layout.mjs'

export const meta = t => ({
  path: 'blog/websitebench/', group: 'agents', date: '2026-12-27', authors: 'VI-Lab',
  kind: t('Coding agents', '编程智能体'),
  title: t('Can an AI-built box office sell seat D6 twice?', 'AI 搭的售票网站，会把 D6 卖两次吗？'),
  description: t('Four cinemas print the same ticket. Only one keeps its promise. Test the booking systems and see why WebsiteBench gives most of its weight to what happens after the first click.', '四家影院都能打印一模一样的票，只有一家能守住承诺。试着查一次订单，再看看 WebsiteBench 为什么把大部分分数留给点击之后的事。'),
  terms: 'WebsiteBench Yuxuan Zhang Claude Opus 5.5 browser test persistence AI coding web development 网页 智能体 复刻 订票 状态持久化',
  idea: t('A confirmed sale creates an obligation to turn the second buyer away. Test that refusal from another account.', '一张确认单意味着下一个买家必须被拒绝。换个账号检验这条约束。'),
  image: 'websitebench', cover: 'websitebench',
  alt: t('Two identical cream tickets on one red velvet cinema seat.', '一把红丝绒影院座椅上放着两张相同的米色电影票。'),
  demo: {id:'box-office', label:t('Test the box offices', '当一次售票系统测试员')},
  script: 'websitebench', style: 'websitebench'
})

// WebsiteBench v1, §3.3 and Table 2. Opus 5.5 has eligible runs on all 70 sites.
export const tiers = [
  {id:'request', count:2841, rate:71.2},
  {id:'browser', count:39765, rate:21.8},
  {id:'system', count:4310, rate:35.7}
]

export function render(ctx, post, next) {
  const {t} = ctx
  const sections = {
    ticket:t('The second buyer','第二位购票人'), weights:t('Which tests count?','分数怎么算'),
    insight:t('What the agent saw','看过不等于做对'), takeaway:t('Write a rejection test','写一条拒绝测试')
  }
  const captions = [t('Reload','刷新页面'),t('Second buyer','换人购买'),t('Restart','重启服务')]
  const labels = [t('Request','单次请求'),t('Browser','浏览器流程'),t('System','系统检查')]
  const desks = ['A','B','C','D']
  const total = tiers.reduce((n,r)=>n+r.count,0)
  const body = `
    <section id="ticket">
      <h2>${t('Two people arrive with the same ticket', '两个人拿着同一个座位号进场')}</h2>
      <p>${t('Lin has a receipt for D6 at the 8 pm show. So does Bo. Both confirmation pages show a green check. If your acceptance test ends when the check appears, you can ship this bug with a perfect score.', '小林的票写着晚八点，D6 座。小博的也一样。两个人的确认页上都有一个绿勾。如果验收测试看到绿勾就结束，这个错误就能拿着满分上线。')}</p>
      <p>${t('On December 23, Zhang and colleagues introduced <a href="https://arxiv.org/abs/2612.39766v1">WebsiteBench</a>. Coding agents had up to 16 hours per site to explore a working reference through a browser and build a local version without seeing its source. The 70 sites include a cinema booking task. We built a smaller puzzle around a single seat.', '12 月 23 日，Zhang 等人发布了 <a href="https://arxiv.org/abs/2612.39766v1">WebsiteBench</a>。编程智能体只能用浏览器探索参考网站，看不到源码。每站最多用 16 小时，在本地实现相同的功能。70 个站点中有一项电影院订票任务。我们取其中一个座位，设计了下面这道小题。')}</p>
      <figure class="experiment box-office" id="box-office">
        <div class="experiment-heading"><h3>${t('Which cinema would you trust?', '你敢在哪一家买票？')}</h3>
          <button class="action" id="booth-reset">${t('New round','换一局')}</button></div>
        <div class="ticket-stage">
          <svg viewBox="0 0 304 128" aria-hidden="true">
            <defs>
              <linearGradient id="seat-red" x2="0" y2="1"><stop stop-color="#f75b49"/><stop offset="1" stop-color="#ab2739"/></linearGradient>
              <g id="theatre-seat"><rect x="-25" y="-35" width="50" height="51" rx="12"/><rect x="-29" y="3" width="58" height="19" rx="7"/><path d="M-21 25v7m42-7v7" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></g>
            </defs>
            <path d="M14 12Q152 28 290 12" fill="none" stroke="#8491a9" stroke-width="2"/>
            ${[4,5,6,7,8].map((n,i)=>`<g transform="translate(${28+62*i} ${57+6*(2-Math.abs(2-i))})" color="${n===6?'#ef5545':'#405472'}" fill="${n===6?'url(#seat-red)':'currentColor'}" stroke="#14253f" stroke-width="3">
              <use href="#theatre-seat" transform="scale(0.9)"/><text text-anchor="middle" y="-7" font-size="12" fill="#fff" stroke="none">D${n}</text></g>`).join('')}
            <path d="M24 105Q152 125 280 105" fill="none" stroke="#465e7a" stroke-dasharray="3 6" stroke-width="2"/>
          </svg>
          <div class="ticket-stub"><span id="ticket-buyer">${t('Lin · 20:00','小林 · 20:00')}</span><strong>D6</strong><span id="ticket-state">${t('Confirmed','已出票')}</span></div>
        </div>
        <p>${t('All four cinemas have sold D6 to Lin. Tap a cell to test the sale. The order must survive a reload and a restart, and Bo must be turned away.', '四家影院刚刚各自把 D6 卖给小林。点格子测试。合格的系统要在刷新、重启后都能查到订单，而且不能再卖给小博。')}</p>
        <table class="booth-grid">
          <thead><tr><th scope="col">${t('Site','影院')}</th>${captions.map(c=>`<th scope="col">${c}</th>`).join('')}</tr></thead>
          <tbody>${desks.map((name,i)=>`<tr><th scope="row">${name}</th>
            ${captions.map((c,j)=>`<td><button type="button" data-booth="${i}" data-probe="${j}" aria-label="${t('Test','测试')} ${name} · ${c}">${t('Test','测试')}</button></td>`).join('')}</tr>`).join('')}</tbody>
        </table>
        <div class="choices booth-vote" role="group" aria-label="${t('Pick one cinema','选一家影院')}">
          <strong>${t('My pick','我选')}</strong>${desks.map((d,i)=>`<button data-pick="${i}" aria-pressed="false">${d}</button>`).join('')}
        </div>
        <p class="booth-note" id="booth-note" role="status">${t('Try reloading A. If the order is still there, what else could go wrong?', '先刷新 A。订单还在的话，接下来还有什么可能出错？')}</p>
        <figcaption>${t('VI-Lab simulation. Each cell starts with the same sale. Reload uses Lin’s original browser. A second customer tries D6 from another account. Restart checks Lin’s history on a fresh device after a simulated service restart. All three must pass. No real booking is made.', 'VI-Lab 自制模拟。每格都从同一笔成交开始。刷新用小林原来的浏览器。换人购买时，小博用另一个账号买 D6。重启服务后，小林在一台新设备上查订单。三项都通过才算过关。所有操作仅在本页模拟。')}</figcaption>
      </figure>
      <details><summary>${t('Why can a reload give false comfort?', '刷新后还有订单，为什么也不够？')} ${ctx.icon('plus')}</summary>
        <p>${t('The four designs keep the sale in the page, in one browser, in a shared process or in a shared persistent record. Browser storage survives a reload but has no way to tell Bo’s machine that D6 is taken. Process memory can tell Bo, right up until the service restarts.', '四种实现分别把订单留在页面里、单个浏览器里、共享进程内存里和持久化的共享记录里。浏览器能记住刷新的页面，却没法告诉小博那台机器 D6 已售。共享进程能通知小博，直到服务重启。')}</p>
      </details>
      <figure class="booth-tree">
        <h3>${t('Diagnose a cinema in two questions','两个问题定位一家影院的实现')}</h3>
        <div class="branch-question">${t('Can Bo buy the same seat?', '小博能买到同一座位吗？')}</div>
        <div class="branch-pair">
          <div>
            <b>${t('Yes · reload','能买 → 刷新')}</b>
            <p>${t('Does Lin’s order survive?', '小林的订单还在吗？')}</p>
            <div><span>${t('No · page','不在 · 页面')}</span><span>${t('Yes · browser','还在 · 浏览器')}</span></div>
          </div>
          <div>
            <b>${t('No · restart','不能买 → 重启')}</b>
            <p>${t('Can Lin find it on a new device?', '小林换设备还能查到吗？')}</p>
            <div><span>${t('No · process','不能 · 进程')}</span><span>${t('Yes · shared disk','能 · 共享存储')}</span></div>
          </div>
        </div>
        <figcaption>${t('Our decision tree assumes exactly these four designs. Each question starts from the same booking. Asking Bo first splits the designs two against two. Reloading first splits them one against three, so a third check may be necessary.', 'VI-Lab 自制决策树，候选范围仅限题里的四种实现。每次都从同一笔预订出发。先让小博试购，四种实现会分成两组，每组两种。先刷新只能分出一对三，有时还得问第三个问题。')}</figcaption>
      </figure>
    </section>
    <section id="weights">
      <h2>${t('How 71.2% became 26.1%', '71.2% 怎么变成了 26.1%')}</h2>
      <p>${t('For Claude Opus 5.5, the strongest of eight models in the paper, 71.2% refers to isolated request checks. A browser check can walk through a whole order. A system check can restart the application or inspect whether it runs offline. Swap the weights below while leaving every reported pass rate fixed.', '论文测试的八个模型中，Claude Opus 5.5 总分最高。它的 71.2% 指单次请求检查通过率。一条浏览器测试可以走完一整笔订单，系统检查则可能重启应用或验证离线运行。试着只改权重，保留每一类的原始通过率。')}</p>
      <figure class="experiment web-weights" id="test-weights">
        <h3>${t('Who gets a vote?', '哪类测试更有投票权？')}</h3>
        <div class="choices" role="group" aria-label="${t('Scoring rule','计分规则')}">
          <button data-weight="tests" aria-pressed="true">${t('Each test','每项测试等权')}</button>
          <button data-weight="tiers" aria-pressed="false">${t('Each tier','三类等权')}</button>
        </div>
        <div class="web-score"><div><small id="web-label">${t('Approximate pooled score','按测试数加权估算')}</small><strong id="web-total">26.1%</strong></div>
          <span>${t('Same three pass rates','三项通过率保持不变')}</span></div>
        <div class="web-mix" aria-hidden="true">${tiers.map(r=>`<i class="mix-${r.id}" style="width:${100*r.count/total}%"></i>`).join('')}</div>
        <table>
          <thead><tr>${[t('Tier','类别'),t('Tests','测试数'),t('Weight','权重'),t('Passed','通过率')].map(x=>`<th scope="col">${x}</th>`).join('')}</tr></thead>
          <tbody>${tiers.map((r,i)=>`<tr data-n="${r.count}" data-rate="${r.rate}">
            <th scope="row"><i class="mix-${r.id}"></i>${labels[i]}</th><td>${r.count.toLocaleString('en-US')}</td>
            <td class="tier-weight">${(r.count*100/total).toFixed(1)}%</td><td>${r.rate}%</td></tr>`).join('')}</tbody>
        </table>
        <p class="booth-note" id="weight-note" role="status">${t('Browser workflows account for 84.8% of all checks. The published overall score is 26.1%.', '浏览器流程占全部检查的 84.8%。论文报告的总通过率为 26.1%。')}</p>
        <figcaption>${t('WebsiteBench v1, §3.3, <a href="https://arxiv.org/pdf/2612.39766v1#page=8">Table 2</a> and Table 14. All 70 sites were eligible for this model. We recompute with rounded rates. Equal tier weights are our hypothetical alternative. The <a href="https://website-bench.com/">project leaderboard</a> notes that its per-site archive uses earlier tests for three sites.', '数据来自 WebsiteBench v1 第 3.3 节、<a href="https://arxiv.org/pdf/2612.39766v1#page=8">表 2</a>和表 14。这个模型的 70 个站点全部有效。我们用舍入后的通过率重算，三类等权是自设对照。<a href="https://website-bench.com/">项目榜单</a>注明，逐站存档中有三个站点使用较早的测试版本。')}</figcaption>
      </figure>
      <p>${t('The 42.9% you can get by giving each tier a third tells us something useful about the exam. One request check now carries about fourteen times the weight of a browser test, since there are 39,765 browser checks but only 2,841 request checks. The agent never wrote another line. Neither score is the probability that a visitor gets a usable ticket.', '三类各占三分之一时，分数能到 42.9%。浏览器测试有 39,765 条，请求测试只有 2,841 条，每一条请求测试分到的权重就约是单条浏览器测试的十四倍。智能体一行新代码也没写。两种分数都无法直接告诉你顾客拿到有效电影票的概率。')}</p>
    </section>
    <section id="insight">
      <h2>${t('The buyer who should hear “no”', '第二个人应该听到一句“不行”')}</h2>
      <p>${t('How much did the builders actually see? A loose match by page route flagged 6,723 stateful workflows as explored in runs with matching test records. The submitted versions failed 6,028 of them (89.7%). A stricter check of ordered actions and URL parameters left just 74 qualifying workflows. Of those, 73 still failed. These detectors select different cases. We would be especially wary of projecting the second figure onto a new site. See <a href="https://arxiv.org/pdf/2612.39766v1#page=11">Section 6.1</a> and Appendix E.1.', '开发者实际看到了多少？在能与测试清单对齐的运行里，按页面路径宽松匹配，有 6,723 个有状态流程算作探索过，提交版本中有 6,028 个没通过（89.7%）。再严格核对操作顺序和网址参数，只剩 74 个符合条件，其中 73 个仍然失败。两种规则筛出了不同样本，后一组尤其小，不能拿它预测下一个网站的表现。见<a href="https://arxiv.org/pdf/2612.39766v1#page=11">论文第 6.1 节</a>和附录 E.1。')}</p>
      <p>${t('We would give an agent a second customer before giving it another hour. A successful purchase creates a new obligation elsewhere. Bo must be refused, and that refusal must leave Lin’s order intact. Watching Lin finish checkout ten more times cannot reveal how the system treats Bo. We would test that idea on matched tasks before claiming an improvement.', '如果再给智能体一次机会，我们会先给它第二位顾客。一次成功的购买，会在别处产生新的约束。小博得被拒绝，而且拒绝之后小林的订单仍须完好。再看十次小林顺利结账，也看不出系统如何对待小博。这是我们建议的下一项实验，效果尚未验证。')}</p>
    </section>
    <section id="takeaway" class="viewpoint">
      <h2>${t('Test the promise twice', '把一次承诺验两遍')}</h2>
      <p>${t('For the next booking feature you review, save the order ID, try the same seat from another account, restart and look up the original ID. Then cancel once and check that exactly one seat returns. The final count catches a bug that two immaculate receipts would miss.', '下次验收订票功能，先记下订单号，换个账号抢同一座位，重启后再查原来的订单。接着取消一次，检查库存是否恰好恢复一个座位。两张无可挑剔的回执可能漏掉的错误，最后这次计数就能抓住。')}</p>
    </section>`
  return article(ctx, post, sections, body, next)
}
