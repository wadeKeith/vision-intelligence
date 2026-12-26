import {field, lab, story, bars, range} from './_field.mjs'

export const meta = t => field(t, 'camera-contact', ['Contact sensing', '接触感知'],
  ['What a camera misses when a robot pushes', '机器人用力按下去时，相机会漏掉什么？'],
  ['Two identical frames can hide very different commands. Press a virtual sponge and find the training signal that ExTra pulls out of a robot log.', '两张一样的画面背后，指令可能相差很远。按一按虚拟海绵，找出 ExTra 从机器人日志里提取的信号。'],
  ['Press the sponge', '按压海绵'])

export function render(ctx, post, next) {
  const {t} = ctx
  return story(ctx, post, next, [
    ['sponge', ['The frame that barely moves', '几乎静止的一帧'],
      ['A robot reaches a button and pauses. There is almost no visible motion between the last two frames. Did the demonstrator stop, or keep pushing? If the training pipeline labels each image with the next observed position, those two possibilities can turn into nearly identical lessons.',
       '机械臂伸到按钮前，停住了。最后两帧几乎没有可见的位移。示范者到底是停手了，还是仍在用力按？假如训练流程用下一时刻观测到的位置给图像打标签，两种意图可能变成几乎一样的教学样本。'],
      ['A compliant controller has a clue. It may ask for a position inside a surface while the arm settles somewhere short of it. Subtract the position reached from the position requested. The missing distance can carry information about the contact. Try to make the visible end of the pusher land at 55 with two different commands.',
       '柔顺控制器提供了一条线索。它可以把目标位置设到表面之内，机械臂却在到达之前就停住。用指令位置减去实际到达的位置，这段差距就可能包含接触的信息。试试用两条不同的指令，让推杆都停在 55。'],
      lab(t('Find two ways to reach 55','用两种方法到达 55'),`
        <svg class="field-scene" viewBox="0 0 460 192" aria-hidden="true">
          <defs><pattern id="pores" width="12" height="14" patternUnits="userSpaceOnUse"><circle cx="5" cy="7" r="2" fill="#ab4118" opacity=".45"/></pattern></defs>
          <path d="M420 27V159" stroke="#354964" stroke-width="8"/>
          <g id="sponge-scene"></g>
          <path d="M26 159H416M221 155V165M240.5 155V165" stroke="#516274" stroke-width="1.5"/>
          <g font-size="16" fill="#364b60"><text x="20" y="182">0</text><text x="214" text-anchor="end" y="182">50</text><text x="245" y="182">55</text><text x="420" text-anchor="end" y="182">100</text></g>
        </svg>
        ${range('push',t('Command','指令位置'),0,100,60)}
        ${range('wall',t('Relative stiffness','相对刚度'),1,9,1,'×')}
        <div class="choices"><button id="soft">${t('Soft sponge','软海绵')}</button><button id="hard">${t('Firm sponge','硬海绵')}</button></div>`,
        t('Our static spring model, in arbitrary units. Contact starts at 50. Beyond it, travel equals extra command divided by one plus relative stiffness. The dashed line is the command. This is not a torque measurement.', '自制静态弹簧模型，单位为任意刻度。50 处开始接触，之后的位移等于额外指令量除以「1 加相对刚度」。虚线是指令位置，图中没有实测力矩。')),
      ['On the soft setting, a request for 60 leaves ten units of travel beyond first contact. Half of that goes into the sponge. On the firm setting, the request moves out to 75 and only one fifth of the extra travel goes into the sponge. Both calculations predict the same five units of visible compression. With the image alone, choosing between these two requests would be guesswork.',
       '软海绵的预设指令是 60，首次接触以后还要求前进十格，其中一半压进海绵。硬海绵的预设指令提高到 75，多出来的位移只有五分之一压进海绵。两笔账算出的可见压缩量都是五格。仅凭图像在这两个指令之间选择，就只能猜了。'],
      ['The two presets hide an offset of either 5 or 20 behind the same position. If the motion and contact labels get collapsed into one number, a model has to decide which part of the lesson describes the route and which describes what happened at the end.',
       '两个预设都到达同一位置，背后的偏移却分别是 5 和 20。如果把运动和接触的标签压成一个数，模型还得自己猜哪一段信息描述路径，哪一段描述路径尽头发生了什么。']],
    ['residual', ['Where the extra signal comes from', '额外信号从哪里来'],
      ['In the December 15 <a href="https://arxiv.org/abs/2612.24864">ExTra preprint</a>, the main model learns reached positions. A second, smaller model estimates a correction using external joint torque inferred from joint motion and motor effort. Read the paper’s title, <em>Camera is All You Need</em>, with that in mind. The system avoids a dedicated force sensor while still reading the robot’s own body.',
       '12 月 15 日发布的 <a href="https://arxiv.org/abs/2612.24864">ExTra 预印本</a>让主模型学习实际到达的位置，再由小模型利用外部关节力矩预测修正量。外部力矩来自关节运动和电机出力的估计。因此，读论文标题 <em>Camera is All You Need</em> 时要记住这个前提。系统省下了专用力传感器，仍然在读取机器人的身体信号。'],
      bars(t('Three single-arm tasks, same base family','同一个基座模型家族，三项单臂任务'),[
        [t('Reached positions alone','只学实到位置'),'6.7',true],
        [t('Command + correction','指令标签加修正'),'45.0',true],
        [t('Reached + correction','实到标签加修正'),'83.3']
      ], t('π₀.₅[@2504.16054] on plug, USB and button, 20 trials each. <a href="https://arxiv.org/html/2612.24864v1#S4.T3">Table 3</a>. The headline 40% to 85% in Table 1 includes a fourth task, unplugging.', 'π₀.₅[@2504.16054] 在插头、USB 与按键上各测 20 次，见<a href="https://arxiv.org/html/2612.24864v1#S4.T3">表 3</a>。表 1 中从 40% 升到 85% 的结果还包括第四项拔插头任务。'))],
    ['insight', ['A better label can look worse alone', '更好的分工，单看却更差'],
      ['The 6.7% result is the interesting one to us. Judging the motion model alone would favor discarding a division of labor that works very well after the correction is restored. Conversely, adding the correction to a command-trained base gives it a less clean job. Some of the desired contact behavior may already be encoded in the base prediction.',
       '我们最在意的是 6.7%。如果只考运动模型，很可能提前淘汰一个合起来表现优异的分工方案。反过来，直接给学指令的模型叠加修正，修正器要做的事也没那么清楚，因为原始预测里可能已经含有一部分接触意图。']],
    ['takeaway', ['Save both positions', '保留两条位置记录'],
      ['Keep the command, reached pose and timestamps as separate fields in a demonstration log. Inspect a few aligned stops before changing the model. Lag and friction can also create an offset, so check a free-space segment of the same motion as a control.',
       '录示范时，指令、实到位姿和时间戳分开存。先把几次停顿对齐来看，再决定怎么改模型。延迟和摩擦也会制造偏移，所以要找同一段运动里还没碰到物体的部分做对照。']]
  ])
}
