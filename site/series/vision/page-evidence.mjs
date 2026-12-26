import {article} from '../../layout.mjs'
import {choice, bars} from './_visual.mjs'

export const meta = t => ({
  path: 'blog/page-evidence/',
  title: t('The right PDF, the wrong cell', '找对了 PDF，读错了单元格'),
  description: t('Swap two columns in a library report. The same words support two different answers, and a perfect page ranking can conceal the switch.', '调换图书馆月报里的两列。页面上的字一个没变，正确答案却换了位置。'),
  kind: t('Document AI', '文档理解'), group: 'vision', authors: 'VI-Lab', date: '2026-12-27',
  image: 'page-evidence', cover: 'page-evidence', alt: '',
  script: 'series/vision/page-evidence', style: 'series/vision/vision',
  demo: {id: 'ledger', label: t('Inspect the ledger', '核对借阅表')}
})

export function render(ctx, post, next) {
  const {t} = ctx
  const sections = {
    lookup: t('Two editions','两份月报'),
    search: t('Page retrieval','页面检索'),
    insight: t('A tie by construction','注定打平的检索'),
    takeaway: t('A stronger citation','可以复核的引用')
  }
  const body = `
    <section id="lookup">
      <h2>${t('How many books went out in June?', '六月借出了多少本书？')}</h2>
      <p>${t('A librarian asks for June loans at the Harbor branch. A search engine retrieves the monthly report on its first try. The answer is somewhere in the six numbers below. Can you sign off on one of them using only the extracted words?', '图书管理员想知道海港分馆六月的借阅量。搜索引擎一次就找到了月报。答案就在下面六个数字里。只凭抽取出来的词，你敢确认其中哪一个吗？')}</p>
      <figure class="experiment v-chart" id="ledger">
        <h3>${t('Find Harbor × June', '找到海港分馆 × 六月')}</h3>
        ${choice('edition',t('Edition','月报版本'), [t('Edition A','版本 A'),t('Edition B','版本 B')])}
        <div id="report-page" class="v-paper"></div>
        ${choice('evidence',t('Representation','显示内容'), [t('Word bag','无序词袋'),t('Table','显示表格'),t('Trace headers','追踪表头')])}
        ${choice('guess',t('Your answer','选择答案'), ['128','182',t('Insufficient evidence','无法确定')],-1)}
        <p class="v-status" id="check" aria-live="polite"></p>
        <figcaption>${t('Fictional branch reports. The word bag deliberately sorts the tokens and discards positions. OCR systems may preserve reading order and coordinates. Switch editions while keeping your answer fixed.', '两份月报均为虚构。词袋特意把词元排序并丢弃位置。实际 OCR 系统可以保留阅读顺序与坐标。选好答案后，保持选择不变，切换版本试试。')}</figcaption>
      </figure>
      <p>${t('In edition A the May and June headers read left to right. Edition B puts June first. Both versions print 128 on the left of the Harbor row and 182 on the right. A reader who saw the header can answer either version. A reader who received the sorted bag must give the same answer to both, or admit uncertainty.', '版本 A 从左到右是五月、六月。版本 B 把六月放在前面。两份里，海港这一行左边都是 128，右边都是 182。看到表头，两版都能作答。只收到排序词袋的人只能给两版相同的答案，或者承认信息不够。')}</p>
    </section>
    <section id="search">
      <h2>${t('What makes a page relevant?', '搜索系统凭什么挑中这一页？')}</h2>
      <p>${t('A <a href="https://arxiv.org/abs/2612.31527">December 18, 2026 survey of visual document retrieval</a> follows systems that embed page images directly. Some keep one vector per page. Others retain many local vectors and compare each query token with its best matching patch. A dual-mode system can support both representations.', '一篇发表于 2026 年 12 月 18 日的<a href="https://arxiv.org/abs/2612.31527">视觉文档检索综述</a>梳理了直接对页面图像编码的方法。有些系统给每页存一个向量，有些保留许多局部向量，给查询里的每个词元找最匹配的图块。双模式系统可以同时支持两种表示。')}</p>
      <figure class="experiment v-chart">
        <h3>${t('One model family, two search modes', '同一家族的两种检索模式')}</h3>
        ${bars([['Jina v4 · '+t('single vector','单向量'),84.1],['Jina v4 · '+t('late interaction','后期交互'),90.2]],100)}
        <figcaption>${t('ViDoRe V1[@2407.01449] average nDCG@5 on a 0–100 scale. The survey reproduces Jina’s reported results in','ViDoRe V1[@2407.01449] 的平均 nDCG@5，按 0 至 100 显示。综述在')} <a href="https://arxiv.org/pdf/2612.31527#page=25">${t('Table 7','表 7')}</a>${t('. The metric rewards useful pages near the top of the first five results.', '中汇集了 Jina 报告的数据。该指标奖励把相关页排在前五个结果中靠前的位置。')} [@2506.18902]</figcaption>
      </figure>
      <p>${t('Late interaction gains 6.1 points in this particular comparison. It gives rare labels such as Harbor a chance to contribute even when most of the page concerns other branches. The price is keeping and searching many vectors. Choosing between the modes calls for an index-size measurement and a latency measurement on the intended page collection.', '这组对比里，后期交互高出 6.1 分。当整页大部分内容都在讲其他分馆时，海港这样的稀有标签仍有机会贡献较大的匹配分。代价是要存储、检索更多向量。选择模式之前，还得在目标文档库上测索引体积和响应时间。')}</p>
    </section>
    <section id="insight">
      <h2>${t('A perfect hit can leave the answer undecided', '检索全中，答案仍可能悬而未决')}</h2>
      <p>${t('Even with page images, the strongest patch for Harbor might be at the bottom left, while June matches the top right. A sum of local maxima can reward both matches without requiring them to intersect at the proposed value. Contextual encoders can learn this relationship. The scoring rule alone does not enforce it.', '即使保留了页面图像，“海港”的最强匹配也可能在左下角，“六月”则在右上角。局部最高分相加，可以同时奖励这两个匹配，却没有强制要求它们在候选数字处相交。上下文编码器有可能学会这种关系，评分规则本身并不保证。')}</p>
      <p>${t('Consider a balanced test with one copy of each edition. A system that always finds the correct page but passes only the bag to its reader will get at most one of the two numerical answers right in expectation. The lost information caps performance before the language model starts. This bound belongs to our deliberately lossy example. It says nothing about the ceiling of a particular document model.', '让两种版本各出现一次。一个总能找到正确页面、却只传递词袋的系统，平均至多答对其中一个数值。信息在语言模型开始工作之前就丢了。这个上限只属于我们刻意丢掉位置的例子，不能套用到某款文档模型上。')}</p>
    </section>
    <section id="takeaway" class="viewpoint">
      <h2>${t('Ask for three coordinates', '让引用标出三处位置')}</h2>
      <p>${t('For a table answer, save the page identifier plus the row label, column label and value regions. Swap the headers in a copy of the page and rerun the query. The retrieved page should stay relevant while the value changes. Score both conditions separately. If the model cites the same number twice, inspect the evidence passed from retrieval to reading before spending money on a larger reader.', '回答表格问题时，除了页码，还要保存行名、列名和数值所在的三个区域。复制页面并交换表头，再问一次。相关页面应该仍然命中，引用数字则应该改变。给这两件事分别打分。若系统两次都引用同一个数，先检查检索模块传给阅读模块的证据，再考虑换更大的模型。')}</p>
    </section>`
  return article(ctx, post, sections, body, next)
}
