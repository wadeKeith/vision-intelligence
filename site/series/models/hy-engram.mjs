import {article} from '../../layout.mjs'
import {bars, range} from './_figures.mjs'

export const meta = t => ({
  path: 'blog/hy-engram/',
  title: t('Where do Hy4.1 flash’s 220 billion parameters go?', 'Hy4.1 Flash 的 2200 亿参数都花在哪？'),
  description: t('Slide a reading head across a sentence. A table of short phrases can be enormous even when a single word touches very little of it.', '沿着句子移动读取位置。一个短语表可以非常大，每个词元实际读取的内容却很少。'),
  date: '2026-12-27', group: 'models', kind: t('Architecture', '模型架构'), authors: 'VI-Lab',
  demo: {id: 'engram-reader', label: t('Trace the lookups', '追踪查表')},
  image: 'hy-engram', cover: 'hy-engram', alt: '',
  script: 'series/models/hy-engram', style: 'series/models/models'
})

export function render(ctx, post, next) {
  const {t} = ctx
  const sections = {
    question: t('Short phrases', '短语查表'),
    mechanism: t('Parameter count', '参数账本'),
    insight: t('Lookup cost', '读取成本'),
    takeaway: t('A memory test', '测试方法')
  }
  const body = `
    <section id="question">
      <h2>${t('What comes before “bank”?', 'bank 前面是什么？')}</h2>
      <p>${t('Consider “the river bank” and “the savings bank”. A model could store a learned feature for each short phrase it often sees. If it can retrieve that feature directly, the rest of the network can spend its computation deciding how the phrase fits the larger sentence. The catch is that a useful phrase inventory gets big very quickly.', '读到 the river bank 和 the savings bank 时，最后一个词一样，意思却差得很远。假设模型能为常见短语存下一些学到的特征，直接取出后，后面的网络就可以花力气判断短语与整句的关系。难点在于，有用的短语清单很快就会变得巨大。')}</p>
      <p>${t('Tencent’s <a href="https://huggingface.co/tencent/Hy4.1-flash/commits/main">December 24, 2026 release</a> of <a href="https://huggingface.co/tencent/Hy4.1-flash">Hy4.1 flash</a> assigns roughly 63.5 billion parameters to Engram[@2601.07372]. This component looks up pairs and triples of adjacent tokens. Each order uses eight lookup heads at four points in the language backbone, layers 1, 11, 21 and 31 when numbering from zero.', '腾讯在 <a href="https://huggingface.co/tencent/Hy4.1-flash/commits/main">2026 年 12 月 24 日发布的权重</a>中，给 <a href="https://huggingface.co/tencent/Hy4.1-flash">Hy4.1 flash</a> 的 Engram[@2601.07372] 模块分配了约 635 亿个参数。这个模块按连续两个或三个词元查表。两种长度各用八个查询头，查表位置分布在语言主干的四处，按从零开始的层号计，分别是第 1、11、21、31 层。')}</p>
      <figure class="experiment model-lab" id="engram-reader">
        <h3>${t('One word, two histories','一个词，两段历史')}</h3>
        <p>${t('Move between the two instances of “bank”. Which keys stay the same?','试着在两个 bank 之间移动，看看哪些查询内容还相同。')}</p>
        <div class="model-well" id="engram-phrase"></div>
        ${range('word',t('Position in this example','示例中的位置'),3,10,3)}
        <div class="eg-keys" aria-live="polite">
          <p>${t('Two tokens','两个词元')}<b id="pair-key"></b></p>
          <p>${t('Three tokens','三个词元')}<b id="triple-key"></b></p>
        </div>
        <label class="model-check"><input type="checkbox" id="change-word"> ${t('Replace “savings” with “river”','将 savings 替换成 river')}</label>
        <p class="model-answer" id="eg-message"></p>
        <figcaption>${t('A word-level illustration. Blue and orange mark the most recent three words, with orange at the current position. Real model tokens can split words, and the model maps these sequences to learned table entries.', '这里用完整单词示意。蓝色和橙色标出最近三个单词，橙色是当前位置。真实分词器可能拆开单词，模型再把这些序列映射到学到的表项。')}</figcaption>
      </figure>
      <p>${t('Change “savings” to “river”. Now the two occurrences share the same two-word ending. Their three-word endings can still differ if the preceding articles differ. This is a small example of how a little more local context separates uses that the shorter lookup merges.', '把 savings 改成 river。现在两处的最后两个单词相同。只要更前面的冠词有别，三词组合就仍然不同。这个小例子展示了多看一个位置，怎样把较短查询合在一起的情况重新分开。')}</p>
    </section>
    <section id="mechanism">
      <h2>${t('Count a table one row at a time', '把表格拆成一行一行算')}</h2>
      <p>${t('The architecture table gives about 10.3 million rows per head and 96 numbers per row. Multiply by eight heads, two orders and four layers. You get approximately 63.3 billion numbers. The rounded row count explains why this back-of-the-envelope estimate lands close to the listed 63.4 billion embedding-table parameters. The slightly larger 63.5 billion figure describes the whole Engram component.', '架构表列出每个头约有 1,030 万行，每行 96 个数。再乘以八个头、两种长度和四层，结果约为 633 亿个数。行数本身经过舍入，因此估算与模型卡列出的 634 亿个嵌入表参数很接近。635 亿这个稍大的数字则对应整个 Engram 模块。')}</p>
      ${bars(t('Four parts of the checkpoint','这份权重的四个部分'),[
        [t('Language backbone excluding Engram','语言主干，不含 Engram'),155.5,'155.5B'],
        ['Engram',63.5,'63.5B',true],
        [t('DFly2.1 drafter','DFly2.1 草稿模型'),0.85,'0.85B'],
        [t('Vision encoder','视觉编码器'),0.43,'0.43B']
      ],t('Rounded counts from Tencent’s architecture table. B means one billion parameters. Together they give about 220.28B. The two smallest bars are intentionally shown at the same scale.', '来自腾讯架构表的舍入数值。B 为十亿参数，四项合计约 220.28B。最小的两条也使用同一刻度。') + ' [@hyrepo]')}
      <p>${t('At a position with a full history, the simple count is 4 × 2 × 8 = 64 row lookups. That is 6,144 retrieved numerical components. The model still has its normal attention, projections and experts to run. A count of table reads tells us very little about total computation.', '对一个拥有足够前文的位置，按结构计算是 4 × 2 × 8 = 64 次行查询，共取出 6,144 个数值分量。模型还有注意力、投影和专家网络等计算要做。只数查表次数，看不出总计算量。')}</p>
    </section>
    <section id="insight">
      <h2>${t('A frequent phrase can be cheap twice over', '常见短语可能省两笔开销')}</h2>
      <p>${t('The same phrase can reuse learned information inside the model. It may also reuse a recently fetched row in a hardware cache. The second benefit depends on the order of requests, available cache space and where the tables live. The <a href="https://github.com/Tencent-Hunyuan/Hy4.1-flash">published architecture</a> alone does not establish a cache hit rate.', '同一个短语可以在模型内部反复利用学到的信息，在硬件上也有可能命中刚读过的缓存行。后者取决于请求顺序、可用缓存容量和表格放在哪里。仅凭<a href="https://github.com/Tencent-Hunyuan/Hy4.1-flash">公开架构</a>推不出硬件命中率。')}</p>
      <p>${t('Try changing the first word in a three-word phrase. That edit leaves the ending pair untouched but changes the triple. The model can therefore reuse only part of its local evidence while longer-range context still comes from the rest of the network.', '试着只换一个三词短语中的第一个词。末尾的二词组合不受影响，三词组合却变了。模型因而可以沿用一部分局部证据，更长距离的上下文仍交给网络的其他部分。')}</p>
    </section>
    <section id="takeaway" class="viewpoint">
      <h3>${t('Shuffle the queue', '打乱一次队列')}</h3>
      <p>${t('We would replay exactly the same prompts twice, once grouped by repeated phrase and once shuffled. Hold batch size and context lengths fixed. Disable prefix caching, then measure table traffic and time per output token separately. If traffic falls but latency barely moves, optimizing those lookups further is unlikely to be the best use of engineering time.', '我们会把同一批提示词重放两遍。第一遍把含重复短语的请求聚在一起，第二遍随机打散。固定批量和上下文长度，关掉前缀缓存，分别测查表产生的流量与每个输出词元的耗时。如果流量减少而耗时几乎不动，继续优化查表就未必最值得。')}</p>
    </section>`
  return article(ctx, post, sections, body, next)
}
