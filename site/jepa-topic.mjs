export function guide({t, root, home, icon}) {
  const papers = [
    {
      name: 'I-JEPA', year: 2023, image: 'kingfisher', style: 'blocks',
      question: t('What belongs in this gap?', '缺口里应该有什么？'),
      text: t('The model sees some image patches and predicts features for regions it cannot see. During training, an encoder that sees the full image supplies the target. Large missing regions make fine texture a less reliable clue.', '模型根据可见图块，预测看不见的区域的特征。训练时，读取完整图像的编码器提供目标。遮挡区越大，局部纹理越难成为可靠线索。'),
      test: t('Can a rule that just matches the cut edges pass the same test?', '只对齐接缝的规则也能通过测试吗？'),
      url: 'https://arxiv.org/abs/2301.08243'
    },
    {
      name: 'V-JEPA', year: 2024, image: 'tram', style: 'strips',
      question: t('What happened while you weren’t looking?', '没看到的那段时间里发生了什么？'),
      text: t('V-JEPA predicts features for hidden regions across space and time. A missing block can lie between visible frames. Recovering it may use clues from both sides of the gap.', 'V-JEPA 预测视频中被遮挡的时空区域的特征。缺失片段可以位于可见帧之间，前后的画面都有可能提供线索。'),
      test: t('If you remove every frame after the gap, how much harder does prediction get?', '如果把缺口之后的帧全部拿掉，任务会难多少？'),
      url: 'https://ai.meta.com/blog/v-jepa-yann-lecun-ai-model-video-joint-embedding-predictive-architecture/'
    },
    {
      name: 'V-JEPA 2-AC', year: 2025, image: 'gripper', style: 'action-image',
      question: t('Where will this action take me?', '这个动作会把我带到哪里？'),
      text: t('After action-free pretraining, the authors used under 62 hours of DROID robot video with recorded actions to train an action-conditioned predictor. A planner can compare predicted outcomes with a goal image in feature space.', '经过无动作条件的预训练后，作者用不到 62 小时、带动作记录的 DROID 机器人视频训练动作条件预测器。规划器可以在特征空间里比较动作的预测结果和目标图像。'),
      test: t('Do the predicted distances order the actions the same way real outcomes do?', '预测距离给动作排出的顺序，和实际执行结果一致吗？'),
      url: 'https://arxiv.org/abs/2506.09985'
    },
    {
      name: 'VL-JEPA', year: 2025, image: 'sail', style: 'language-image',
      question: t('Can a model predict a meaning before choosing words?', '模型可以先预测含义，再组织文字吗？'),
      text: t('VL-JEPA predicts a continuous representation of the target text from visual input and a query. A separate decoder can turn that prediction into words when needed.', 'VL-JEPA 根据视觉输入和问题，预测目标文本的连续表征。需要输出文字时，再调用单独的解码器。'),
      test: t('Can the representation keep “left of” and “right of” distinct when everything else in the sentence matches?', '一个句子只把“左侧”换成“右侧”，表征能否保留这个差别？'),
      url: 'https://arxiv.org/abs/2512.10942'
    },
    {
      name: 'V-JEPA 2.1', year: 2026, image: 'peg', style: 'density',
      question: t('Which millimeter matters?', '哪一毫米最重要？'),
      text: t('V-JEPA 2.1 adds a learning signal on both visible and hidden tokens and supervises intermediate layers. Its authors evaluate the resulting local features on tasks including depth estimation and robot grasping.', 'V-JEPA 2.1 让可见与被遮挡的图块都参与训练目标，并对中间层提供监督。作者用深度估计和机器人抓取等任务评估局部特征。'),
      test: t('Would a small shift at a contact point survive pooling over the whole frame?', '如果把整幅图的特征取平均，接触点的微小位移还能保留下来吗？'),
      url: 'https://arxiv.org/abs/2603.14482'
    }
  ]
  const reading = [
    ['2025.11', 'LeJEPA', '2511.08544', t('Why doesn’t the representation collapse?', '怎样避免表征坍缩？'),
      t('If all inputs map to one vector, prediction is easy but useless. LeJEPA pairs a predictive loss with SIGReg, a regularizer that encourages an isotropic Gaussian distribution. It offers a different training recipe from I-JEPA’s moving-average teacher.', '如果所有输入都映射到同一个向量，预测就毫无难度，也失去了用途。LeJEPA 在预测损失之外使用 SIGReg，鼓励表征服从各向同性高斯分布。它提供了一条区别于 I-JEPA 移动平均教师的训练路线。')],
    ['2026.10', 'RoboJEPA', '2610.10515', t('Can rollout error predict planning success?', '多步预测误差能预示规划成败吗？'),
      t('RoboJEPA studies scaling on data from 12 robot embodiments. Within that study, errors accumulated over predicted trajectories track planning performance closely as compute changes.', 'RoboJEPA 用来自 12 种机器人形态的数据研究规模效应。在这组实验里，随着计算量变化，多步预测的轨迹误差与规划表现密切相关。')],
    ['2026.10', t('One-step prediction','单步预测'), '2610.19375', t('Does a more accurate next step always help?', '下一步更准，就总能规划得更好吗？'),
      t('A separate three-environment study finds cases where single-step error keeps improving after planning performance levels off. We would read this alongside RoboJEPA. The prediction horizon, metric, and range of checkpoints all change between the two experiments.', '另一项覆盖三个环境的研究发现，规划表现进入平台期以后，单步误差仍可能继续下降。建议与 RoboJEPA 对读。两项研究的预测时域、误差指标和模型检查点范围都有区别。')],
    ['2026.11', t('Counterfactuals','反事实推理'), '2611.24778', t('How do we keep luck fixed?', '怎样固定运气这个变量？'),
      t('The authors study an alternative action under the same disturbance. Their local approximation relies on assumptions about how the disturbance and control interact. Our boat below makes the disturbance explicit so you can change one thing at a time.', '作者研究相同扰动下另一种动作的后果。其局部近似依赖控制与扰动如何相互作用的假设。下面的驾驶实验直接给出水流，让你可以每次只改一个变量。')],
    ['2026.12', 'Deletion Tuning', '2612.20225', t('Can removing weights help adaptation?', '删减权重也能适应新场景吗？'),
      t('This preprint tests binary masks over selected RoboJEPA weights in a transfer setting. The next question we’d ask is whether the same mask helps when camera angle, lighting and contact geometry shift together.', '这篇预印本在迁移任务上测试了对部分 RoboJEPA 权重施加二值掩码的做法。我们想继续问，当相机角度、光照和接触几何一起改变时，同一张掩码还能否奏效？')]
  ]
  return {
    title: t('JEPA, from images to actions', 'JEPA 专题，从图像到行动'),
    description: t('Explore JEPA through five research directions, a masked-image puzzle, and a boat you can steer through a cross-current.', '从五条研究路线、一个遮挡拼图和一次横流驾驶实验，理解 JEPA 如何从视觉预测走向行动。'),
    script: 'current', cover: 'jepa-topic',
    content: `<article>
    <header class="guide-head shell">
      <div>
        <a class="back" href="${home}#topics">${icon('arrow','back-arrow')} ${t('Topics','专题')}</a>
        <h1>JEPA</h1>
        <p class="lead">${t('Can a model reason about the future without drawing every frame?', '不必画出未来的每一帧，模型能否推理接下来会发生什么？')}</p>
        <div class="actions">
          <a class="pill" href="#current">${t('Steer the boat','试着掌舵')} ${icon('arrow','down')}</a>
          <a class="plain-link" href="${home}blog/jepa/#play">${t('Play the puzzle','挑战拼图')} ${icon('arrow')}</a>
        </div>
      </div>
      <img src="${root}assets/sail.webp" alt="${t('Red sailboat leaving a curved wake','海面上留下弧形尾迹的红帆船')}">
    </header>
    <div class="shell guide">
      <section id="directions">
        <h2>${t('What gets predicted?', '预测的对象是什么？')}</h2>
        <p>${t('A Joint-Embedding Predictive Architecture compares predictions with targets in a learned feature space. Choose a paper to see what it hides, what it predicts, and the question we’d ask next.', '联合嵌入预测架构在学习到的特征空间里比较预测与目标。选一篇论文，看看它隐藏了什么、预测了什么，以及我们接下来想问的问题。')}</p>
        <div class="choices" role="group" aria-label="${t('Choose a study','选择研究')}" hidden>
          ${papers.map((p, i) => `<button data-variant="${i}" aria-pressed="${i === 0}">${p.name}</button>`).join('')}
        </div>
        <div class="variants">
          ${papers.map(p => `<section class="variant">
            <div class="diagram ${p.style}"><img loading="lazy" src="${root}assets/${p.image}.webp" alt=""></div>
            <div>
              <small>${p.year} &nbsp; ${p.name}</small>
              <h3>${p.question}</h3>
              <p>${p.text}</p>
              <p class="take"><b>VI-Lab</b> &nbsp;${p.test}</p>
              <a class="plain-link" href="${p.url}">${t('Original source','阅读原文')} ${icon('diagonal')}</a>
            </div>
          </section>`).join('')}
        </div>
      </section>
      <section class="papers" id="reading">
        <h2>${t('Questions worth following','值得追踪的问题')}</h2>
        <p>${t('Can a smaller prediction error tell us which robot will plan better? Two October preprints make a useful pair. Pay attention to how many steps each measures.', '预测误差更小，就代表机器人规划得更好吗？两篇十月预印本值得放在一起读。留意它们各自向前预测了多少步。')}</p>
        ${reading.map(([month, name, id, q, body]) => `<details>
          <summary><span>${month} &nbsp; ${name}</span><strong>${q}</strong> ${icon('plus')}</summary>
          <p>${body}</p><a class="plain-link" href="https://arxiv.org/abs/${id}">arXiv ${id} ${icon('diagonal')}</a>
        </details>`).join('')}
      </section>

      <section id="current">
        <h2>${t('Could you have made the gate?', '当时换个航向，能过门吗？')}</h2>
        <p>${t('The red boat aimed straight ahead. A current of 0.35 m/s swept it to the right. You steer the blue boat. Aim between the two buoys, then run both crossings. What happens if you change the current as well?', '红船朝正前方行驶，被每秒 0.35 米的横流推向右边。你来掌舵蓝船，设法穿过两个浮标之间的门，再回放两艘船的路线。如果连水流也一起改变，结论会怎样？')}</p>
        <figure class="crossing">
          <div class="sea">
            <svg viewBox="0 0 640 392" role="img" aria-label="${t('Paths of two boats heading towards a gate six meters away. The dotted red route is the observed crossing.', '两艘船驶向六米外的门。红色虚线是原来的航迹。')}">
              <defs>
                <linearGradient id="water" x1="0" y1="0" x2=".9" y2="1">
                  <stop stop-color="#0c7883"/><stop offset="1" stop-color="#003446"/>
                </linearGradient>
                <pattern id="ripples" width="81" height="59" patternUnits="userSpaceOnUse">
                  <path d="M8 21q5-3 12-1t9 0m-8 23q7-3 11 0m23-13q6-2 16 0M38 6h6m20 45q3-2 10-1" stroke="#b1f7f2" stroke-opacity=".19" stroke-width="1.4" fill="none"/>
                </pattern>
                <g id="boat">
                  <path d="M0-24Q14-8 9 17Q0 20-9 17Q-14-8 0-24" fill="white" stroke="#0d243b" stroke-width="1.7"/>
                  <path d="m0-17 7 24-12-2Z" fill="currentColor"/>
                  <path d="M-6 9 0-2l6 14Z" fill="currentColor"/>
                </g>
              </defs>
              <rect width="640" height="392" fill="url(#water)"/>
              <rect width="640" height="392" fill="url(#ripples)"/>
              <g fill="none" stroke="#d7ffff" stroke-dasharray="4 8" opacity=".45">
                <path d="M0 62H640M320 62V336M0 199H640M0 336H640"/>
              </g>
              <path d="M297.17 62h45.66" stroke="#fff9bd" stroke-width="4"/>
              <g fill="#ffdb5e" stroke="white" stroke-width="2"><circle cx="297.17" cy="62" r="6"/><circle cx="342.83" cy="62" r="6"/></g>
              <g fill="white" font-size="17" font-weight="650" text-anchor="middle"><text x="320" y="25">${t('Gate','目标门')} 1 m</text><text x="320" y="380">${t('Start','起点')}</text></g>
              <g id="current-arrows" fill="none" stroke="#a4ecf2" stroke-width="2.4" opacity=".84" stroke-linecap="round" stroke-linejoin="round">
                <path d="M80 174h46l-9-9m9 9-9 9M132 195h29l-7-7m7 7-7 7M512 260h40l-9-9m9 9-9 9"/>
              </g>
              <path d="M320 336 415.9 62" stroke="#ff9a83" stroke-width="3.5" stroke-dasharray="6 6"/>
              <path id="course" d="M320 336V62" stroke="#91e7ff" stroke-width="3.5" fill="none"/>
              <use id="observed" href="#boat" color="#ea420b" transform="translate(415.9 62)"/>
              <use id="alternative" href="#boat" color="#165bfa" transform="translate(320 62)"/>
            </svg>
          </div>
          <div class="helm">
            <h3>${t('Choose a heading','调整航向')}</h3>
            <label for="heading">${t('Steering angle','航向角')} <output id="degrees" for="heading">−10°</output></label>
            <input type="range" min="-30" max="30" id="heading" value="-10" step="1">
            <div class="ends"><span>${t('Left','左')} 30°</span><span>0°</span><span>${t('Right','右')} 30°</span></div>
            <div class="choices" role="group" aria-label="${t('Current for the blue boat','蓝船所处的水流')}">
              <button data-flow="0.35" aria-pressed="true">${t('Same current','相同水流')}</button>
              <button data-flow="-0.25" aria-pressed="false">${t('Change current','改变水流')}</button>
            </div>
            <p id="flow"></p>
            <p id="arrival" aria-live="polite"></p>
            <button id="sail" class="pill">${icon('play')} ${t('Replay both','回放两条航迹')}</button>
          </div>
          <figcaption>${t('Teaching simulation inspired by the boat example in','教学模拟，灵感来自')} <a href="https://arxiv.org/abs/2611.24778">Counterfactual World Models</a>${t('. The paths come from constant-velocity equations. No model is running here.',' 中的渡船例子。航迹由匀速运动方程计算，未调用模型。')}</figcaption>
        </figure>
        <details class="aside-note">
          <summary>${t('How to hit the center','如何穿过正中央')} ${icon('plus')}</summary>
          <p>${t('The gate is 6 m away. At a through-water speed of 1 m/s, a heading θ gives forward speed cos θ and sideways speed sin θ. Add the current u to the sideways speed. The center offset in meters is 6 × (sin θ + u) / cos θ. A left turn of about 20° cancels the original current. The boat counts as a point, so an offset up to 0.5 m passes.', '门在前方 6 米。船相对水的速度为每秒 1 米，航向角为 θ 时，前进速度为 cos θ，横向速度为 sin θ。横向再叠加水流速度 u，到达时偏离中心的米数为 6 × (sin θ + u) / cos θ。向左约 20° 可以抵消原来的水流。这里把船看作一个点，偏离不超过 0.5 米就能通过。')}</p>
        </details>
        <aside class="viewpoint"><h3>${t('Our take','VI-Lab 的看法')}</h3>
          <p>${t('If you change the current along with the steering angle, the blue boat can win for a reason unrelated to its steering. To judge the original decision, replay the same disturbance. To choose a policy for tomorrow, test many currents. Both questions matter, and they need different experiments.', '如果换航向时连水流也换掉，蓝船可能仅仅因为水流更有利而过门。要评价当时那次决策，就固定扰动再试一次。要选明天的驾驶策略，就在多种水流里测试。这两个问题都值得回答，实验也要分开做。')}</p>
        </aside>
      </section>
    </div>
    <aside class="more shell"><a href="${home}blog/jepa/">
      <img src="${root}assets/kingfisher.webp" alt="" loading="lazy">
      <span><small>${t('Interactive essay','互动文章')}</small>${t('What does JEPA see behind a mask?', '遮住画面之后，JEPA 看见了什么？')}</span>
      ${icon('arrow')}
    </a></aside>
  </article>`
  }
}
