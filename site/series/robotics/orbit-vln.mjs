import {field, lab, story, bars, range} from './_field.mjs'

export const meta = t => field(t, 'orbit-vln', ['Panoramic navigation', '全景导航'],
  ['The doorway at 359 degrees', '藏在 359° 的那扇门'],
  ['Spin a compass through north and test the idea behind OrbitVLN. When would a panorama change where you go?', '路口都能买一张全景图。跟着 OrbitVLN 算一算，在哪一步多看一眼才会改变路线。'],
  ['Turn the compass', '转动罗盘'])

export function render(ctx, post, next) {
  const {t} = ctx
  return story(ctx, post, next, [
    ['seam', ['One degree past north', '朝北再偏一度'],
      ['You face 1°. The door you want is at 359°. On a flat strip labeled from zero to 360, that door is almost the entire image away. In the hallway, you could point at it by turning two degrees to the left. Flattening a room into a picture introduces a seam where the world has none.',
       '你面朝 1°，想去的门在 359°。把一圈摊成从零到 360 的长图，这扇门几乎在画面的另一头。可站在走廊里，只需往左偏两度就能指到它。把房间铺平成一张图片，凭空添了一道接缝。'],
      lab(t('Does the forward camera see the door?', '前置相机看得见门吗？'),`
        <p>${t('The blue wedge spans 90°. Choose a doorway, turn in place or ask for a panorama. The plan view is your answer key.', '蓝色扇形覆盖 90°。选一扇门，原地转向或请求全景。俯视图是给你看的答案。')}</p>
        <svg class="field-scene" viewBox="0 0 380 250" aria-hidden="true">
          <circle cx="190" cy="125" r="93" fill="#eff4f9" stroke="#cbd9eb" stroke-width="2"/>
          <path d="M190 32V218M97 125H283" stroke="#bacce0" stroke-dasharray="5 5"/>
          <g text-anchor="middle" font-size="15" fill="#3c4d60"><text x="190" y="21">0°</text><text x="319" y="131">90°</text><text x="190" y="242">180°</text><text x="59" y="131">270°</text></g>
          <circle id="all-around" cx="190" cy="125" r="96" fill="none" stroke="#087674" stroke-width="4"/>
          <g id="front-wedge"><path d="M190 125L124.24 59.24A93 93 0 0 1 255.76 59.24Z" fill="#a8d2ff"/>
          <path d="M190 125V49M183 56L190 45L197 56" stroke="#1949b8" stroke-width="4" fill="none"/></g>
          <g id="target-door"><rect x="178" y="24" width="24" height="16" rx="3" fill="#bc4914"/></g>
          <circle cx="190" cy="125" r="8" fill="#152e48"/>
        </svg>
        ${range('bearing',t('Heading','朝向'),0,359,1,'°')}
        <div class="choices" id="doors">${[359,90,210].map(d=>`<button data-angle="${d}">${t('Door','门')} ${d}°</button>`).join('')}</div>
        <label class="field-check"><input id="pano" type="checkbox">${t('Request the panorama','请求全景图')}</label>`,
        t('Teaching diagram, no occlusion. Heading increases clockwise. The orange marker is the center of the door. Coverage is a geometric test, not a navigation prediction.', '教学图忽略遮挡。顺时针为正方向，橙色标记代表门的中心。这里只检查几何覆盖，不预测导航成败。')),
      ['Try a second puzzle with the 359° door. Turn the heading to 44°. The center of the door sits exactly on the left edge of our field of view. Turn just one degree farther and it disappears. A real doorway has width, so part of the frame could still be visible. A query rule based on the center alone can change its mind in a place where the camera image hardly changes at all.',
       '再用 359° 那扇门试一道题。把朝向转到 44°，门的中心刚好在视野左边缘。再多转一度，它就消失了。真实的门有宽度，这时门框可能还看得见。只拿中心点判断是否需要全景，有可能在画面几乎没变时，突然做出相反的决策。'],
      ['A panoramic request at the first setting buys you nothing about the target’s visibility. Select the door at 210° instead. The robot can now learn something without moving a wheel. A heading anchors words like “behind” to a particular pose, so the useful part of the panorama depends on the instruction.',
       '默认设置下，多要一张全景图并不能让目标更可见。换成 210° 的门，机器人这时不用挪动轮子就能得到新线索。“身后”这样的词，需要以某个朝向为参照。全景图的哪一块有用，取决于指令。']],
    ['cost', ['What did the extra view cost?', '多看一眼要花多久'],
      ['The December 23 revision of <a href="https://arxiv.org/abs/2612.34840v2">OrbitVLN</a> starts with the forward view. Its high-level model uses the instruction, navigation history and current visual clues to decide whether to ask for a panorama from the same pose. Separate skills handle tasks such as locating a geometric goal and moving towards it.',
       '12 月 23 日更新的 <a href="https://arxiv.org/abs/2612.34840v2">OrbitVLN</a> 先读前向画面。高层模型把指令、导航历史和眼前线索放到一起，决定是否在同一位置再要一张全景图。定位几何目标、执行移动等工作交给专门的技能模块。'],
      bars(t('Reported inference latency on RxR-CE[@2010.07954]','RxR-CE[@2010.07954] 报告的推理延迟'),[
        [t('Skills, no panorama','技能调度，无全景'),31,true],
        [t('Skills + panorama','技能调度加全景'),55,true],
        [t('Panorama on request','按需请求全景'),39]
      ],t('The same rows report 67.2%, 73.9% and 75.6% success on unseen validation environments. <a href="https://arxiv.org/html/2612.34840v2#S4.T2">Table 2</a>. We keep the paper’s timing unit and do not convert it to a motor control rate.', '对应三行在未见过的验证环境上成功率为 67.2%、73.9% 和 75.6%，见<a href="https://arxiv.org/html/2612.34840v2#S4.T2">表 2</a>。保留论文的计时口径，不能据此换算电机控制频率。'),60,' s')],
    ['insight', ['The value of a second look', '第二眼值多少钱'],
      ['Consider an instruction to take the second blue door after the stairs. Seeing one blue door ahead is good evidence that a door is present. It is poor evidence that this is the second one. If another doorway sits just behind the left shoulder, looking around could change the count without changing what the forward camera sees.',
       '换一条指令，走楼梯后的第二扇蓝门。眼前有一扇蓝门，足以证明门在这里，却很难证明它排第二。假如左后方还藏着一扇，环顾一周就可能改写计数，而前置相机里的景象丝毫没有变化。'],
      ['The selective system trades eight additional seconds over the forward setup for an 8.4-point success gain. It also beats the routine panorama setup on both measures in this table. We would resist attributing that improvement to less clutter alone. The model gets to choose which decisions receive more evidence, and the hard decisions may cluster at very particular junctions.',
       '跟前向设置相比，按需方案多花八秒，成功率高 8.4 个百分点。与常规全景设置比，表里两项指标又都更好。我们不会把原因全归给“干扰变少”。模型还能决定在哪些决策上补充证据，那些难做的选择可能恰好集中在某几类路口。']],
    ['takeaway', ['Count the turns you avoided', '数数少走了几次弯路'],
      ['At each requested panorama, save the action proposed from the forward view and the action chosen afterwards. Count how often they disagree, then replay those forks. A camera earns its keep when it prevents a wrong turn.',
       '每次请求全景，都存下只看前方时原本想做的动作，再记下补看之后的选择。数一数改了多少次主意，回放那些分岔口。能帮机器人少走错路的额外视角才值钱。']]
  ])
}
