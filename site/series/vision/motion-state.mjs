import {article} from '../../layout.mjs'
import {slider, choice, bars} from './_visual.mjs'

export const meta = t => ({
  path: 'blog/motion-state/',
  title: t('A bouncing ball on two clocks', '一颗弹跳的小球，两套时钟'),
  description: t('Give a bouncing ball two renderers. Change its paint or slip one clock by a tenth of a second to see which differences matter.', '用两套渲染方式画一颗弹跳的小球。换个颜色，或把一只时钟拨快十分之一秒，看看哪种变化会破坏对齐。'),
  kind: t('Video synthesis', '视频生成'), group: 'vision', authors: 'VI-Lab', date: '2026-12-27',
  image: 'motion-state', cover: 'motion-state', alt: '',
  script: 'series/vision/motion-state', style: 'series/vision/vision',
  demo: {id: 'bounce', label: t('Scrub the bounce', '回放弹跳')}
})

export function render(ctx, post, next) {
  const {t} = ctx
  const sections={
    renderers:t('Two renderers','两种渲染'),
    state:t('The intermediate state','中间状态'),
    insight:t('Wrong together','一起出错'),
    takeaway:t('Probe the renderer','测试渲染器')
  }
  const body=`
    <section id="renderers">
      <h2>${t('A blue ball is still the same ball', '换成蓝色，还是那颗球吗？')}</h2>
      <p>${t('An animator needs two synchronized clips. One shows a bouncing ball, complete with color and shading. The other contains only its silhouette, which an editor will use to replace the background. A rim of unwanted color appears around the moving ball. Did the editor pick the wrong paint, or did the mask arrive a few frames too soon?', '动画师需要两段同步的素材。第一段画出弹跳小球的颜色和明暗。第二段只画轮廓，剪辑师要用它更换背景。现在，运动中的球边缘露出了一圈杂色。是颜色选错了，还是遮罩提前了几帧？')}</p>
      <figure class="experiment v-chart" id="bounce">
        <h3>${t('Give the mask its own clock', '给遮罩一只独立的钟')}</h3>
        <svg viewBox="0 0 500 330" role="img" aria-label="${t('Shaded ball above, white segmentation mask below. A dotted ring marks the reference center and size.', '上方是有明暗的小球，下方是白色分割遮罩，虚线圆为参考轮廓。')}">
          <defs><radialGradient id="ballpaint" cx=".3" cy=".28" r=".72"><stop stop-color="white" stop-opacity=".74"/><stop offset=".5" stop-color="white" stop-opacity="0"/><stop offset="1" stop-color="#001931" stop-opacity=".32"/></radialGradient></defs>
          <rect width="500" height="160" rx="11" fill="#dce9fc"/>
          <path d="M30 125Q140 -55 250 125Q360 -55 470 125" stroke="#849dc1" stroke-dasharray="6 5" stroke-width="2" fill="none"/>
          <path d="M12 143H488" stroke="#4b668f" stroke-width="2"/>
          <ellipse id="track-shadow" rx="18" cy="143" fill="#2c4c7970"/>
          <g id="ball"><circle r="18" id="paint"/><circle r="18" fill="url(#ballpaint)"/></g>
          <rect y="170" width="500" height="160" rx="11" fill="#132b4d"/>
          <circle id="mask" fill="white" r="18"/>
          <circle id="guide" fill="none" stroke="#ff8c32" stroke-width="3" stroke-dasharray="5 3" r="18"/>
        </svg>
        ${slider('clock',t('Scene time','场景时刻'),0,1800,450,10)}
        ${choice('mode',t('Change the render','改变渲染'),[t('Original','原始'),t('Repaint','换色'),t('Mask +100 ms','遮罩提前 100 ms'),t('Mask +200 ms','遮罩提前 200 ms')])}
        <div class="v-numbers"><span>${t('Horizontal error','水平误差')}<b id="dx"></b></span><span>${t('Vertical error','垂直误差')}<b id="dy"></b></span><span>${t('Center gap','中心偏差')}<b id="gap"></b></span></div>
        <figcaption>${t('Our analytic animation. Each panel is 500 by 160 reference pixels. The ball travels horizontally at 220 px/s and bounces every second. The lower panel shows the white mask against the original outline in orange.', 'VI-Lab 的解析运动示例。两幅图各为 500 × 160 参考像素。球以每秒 220 像素横向移动，每秒弹跳一次。下方白色为遮罩，橙色为原始轮廓。')}</figcaption>
      </figure>
      <p>${t('Scrub to 450 ms and advance the mask by 100 ms. The ball is equally high on either side of the apex. Its vertical error is zero, but its center has moved 22 pixels sideways. If you only tracked bounce height, you could approve the wrong mask. Repaint the ball blue and the entire outline lines up again because that preset restores the shared clock.', '将时刻调到 450 毫秒，给遮罩提前 100 毫秒。最高点两侧的球一样高，垂直误差为零，但球心已向右移动 22 像素。只测弹跳高度，就可能放过这张错位的遮罩。再切换成蓝色小球，轮廓重新重合，因为换色预设恢复了共用时钟。')}</p>
    </section>
    <section id="state">
      <h2>${t('What does the second stage inherit?', '第二阶段从前面继承了什么？')}</h2>
      <p>${t('The <a href="https://arxiv.org/abs/2612.35523">WorldFlow preprint</a> of December 21, 2026 generates a sequence of learned video representations from text. A second flow model renders that sequence into video latents. The authors also demonstrate adapted renderers for depth, optical flow and segmentation. Those intermediate states are high-dimensional learned features. Our ball uses an explicit position and clock so we can inspect every dependency.', '2026 年 12 月 21 日发布的 <a href="https://arxiv.org/abs/2612.35523">WorldFlow 预印本</a>先用文本生成一串视频特征，再由第二个流模型把它们渲染为视频潜变量。作者还展示了针对深度、光流和分割调整过的渲染器。论文中的中间状态是学习到的高维特征。小球示例则把位置和时钟直接写出来，方便逐项检查依赖关系。')}</p>
      <figure class="experiment v-chart">
        <h3>${t('Similarity to a full reference run', '与完整流程输出的相似度')}</h3>
        ${bars([[t('Drop rendering prompt','移除渲染提示词'),.98],[t('Edit rendering prompt','编辑渲染提示词'),.92],[t('Resample state','重新采样状态'),.76],[t('Drop state','移除状态'),.36],[t('Drop both','同时移除'),.07]],1)}
        <figcaption>${t('DINO feature similarity in the authors’ 100-prompt experiment,','作者选取 100 条提示词，对照 DINO 特征相似度，见')} <a href="https://arxiv.org/pdf/2612.35523#page=14">${t('Table 5','表 5')}</a>${t('. Here the prompt interventions affect the rendering stage only.', '。图中对提示词的干预只作用于渲染阶段。')}</figcaption>
      </figure>
      <p>${t('Dropping the text at rendering time leaves a similarity of 0.98. Dropping the state leaves 0.36. That asymmetry is evidence that the renderer uses its state. The first stage still received the original text. A reader who concluded the entire generator can ignore prompts would have removed the instruction from the wrong part of the experiment. Even changing the rendering prompt leaves a similarity of 0.92 in that comparison. An editor seeking a new path for the ball may have to intervene further upstream.', '渲染时拿掉文字，相似度仍有 0.98。拿掉状态，只剩 0.36。这个差异支持渲染器确实利用了状态。第一阶段依然读到了原始文本。如果据此认为整个生成器可以忽略提示词，就弄错了实验干预的位置。在这项比较里，即使改写渲染提示词，相似度仍有 0.92。希望改变小球运动路线的剪辑师，可能需要在更早的阶段动手。')}</p>
    </section>
    <section id="insight">
      <h2>${t('Two outputs can agree on a mistake', '两个输出也可能错得很一致')}</h2>
      <p>${t('Imagine shifting the shared clock by 100 ms before rendering either panel. The mask and ball agree perfectly, yet a cut synchronized to an external cue lands early. Likewise, a high global feature similarity can coexist with a small timing error. DINO similarity alone cannot certify the frame of impact or the distance between two silhouettes.', '假设在渲染两幅图之前，就把共用时钟拨快 100 毫秒。遮罩和小球会完美重合，可要是按照外部信号剪辑，画面仍然会提前。类似地，整体特征很像也容得下微小的时间偏差。只看 DINO 相似度，无法确认触地帧或两条轮廓的距离。')}</p>
    </section>
    <section id="takeaway" class="viewpoint">
      <h2>${t('Use two references', '保留两套参照')}</h2>
      <p>${t('For an animation pipeline, check the rendered mask against the rendered image at each frame. Then compare both to an independently marked event, such as a storyboard cue at one second. Change the material while holding the motion fixed. Log which check fails first. This separates a renderer that drifts from a shared state that was already mistimed.', '检查动画流程时，先逐帧把渲染遮罩对准渲染画面，再让两者共同对照一个独立标注的事件，例如分镜表中第一秒的触地点。固定运动，换一种材质，记录哪项检查先失败。这样才分得清是渲染器自己漂了，还是它们共用的状态一开始就错了拍。')}</p>
    </section>`
  return article(ctx, post, sections, body, next)
}
