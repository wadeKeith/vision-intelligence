import {article} from '../../layout.mjs'
import {choice, slider, paired} from './_visual.mjs'

export const meta = t => ({
  path: 'blog/metric-scene/',
  title: t('A classroom that looks right at the wrong scale', '一间看起来没错、比例却错了的教室'),
  description: t('Shift a row of desks and watch two depth scores disagree. The trouble starts when the object you care about covers very few pixels.', '把前排课桌推远一点，看两种深度指标如何给出不同判断。最重要的物体可能只占很少的像素。'),
  kind: t('Spatial vision', '空间感知'), group: 'vision', authors: 'VI-Lab', date: '2026-12-27',
  image: 'metric-scene', cover: 'metric-scene', alt: '',
  script: 'series/vision/metric-scene', style: 'series/vision/vision',
  demo: {id: 'classroom', label: t('Move the desks', '移动课桌')}
})

export function render(ctx, post, next) {
  const {t} = ctx
  const sections = {
    room: t('Twenty measurements','二十处测距'),
    depth: t('The published scores','原文对照'),
    insight: t('One missing desk','消失的课桌'),
    takeaway: t('Keep a ruler','留一把尺')
  }
  const body = `
    <section id="room">
      <h2>${t('Does the front row still fit?', '前排还放得下吗？')}</h2>
      <p>${t('A school wants to reuse its classroom photos to plan an exhibition. You have two proposed floor plans. One puts every surface a little too far away. The other gets the back wall exactly right but puts the front desks almost a meter behind their true positions. Which plan would you trust to place the first display?', '学校想根据教室照片布置展览。你收到两份平面图。一份把所有表面都画远了一点，另一份把后墙的位置画得分毫不差，却把前排课桌往后推了将近一米。如果第一件展品就放在前排，你会相信哪份图？')}</p>
      <p>${t('Pick twenty image locations. Two hit a desk at a depth of two meters. Eighteen hit a wall at six. Each location gets one vote regardless of the object it represents. The dotted outlines below show estimated positions in a schematic side view.', '从图片里取二十个位置。两个点落在深度为两米的课桌上，十八个点落在六米远的墙上。无论对应什么物体，每个点都只有一票。侧视示意图里的虚线标出了估计位置。')}</p>
      <figure class="experiment v-chart" id="classroom">
        <h3>${t('Where did the desk land?', '桌子被画到了哪里？')}</h3>
        <svg viewBox="0 0 540 196" role="img" aria-label="${t('Side view of a desk at 2 m and the wall at 6 m, with a sample strip below','课桌实际深度两米，墙面六米，下方是采样带')}">
          <rect width="540" height="196" rx="12" fill="#fff"/>
          <path d="M20 111H520M20 144H520" stroke="#b9cbdc"/>
          <path d="M25 66H53L69 58V88L53 80H25Z" fill="#2858bc"/>
          <rect x="398" y="16" width="10" height="95" fill="#90a6b7"/>
          <g id="desk-shape"><path d="M144 63H198V73H144Z" fill="#e27630"/><path d="M151 73V111M191 73V111" stroke="#663f29" stroke-width="5"/></g>
          <path id="desk-guess" fill="none" stroke="#1744b6" stroke-width="2.5" stroke-dasharray="5 3"/>
          <g fill="#314f69" font-size="18" text-anchor="middle"><text x="55" y="134">0</text><text x="171" y="134">2 m</text><text x="403" y="134">6 m</text></g>
          <g id="ruler-points"></g>
        </svg>
        ${choice('plan', t('Position error','位置误差'), [t('All depths +10%','全部偏远 10%'),t('Only desks +40%','仅课桌偏远 40%')],1)}
        ${slider('samples', t('Desk samples out of 20','二十个点里有几个落在桌上'),1,19,2)}
        <div class="v-numbers"><span>AbsRel<b id="relative"></b></span><span>δ₁<b id="delta"></b></span><span>${t('Desk error','课桌误差')}<b id="miss"></b></span></div>
        <p class="v-status" aria-live="polite" id="comparison"></p>
        <figcaption>${t('VI-Lab illustration. Orange marks desk samples and gray marks wall samples. The slider changes the sampling weights. All distances stay fixed within each proposal.', 'VI-Lab 教学模型。橙色代表课桌采样点，灰色代表墙面采样点。滑块调整两类采样点的权重，每份方案内部的距离保持不变。')}</figcaption>
      </figure>
      <p>${t('AbsRel averages the absolute error at each location after dividing by its true depth. With two desk samples, the second plan scores 0.04, beating the first plan’s 0.10. Yet those desks are misplaced by 80 centimeters. The first plan misses them by just 20.', 'AbsRel 把每个位置的绝对误差除以真实深度，再取平均。两个点落在课桌上时，第二份图拿到 0.04，优于第一份的 0.10。可它把桌子画错了 80 厘米，第一份只差 20 厘米。')}</p>
    </section>
    <section id="depth">
      <h2>${t('The winner depends on where you look', '换个场景，谁领先？')}</h2>
      <p>${t('The December 23, 2026 preprint <a href="https://arxiv.org/abs/2612.39846">Spatial Coding First Exam</a> asks vision-language models to write executable 3D scene programs. Its authors render depth from the target camera and compare with reference depths in meters, without first resizing the predicted world to fit the reference.', '2026 年 12 月 23 日发布的预印本 <a href="https://arxiv.org/abs/2612.39846">Spatial Coding First Exam</a> 要求视觉语言模型编写可执行的三维场景程序。作者从目标机位渲染深度，以米为单位和参考深度对比，评分前不会先把预测世界缩放到参考尺寸。')}</p>
      <p>${t('For δ₁, a location passes if the larger of predicted and true depth divided by the smaller is strictly below 1.25. A uniform ten percent error passes everywhere. The large desk error fails wherever a sample lands on a desk.', 'δ₁ 的判定方式不同。预测深度与真实深度中，较大值除以较小值必须严格小于 1.25。全部偏远一成时，每个点都合格。只有桌子偏远四成时，凡是落在桌上的点都不合格。')}</p>
      <figure class="experiment v-chart">
        <h3>${t('Share passing δ₁ (%)','通过 δ₁ 的位置占比（%）')}</h3>
        ${paired([[t('Driving','道路'),86.7,94.4],[t('Indoor','室内'),95.2,97.6],[t('Tabletop','桌面'),96.9,28.7]],['GPT-6.3 Astra [Max]','UniDepthV2 ViT-L'],100)}
        <figcaption>${t('Selected rows from','选取原文')} <a href="https://arxiv.org/pdf/2612.39846#page=8">${t('Figure 6','图 6')}</a>${t('. Both methods receive an uncalibrated RGB image. Each domain averages its constituent datasets.', ' 中的两行。两种方法都接收未标定的 RGB 图像。各场景的数字为对应数据集的平均值。')}</figcaption>
      </figure>
      <p>${t('GPT-6.3 Astra [Max] leads the five dedicated depth models in the authors’ equal-weight average over six datasets. UniDepthV2[@2502.20110] still wins the indoor and driving comparisons shown here. A classroom is closer to one of those domains, although even the indoor average cannot tell us whether the first row was reconstructed correctly.', '作者对六个数据集等权平均后，GPT-6.3 Astra [Max] 领先五个专用深度模型。在图里这组室内和道路对比中，UniDepthV2[@2502.20110] 仍然胜出。教室更接近室内场景，但室内平均值依然回答不了前排摆放是否准确。')}</p>
    </section>
    <section id="insight">
      <h2>${t('Move the sampling boundary', '改一下采样范围')}</h2>
      <p>${t('Set the desk count to five. The two plans now tie on AbsRel. A sixth desk sample reverses the ranking without moving a single surface. In a real pipeline, cropping a photo or excluding an unmeasured wall can also change the weighting. The experiment isolates that effect by holding the predictions fixed.', '把课桌点数调到五个，两份图的 AbsRel 打平。再挪来一个点，排名就翻转了，场景里的表面却一处也没动。实际流程里，裁剪照片或剔除没有真值的墙面也可能改变权重。这里固定所有预测，单独观察权重的影响。')}</p>
    </section>
    <section id="takeaway" class="viewpoint">
      <h2>${t('Measure the part you will use', '给真正要用的地方单独测距')}</h2>
      <p>${t('Before comparing systems, mark the front row on the original image and choose a placement tolerance in centimeters. Report the fraction of that region within tolerance alongside the whole-frame scores. Keep the same valid pixels across systems and count missing estimates. If one plan wins only after the desks disappear from the scoring mask, leave the tape measure in the room.', '比较系统之前，先在原图圈出前排，用厘米写下能接受的摆放偏差。除了整幅图的指标，还要报告前排区域有多少点满足这个要求。对所有系统使用相同的有效像素，并统计缺失预测。如果一份图只有在评分时删掉桌子才能赢，先别把卷尺收起来。')}</p>
    </section>`
  return article(ctx, post, sections, body, next)
}
