import {article} from '../../layout.mjs'
import {bars, range, select} from './_figures.mjs'

export const meta = t => ({
  path: 'blog/glimmer-four/',
  title: t('Fitting Muse Glimmer into an 18 GB download', '在 18 GB 下载预算内装下 Muse Glimmer'),
  description: t('Choose a runtime, add a draft model, then try to stay inside an 18 GB download limit. The smallest file takes an unexpected detour.', '选定推理引擎，再加一个草稿模型。试着把下载量控制在 18 GB 以内，最小的文件反而多一道工序。'),
  date: '2026-12-27', group: 'models', kind: t('Quantization', '量化部署'), authors: 'VI-Lab',
  demo: {id: 'glimmer-picker', label: t('Pack a model', '挑选权重')},
  image: 'glimmer-four', cover: 'glimmer-four', alt: '',
  script: 'series/models/glimmer-four', style: 'series/models/models'
})

const packages = [
  ['GGUF', 17.4, 1.9],
  ['NVFP4', 17.4, 1.9],
  ['Packed INT4', 16.0, 1.8],
  ['BF16', 59.6, 5.5]
]

export function render(ctx, post, next) {
  const {t} = ctx
  const sections = {
    question: t('The package', '文件选择'),
    mechanism: t('Inside four bits', '四位之内'),
    insight: t('Memory', '内存边界'),
    takeaway: t('A fair trial', '同机比较')
  }
  const body = `
    <section id="question">
      <h2>${t('The wrong 16 gigabytes', '省下来的 1.4 GB')}</h2>
      <p>${t('You have an 18 GB transfer allowance before a trip. You want a local coding assistant on your laptop. One file weighs 16 GB. A second weighs 17.4 GB before you count the draft model. Picking the smaller download sounds reasonable until the program you plan to use refuses to open it.', '出门之前，你还有 18 GB 的下载额度，想给笔记本装一个本地编程助手。一份权重只有 16 GB，另一份还没算草稿模型就要 17.4 GB。先下小的听起来很合理，等你打开推理程序，却发现它根本读不了这个文件。')}</p>
      <p>${t('Meta <a href="https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B/commits/main">released Muse Glimmer 1.5 on December 18, 2026</a>. Its <a href="https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B/blob/main/GETTING_STARTED.md">setup guide</a> gives the packed INT4 tensors to people writing converters and inference engines. For a laptop running llama.cpp, it recommends the GGUF package. Both carry four-bit weights, but the reader needs to know how those bits were arranged.', 'Meta 于 <a href="https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B/commits/main">2026 年 12 月 18 日发布 Muse Glimmer 1.5</a>。在<a href="https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B/blob/main/GETTING_STARTED.md">部署指南</a>中，打包好的 INT4 张量面向推理引擎和格式转换工具的开发者。如果用 llama.cpp 在笔记本上运行，指南推荐 GGUF。两者都包含四位权重，但读取程序得知道这些位究竟是怎样排列的。')} ${t('For the original architecture, see the Glimmer 1.0 report[@2610.24628]. The package sizes below come from the 1.5 release.', '原始架构见 Glimmer 1.0 的报告[@2610.24628]。下文的文件大小取自 1.5 版本。')}</p>
      <figure id="glimmer-picker" class="experiment model-lab" data-files='${JSON.stringify(packages)}'>
        <h3>${t('Pack for a flight','出发前挑一套文件')}</h3>
        ${select('format',t('Runtime or task','推理引擎或用途'),['llama.cpp · GGUF','Blackwell · NVFP4',t('Custom converter · INT4','自写转换器 · INT4'),t('Full precision reference','全精度参照')])}
        <label class="model-check"><input type="checkbox" id="helper" checked> ${t('Count the drafter','计入草稿模型')}</label>
        ${range('cap',t('Transfer limit','下载额度'),10,70,18,0.1)}
        <div class="model-well">
          <div class="glimmer-bar" aria-hidden="true"><i></i><b></b><span></span></div>
          <div id="files" class="model-kpis"></div>
          <p class="model-answer" id="fits" aria-live="polite"></p>
        </div>
        <figcaption>${t('Blue is the target package, orange the optional helper and the vertical line your limit. The guide lists the GGUF drafter as bundled, so we count it in that package. Decimal GB, rounded file sizes. No runtime allocations included.', '蓝色为主模型，橙色为草稿模型，竖线是下载额度。指南把 GGUF 草稿模型列为随包附带，因此这一档始终计入。使用十进制 GB 和指南中的近似文件大小，不含运行开销。')} [@glimmerguide]</figcaption>
      </figure>
      <p>${t('The GGUF bundle totals about 19.3 GB. Packed INT4 plus the helper comes to 17.8 GB. That second combination fits the transfer limit yet still leaves you with the conversion job. On a Blackwell GPU, the NVFP4 target by itself comes to 17.4 GB, so fetching its separate assistant later is another option.', 'GGUF 整包约 19.3 GB。打包 INT4 加草稿模型约 17.8 GB，虽然能装进额度里，却还得完成转换。若用的是 Blackwell GPU，NVFP4 主模型单独约 17.4 GB，可以先下它，把独立的草稿模型留到以后。')}</p>
    </section>
    <section id="mechanism">
      <h2>${t('Where does the precision go?', '精度留在了哪里？')}</h2>
      <p>${t('The <a href="https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B">model card</a> describes two recipes trained by quantization-aware distillation. NVFP4 shares a block scale across 16 weights. Its feed-forward activations use NVFP4, while attention projections and the output head keep BF16 activations. The INT4 route groups 256 weights with a scale and zero point and uses dynamic eight-bit activations for linear layers.', '<a href="https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B">模型卡</a>列出两种通过量化感知蒸馏训练的方案。NVFP4 每 16 个权重共享一个块缩放因子。前馈层激活使用 NVFP4，注意力投影和输出头保留 BF16 激活。INT4 路线则将 256 个权重分为一组，保存缩放因子和零点，线性层激活采用动态八位量化。')}</p>
      ${bars(t('Size of the target package alone','仅主模型的文件体积'),packages.map(([name,size])=>[name,size,size.toFixed(1)+' GB',name==='BF16']),t('Meta’s setup guide lists these rounded values separately from the drafter. The two 17.4 GB entries use different runtime paths.', '来自 Meta 部署指南的近似值，草稿模型单列。两份 17.4 GB 文件面向不同的运行方式。') + ' [@glimmerguide]')}
      <p>${t('You can serve four-bit weights with the default BF16 cache in the guide’s Blackwell examples. Enable the hybrid cache and 13 global layers use a quantized format. The 39 local layers keep higher precision over a sliding window of 2,048 positions. A long conversation keeps extending one part while the other part stops growing.', '部署指南的 Blackwell 示例默认允许四位权重搭配 BF16 缓存。开启混合缓存后，13 个全局层才使用量化缓存，39 个局部层则在 2,048 个位置的滑动窗口内保持较高精度。长对话继续时，一部分缓存还在增长，另一部分已经到了上限。')}</p>
    </section>
    <section id="insight">
      <h2>${t('A file can fit while a conversation cannot', '文件放得下，对话未必跑得完')}</h2>
      <p>${t('A nominal 30 billion weights at exactly four bits occupy 15 billion bytes. That gives you a useful scale. The real download also contains other precisions and metadata. Once loaded, the engine needs working buffers, the conversation cache and possibly the draft model. A drive-space estimate cannot settle a RAM question.', '把约 300 亿个权重一律按四位计算，会得到 150 亿字节。这可以帮你估量数量级。真正的下载包还装着其他精度的张量和元数据。加载后，推理引擎还要为临时缓冲、对话缓存和可能启用的草稿模型留空间。磁盘容量没法直接回答内存问题。')}</p>
      <p>${t('The same accounting changes with the workload. A single short question may fit comfortably even when two concurrent chats exceed the available cache. Check the running process at the intended concurrency before buying memory based on a file listing.', '工作负载也会改变这笔账。一个短问题可能轻松装下，两个同时进行的对话却可能耗尽缓存。根据文件列表决定买多大内存之前，最好按预计的并发量看看进程实际占用。')}</p>
    </section>
    <section id="takeaway" class="viewpoint">
      <h3>${t('Take one long conversation with you', '带上一段长对话试机')}</h3>
      <p>${t('Test the exact files and engine version on the machine you will carry. Start with the helper disabled if supported, replay the longest conversation you expect, then enable it and repeat. Record peak memory and time to a correct completion. We would trade away speculative speed before cutting the document the assistant needs to read.', '在准备随身携带的机器上，用计划安装的文件和引擎版本实测。如果支持，先关掉草稿模型，重放预计最长的对话，再打开它重做一次。记录峰值内存和拿到正确结果的时间。如果二者不可兼得，我们会先舍弃投机加速，保留助手必须读到的文档。')}</p>
    </section>`
  return article(ctx, post, sections, body, next)
}
