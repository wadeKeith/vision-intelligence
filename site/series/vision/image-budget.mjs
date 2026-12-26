import {article} from '../../layout.mjs'
import {slider, choice, bars} from './_visual.mjs'

export const meta = t => ({
  path: 'blog/image-budget/',
  title: t('How Qwen reuses eight reference images', '拆解 Qwen 如何复用八张参考图'),
  description: t('Count which image blocks change over forty denoising steps. Then edit a reference halfway through and see what the cache can still keep.', '四十次去噪里，哪些图像块真的变了？中途换一张参考图，再检查缓存还能留下什么。'),
  kind: t('Image generation', '图像生成'), group: 'vision', authors: 'VI-Lab', date: '2026-12-27',
  image: 'image-budget', cover: 'image-budget', alt: '',
  script: 'series/vision/image-budget', style: 'series/vision/vision',
  demo: {id: 'prefix-cache', label: t('Inspect the cache', '查看缓存')}
})

export function render(ctx, post, next) {
  const {t} = ctx
  const sections = {poster:t('A poster in progress','制作海报'),mask:t('The cache contract','复用条件'),
    insight:t('Edit the first image','替换第一张图'),takeaway:t('Measure the right baseline','选对基线')}
  const body=`
    <section id="poster">
      <h2>${t('The poster changes. The references stay put.', '海报还在变，参考图已经定了')}</h2>
      <p>${t('A designer supplies eight images for a poster. They describe the typeface, paper stock, product and color palette. Over forty denoising steps the output changes every time. What about those eight references? If their representations depend on the unfinished poster, they can change even when the uploaded files stay identical.', '设计师为一张海报提供了八张参考图，里面有字体、纸张、产品和配色。四十次去噪里，输出画面每次都变。那八张参考图呢？只要参考图的内部表示依赖尚未画完的海报，即使上传的文件完全一样，它们也可能一直变化。')}</p>
      <figure class="experiment v-chart" id="prefix-cache">
        <h3>${t('Which blocks need a fresh update?', '哪些图像块需要重新计算？')}</h3>
        <div class="v-grid-keys"><span>${t('Refresh','重算')}</span><span>${t('Reuse','复用')}</span><span>${t('Output','输出')}</span></div>
        <div id="prefix-grid" aria-hidden="true"></div>
        ${slider('refs',t('Reference images','参考图数量'),1,8,8)}
        ${slider('steps',t('Denoising steps','去噪步数'),2,40,40)}
        ${choice('change',t('One mid-run edit','中途的一次修改'),[t('No edit','不修改'),t('Replace first','换第一张'),t('Replace last','换最后一张')])}
        <div class="v-numbers"><span>${t('Recompute all','全部重算')}<b id="uncached"></b></span>
          <span>${t('With reuse','允许复用')}<b id="cached"></b></span><span>${t('Updates saved','节省更新')}<b id="saved"></b></span></div>
        <p class="v-status" id="cache-note" aria-live="polite"></p>
        <figcaption>${t('Each column is a step. The bottom row is the output. We count equal-size image block updates under ordered causal dependencies, ignoring text, attention reads, memory traffic and other costs. The mid-run edits illustrate cache invalidation and are not a Qwen product feature.', '每列一步，底行为输出。这里按有序的因果依赖统计等大小图像块的更新次数，忽略文本、注意力读取、内存传输和其他开销。中途换图用于解释缓存失效，不代表 Qwen 提供此项产品功能。')}</figcaption>
      </figure>
      <p>${t('Without reuse, the eight references and one output account for 360 image block updates. If the references can stay fixed, eight initial updates plus forty output updates give 48. That is a factor of 7.5 in this particular count. The output still needs to attend to the references at each step.', '不复用时，八张参考图加一张输出图，共需更新 360 次。若参考图表示能保持稳定，最初八次加上四十次输出更新，总共 48 次。这项计数相差 7.5 倍。输出图每一步仍然需要通过注意力读取参考图。')}</p>
    </section>
    <section id="mask">
      <h2>${t('Two ways a supposedly fixed input can change', '固定输入仍有两种变化途径')}</h2>
      <p>${t('The <a href="https://arxiv.org/abs/2612.18943">Qwen-Image-2.1 report</a> appeared on December 11, 2026. Its hybrid causal mask gives each image a block. Tokens within that image can see one another. A later image can attend to earlier images. The reference prefix cannot read the noisy output. That removes one source of change.', '2026 年 12 月 11 日发布的 <a href="https://arxiv.org/abs/2612.18943">Qwen-Image-2.1 报告</a>把一张图组织成一块。同一张图里的词元可以互相读取，后面的图可以读取前面的图。混合因果掩码阻止参考前缀读取带噪的输出，从而切断了一条变化途径。')}</p>
      <p>${t('A second dependency remains. Denoising networks can modulate hidden states using the current timestep. The team gives the prefix a fixed time embedding at zero while the output receives the changing one. With both dependencies addressed, each layer can store the reference keys and values on the first pass and reuse them on later passes.', '还有一条依赖。去噪网络会用当前时间步调制隐藏状态。研究团队给前缀固定使用零时刻的时间嵌入，同时让输出接收不断变化的时间步。处理完两条依赖，各层就能在第一次计算时保存前缀的键和值，供后续步骤复用。')}</p>
      <figure class="experiment v-chart">
        <h3>${t('Eight reference images on one H800','单张 H800 上的八图条件生成')}</h3>
        ${bars([['Qwen-Image-2.0 · '+t('full attention','全注意力'),250.3],['2.1 · '+t('no cache','无缓存'),198.9],['2.1 · '+t('with cache','有缓存'),37.4]],260,' s')}
        <figcaption>${t('End-to-end latency at 40 steps. All images, including the output, are 1,024 × 1,024. Reported in','端到端耗时，去噪 40 步，参考图和输出图分辨率均为 1,024 × 1,024。见')} <a href="https://arxiv.org/pdf/2612.18943#page=7">${t('Figure 6 and accompanying text','图 6 与相邻正文')}</a>${t('.', '。')}</figcaption>
      </figure>
    </section>
    <section id="insight">
      <h2>${t('The position of an edit matters', '替换哪一张，代价不同')}</h2>
      <p>${t('Change the first reference halfway through our example. All eight reference blocks may depend on it, including itself. The new count is 56. Change only the last reference and the first seven remain valid. The count is 49. Both edits replace exactly one file. Their computational footprints differ because information flows forward through the sequence.', '在示例中途换掉第一张参考图。第一张本身和后面七张都可能需要更新，计数升至 56。只换最后一张，前七张仍然有效，计数为 49。两次都只换了一个文件，由于信息沿序列向前传播，需要重算的范围不同。')}</p>
      <p>${t('The experiment assumes fixed block sizes and positions. In a real editor a new aspect ratio can also move downstream positions. Reordering references to improve reuse can change how the model interprets an instruction such as “use the first picture for color”. Check the resulting images before adopting a new order.', '示例假设图块大小和位置固定。实际编辑器里，换一个宽高比还可能改变后续位置。为了提高复用率调整顺序，也可能改变模型对“用第一张图的配色”这类要求的理解。改顺序之前，先核对生成结果。')}</p>
    </section>
    <section id="takeaway" class="viewpoint">
      <h2>${t('Use the middle bar as the control', '单测缓存，请看中间那根柱子')}</h2>
      <p>${t('The authors report a 6.70× speedup against full attention and 5.33× against uncached causal attention. The second comparison keeps the model version and mask fixed. Use it when estimating the benefit of reuse. For your own workload, record cold and warm latency separately and stratify by reference count. A single headline ratio cannot price a workflow that mostly edits one image.', '作者报告，相对全注意力加速 6.70 倍，相对未缓存的因果注意力加速 5.33 倍。第二个对照固定了模型版本和掩码，更适合衡量复用带来的收益。测试自己的任务时，把首次和后续耗时分开记录，再按参考图数量分组。若大部分工作只编辑一张图，不能直接拿八张图的倍率估算成本。')}</p>
    </section>`
  return article(ctx, post, sections, body, next)
}
