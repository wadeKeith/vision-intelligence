import {article} from '../../layout.mjs'
import {bars, select} from './_figures.mjs'

export const meta = t => ({
  path: 'blog/resink/',
  title: t('The first token after the cache gets cut', '缓存截短后的第一个词元'),
  description: t('Try isolating two channels at the first token after an eviction. Fixing either one alone barely helps. Together they change the answer.', '试着在清理缓存后的第一个词元隔离两条通道。只改一条收效很小，两条一起改，结果却大不相同。'),
  date: '2026-12-27', group: 'models', kind: t('Inference', '推理系统'), authors: 'VI-Lab',
  demo: {id: 'seam-switch', label: t('Repair the boundary', '修复边界')},
  image: 'resink', cover: 'resink', alt: '',
  script: 'series/models/resink', style: 'series/models/models'
})

// Table 2. First four rows use zero prefix KV, next four use the 5% window.
const scores = [
  [1.53,2.47,2.20,31.33],[9.87,8.19,9.82,30.40],
  [14.46,16.44,15.55,25.13],[23.79,22.02,24.92,33.37],
  [12.81,14.58,12.39,29.32],[13.00,14.26,14.77,28.63],
  [15.01,17.02,16.27,26.65],[27.32,27.24,28.03,32.91]
]

export function render(ctx, post, next) {
  const {t} = ctx
  const sections = {
    question: t('A broken start', '边界失效'),
    mechanism: t('Two switches', '两道开关'),
    insight: t('Interaction', '共同作用'),
    takeaway: t('A diagnostic', '诊断建议')
  }
  const body = `
    <section id="question">
      <h2>${t('It remembers yesterday, yet cannot start today', '记得昨天，却接不上今天')}</h2>
      <p>${t('A long conversation pauses. To free space, the server discards the old attention keys and values but keeps a compact state that summarizes the conversation. When the user returns, the model starts repeating itself. You might first suspect that the server threw away too much history. A different possibility is that two parts of the model disagree about where the new segment begins.', '一段长对话暂停了。为了腾出空间，服务器清掉过去的注意力键和值，留下概括对话的紧凑状态。用户回来之后，模型突然开始复读。第一反应也许是历史删得太多。还有一种可能，模型的两个部分对新片段从哪里开始，给出了不同判断。')}</p>
      <p>${t('The <a href="https://arxiv.org/abs/2612.32186">ReSink preprint of December 19, 2026</a> studies this failure in hybrid language models. Some layers update a recurrent state. Others use attention, which can assign considerable weight to the first position even when that word carries little meaning. Researchers call such a position an attention sink.', '<a href="https://arxiv.org/abs/2612.32186">2026 年 12 月 19 日的 ReSink 预印本</a>研究了混合语言模型的这个故障。部分层更新递归状态，另一些层使用注意力。即使第一个词本身含义不多，注意力也可能给这个位置很大的权重。研究者把这种位置叫作注意力汇。')}</p>
      <p>${t('The authors trace the signal at a clean start to two empty histories. One stores a few recent inputs for a short convolution. The other holds the longer recurrent state. Keep either pathway live across the cut and the first new token can look like an ordinary token in the middle of a sentence.', '作者把正常开头的信号追溯到两段空历史。一段为短卷积保留最近几个输入，另一段保存时间更长的递归状态。跨过切分点时，只要有一条通道继续带着旧信息，新段的第一个词元就可能看起来和句子中间的普通词元一样。')}</p>
    </section>
    <section id="mechanism">
      <h2>${t('Which channel would you disconnect?', '你会断开哪条通道？')}</h2>
      <figure class="experiment model-lab" id="seam-switch" data-f1='${JSON.stringify(scores)}'>
        <h3>${t('Repair one token only','只修复第一个词元')}</h3>
        ${select('network',t('Backbone','主干模型'),['Qwen3.8-27B','Qwen3.6-35B','Kimi-48B','Nemotron-30B'])}
        ${select('retention',t('Prefix KV','历史键值'),[t('Remove all','全部移除'),t('5% window','保留 5% 窗口')])}
        <label class="model-check"><input id="conv" type="checkbox">${t('Isolate the short convolution','隔离短卷积历史')}</label>
        <label class="model-check"><input id="rec" type="checkbox">${t('Isolate recurrent readout','隔离递归读出')}</label>
        <div class="seam-matrix">${[t('Neither','均不隔离'),t('Convolution only','只隔离卷积'),t('Recurrence only','只隔离递归'),t('Both','同时隔离')].map(v=>`<div>${v}<b></b></div>`).join('')}</div>
        <p class="model-answer" aria-live="polite" id="seam-answer"></p>
        <figcaption>${t('Table 2 reports LongBench[@2308.14508] QA F1 on 400 examples. The highlight follows your settings. The display compares published runs rather than executing a model.', '表 2 的 400 条 LongBench[@2308.14508] 问答样本，指标为 F1。高亮跟随选择。数值取自论文，页面不执行模型。')} [@2612.32186]</figcaption>
      </figure>
      <p>${t('The full rule uses zero left padding for the convolution and reads the boundary token from zero recurrent state. Later tokens receive the saved prefix state. If any old keys remain, the first attention row also masks those entries. This last detail prevents a second way for history to enter the boundary.', '完整规则为短卷积左侧补零，让边界词元从零递归状态读出。后续词元仍接收保存的前缀状态。若还有历史键值留在缓存中，第一行注意力也要把它们遮住，堵上另一条让旧信息混入新边界的通路。')}</p>
    </section>
    <section id="insight">
      <h2>${t('One switch tells a misleading story', '单开一项，会得出怎样的结论？')}</h2>
      <p>${t('With Qwen3.8-27B and no prefix KV, the individual gains over 1.53 are 0.94 and 0.67 points. Adding those improvements predicts 3.14. The actual combined score was 31.33. This is why we would keep a two-by-two ablation even on a tight budget. A screening process that kept only strong individual fixes could have dropped both.', '对 Qwen3.8-27B，完全移除前缀键值时，两项单独改动相对 1.53 分分别只提高 0.94 分与 0.67 分。按加法推测，合起来应该得到 3.14 分。实际却是 31.33 分。这就是为什么即便预算紧张，我们也会保留完整的二乘二对照。如果只留下单独测试效果显著的补丁，可能两项都会被淘汰。')}</p>
      ${bars(t('How often did generation loop at 1M?', '长度达到 1M 时，复读有多常见？'),[
        ['Vanilla',80.3,'80.3%',true],['Zero-Val Sink',65.4,'65.4%',true],
        ['StreamingLLM',14.4,'14.4%'],['SinkTrack',11.5,'11.5%'],['ReSink',0,'0.0%']
      ],t('Table 4b, Qwen3.8-27B, 13-task RULER[@2404.06654] under the zero-KV protocol. This is the 1M column only. StreamingLLM[@2309.17453] and SinkTrack[@sinktrack] are comparison methods. The reported 0.0% is a measured loop rate, not a guarantee of a correct answer.', '表 4b，Qwen3.8-27B 在 13 项 RULER[@2404.06654] 任务的零 KV 协议下，仅取 1M 这一列。对照方法包括 StreamingLLM[@2309.17453] 和 SinkTrack[@sinktrack]。0.0% 是报告的复读率，不能据此保证回答正确。') + ' [@2612.32186]',100)}
      <p>${t('The proof in <a href="https://arxiv.org/html/2612.32186v1">the paper</a> concerns recovery of the first position relative to a clean boundary. A model can begin perfectly and still forget the invoice number from earlier in the conversation. Fluency and retrieval call for separate checks.', '<a href="https://arxiv.org/html/2612.32186v1">论文中的证明</a>针对第一个位置相对于干净边界的恢复。一个模型完全可以顺畅起头，同时忘掉前面对话中的发票号码。生成流畅度和信息找回应分开检验。')}</p>
      <p>${t('Try switching to Nemotron with the 5% window. Its baseline is already 27.32, and using both switches raises it to 32.91. The size of the effect depends heavily on the backbone and what survived eviction.', '换成保留 5% 窗口的 Nemotron 试试。它的基线已有 27.32 分，两个开关同时打开后达到 32.91 分。提升空间取决于主干模型，也取决于清理后还剩什么。')}</p>
    </section>
    <section id="takeaway" class="viewpoint">
      <h3>${t('Change just the cut', '先只移动切分点')}</h3>
      <p>${t('Replay a fixed conversation at several cut positions. Include a question answered only before the cut and another that depends only on the new message. Track repetitions, valid formatting and both answers separately. If the loops disappear while past facts remain lost, the next experiment is about what to store.', '在一段固定对话中移动切分点。准备两个问题，一个只能从切分点之前找到答案，另一个只依赖新消息。把复读、格式合规和两个问题的答案分别计分。如果复读消失了，旧事实却没找回来，下一步应该研究该存哪些内容。')}</p>
    </section>`
  return article(ctx, post, sections, body, next)
}
