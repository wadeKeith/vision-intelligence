import {article} from '../../layout.mjs'
import {slider, choice, paired} from './_visual.mjs'

export const meta = t => ({
  path: 'blog/crop-clues/',
  title: t('The detail a bigger thumbnail can’t bring back', '把缩略图放再大，也找不回的细节'),
  description: t('Two stamps collapse into the same thumbnail. Magnify them, then ask the source file for a fresh crop and count which details come back.', '两枚邮票缩小后变得完全相同。先放大缩略图，再从原件重新裁切，数数哪些细节真的回来了。'),
  kind: t('Visual reasoning', '视觉推理'), group: 'vision', authors: 'VI-Lab', date: '2026-12-27',
  image: 'crop-clues', cover: 'crop-clues', alt: '',
  script: 'series/vision/crop-clues', style: 'series/vision/vision',
  demo: {id: 'stamps', label: t('Inspect the stamps', '放大邮票')}
})

export function render(ctx, post, next) {
  const {t} = ctx
  const sections={
    detail:t('The stamp test','邮票测试'),source:t('Where crops come from','裁剪来源'),
    insight:t('Two kinds of failure','两种失败'),takeaway:t('Audit the new pixels','核查新增像素')
  }
  const body=`
    <section id="detail">
      <h2>${t('Do the two stamps have the same engraving?', '两枚邮票的刻纹相同吗？')}</h2>
      <p>${t('An archivist is sorting two print runs. The stamps have the same outline, color and denomination. A catalog says the engraver turned the hatching through ninety degrees for the second run. The online previews look identical. Your viewer has a generous zoom slider. Is that enough to settle the question?', '档案员在区分两批邮票。两者外形、颜色和面值都相同。目录上写着，第二批的刻版师把排线方向旋转了九十度。线上预览看起来一模一样。阅读器可以放大许多倍，这就足够分清两批邮票吗？')}</p>
      <figure class="experiment v-chart" id="stamps">
        <h3>${t('Look inside the blue seal','看看蓝色印记的内部')}</h3>
        <svg id="stamp-pair" viewBox="0 0 500 258" role="img" aria-label="${t('Two perforated stamps with matching motifs and different fine hatching','两枚有齿孔的邮票，图案相同，细刻纹方向不同')}"></svg>
        ${slider('zoom',t('Display zoom','显示倍率'),1,4,3)}
        ${choice('sample',t('Image source','取图来源'),[t('Enlarge preview','放大缩略图'),t('Read original','读取原件')])}
        <p id="differences" class="v-status" aria-live="polite"></p>
        <figcaption>${t('Synthetic stamps. Each original seal is a 16 × 16 binary image. Each preview averages disjoint 2 × 2 blocks into 8 × 8 samples. We count unequal samples before display enlargement.', '两枚邮票均为合成图案。原始印记各为 16 × 16 的二值图。缩略图把互不重叠的 2 × 2 小块取平均，得到 8 × 8 个采样值。统计的是显示放大前数值不同的采样点。')}</figcaption>
      </figure>
      <p>${t('Each inked block contains two blue pixels and two blank pixels. In one stamp the blue pixels sit side by side. In the other they sit one above the other. Averaging leaves the same half-strength blue in both. A larger display gives you more screen pixels, but all of them descend from the same averages.', '每个有刻纹的小块里都有两个蓝色像素和两个空白像素。第一枚的蓝色像素左右并排，第二枚上下排列。平均后，两边都是相同的半浓度蓝。放大显示确实增加了屏幕上的像素数量，可它们都来自相同的一组均值。')}</p>
      <p>${t('Now switch the source while holding display zoom fixed. The original file can answer a question the preview cannot. An image model with access only to the thumbnail could invent plausible hatching. It has no evidence for which orientation the engraver used on this particular copy.', '固定显示倍率，只切换取图来源。原件可以回答缩略图回答不了的问题。只拿到缩略图的模型也许能补出看起来很像的刻纹，但它没有证据判断这张具体邮票的刻纹方向。')}</p>
    </section>
    <section id="source">
      <h2>${t('A crop needs a good address', '回原图取细节，得先找对地方')}</h2>
      <p>${t('In <a href="https://arxiv.org/abs/2612.12272">Demystifying Thinking With Images</a>, posted December 8, 2026, the authors test what happens when a model locates a region, receives a crop and refers to it during reasoning. They separate these steps in three frameworks. One controlled experiment fixes the original image at 7,680 pixels on the long side and varies the size of the initial view.', '2026 年 12 月 8 日发布的 <a href="https://arxiv.org/abs/2612.12272">Demystifying Thinking With Images</a> 研究了模型定位区域、获取裁剪图、推理时引用图像这三个步骤。作者在三套框架上分别干预这些环节。其中一个受控实验把原图长边固定在 7,680 像素，改变初次看到的图有多大。')}</p>
      <figure class="experiment v-chart">
        <h3>${t('Reported gain from using the image tool', '使用图像工具带来的增益')}</h3>
        ${paired([['3,840 px',1.99,1.99],['512 px',13.25,11.70],['256 px',7.28,8.83]],['Chain-of-Focus','DeepEyes'],15)}
        <figcaption>${t('Selected initial resolutions. Each value is the accuracy difference in percentage points with the tool enabled versus disabled, on the same 151 single-scene HRBench8K[@hrbench] search questions. See','选取三档初始分辨率。每个数字是同一模型在 HRBench8K[@hrbench] 的 151 道单场景搜索题上，启用工具与关闭工具的准确率之差，单位为百分点。见')} <a href="https://arxiv.org/pdf/2612.12272#page=5">${t('Section 4.3 and Figure 6c','第 4.3 节与图 6c')}</a>${t('.', '。')}</figcaption>
      </figure>
      <p>${t('For Chain-of-Focus[@2505.15436] the reported gain rises as the initial view shrinks to 512 pixels, then falls at 256. A lower-resolution overview creates more missing detail for a crop to recover. Keep shrinking it and the model can lose the clues it needs to find the right crop in the first place.', '对 Chain-of-Focus[@2505.15436] 来说，初始视图缩小到 512 像素时，工具增益上升，到 256 像素时却回落。初始视图越粗糙，可以靠原图补回的细节越多。再缩小下去，模型却可能连找到正确区域所需的线索都丢了。')}</p>
    </section>
    <section id="insight">
      <h2>${t('Separate finding from reading', '把找位置和读内容分开')}</h2>
      <p>${t('We fixed the stamps in the center, giving the viewer a perfect address. That makes this an unusually easy localization problem. A document with a thousand seals adds a second failure mode. A high-resolution crop of the wrong stamp can be sharp, legible and useless. Counting tool calls will miss the difference.', '我们把两枚邮票都放在正中间，相当于直接给了正确地址，所以定位格外容易。一份有上千枚印记的档案又多了一种失败方式。截错了邮票，即使裁剪图清晰可读也帮不上忙。统计工具调用次数看不出这种区别。')}</p>
    </section>
    <section id="takeaway" class="viewpoint">
      <h2>${t('Give the model three versions of the task', '给模型三版同一道题')}</h2>
      <p>${t('Compare a preview alone, a crop from the preview, and a fresh crop from the source at exactly the same coordinates. Then repeat with the target region supplied by a human. The difference between the two crop sources estimates the value of new detail. The difference after supplying the location tells you where a better search policy could still help.', '分别提供缩略图、从缩略图截出的局部、从同一坐标重新读取的原图局部。接着由人指出正确区域，再跑一遍。比较两种裁剪来源，可以估计新增细节的价值。给出正确位置后的变化，则能帮助判断搜索策略还有多少改进空间。')}</p>
    </section>`
  return article(ctx, post, sections, body, next)
}
