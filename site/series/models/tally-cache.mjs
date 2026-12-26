import {article} from '../../layout.mjs'
import {bars, range, select} from './_figures.mjs'

export const meta = t => ({
  path: 'blog/tally-cache/',
  title: t('Four facts compete for three cache slots', '四条事实，三个缓存位'),
  description: t('Feed four facts to three counters. One repeat can make the difference between a memory guarantee and an empty cache.', '把四条事实依次送进三个计数器。多来一次重复，就可能把一个全空的缓存变成有保留保证的记忆。'),
  date: '2026-12-27', group: 'models', kind: t('Memory', '模型记忆'), authors: 'VI-Lab',
  demo: {id: 'counter-lab', label: t('Run the counters', '推演计数器')},
  image: 'tally-cache', cover: 'tally-cache', alt: '',
  script: 'series/models/tally-cache', style: 'series/models/models'
})

const streams = ['ABCD','AABCD','ABCDE','ABCED','ABCDAAA']

export function render(ctx, post, next) {
  const {t} = ctx
  const sections = {
    question: t('A strict bound', '严格界限'),
    mechanism: t('The stream', '逐步更新'),
    insight: t('Latest values', '最新取值'),
    takeaway: t('Audit memory', '检查记忆')
  }
  const body = `
    <section id="question">
      <h2>${t('Can four equally important facts fit?', '四条同样重要的事实能装下吗？')}</h2>
      <p>${t('Imagine a desk with room for three sticky notes. You need to remember a train platform, a departure time, a seat number and a meeting place. If you hear each fact just once, something may have to go. Now imagine the platform comes up repeatedly. Can you promise that particular note will still be there when you leave?', '桌上只放得下三张便签。你要记住站台、发车时间、座位号和集合地点。如果每条信息都只听到一次，总有内容可能留不下来。现在假设大家一再提到站台。能不能保证临走时，那张便签一定还在？')}</p>
      <p>${t('The <a href="https://arxiv.org/abs/2612.23871">Tally preprint of December 15, 2026</a> studies a similar problem for a streaming language model. Once a token leaves the recent window, its key and value can enter a small memory. A counter tracks evidence for the fact it represents. For M slots, any fact carrying <strong>strictly more than 1 / (M + 1)</strong> of the total decayed weight is guaranteed a slot under the summary rule.', '<a href="https://arxiv.org/abs/2612.23871">2026 年 12 月 15 日的 Tally 预印本</a>为流式语言模型研究了类似的问题。词元离开近期窗口时，它的键和值可以进入一块小型记忆。计数器积累该词元所代表事实的证据。若有 M 个位置，某条事实占全部衰减后权重的比例<strong>严格大于 1 / (M + 1)</strong>，这套摘要规则就保证为它留出位置。')}</p>
    </section>
    <section id="mechanism">
      <h2>${t('Watch the fourth fact arrive', '看看第四条事实到来时发生了什么')}</h2>
      <p>${t('Start with the simplest version. Every letter names a distinct fact, every arrival weighs one, and nothing decays. An existing letter increments its counter. A new letter takes a free slot. If the three slots are full and a fourth letter arrives, subtract one from every stored counter and spend the incoming unit too. Remove any empty counters.', '先做一个最简版本。不同字母代表不同事实，每次到来都算一票，也没有时间衰减。碰到已有字母就给它加一。新字母占用空位。如果三格都满了，第四个字母出现，就让现有计数器全部减一，同时消耗新来的一票。归零的计数器随即移除。')}</p>
      <figure class="experiment model-lab" id="counter-lab">
        <h3>${t('Try to keep A','试着留住 A')}</h3>
        ${select('sequence',t('Input sequence','输入顺序'),streams)}
        <div class="tally-seq" id="letter-stream"></div>
        ${range('arrivals',t('Letters processed','已处理字母数'),0,7,4)}
        <div class="tally-slots" id="memory-slots"></div>
        <p class="model-answer" id="counter-answer" aria-live="polite"></p>
        <figcaption>${t('A teaching example of Misra–Gries counting with three slots and exact letter identity. The guarantee uses total arrival weight, including canceled votes. Empty slots have no stored fact.', '这是三个位置的 Misra–Gries 计数教学示例，按字母精确匹配。保留保证的分母包括被抵消的票在内，是所有到达权重之和。空格没有存储事实。')} [@misra1982]</figcaption>
      </figure>
      <p>${t('After ABCD each letter represents exactly 25% of all arrivals, and the three counters are empty. Try AABCD. Now A supplies 40% and survives with a counter of one. The counter has lost a vote, but the fact remains present. Try ABCDE and ABCED next. A fact below the threshold can survive too, depending on order.', '处理完 ABCD 后，每个字母恰好占 25%，三个计数器都空了。试试 AABCD，A 占 40%，计数为一，顺利留下。计数器丢了一票，事实本身仍然在。再对比 ABCDE 和 ABCED，低于门槛的事实也可能留存，这要看出现顺序。')}</p>
    </section>
    <section id="insight">
      <h2>${t('Which platform did the passenger hear last?', '最后通知的到底是哪个站台？')}</h2>
      <p>${t('A railway announcement changes the platform from four to six. We want the old observations to count toward the importance of the platform, but we want the value six. Tally keeps the most recent real key and value for a matching fact. This separates importance from content. In the full algorithm, salience, time decay and refreshes after reads all affect importance.', '广播通知站台从 4 号换到了 6 号。之前的通知仍能说明站台很重要，但现在应该记住 6 号。Tally 在匹配到同一事实时，保留最近一次实际到来的键和值，把重要程度和具体内容分开处理。在完整算法中，显著性、时间衰减、读取后的刷新都会影响重要程度。')}</p>
      ${bars(t('When the answer changes','事实更新之后'),[
        ['StreamingLLM',41,'41.0'],['SnapKV',60.1,'60.1'],['Tally',79.4,'79.4',true],[t('Full attention','完整注意力'),87,'87.0']
      ],t('Table 1 compares StreamingLLM[@2309.17453] and three alternatives on Update-128K. Llama 3.1 8B Instruct on 128K-token streams. Tally and SnapKV[@2404.14469] each use 3.3% of the full GPU KV cache. The reported rates are 34.6 and 35.8 tokens per second respectively.', '表 1 对照了 StreamingLLM[@2309.17453] 及另外三种方法在 Update-128K 上的成绩。Llama 3.1 8B Instruct 处理 128K 词元流。Tally 和 SnapKV[@2404.14469] 的 GPU 键值缓存均为完整缓存的 3.3%，报告速度分别为每秒 34.6 和 35.8 个词元。') + ' [@2612.23871]',100)}
      <p>${t('The 19.3-point difference from SnapKV is an empirical result. The counting guarantee has a narrower scope. If a learned matcher treats the replacement as a different fact, its votes split. If two unrelated trips are merged, keeping the latest platform can send the wrong passenger to six. <a href="https://arxiv.org/html/2612.23871v1">Table 2</a> examines the matcher separately.', '相对 SnapKV 高出的 19.3 分来自实验。计数保证适用的范围更窄。如果匹配器把新通知当成另一条事实，票就分散了。若把两次不同的行程合并，保留最新站台可能让另一位乘客走错地方。<a href="https://arxiv.org/html/2612.23871v1">表 2</a> 单独检查了匹配器。')}</p>
    </section>
    <section id="takeaway" class="viewpoint">
      <h3>${t('Use two passengers', '用两位乘客做测试')}</h3>
      <p>${t('Write two trips with similar train numbers. Correct the platform for only one, then ask about both. Inspect whether each update reached the right slot before grading the final sentence. A correct memory followed by a wrong answer needs a different fix from a missing memory.', '构造两段车次相近的行程，只给其中一段更换站台，再分别提问。给最后一句回答打分之前，先检查更新是否写进了正确的位置。记忆内容正确但回答出错，和记忆已经丢失，需要的修复不同。')}</p>
    </section>`
  return article(ctx, post, sections, body, next)
}
