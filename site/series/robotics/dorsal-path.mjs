import {field, lab, story, bars, range} from './_field.mjs'

export const meta = t => field(t, 'dorsal-path', ['Spatial grounding', '空间定位'],
  ['Can you change a robot’s mind with one dot?', '挪动一个点，能改变机器人的主意吗？'],
  ['A model turns a request into geometry before its action expert sees it. Freeze the words, move the target and test what the picture can explain.', '指令在到达动作模块前被翻译成几何信息。把原话固定下来，手动移动目标，看看这张图能解释多少。'],
  ['Move the target', '挪动目标点'])

export function render(ctx, post, next) {
  const {t} = ctx
  return story(ctx, post, next, [
    ['counter', ['The wrong orange', '拿错了哪只橘子'],
      ['Two oranges sit on a tray. Ask a robot for the one on the left and it picks the one on the right. A video of that failure invites at least two explanations. The robot might have misunderstood “left.” Or it might have understood you perfectly until the hand had to move. What observation would let you tell the difference?',
       '托盘里有两只橘子。请机器人拿左边那一只，它偏偏拿了右边的。只看失败录像，至少能讲出两种故事。它可能一开始就没弄懂“左边”，也可能完全听懂了，直到要动手才出错。看到什么，你才有办法区分这两种情况？'],
      ['In the December 2 preprint <a href="https://arxiv.org/abs/2612.03325">Beyond Text Coordinates</a>, the model that reads the instruction produces spatial signals. These include points, heatmaps of useful object regions and waypoints for a trace. A separate action expert receives those signals along with other inputs such as dense visual features. It has no direct access to the words of the request.',
       '12 月 2 日的预印本 <a href="https://arxiv.org/abs/2612.03325">Beyond Text Coordinates</a> 让读指令的模型输出空间信号，包括点、标出物体功能区域的热图和表示轨迹的路点。独立的动作模块能读到这些信号，还有稠密视觉特征等其他输入，但它不能直接读取请求的原话。'],
      lab(t('Keep the sentence, move the point', '句子不变，只改坐标'),`
        <p id="ask-text"></p>
        <svg class="field-scene" viewBox="0 0 440 224" aria-hidden="true">
        <rect x="19" y="18" width="402" height="188" rx="26" fill="#edf4fc" stroke="#b0c7e3"/>
        ${[120,320].map(x=>`<g transform="translate(${x} 86)"><circle r="43" fill="#e87d20"/><circle cx="-8" cy="-9" r="30" fill="#ffab3a"/><ellipse cx="13" cy="-42" rx="18" ry="7" fill="#106c5b" transform="rotate(-15)"/></g>`).join('')}
        <path id="arm-line" d="" fill="none" stroke="#134cb9" stroke-width="5" stroke-dasharray="6 4"/>
        <rect x="194" y="177" width="52" height="21" rx="9" fill="#304a67"/>
        <g id="goal-dot"><circle r="14" stroke="white" stroke-width="6" fill="#104aba"/><path d="M-19 0H19M0 -19V19" stroke="#162237" stroke-width="2"/></g>
        </svg>
        ${range('target-x',t('Point · x','横坐标'),0,100,25,'%')}
        <div class="choices"><button id="set-left">${t('Left point','标在左边')}</button><button id="set-right">${t('Right point','标在右边')}</button><button id="change-text">${t('Change words only','只改指令')}</button></div>`,
        t('This diagram obeys a one-dimensional rule. The path ends exactly at the blue point. A hit requires it to land inside a fruit. No trained robot policy runs here.', '示意图只用一维规则。轨迹的终点就是蓝点，落在果实内才算命中。这里没有运行训练好的机器人策略。')),
      ['Change only the words while the dot stays on the left. Our little gripper ignores the edit. Now leave the words alone and slide the dot across the tray. You can make the intended target correct, incorrect, or empty without changing the picture of either fruit. The intervention is possible because we decided exactly what the downstream rule can see.',
       '把点留在左边，只改指令，小夹爪不会理会这个改动。再让文字保持不变，把点横着拖过托盘。不用改变任何一只橘子的图像，你就能让目标变成正确、错误，或者落在空处。这种干预之所以说得清楚，是因为我们事先规定了下游规则能看到什么。']],
    ['loss', ['Two ways to remove a signal', '拿走信号的两种办法'],
      bars(t('Lost success points when spatial tokens vanish at test time','测试时移除空间 token 损失的成功率百分点'),[
        ['WidowX','25.0'],['LIBERO','32.2'],['Google Robot','44.1']
      ],t('Drops relative to each intact policy, <a href="https://arxiv.org/html/2612.03325v1#S4.T3">Figure 4 and Table 3 discussion</a>. Bar scale runs from zero to fifty percentage points.', '相对于各自完整策略的下降量，见<a href="https://arxiv.org/html/2612.03325v1#S4.T3">图 4 和表 3 附近的讨论</a>。横轴从零到五十个百分点。'),50,t(' pp',' 点')),
      ['Taking a channel away at test time measures the dependence of a trained system. Training without it gives the expert a chance to find another strategy. On WidowX, where each scene carries a single instruction, the retraining penalty is just 2.4 points. On a matched LIBERO-Goal[@2306.03310] comparison with shared scenes, success goes from 80.8% to 9.0%. That subset has a different reference score from the main suite table.',
       '测试时抽掉通道，量的是现有系统对它的依赖。从头就不提供这个通道，动作模块还有机会另找办法。WidowX 的每个场景只有一条指令，重训只损失 2.4 个百分点。换到共享场景的 LIBERO-Goal[@2306.03310] 配对对照，成功率从 80.8% 掉到 9.0%。这组子集对照的基准分和主表中的套件分数不同。']],
    ['insight', ['A dot is a hypothesis', '一个点就是一个假设'],
      ['For another failure case, put the dot exactly between the oranges. Now the words are clear but the endpoint is impossible. A system that quietly snaps to the nearest fruit could look competent in a video while concealing a grounding error. That is why the uncorrected point matters in a diagnostic log.',
       '还可以把点正好放在两只橘子中间。指令没有歧义，终点却落空。若系统悄悄吸附到最近的橘子上，录像看起来可能很漂亮，定位错误却被掩盖了。所以排查日志要保留修正前的点。'],
      ['We are more interested in a deliberately wrong point than a beautiful correct overlay. The reported removals show that the channel matters. They leave open whether changing just one plausible point would redirect a real action. A heatmap and a trace could still be carrying the original request. A clean intervention should control those other signals too.',
       '比起一张标得漂亮的正确示意图，我们更想看一个被故意放错、又足够合理的点。论文里的移除实验说明通道有用。只改一个点能否让真实动作转向，仍有待验证。热图和轨迹可能还在传递原指令。要把干预做干净，其他信号也得控制住。']],
    ['takeaway', ['Swap the signal, keep the scene', '固定画面，交换空间信号'],
      ['Create two valid requests for the exact same observation. Save both spatial outputs, swap them in a simulator, then measure the first change in the predicted motion as well as the final grasp. That separates a change of plan from a failure to carry it out.',
       '给完全相同的观测写两条都能执行的请求。存下各自的空间输出，在仿真里对调，再同时测量预测动作第一次改变的位置和最终抓取结果。这样就能区分改了主意和没能执行。']]
  ])
}
