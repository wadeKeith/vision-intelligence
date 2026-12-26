import {article} from '../../layout.mjs'
import {slider, choice, paired} from './_visual.mjs'

export const meta = t => ({
  path: 'blog/sound-source/',
  title: t('What rang, when, and where?', '听见响声，能指出画面里谁在响吗？'),
  description: t('A handbell and a clock share a counter. Put a timestamp and a box on the same sound, and see why one good prediction cannot rescue another.', '手铃和闹钟放在同一张台面上。给一次响声标时间、画框，看看单项做对为什么还不够。'),
  kind: t('Audio and vision', '音画定位'), group: 'vision', authors: 'VI-Lab', date: '2026-12-27',
  image: 'sound-source', cover: 'sound-source', alt: '',
  script: 'series/vision/sound-source', style: 'series/vision/vision',
  demo: {id: 'ring', label: t('Locate the ring', '定位响声')}
})

export function render(ctx, post, next) {
  const {t} = ctx
  const sections = {
    sound:t('A bell or a clock?','手铃还是闹钟'),
    joint:t('Three gates','三道判定'),
    insight:t('A matching trap','配对陷阱'),
    takeaway:t('Preserve the event','保留事件编号')
  }
  const body = `
    <section id="sound">
      <h2>${t('Two alarms, one counter', '同一张台面，两种响声')}</h2>
      <p>${t('A shopkeeper is reviewing a noisy recording. There is a brass handbell on the left and an alarm clock on the right. The handbell rang between the second and fourth seconds of the clip. The clock rang later. Someone has highlighted the right time and drawn a beautiful box around the clock. Can we call that a correct detection?', '店主在复核一段嘈杂的录像。左边放着黄铜手铃，右边是一只闹钟。从第 2 秒到第 4 秒响的是手铃，闹钟在之后才响。有人圈对了时间，却给闹钟画了一个非常准确的框。这次检测能算正确吗？')}</p>
      <figure class="experiment v-chart" id="ring">
        <h3>${t('Match one bell event', '对齐一次手铃事件')}</h3>
        <svg viewBox="0 0 520 265" role="img" aria-label="${t('A bell on the left, an alarm clock on the right and two event intervals below. Orange marks the reference, blue the prediction.', '左侧手铃、右侧闹钟及下方的事件时间条。橙色为标注，蓝色为预测。')}">
          <rect width="520" height="265" rx="10" fill="white"/>
          <rect y="122" width="520" height="40" fill="#e7d5b9"/>
          <g transform="translate(128 30)">
            <rect x="-6" y="0" width="12" height="46" rx="5" fill="#885131"/>
            <circle cy="94" r="10" fill="#713f12"/>
            <path d="M-52 89Q-32 75 -30 48Q0 19 30 48Q32 75 52 89V94H-52Z" fill="#eba125"/>
            <path d="M-39 82Q-20 71-21 47" stroke="#fff1ae" stroke-width="7" fill="none"/>
          </g>
          <g stroke="#20425d" stroke-width="6" transform="translate(383 86)">
            <path d="M-19 28 -31 49M19 28 31 49M-40 -44 40 -44" />
            <circle r="44" fill="#cceaf6"/><path d="M0-30V0L20 10" fill="none"/>
          </g>
          <rect x="68" y="20" width="120" height="120" fill="none" stroke="#c35917" stroke-width="4" stroke-dasharray="8 4"/>
          <rect id="mark" x="323" y="20" width="120" height="120" stroke="#1c48c9" fill="#154ada0d" stroke-width="4"/>
          <rect x="164" y="179" width="160" height="15" rx="4" fill="#c55817"/>
          <rect id="period" y="201" width="160" height="15" rx="4" fill="#1c48c9"/>
          <g fill="#344e66" font-size="19" text-anchor="middle"><text x="14" y="245">0 s</text><text x="164" y="245">2 s</text><text x="324" y="245">4 s</text><text x="498" y="245">6 s</text></g>
        </svg>
        ${choice('source',t('Name the predicted source','预测的声源'),[t('Handbell','手铃'),t('Clock','闹钟')])}
        ${slider('position',t('Box center','预测框的横坐标'),60,460,383)}
        ${slider('start',t('Event starts at','预测响声起点'),0,4,2,.1)}
        <div class="v-numbers"><span>${t('Time overlap','时间交并比')}<b id="time-score"></b></span><span>${t('Box overlap','框交并比')}<b id="box-score"></b></span></div>
        <p class="v-status" id="joint-score" aria-live="polite"></p>
        <figcaption>${t('VI-Lab annotation exercise. The source and time are given, so no sound is played. Orange marks the reference. Move the blue interval and box. Each needs at least 50% intersection over union (IoU).', 'VI-Lab 标注练习。题目已给出声源和时间，无需播放音频。橙色为参考标注，蓝色为可调的预测时段与方框。两者各自的交并比都要达到 50%。')}</figcaption>
      </figure>
      <p>${t('Slide the box toward the bell. Equal boxes 120 units wide, with a horizontal shift of 40, share a width of 80 and cover 160 together. Their overlap score is exactly one half. Shift one more unit and the match fails. Now change the name to clock. The geometry stays perfect if you center the box, yet the reported event is wrong. The reverse is also possible. Put the box back on the clock while keeping the label “handbell”. A list of correct sound labels would accept that entry. A tool that crops each sound source for review would show you the wrong object.', '把方框往手铃移动。两个等宽的框，宽度都是 120 个单位，横向错开 40 时，重合宽度为 80，合起来宽 160，交并比刚好一半。再挪远一个单位就不合格。现在把名称改成闹钟。哪怕把框放到完全重合，这条事件的描述仍然是错的。反过来，保留“手铃”这个名称，却把框移到闹钟上。只看声音类别，这条结果会被接受。若工具把每个声源从画面里裁出来供人审核，你看到的却是另一个物体。')}</p>
    </section>
    <section id="joint">
      <h2>${t('Each new condition has to hold for the same event', '三个条件要落在同一件事上')}</h2>
      <p>${t('The <a href="https://arxiv.org/abs/2612.17343">SoundingBoxes preprint</a> of December 10, 2026 joins sound descriptions, time spans and source locations. The authors annotated timestamps in 300 AVATAR[@2507.04667] clips and evaluated models on specified frames. Their first test checks temporal overlap. The next adds a source description judged by a language model. The final test also checks whether the source is visible and, where applicable, its location.', '2026 年 12 月 10 日发布的 <a href="https://arxiv.org/abs/2612.17343">SoundingBoxes 预印本</a>把声音描述、持续时段与声源位置放在一起。作者为 300 段 AVATAR[@2507.04667] 视频补充时间标注，在指定帧上测试。第一关检查时间重叠，第二关再由语言模型判断声源描述，最后一关还要判断声源是否在画面内，以及适用时的位置。')}</p>
      <figure class="experiment v-chart">
        <h3>${t('AVATAR-300, cumulative F1 (%)','AVATAR-300 的逐级 F1（%）')}</h3>
        ${paired([[t('When','时间'),84.4,65.5],[t('When + what','时间与声源'),79.6,58.4],[t('When + what + where','时间、声源与位置'),60.8,31.2]],['SoundingBoxes','Gemini 3.1 Pro'],100)}
        <figcaption>${t('Reported in','数据来自')} <a href="https://arxiv.org/pdf/2612.17343#page=5">${t('Table 1','表 1')}</a>${t('. The full evaluation uses one-to-one event matching and a caption judge. The exercise reduces this to one on-screen event and two labels.', '。论文的完整评测使用事件一对一匹配与描述评判。上面的练习简化成一个画面内事件和两个备选标签。')}</figcaption>
      </figure>
    </section>
    <section id="insight">
      <h2>${t('The tempting subtraction', '这个减法能告诉我们什么？')}</h2>
      <p>${t('SoundingBoxes loses 18.8 F1 points when location enters the test. It is tempting to report that figure as the fraction of boxes drawn incorrectly. F1 combines precision and recall, and the evaluator matches predictions to annotated events anew at each level. A changed match can change which prediction receives credit. A difference between scores is not an incident count.', '给 SoundingBoxes 加上位置要求之后，F1 下降了 18.8 个百分点。很容易把它说成框画错的比例。可 F1 综合精确率和召回率，各级评测还会重新把预测与标注事件配对。一旦匹配关系改变，得分的可能变成另一条预测。两次得分之差无法直接换算成画错的框数。')}</p>
      <p>${t('There is a practical consequence for tools that caption meetings. A caption can be correctly timed and correctly transcribed, yet attach a commitment to the wrong speaker. A transcript quality check can miss precisely the error that makes the notes unusable.', '这对会议记录工具很实际。字幕可能时间正确、文字准确，却把承诺记到另一位发言人名下。单查转写质量，恰好可能漏掉最影响会议纪要使用的错误。')}</p>
    </section>
    <section id="takeaway" class="viewpoint">
      <h2>${t('Audit the event as a unit','沿着事件编号查错')}</h2>
      <p>${t('Give each reference event a stable identifier. Keep its predicted timestamp, label, visibility and box together for inspection. Freeze one matching when you count failure causes, then run the official rematching protocol separately for comparison. This makes it possible to distinguish confusion between two nearby sources from a box that just missed the overlap threshold.', '给每个真实事件分配固定编号。核查时，把对应的预测时间、名称、可见性和定位框放在一起。统计错误原因时先固定一套匹配，再单独按官方重匹配协议计算对比分数。这样才能区分两种情况，模型究竟混淆了两个相邻声源，还是定位相差一点，刚好没有过线。')}</p>
    </section>`
  return article(ctx, post, sections, body, next)
}
