import {article} from '../../layout.mjs'
import {slider, choice, bars} from './_visual.mjs'

export const meta = t => ({
  path: 'blog/edit-trace/',
  title: t('The cart you never edited moves too', '没改过的那辆车也动了'),
  description: t('Speed up one cart before a collision. The biggest visible change may belong to the cart you never touched.', '把碰撞前的一辆小车加速。变化最大的，可能是你从未碰过的另一辆车。'),
  kind: t('Video editing', '视频编辑'), group: 'vision', authors: 'VI-Lab', date: '2026-12-27',
  image: 'edit-trace', cover: 'edit-trace', alt: '',
  script: 'series/vision/edit-trace', style: 'series/vision/vision',
  demo: {id: 'collision', label: t('Replay the collision', '回放碰撞')}
})

export function render(ctx, post, next) {
  const {t} = ctx
  const sections = {event:t('Two carts','两辆小车'), test:t('An unchanged baseline','保留原片的对照'), insight:t('A moving boundary','变化的边界'),takeaway:t('Rewrite the test','改写验收条件')}
  const body = `
    <section id="event">
      <h2>${t('The blue cart was never selected','谁动了蓝色小车？')}</h2>
      <p>${t('A director selects an orange cart and asks you to double its speed. Halfway through the original shot, the cart strikes an identical blue cart. The blue cart rolls away. Should an editor keep every pixel outside the original selection unchanged? Before you answer, try carrying out that instruction literally.', '导演圈出橙色小车，要求把速度加倍。原片拍到一半时，它撞上一辆完全相同的蓝车，蓝车随之滑走。剪辑工具应该把选区外的每个像素都保留原样吗？先按字面意思改一次试试。')}</p>
      <figure class="experiment v-chart" id="collision">
        <h3>${t('Change the incoming speed','改变入射速度')}</h3>
        <svg viewBox="0 0 570 246" role="img" aria-label="${t('Original collision above. Edited collision below. Orange approaches blue from the left.', '上方为原始碰撞，下方为编辑结果。橙车从左侧靠近蓝车。')}">
          <defs>
            <g id="cart"><rect x="-25" y="-35" width="50" height="28" rx="4" fill="currentColor"/>
              <path d="M-17 -28h34" stroke="white" opacity=".5" stroke-width="3"/>
              <g fill="#1c3551"><circle cx="-15" cy="-7" r="7"/><circle cx="15" cy="-7" r="7"/></g>
            </g>
          </defs>
          <rect width="570" height="246" fill="#fff" rx="10"/>
          <g fill="#415875" font-size="19" font-weight="650">
            <text x="18" y="30">${t('Source','原片')}</text><text x="18" y="148">${t('Edit','编辑后')}</text>
          </g>
          <path d="M18 92H552M18 210H552" stroke="#1d3b5d" stroke-width="4"/>
          <path d="M167 40V98M167 158V216" stroke="#748ca6" stroke-width="2" stroke-dasharray="5 5"/>
          <use href="#cart" id="a0" color="#e46019"/><use href="#cart" id="b0" color="#164bcd"/>
          <path id="drift" stroke="#a63a14" stroke-width="2" stroke-dasharray="4 4" fill="none"/>
          <rect id="ghost" y="173" width="50" height="35" rx="4" stroke="#1c4bba" stroke-width="2" stroke-dasharray="5 4" fill="none"/>
          <use href="#cart" id="a1" color="#e46019"/><use href="#cart" id="b1" color="#164bcd"/>
        </svg>
        ${slider('speed',t('Orange speed','橙车速度'),.5,2,2,.1)}
        ${slider('moment',t('Time','时刻'),0,2,1.5,.01)}
        ${choice('law',t('Blue cart','蓝车处理'),[t('Copy original blue','保留原蓝车'),t('Recompute contact','重算碰撞')])}
        <div class="v-numbers"><span>${t('New contact time','新接触时刻')}<b id="contact-time"></b></span><span>${t('Blue position error','蓝车位置误差')}<b id="cart-error"></b></span></div>
        <p id="cart-note" class="v-status" aria-live="polite"></p>
        <figcaption>${t('Two equal masses on a frictionless line, with a one-meter gap between bumpers. The source speed is 1 m/s. Contact is perfectly elastic. The error compares the edited blue cart with this idealized prediction, marked by the dashed box.', '两辆等质量小车在无摩擦直线上运动，保险杠间相距一米。原片速度为每秒一米，假设完全弹性碰撞。虚线方框标记理想模型预测的蓝车位置，误差以它为参照。')}</figcaption>
      </figure>
      <p>${t('At two meters per second the orange cart arrives in half a second. In this ideal collision the carts exchange velocities. At 1.5 seconds the blue cart should have moved two meters. Copying its original track leaves it at half a meter. A preservation rule has introduced a 1.5 meter error in the one object it was meant to protect. For a concrete check, slowly move the time slider from 0.40 to 0.70 seconds. The physical discrepancy begins at the new impact, even though the source video still shows a stationary blue cart.', '速度翻倍后，橙车半秒就到。在这个理想碰撞里，两车交换速度。到第 1.5 秒，蓝车应该已经走了两米。复制原来的轨迹，它却只走了半米。那条保留规则在它本想保护的物体上引入了 1.5 米偏差。把时间从第 0.40 秒慢慢拨到第 0.70 秒。新版本一发生碰撞，物理偏差就出现了，原片中的蓝车这时还没动。')}</p>
    </section>
    <section id="test">
      <h2>${t('How well does doing nothing score?', '原封不动能得多少分？')}</h2>
      <p>${t('A <a href="https://arxiv.org/abs/2612.39604">December 23, 2026 paper on editing with scene programs</a> separates reconstruction, revision and verification. An agent creates a reusable program from a source clip. An inner loop tests changes to that program before expensive generation. An outer loop examines the rendered video and can send the editor back for another pass.', '一篇 <a href="https://arxiv.org/abs/2612.39604">2026 年 12 月 23 日发布的场景程序编辑论文</a>把重建、修改和复核拆开。智能体从原始视频中建立可复用的场景程序。内层循环在昂贵的视频生成前测试程序修改，外层循环检查生成的视频，必要时让编辑器再做一轮。')}</p>
      <figure class="experiment v-chart">
        <h3>${t('Trajectory error in pixels','轨迹误差，单位为像素')}</h3>
        ${bars([[t('No edit','不做编辑'),143.13],[t('Scene program method','场景程序方法'),67.92],['VideoPhysEdit',55.57]],160)}
        <figcaption>${t('Selected rows on PCVE-RigidBench from','PCVE-RigidBench 上的部分结果，见')} <a href="https://arxiv.org/pdf/2612.39604#page=8">${t('Table 4','表 4')}</a>${t('. Lower is better. VideoPhysEdit[@2609.35134] specializes in rigid-body editing. The carts above are a separate example measured in meters.', '。越低越好。VideoPhysEdit[@2609.35134] 专为刚体编辑设计。上方小车是独立的教学例子，采用米作为单位。')}</figcaption>
      </figure>
      <p>${t('On this benchmark, simply keeping the original clip earns a structural similarity score of 0.974. The scene program method scores 0.833, yet its trajectory error falls by more than half relative to leaving the video alone. The rigid-body specialist does even better on trajectory error. The preferred method depends on whether the target is an unchanged texture or a changed physical outcome.', '在这组评测里，直接保留原片的结构相似度达到 0.974。场景程序方法只得 0.833，但与不编辑相比，轨迹误差下降了一半以上。专用刚体编辑器在轨迹误差上表现更好。究竟选谁，取决于目标是保住一块纹理，还是改变物体运动的后果。')}</p>
    </section>
    <section id="insight">
      <h2>${t('The edit changes its own boundary', '编辑会改变自己的边界')}</h2>
      <p>${t('Freeze the film at 0.75 seconds, then alternate between 0.5 and 2 m/s. The same blue cart at the same moment belongs to the protected background in one case and the affected foreground in the other. A mask drawn on the original video cannot anticipate every causal consequence of a new instruction.', '把画面停在第 0.75 秒，在每秒 0.5 米和 2 米之间切换。同一时刻的同一辆蓝车，在一个方案里属于要保护的背景，在另一个方案里却已是受影响的前景。根据原片预先画好的掩码，很难覆盖新指令造成的全部因果影响。')}</p>
    </section>
    <section id="takeaway" class="viewpoint">
      <h2>${t('Write down the first frame allowed to change','先写下允许变化的第一帧')}</h2>
      <p>${t('For each unselected object, record the earliest event that could affect it. Check preservation before that event and the expected response afterward. If a collision happens earlier in the edit, move the boundary with it. Real footage adds friction, deformation and uncertain timing. Use an interval around contact and review borderline frames rather than forcing a single exact timestamp.', '对每个没有圈选的物体，记下最早可能影响它的事件。事件前检查是否保留原状，事件后核对预期反应。若新版本碰撞提前，验收边界也要提前。实拍还有摩擦、形变和时间估计误差。给接触时刻留一个区间，单独复看附近的帧。')}</p>
    </section>`
  return article(ctx, post, sections, body, next)
}
