import {article} from '../../layout.mjs'
import {slider, choice, bars} from './_visual.mjs'

export const meta = t => ({
  path: 'blog/ocr-boxes/',
  title: t('Every word is right. The OCR still fails.', '字全对了，OCR 还是丢分'),
  description: t('Read a tilted station sign, shift the detection box and send a duplicate. The text stays legible while the end-to-end score changes twice.', '读一块倾斜的站牌，挪动定位框，再多交一份识别结果。文字清清楚楚，端到端得分却会变两次。'),
  kind: t('OCR', '文字识别'), group: 'vision', authors: 'VI-Lab', date: '2026-12-27',
  image: 'ocr-boxes', cover: 'ocr-boxes', alt: '',
  script: 'series/vision/ocr-boxes', style: 'series/vision/vision',
  demo: {id: 'sign', label: t('Align the sign', '对齐站牌')}
})

export function render(ctx, post, next) {
  const {t} = ctx
  const sections = {
    ticket:t('Read the sign','读取站牌'), gate:t('A strict boundary','严格阈值'),
    insight:t('Count duplicates','重复检测'), takeaway:t('Test the whole page','整页验收')
  }
  const body=`
    <section id="ticket">
      <h2>${t('The word is easy. Which pixels contain it?', '字不难认，它究竟在哪儿？')}</h2>
      <p>${t('You are indexing photographs from a railway museum. A volunteer types “CENTRAL” for a station sign. The search result highlights the correct letters. A second volunteer types exactly the same thing, but the highlight lands just below the name. The text index looks identical. In a viewer that jumps straight to the matched region, only one result takes you to the right line.', '你在为铁路博物馆的老照片建索引。第一位志愿者给站牌录入了 CENTRAL，搜索时高亮框正好覆盖站名。第二位录入的文字一模一样，框却落在站名下方。只看文字索引，两条记录没有区别。可在直接跳到匹配区域的阅读器里，只有一条能带你找到正确的行。')}</p>
      <figure class="experiment v-chart" id="sign">
        <h3>${t('Place the text box','把框套在站名上')}</h3>
        <svg viewBox="0 0 460 210" role="img" aria-label="${t('A tilted CENTRAL sign. The orange rectangle is the reference text and the blue dashed box is the detection.', '倾斜的 CENTRAL 站牌，橙色框为标注，蓝色虚线框为预测。')}">
          <rect width="460" height="210" rx="12" fill="#b9deef"/>
          <path d="M0 181 55 137 132 178 230 146 318 172 415 139 460 160V210H0Z" fill="#76a790"/>
          <g transform="rotate(-8 230 100)">
            <path d="M112 90V246M348 90V246" stroke="#4d606b" stroke-width="14"/>
            <rect x="42" y="33" width="376" height="134" rx="8" fill="#fbf8e9" stroke="#283e50" stroke-width="7"/>
            <text x="230" y="93" font-weight="750" font-size="47" text-anchor="middle" fill="#1a3048">CENTRAL</text>
            <rect x="114" y="52" width="232" height="48" fill="none" stroke="#d5510b" stroke-width="4"/>
            <path d="M124 128H336" stroke="#48666e" stroke-width="3"/>
            <rect id="prediction" x="114" y="68" width="232" height="48" fill="#1550c520" stroke="#1746c3" stroke-width="3" stroke-dasharray="8 4"/>
          </g>
        </svg>
        ${slider('shift',t('Shift across the text line','垂直于文字行的偏移'),0,24,8)}
        ${choice('reading',t('Recognized string','识别文本'),['CENTRAL','central','CENTRA1'])}
        ${choice('copies',t('How many detections?','预测框数量'),[t('One box','一个框'),t('Duplicate box','重复提交')])}
        <div class="v-numbers">
          <span>IoU<b id="iou"></b></span><span>${t('Matches','正确匹配')}<b id="tp"></b></span><span>Hmean<b id="hmean"></b></span>
        </div>
        <p class="v-status" aria-live="polite" id="failure"></p>
        <figcaption>${t('Synthetic sign, one reference region 24 units tall. Orange is the reference. Blue is the detection. A duplicate occupies exactly the same pixels. We isolate the overlap rule, letter comparison and one-to-one matching.', '虚构站牌，只有一个高度为 24 单位的标注区域。橙框为标注，蓝框为预测。重复提交时两框完全重合。这里只演示重叠阈值、字母比较和一对一匹配。')}</figcaption>
      </figure>
      <p>${t('At an offset of eight units, the two boxes overlap for sixteen units of height and cover thirty-two together. Their intersection over union is 0.5. Rotating both together preserves that fraction because all areas stay the same. Move the box one unit closer and the overlap becomes 17 divided by 31, just enough to pass.', '偏移八个单位时，两框重合的高度为十六，合并后高度为三十二。交并比正好是 0.5。把两个框一起旋转不会改变面积，所以比值也不变。再靠近一个单位，交并比变为三十一分之十七，刚好越过及格线。')}</p>
    </section>
    <section id="gate">
      <h2>${t('Why exactly half can fail','为什么刚好一半还不够')}</h2>
      <p>${t('The <a href="https://arxiv.org/abs/2612.19433">OpenOCRv2 technical report</a> appeared on December 11, 2026. Its <a href="https://arxiv.org/pdf/2612.19433#page=25">ICDAR Series protocol</a> requires polygon overlap strictly above 0.5, with matching text under case and boundary punctuation rules. In the exercise, changing CENTRAL to central is harmless. Replacing the last letter with the digit one costs the match even at zero offset. Notice the abrupt jump between eight and seven units. Both boxes still cover most of the word. The scoring threshold can turn a minor change of coordinates into a full detection gained or lost.', '2026 年 12 月 11 日发布的 <a href="https://arxiv.org/abs/2612.19433">OpenOCRv2 技术报告</a>里，<a href="https://arxiv.org/pdf/2612.19433#page=25">ICDAR 系列评测</a>要求多边形交并比严格大于 0.5，文字还要按大小写和首尾标点规则匹配。在练习中，CENTRAL 改成 central 不影响结果。把最后的字母换成数字 1，即使零偏移也无法得分。再看从八到七这一小步。两个框仍然都覆盖着大部分文字，但一旦跨过评分阈值，坐标上的微小变化就决定了一整次检测的得失。')}</p>
      <figure class="experiment v-chart">
        <h3>${t('Time spent detecting and reading','检测和识别耗时')}</h3>
        ${bars([['OpenOCRv2 AR',452.88],['OpenOCRv2 CTC',256.39]],500,' ms')}
        <figcaption>${t('Mean per image on an RTX 3090, from','单张图片在 RTX 3090 上的平均耗时，见')} <a href="https://arxiv.org/pdf/2612.19433#page=11">${t('Table 5','表 5')}</a>${t('. The authors time 340 images with conversion and transfers included. Other hardware can change the comparison.', '。作者计时使用 340 张图片，包含转换与传输。换用其他硬件时对比结果可能改变。')}</figcaption>
      </figure>
      <p>${t('In the same table the AR and CTC pipelines score 56.07 and 55.51 on the five-dataset ICDAR average. Their difference of 0.56 points accompanies a mean latency difference of 196.49 milliseconds. A small gap in the combined score need not mean that the systems make the same mistakes. One could miss small signs entirely while the other finds them but reads a character incorrectly.', '同表里，AR 和 CTC 两套流程在五个 ICDAR 数据集上的平均得分分别为 56.07 和 55.51，相差 0.56 分。它们的平均耗时差了 196.49 毫秒。综合分数接近，两者却可能犯完全不同的错。一个可能压根找不到小站牌，另一个可能找到了却读错一个字。')}</p>
    </section>
    <section id="insight">
      <h2>${t('Two perfect copies can lose a third of the score','两个完全正确的框，怎么丢了三分之一？')}</h2>
      <p>${t('Set the offset to zero, choose the right spelling and duplicate the box. One reference can accept only one detection. Recall stays at one. Precision falls to a half. Their harmonic mean is two thirds. A service that merges overlapping crops without joining duplicate predictions can lose points while every visible character is right.', '把偏移归零，选对文字，再重复提交一次。一个标注区域只能匹配一个预测。召回率仍是 1，精确率降为二分之一，两者的调和平均数是三分之二。如果服务拼接有重叠的裁剪图，却没有合并重复预测，即使每个可见字符都读对了也会丢分。')}</p>
    </section>
    <section id="takeaway" class="viewpoint">
      <h2>${t('Keep the crop next to the transcript','把裁剪结果放在文字旁边')}</h2>
      <p>${t('On a review sample, classify each failure as a missed region, displaced polygon, duplicate or transcription mismatch. Save coordinates in the original page frame. Then compare the time saved by a faster reader with the time spent correcting each class of error. A faster recognition head cannot remove duplicate regions introduced by the tiling policy.', '在复核样本上，把错误分成漏检、框偏移、重复和识别不符。保存相对原页的坐标。接着比较快速识别器省下的时间与人工修正各类错误花掉的时间。若重复检测来自切图策略，单靠更快的识别头解决不了。')}</p>
    </section>`
  return article(ctx, post, sections, body, next)
}
