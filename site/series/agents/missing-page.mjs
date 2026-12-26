import {article} from '../../layout.mjs'
import {result, cell} from './_plots.mjs'

export const meta = t => ({
  path: 'blog/missing-page/',
  title: t('The page opened. What did the agent read?', '网页打开了，智能体究竟读到了什么？'),
  description: t('Two browser setups return the same request success rate. One delivers 90 more usable results. Try extracting a timetable without losing who goes where.', '两套浏览器配置的请求成功率相同，交付合格结果的数量却差了 90 份。试着提取一张时间表，别把房间和场次配错。'),
  kind: t('Tool use', '工具使用'), group: 'agents',
  authors: 'VI-Lab', date: '2026-12-27',
  image: 'missing-page', cover: 'missing-page', alt: '',
  script: 'series/agents/missing-page', style: 'series/agents/figures',
  demo: {id: 'page-check', label: t('Test an extraction', '检查提取结果')}
})

export function render(ctx, post, next) {
  const {t} = ctx
  const sections = {
    opening: t('The missing link', '丢掉的关联'),
    insight: t('Two checks', '两道检查'),
    takeaway: t('Inspect the handoff', '检查交接')
  }
  const body = `
    <section id="opening">
      <h2>${t('Two rooms, two times, one wrong appointment', '两个房间，两个时间，一场跑错的活动')}</h2>
      <p>${t('You ask a browser assistant to find the printmaking workshop and put it on your calendar. The website opens. The assistant returns the words “Printmaking”, “Ceramics”, “Studio A”, “Studio B”, “10:00” and “14:00”. Every piece of text you expected is there. Can you leave the house yet?', '你让浏览器助手找到版画工作坊，把它加进日历。网页顺利打开，助手返回了“版画”“陶艺”“A 教室”“B 教室”“10:00”和“14:00”。期待的词一个不少。现在能放心出门了吗？')}</p>
      <p>${t('A list of words preserves the ingredients of a timetable while discarding the timetable itself. A person can reopen the original and scan across a row. An agent downstream may receive only flattened text. Even a perfect reasoner cannot recover which of two equally plausible room assignments the page actually showed.', '一串词保住了时间表里的材料，时间表本身却丢了。人可以重新打开原文，沿着一行读过去。下游智能体可能只拿到拆散的文字。当两种房间安排同样合理时，再强的推理能力也无法确定网页上究竟是哪一种。')}</p>
      <figure class="experiment ag" id="page-check">
        <h3>${t('Extract a workshop schedule','提取工作坊时间表')}</h3>
        <table>
          <caption>${t('Original program · North Hall','原始日程 · 北馆')}</caption>
          <thead><tr><th scope="col">${t('Workshop','活动')}</th><th scope="col">${t('Time','时间')}</th><th scope="col">${t('Studio','教室')}</th></tr></thead>
          <tbody>
            <tr><th scope="row">${t('Printmaking','版画')}</th><td>14:00</td><td>B</td></tr>
            <tr><th scope="row">${t('Ceramics','陶艺')}</th><td>10:00</td><td>A</td></tr>
          </tbody>
        </table>
        <div class="ag-pack">
          <label class="ag-check"><input type="checkbox" id="body-text" checked> ${t('Keep the text','保留正文')}</label>
          <label class="ag-check"><input type="checkbox" id="row-links"> ${t('Preserve rows','保留行关系')}</label>
          <label class="ag-check"><input type="checkbox" id="target-url"> ${t('Keep registration link','保留报名链接')}</label>
        </div>
        <div class="ag-paper" id="payload"></div>
        ${result}
        <figcaption>${t('Fictional program. Every request succeeds. The delivery check needs the program text, both correct row associations and the registration URL. The example uses a reserved, inactive web address.', '虚构日程。请求始终成功。合格交付需要正文、两行正确的关联及报名网址。示意网址使用保留域名，不会打开外部页面。')}</figcaption>
      </figure>
      <p>${t('Turn the row structure off and leave the other two boxes on. A keyword check would say everything was present. A stricter check asks whether printmaking, 14:00 and Studio B survived as a single record. The change costs almost no space in the agent’s input, but removes a guess.', '勾选正文和链接，单独关掉行关系。只查关键词，信息已经齐全。更严格的检查会问，版画、14:00 和 B 教室是否还在同一条记录里。保留这种关系几乎不多占输入空间，却能少猜一次。')}</p>
    </section>
    <section id="insight">
      <h2>${t('A 97% request score leaves a lot of room', '请求成功率达到 97%，还能漏掉多少？')}</h2>
      <p>${t('The <a href="https://arxiv.org/html/2612.28703v1">LexBench-Web-Fetch preprint</a> of December 17, 2026 evaluated five complete fetching configurations on 532 live-web tasks in eight categories. The main-content evaluation allowed 45 seconds per attempt and at most one retry after failure. Each task specified the required content. Some demanded stable text, others required a set of linked records or a particular file.', '2026 年 12 月 17 日的 <a href="https://arxiv.org/html/2612.28703v1">LexBench-Web-Fetch 预印本</a>在八类共 532 个实时网页任务上测试了五套完整的抓取配置。正文评测中每次尝试限时 45 秒，失败后最多重试一次。任务分别规定交付要求，有的需要稳定的正文片段，有的要求彼此关联的记录或指定文件。')}</p>
      <figure class="ag">
        <h3>${t('Same requests, different deliverables','同一批任务，两种通过标准')}</h3>
        <table>
          <caption>${t('LB-WF v5.0.0 · all 532 tasks in each column','LB-WF v5.0.0 · 各列分母均为 532')}</caption>
          <thead><tr><th scope="col">${t('Setup','配置')}</th><th scope="col">${t('Request','请求成功')}</th><th scope="col">${t('Task','任务合格')}</th></tr></thead>
          <tbody>${[['Moli','97.37','75.56'],['Chromium','97.37','58.65'],['Lightpanda','95.11','57.89'],['Obscura','94.92','56.58'],['Kitesurf','96.05','43.42']].map(([name,r,s])=>`<tr><th scope="row">${name}</th>${cell(r)}${cell(s)}</tr>`).join('')}</tbody>
        </table>
        <figcaption>${t('Table 3, main-content scope. The task score uses the full test set, including failed requests.', '原文表 3，正文评测口径。任务合格率包含请求失败的任务。')} [@2612.28703]</figcaption>
      </figure>
      <p>${t('Moli and Chromium both reached 97.37% on requests. Summing the category counts in Table 3 gives 402 usable results for the Moli configuration and 312 for Chromium. Equal totals on the first check do not mean the same pages worked. For a document-heavy workload the order looks different again. Of ten document tasks, Kitesurf passed one and each of the other four passed none. Ten documents are too few to pick a universal winner. The result also depends on the text conversion software paired with each browser and on what the live sites served that day.', 'Moli 和 Chromium 的请求成功率都是 97.37%。把表 3 各类别通过数相加，Moli 配置交付了 402 份合格结果，Chromium 配置交付了 312 份。第一道检查的通过总数相等，并不保证通过的是同一批页面。如果工作主要是阅读文档，情况又不一样。十项文档任务中，Kitesurf 通过一项，其他四种配置一项也没通过。这么小的样本还不足以选出通用的赢家。差异还与浏览器配套的文本转换软件和网站当天提供的内容有关。')}</p>
    </section>
    <section id="takeaway" class="viewpoint">
      <h2>${t('Save the input to the next agent', '把下一位智能体看到的输入存下来')}</h2>
      <p>${t('When an assistant makes a scheduling mistake, we would preserve the source row and the exact record sent to the calendar step. Replay that step with a hand-checked record. If the error disappears, inspect extraction first. If it persists, examine the calendar mapping. Either way, a single screenshot of the open page would have pointed us to very little.', '排日程出错时，我们会保存原始行和发给日历环节的实际记录。拿一份人工核过的记录重新执行那一步。若错误消失，先查提取环节。若依然出错，再查日历字段映射。无论哪一种，只有一张网页成功打开的截图都很难定位问题。')}</p>
    </section>`
  return article(ctx, post, sections, body, next)
}
