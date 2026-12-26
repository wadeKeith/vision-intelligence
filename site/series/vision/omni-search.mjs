import {article} from '../../layout.mjs'
import {choice, slider, paired} from './_visual.mjs'

export const meta = t => ({
  path: 'blog/omni-search/',
  title: t('Find the tram at the instant its bell rings', '找到电车铃响的那一刻'),
  description: t('Find a red tram as its bell rings. A search system can match both clues perfectly and still return the wrong clip.', '寻找一辆正在鸣铃的红色电车。画面和声音各自都找对了，为什么合在一起却可能选错片段？'),
  kind: t('Multimodal search', '多模态检索'), group: 'vision', authors: 'VI-Lab', date: '2026-12-27',
  image: 'omni-search', cover: 'omni-search', alt: '',
  script: 'series/vision/omni-search', style: 'series/vision/vision',
  demo: {id: 'tram-search', label: t('Align the bell', '对齐铃声')}
})

export function render(ctx, post, next) {
  const {t} = ctx
  const sections = {
    tram: t('Find the tram','寻找电车'),
    pairs: t('Mute the same clips','同一批视频静音'),
    insight: t('Which shortcut worked?', '答案靠什么线索'),
    takeaway: t('Make a harder negative','构造困难负例')
  }
  const body = `
    <section id="tram">
      <h2>${t('A bell rings as a red tram passes', '红色电车经过时，铃声响起')}</h2>
      <p>${t('You need five seconds of street footage for a short documentary. A search for a red tram brings back a quiet street. A search for a bell brings back a bicycle. Suppose you could combine the queries. Would you get the moment you wanted?', '纪录片还缺五秒街景。搜“红色电车”，找到了一条安静的街。搜“铃声”，来的是一辆自行车。把两个条件放进同一次检索，就能找到想要的瞬间吗？')}</p>
      <p>${t('Try a small scoring experiment. Clip A has a clear view of the tram and a clear bell. Clip B has weaker clues that coincide. Move the bell in A, then switch how the two channels are combined.', '试一组小实验。片段 A 的电车拍得清楚，铃声也很清晰。片段 B 的两条线索都弱一些，却发生在同一时刻。移动 A 中的铃声，再切换合并两种信号的方法。')}</p>
      <figure class="experiment v-chart" id="tram-search">
        <h3>${t('Find the overlap', '寻找重合时刻')}</h3>
        <div id="tracks"></div>
        ${slider('bell', t('Start of the bell in A','A 中铃声开始于'),0,8,6)}
        ${choice('match',t('How to score','计分方式'),[t('Separate peaks','分别找峰值'),t('Same second','同一秒匹配')])}
        <p class="v-status" aria-live="polite" id="winner"></p>
        <figcaption>${t('Two synthetic ten-second clips. Each block spans a second. Blue encodes visual evidence, orange encodes sound. Each active block scores 1 in A and 0.8 in B. Empty blocks score zero. No audio playback or model inference is needed.', '两段虚构的十秒视频，每格一秒。蓝色表示画面线索，橙色表示声音线索。有信号的格子在 A 中记 1 分，在 B 中记 0.8 分，其他格子为零。这里使用标注信号，不播放音频，也没有调用模型。')}</figcaption>
      </figure>
      <p>${t('The first rule takes the best visual score anywhere in the clip and multiplies it by the best sound score anywhere. A always gets 1. The other rule multiplies the two scores within each second and keeps the largest product. Now A gets zero whenever the two signals miss each other. B stays at 0.64. The order of two elementary operations can reverse the search result.', '第一条规则分别取整段视频中最强的画面与声音线索，再把两个峰值相乘。A 总能拿到 1 分。另一条规则先在每秒内把两项分数相乘，再取最高值。只要两种信号错开，A 就变成零分。B 则始终是 0.64 分。两个基本运算换一下顺序，检索结果就能翻转。')}</p>
    </section>
    <section id="pairs">
      <h2>${t('How much does the soundtrack add?', '打开声音能带来多少增益？')}</h2>
      <p>${t('The <a href="https://arxiv.org/abs/2612.15097">WeMM-Embedding-Omni technical report</a>, posted December 9, 2026, studies search across text, images, documents, audio and video. Its headline video benchmark covers 23 tasks. A companion visual benchmark covers 19. Comparing their means mixes a change of inputs with a change of tasks.', '2026 年 12 月 9 日发布的 <a href="https://arxiv.org/abs/2612.15097">WeMM-Embedding-Omni 技术报告</a>研究跨文本、图像、文档、音频和视频的检索。主要视频评测覆盖 23 项任务，配套的纯视觉评测覆盖 19 项。直接相减会把输入变化和任务变化混在一起。')}</p>
      <figure class="experiment v-chart">
        <h3>${t('Same examples, different inputs','样本相同，输入不同')}</h3>
        ${paired([['0.9B',55.8,59.1],['3B',58.3,62.3],['5B',59.2,64.6],['9B',60.1,64.1],['35B-A3B',61.3,65.7]],[t('Frames only','仅画面'),t('Frames with audio','画面加声音')],100)}
        <figcaption>${t('Author-reported averages for the 12 matched MVEB[@2606.14958] tasks in','原文')} <a href="https://arxiv.org/pdf/2612.15097#page=11">${t('Table 6','表 6')}</a>${t('. Scores combine several task metrics. The two toy rules above are ours.', ' 中 12 项 MVEB[@2606.14958] 配对任务的平均分，汇总了多种任务指标。上面的两条教学规则由 VI-Lab 设计。')}</figcaption>
      </figure>
      <p>${t('On the matched subset, adding audio helps every model on average. For the 5B model, retrieval rises from 66.8 to 76.5 while clustering slips from 29.6 to 29.1. A collection organized by recording environment might benefit from street noise. A collection organized by the visible vehicle might suffer from the same cue.', '在配对子集上，加入声音后所有规模的模型平均分都有提高。以 5B 为例，检索从 66.8 升至 76.5，聚类却从 29.6 略降至 29.1。如果按录制环境整理素材，街道噪声可能有帮助。要按车的外观归类，同一条线索反而可能让人分心。')}</p>
    </section>
    <section id="insight">
      <h2>${t('A mute button tests only one claim', '静音对照只能回答一个问题')}</h2>
      <p>${t('Muting can reveal that sound matters. It cannot establish that a retriever binds sound to the right instant. The separate-peaks rule benefits from sound and remains completely insensitive to its timing. Even the stricter rule can be fooled by a bicycle bell that happens to ring next to the tram. If the request is simply to find footage containing both objects at some point, the earlier rule could be exactly the one you want.', '静音对照可以说明声音有用，却不足以证明检索器把声音绑定到了正确时刻。分别找峰值的规则会利用声音，同时对时间完全不敏感。哪怕采用同秒匹配，路过的自行车恰好在电车旁响铃也能骗过它。反过来说，如果你只是想找两者都曾出现过的素材，分别取峰值可能恰好满足需求。')}</p>
    </section>
    <section id="takeaway" class="viewpoint">
      <h2>${t('Keep the sounds and break their timing', '保留声音，打乱时间')}</h2>
      <p>${t('Build three versions of each clip with original, muted and time-shifted sound. Keep the candidate pool fixed and inspect rank changes per query. Separate questions about co-occurrence from questions about the source itself. For the latter, include a competing sound source in view and ask the system to point to it.', '为每个片段制作原声、静音、音轨错位三个版本。固定候选集合，逐条检查查询排名的变化。把询问同时发生的题与询问声源的题分开。对后一类题，在画面里放入另一个可能的声源，要求系统指出究竟是谁在响。')}</p>
    </section>`
  return article(ctx, post, sections, body, next)
}
