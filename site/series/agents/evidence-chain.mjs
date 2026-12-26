import {article} from '../../layout.mjs'
import {select, result, cell} from './_plots.mjs'

export const meta = t => ({
  path: 'blog/evidence-chain/',
  title: t('A correct answer with a broken trail of evidence', '结论正确，证据链却断了'),
  description: t('A web agent reports eighty extra visits. Trace two paths through the archive and see how a perfect answer can survive a broken chain.', '检索智能体说参观人数增加了八十。试着在档案里走两条路，看看证据链接错后，答案为什么还能满分。'),
  kind: t('Web agents', '网页智能体'), group: 'agents',
  authors: 'VI-Lab', date: '2026-12-27',
  image: 'evidence-chain', cover: 'evidence-chain', alt: '',
  script: 'series/agents/evidence-chain', style: 'series/agents/figures',
  demo: {id: 'archive-case', label: t('Trace the evidence', '追查证据')}
})

export function render(ctx, post, next) {
  const {t} = ctx
  const sections = {
    records: t('Two records', '两份记录'),
    insight: t('Checking the judge', '复核判分'),
    takeaway: t('A paired audit', '配对复查')
  }
  const body = `
    <section id="records">
      <h2>${t('The museum changed its number', '博物馆换了编号')}</h2>
      <p>${t('The Harbor Museum moved across town on New Year’s Day. Its annual attendance appears in two city directories. Both directories use location numbers. The building that used to house the museum now houses a photography gallery. A research assistant has to calculate the museum’s change in attendance across the move.', '港湾博物馆在元旦搬到了城另一头。两本城市年鉴都记录了参观人数，索引却用的是场馆编号。博物馆原来的楼里，现在开着一家摄影馆。研究助理需要算出搬迁前后博物馆的参观人数变化。')}</p>
      <p>${t('The clue is in the relocation notice. The museum went from building 17 to building 42. Set the building number separately for each year. Once the arithmetic checks out, try sending the museum in the opposite direction. Watch which part of the verdict changes.', '搬迁公告给出了线索。博物馆从 17 号楼搬到 42 号楼。请为两年分别选取场馆编号。算对以后，试试把搬迁方向完全反过来，看看判定结果的哪一部分发生了变化。')}</p>
      <figure class="ag experiment" id="archive-case">
        <h3>${t('How many more visits in 2025?', '2025 年多了多少人次？')}</h3>
        ${select('old-site',t('2024 directory','2024 年鉴'),[[17,t('Building 17 · 1,180','17 号楼 · 1,180')],[42,t('Building 42 · 840','42 号楼 · 840')]])}
        ${select('new-site',t('2025 directory','2025 年鉴'),[[17,t('Building 17 · 920','17 号楼 · 920')],[42,t('Building 42 · 1,260','42 号楼 · 1,260')]])}
        <div class="ag-flow">
          <div><b id="diff-visits"></b>${t('2025 − 2024','2025 − 2024')}</div>
          <div><b id="answer-ok"></b>${t('Answer check','核对答案')}</div>
          <div><b id="record-ok"></b>${t('Source check','核对来源')}</div>
        </div>
        ${result}
        <figcaption>${t('Fictional directories constructed by VI-Lab. One check accepts the number 80. The other requires the two buildings in their documented order.', '年鉴由 VI-Lab 虚构。第一道检查只接受数字 80，第二道检查要求两栋楼的次序符合搬迁公告。')}</figcaption>
      </figure>
      <p>${t('Both paths add eighty because we built a collision into the records. The wrong pair subtracts 840 from 920. The right pair subtracts 1,180 from 1,260. A numerical check can be perfectly implemented and still ignore an important part of the job. The example shows a possibility. It tells us nothing about its frequency in a real benchmark.', '我们特意让两条路径撞上同一个差值。错误路径是 920 减 840，正确路径是 1,260 减 1,180，结果都是 80。一个数值检查程序即使实现得毫无差错，仍可能漏掉工作中重要的一环。这个例子展示了一种可能，无法估算真实评测中它出现的频率。')}</p>
    </section>
    <section id="insight">
      <h2>${t('What exactly did the auditors verify?', '审核员到底核查了什么？')}</h2>
      <p>${t('<a href="https://arxiv.org/html/2612.16826v2">EvidenceQuest</a>, first posted December 10, 2026 and revised December 21, builds 120 Brazilian Portuguese tasks by linking facts across public records. A number found in one source can determine which record the next tool must retrieve. Each link has a documented source. The final grader checks the submitted value against a typed specification.', '<a href="https://arxiv.org/html/2612.16826v2">EvidenceQuest</a> 于 2026 年 12 月 10 日首次公开，12 月 21 日修订。研究者将公共记录中的事实串成 120 道巴西葡萄牙语任务。一个来源里的数字可能决定下一次检索要查哪份记录。每个环节都标明了出处，最终判分器按预先规定的数据类型核对提交值。')}</p>
      <p>${t('The authors separated the quality of their grading software from the ability of the agents. They selected accepted and rejected answers for human review. The initial check found three incorrect acceptances traced to empty submissions. They fixed that issue and checked a second sample on the final pipeline.', '作者把评分程序的质量和智能体的能力分开测量。他们抽取被接受和被拒绝的答案，交给人复核。首次审核找到了三次误判通过，都可追溯到空提交。修复后，研究者又在最终流程里检查了第二批样本。')}</p>
      <figure class="ag">
        <h3>${t('Where did the three changes occur?', '三次改判出在哪里？')}</h3>
        <table>
          <caption>${t('Grader decisions upheld on review','人工复核维持原判的数量')}</caption>
          <thead><tr><th scope="col">${t('Audit','审核')}</th><th scope="col">${t('Acceptances','原判通过')}</th><th scope="col">${t('Rejections','原判未通过')}</th></tr></thead>
          <tbody>
            <tr><th scope="row">${t('Earlier revision','早期版本')}</th>${cell(147,150,'147 / 150')}${cell(150,150,'150 / 150')}</tr>
            <tr><th scope="row">${t('Final pipeline','最终流程')}</th>${cell(26,26,'26 / 26')}${cell(34,34,'34 / 34')}</tr>
          </tbody>
        </table>
        <figcaption>${t('EvidenceQuest §3.3. Bars show the fraction upheld within each cell. The authors deliberately sampled different verdict types. The overall count is not an estimate for an arbitrary mix of submissions.', '据 EvidenceQuest 第 3.3 节。柱长是各格维持原判的比例。作者按判定类型分层抽样，总数不能用来估算任意提交组合的判分准确率。')} [@2612.16826]</figcaption>
      </figure>
      <p>${t('Another control freezes 8,977 items so repeated tool calls can see the same evidence. This makes it possible to distinguish a change in the model from a change in the search results. It still leaves our museum question open. Did this particular agent get there for the right reason?', '研究者还固定了 8,977 个条目，让重复调用工具时可以读到相同的证据。这有助于把模型变化和搜索结果变化分开。但回到博物馆的例子，我们仍想知道，这一次智能体究竟沿哪条路径找到了答案？')}</p>
    </section>
    <section id="takeaway" class="viewpoint">
      <h2>${t('Change one record and ask again', '改一条记录，再问一次')}</h2>
      <p>${t('We would add a twin task to a private test set. Keep the relocation notice and increase only the new museum’s attendance by ten. A grounded answer should move by ten. Log the two retrieved record IDs as well. A failure on the twin gives a reviewer a specific place to investigate, without demanding a written account of every step.', '我们的做法是在内部测试集里加一道孪生题。保持搬迁公告不变，只把新馆的参观人数增加十人次。依据正确的答案应该也增加十。再把两次查到的记录编号保存下来。一旦孪生题出错，审核员就有了具体的检查位置，无需让智能体为每一步写一份说明。')}</p>
    </section>`
  return article(ctx, post, sections, body, next)
}
