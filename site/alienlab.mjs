import {article} from './layout.mjs'

export const meta = t => ({
  path:'blog/alienlab/', group:'vision', date:'2026-12-27', authors:'VI-Lab',
  kind:t('AI for science', 'AI 科学发现'),
  title:t('Three laws fit the pendulum. What would you test next?', '三条定律都能解释这只摆，下一步测什么？'),
  description:t('A longer string and a heavier bob made the clock run slow. AlienLab asks AI scientists to earn their explanations. Try to rule out two of your own in a single swing.', '摆线变长、摆球变重，钟慢了下来。AlienLab 要求 AI 科学家拿出支持解释的证据。试试只做一次实验，就排除两条候选定律。'),
  terms:'AlienLab scientific discovery science agent visual reasoning physics pendulum AI scientist counterfactual hypothesis 物理 科学智能体 单摆 反事实 多模态 推理',
  idea:t('Look for the experiment that separates the closest competing predictions, even after measurement error.', '先找出预测最接近的一对解释，再设计一个即使有误差也能分辨它们的实验。'),
  image:'alienlab', cover:'alienlab',
  alt:t('A blue glass pendulum and a larger brass bob hang in front of a pale desert sky.', '浅色的沙漠天空前悬着一颗蓝色玻璃摆球和一颗较大的黄铜摆球。'),
  demo:{id:'pendulum',label:t('Run the pendulum lab','动手测摆钟')},
  script:'alienlab', style:'alienlab'
})

// AlienLab v1, Table 2. These are separate aggregates, not counts in a funnel.
export const observations = [
  ['GPT-6.3-Astra',97.5,90.1,80.2],
  ['GPT-6.2-Astra',97.6,88.1,76.4],
  ['Gemini 4 Neon',92.4,84.9,74.1],
  ['Fable 5.2',97.5,83.9,69.8],
  ['DeepSeek-V4.1-Flash-1214',71.0,33.7,14.7]
]

export function render(ctx, post, next) {
  const {t} = ctx
  const sections = {
    swing:t('The first clue','第一条线索'), precision:t('A noisy clock','计时有误差'), evidence:t('What earns credit?','怎样才算发现'),
    insight:t('The control room','什么都没变呢'), takeaway:t('Ask for a rival','先写下另一种解释')
  }
  const control=(key,label)=>`<label class="dial">${label}<span id="${key}-value">2×</span>
      <input id="${key}" type="range" min="1" max="3" step="0.5" value="2"></label>`
  const scale=t('Scale relative to the blue reference','相对于蓝色参照摆的倍数')
  const names=[t('Prediction accuracy','预测准确率'),t('Grounded laws','有证据支持的定律'),t('Complete discoveries','完整发现')]
  const body=`
    <section id="swing">
      <h2>${t('The bob that arrived late','迟到的摆球')}</h2>
      <p>${t('At 0.47 seconds, a steel ball should be passing through the bottom of its swing. In a picture from <a href="https://arxiv.org/pdf/2612.37602v1#page=17">Figure 8 of AlienLab</a>, it is still 14 cm to the right. The researchers have quietly changed the timing. Would you blame the string, the clock or your reading of the photograph?', '第 0.47 秒，一颗钢球本该经过摆动的最低点。可在 <a href="https://arxiv.org/pdf/2612.37602v1#page=17">AlienLab 论文图 8</a>里，它仍在中心线右侧 14 厘米处。研究者悄悄改动了摆动的时序。你会先怀疑摆线、计时器，还是自己看图时读错了位置？')}</p>
      <p>${t('In their December 22 preprint, Feng and colleagues give agents 116 virtual laboratories, each in three versions. The agent can change settings, operate instruments and inspect images. The evaluator knows which laws were altered. The agent must find out. Our smaller lab below has its own invented rules and exact readings.', 'Feng 等人在 12 月 22 日的预印本里搭了 116 间虚拟实验室，每间有三个版本。智能体可以调参数、操作仪器、看图读数。评测者知道哪些规律被改过，智能体要自己找出来。下面是我们另做的一间小实验室，使用自设的规律和无噪声读数。')}</p>
      <figure class="experiment pendulum" id="pendulum">
        <div class="experiment-heading"><h3>${t('One swing to break the tie','一摆定胜负')}</h3><button class="action" id="new-law">${t('New world','换个世界')}</button></div>
        <p>${t('The reference takes 2 s per cycle. Doubling both length and mass makes it 4 s. Change the brass pendulum, measure its period and choose the rule the evidence supports.', '参照摆来回一次用 2 秒。摆长和质量同时翻倍后用 4 秒。调整黄铜摆，测一次周期，再选出证据支持的规律。')}</p>
        <div class="instrument">
          <div class="instrument-label"><span>${t('Reference','参照摆')} · 2.00 s</span><span id="period">${t('Test','待测摆')} · 4.00 s</span></div>
          <svg viewBox="0 0 500 212" aria-hidden="true" class="swing-frame">
            <defs>
              <radialGradient id="brass" cx=".28" cy=".2" r=".78"><stop stop-color="#ffefbd"/><stop offset=".42" stop-color="#ecac40"/><stop offset="1" stop-color="#a35b0a"/></radialGradient>
              <radialGradient id="glass" cx=".28" cy=".2" r=".8"><stop stop-color="#addbff"/><stop offset=".45" stop-color="#307bec"/><stop offset="1" stop-color="#102f93"/></radialGradient>
            </defs>
            ${[125,375].map((x,j)=>`<g transform="translate(${x} 25)">
              <path d="M-83 0H83" stroke="#1d3858" stroke-width="6" stroke-linecap="round"/>
              <path d="M0 6V171" stroke="#9cb0bf" stroke-width="1.5" stroke-dasharray="4 5"/>
              ${[50,75,100,125,150].map(r=>`<path d="M${-r*.5} ${r*.866}A${r} ${r} 0 0 0 ${r*.5} ${r*.866}" fill="none" stroke="#c5d5de" stroke-width="1.5"/>`).join('')}
              <g id="${j?'brass-arm':'blue-arm'}" transform="rotate(-18)">
                <line y2="${j?100:50}" stroke="#29496a" stroke-width="2.8"/>
                <circle cy="${j?100:50}" r="${j?18.9:15}" fill="url(#${j?'brass':'glass'})"/>
              </g>
              <circle r="6.5" fill="#1c324c" stroke="#fff" stroke-width="2"/>
            </g>`).join('')}
          </svg>
        </div>
        <div class="dials" role="group" aria-label="${scale}">
          ${control('string-length',t('Length L','摆长 L'))}${control('bob-mass',t('Mass M','质量 M'))}
        </div>
        <div class="lab-actions"><button class="action" id="measure">${t('Measure period','测量周期')}</button><span class="measurement-count"></span></div>
        <div class="trial-log" aria-label="${t('Readings','实验读数')}" role="group">
          <div>${t('Length','摆长')}<b>1×</b><b>2×</b><b data-last="length">–</b></div>
          <div>${t('Mass','质量')}<b>1×</b><b>2×</b><b data-last="mass">–</b></div>
          <div>${t('Period','周期')}<b>2.00 s</b><b>4.00 s</b><b data-last="time">–</b></div>
        </div>
        <p class="rule-prompt">${t('Pick a law. Each card predicts a period at your settings.', '选一条定律。卡片显示它在当前设置下预测的周期。')}</p>
        <div class="law-options" role="group" aria-label="${t('Candidate laws','候选定律')}">
          ${['2L','2M','2√(LM)'].map((law,i)=>`<button data-law="${i}" aria-pressed="false"><b>${law}</b><span>4.00 s</span></button>`).join('')}
        </div>
        <p id="lab-message" role="status">${t('All three laws predict both observations. Can you get three different predictions?', '三条定律都能解释前两次观测。能让它们给出三个不同预测吗？')}</p>
        <figcaption>${t('VI-Lab thought experiment. L and M are multiples of the reference length and mass. The formulas give seconds. The last column keeps your most recent trial. This puzzle uses different laws from the paper. The animation shows idealized sinusoidal motion.', 'VI-Lab 思想实验。L 和 M 分别是相对参照摆的摆长与质量倍数，公式结果以秒计。末列保留你最近一次实验。这里的定律由我们另行设计，动画用理想正弦运动示意。')}</figcaption>
      </figure>
      <p>${t('Try length 3 and mass 1. The three predictions now land at 6, 2 and about 3.46 seconds. Compare that with length 3 and mass 3, where every rule says 6. Turning both knobs to their maximum teaches you nothing about which rule is right.', '试试把摆长调到 3 倍，质量保持 1 倍。三条定律给出 6 秒、2 秒和约 3.46 秒。换成摆长和质量都调到 3 倍，所有定律又都预测 6 秒。两个参数都推到最大，反而没让我们更接近答案。')}</p>
    </section>
    <section id="precision">
      <h2>${t('What if the timer is imprecise?', '计时有误差，还分得出来吗？')}</h2>
      <p>${t('A real stopwatch complicates the game. Suppose each measurement can be off by up to half a second in either direction. Two predictions only 0.8 seconds apart can now produce the same reading. We need the closest pair to be more than a full second apart to guarantee a decision in one trial.', '换一块有误差的秒表，游戏就难了。假设每次读数都可能快半秒或慢半秒。两个相差 0.8 秒的预测，就可能给出一样的读数。想保证一次测量能分出胜负，最接近的那两个预测也得相差超过 1 秒。')}</p>
      <figure class="experiment separation" id="separation">
        <h3>${t('Find a decisive measurement', '挑一个有区分力的设置')}</h3>
        <label class="dial">${t('Possible error','计时误差')}<span id="tolerance-value">±0.50 s</span>
          <input type="range" id="tolerance" min="0" max="0.8" value="0.5" step="0.05">
        </label>
        <div class="gap-result" role="status"><b id="useful">6 / 25</b> ${t('settings guarantee separation','种设置保证分得开')}</div>
        <p class="small">${t('Columns · length L. Rows · mass M. Tap any pair to try it on the pendulum.', '横向是摆长 L，纵向是质量 M。点任意格子，带回上面的摆钟试一试。')}</p>
        <div id="gap-grid">
          <b>M / L</b>${[1,1.5,2,2.5,3].map(n=>`<b>${n}×</b>`).join('')}
          ${[1,1.5,2,2.5,3].map(m=>`<b>${m}×</b>${[1,1.5,2,2.5,3].map(l=>`<button data-l="${l}" data-m="${m}">–</button>`).join('')}`).join('')}
        </div>
        <div class="gap-key"><span>✓ ${t('Distinct','可区分')}</span><span>– ${t('Can overlap','可能重叠')}</span></div>
        <figcaption>${t('Our calculation across all 25 settings. A check requires the smallest of the three pairwise time gaps to exceed twice the error bound. Equality allows a tie. This slider changes the test design only. The pendulum above still reports exact periods.', 'VI-Lab 对全部 25 种设置的枚举。三个预测两两相减，最小的绝对差严格大于两倍误差上限才打勾。等于时仍可能相遇。这里的滑块只评估实验设计，上方摆钟仍给出精确周期。')}</figcaption>
      </figure>
      <p>${t('With a perfect clock, 20 of 25 settings work. At ±0.5 seconds, six survive. At ±0.75 seconds, none can guarantee an answer. At that point we would time several cycles together and divide by the count, provided the error comes from starting and stopping the clock and does not accumulate each cycle.', '理想计时下，25 种设置有 20 种可行。到 ±0.5 秒，只剩 6 种。到 ±0.75 秒，没有一种能保证给出答案。这时候我们会连续测几个周期再取平均，前提是误差来自按下开始和停止的时刻，不会逐个周期累积。')}</p>
    </section>
    <section id="evidence">
      <h2>${t('A prediction can survive a bad explanation','解释错了，预测也可能对')}</h2>
      <p>${t('AlienLab grades several different things. Code checks predictions on hidden cases and checks whether the relevant variables matter. A second model, Qwen4-35B-A3B, judges whether the explanation is supported by images the agent actually inspected. That judgment can itself be wrong. A complete attempt must ground every changed law and make no false claim. The authors provide their <a href="https://github.com/AlienLab-Bench/AlienLab">evaluation code</a> and describe the criteria in Section 4.1[@2612.37602].', 'AlienLab 分开评估几件事。程序检查隐藏条件下的预测，也检查关键变量是否真的影响结果。另一个模型 Qwen4-35B-A3B 根据智能体实际看过的图像，判断解释有没有证据。这层判断本身也可能出错。只有每一条被改动的规律都得到支持，而且没有错误声称，才算一次完整发现。作者公开了<a href="https://github.com/AlienLab-Bench/AlienLab">评测代码</a>，具体标准见论文第 4.1 节[@2612.37602]。')}</p>
      <figure class="experiment alien-scores" id="alien-scores">
        <h3>${t('Which score would you put on the first page?', '你会把哪个指标放在第一页？')}</h3>
        <div class="choices" role="group" aria-label="${t('Metric','评测指标')}">
          ${names.map((name,i)=>`<button data-metric="${i+1}" aria-pressed="${i===0}">${name}</button>`).join('')}
        </div>
        <div class="alien-bars">
          ${observations.map(([model,...scores])=>`<div class="alien-row" data-scores="${scores.join(',')}">
            <div><span>${model}</span><b>${scores[0]}%</b></div>
            <div class="score-track" aria-hidden="true"><i style="width:${scores[0]}%"></i></div>
          </div>`).join('')}
        </div>
        <p id="score-meaning" role="status">${t('Prediction accuracy gives partial credit for correct hidden predictions. A fitted formula may pass even if its proposed cause is wrong.', '预测准确率给答对的隐藏测试计分。即使原因说错，一条拟合的公式也可能拿分。')}</p>
        <figcaption>${t('Five of 20 models, in fixed order. The same 348 instances and one attempt per model per instance. Values from <a href="https://arxiv.org/pdf/2612.37602v1#page=8">Table 2</a>. The first two measures average fractions within instances. Complete counts whole instances, so these bars are not stages of a funnel.', '从 20 个模型中选取 5 个，行序固定。每个模型在相同的 348 个实例上各尝试一次，数值来自<a href="https://arxiv.org/pdf/2612.37602v1#page=8">表 2</a>。前两项先算各实例内的比例再平均，最后一项按整个实例计分。三种读数不能当成同一批样本逐级流失。')}</figcaption>
      </figure>
      <p>${t('GPT-6.2-Astra leads these rows on prediction at 97.6%. GPT-6.3-Astra is a tenth of a point behind, yet it finishes more complete investigations, 80.2% versus 76.4%. This is a descriptive comparison from one run per case. It cannot isolate what changed between the models.', 'GPT-6.2-Astra 的预测准确率是 97.6%，在这几行中最高。GPT-6.3-Astra 低 0.1 个百分点，完整发现率却更高，是 80.2% 对 76.4%。每个实例只跑了一次。这组数字描述了观察到的差异，无法单独解释模型之间改动了什么。')}</p>
    </section>
    <section id="insight">
      <h2>${t('Would you publish a world where nothing changed?', '如果世界没变，你敢交一张白卷吗？')}</h2>
      <p>${t('Our puzzle gives away a powerful hint. One of three rules must be right. The paper includes a tougher control. The team restores ordinary laws and lets the agent report no discovery. In those trials, Qwen4-35B-A3B claimed a change in 51.4% of attempts. For GPT-6.2-Sol it was 3.2% (<a href="https://arxiv.org/pdf/2612.37602v1#page=10">Figure 6a</a>).', '我们的小题其实白送了一条很强的线索，三个选项里必定有一个正确。论文还有一组更难的对照。研究者恢复普通规律，允许智能体报告没有发现变化。Qwen4-35B-A3B 在 51.4% 的尝试中仍声称有变化，GPT-6.2-Sol 对应为 3.2%（<a href="https://arxiv.org/pdf/2612.37602v1#page=10">图 6a</a>）。')}</p>
      <p>${t('We would judge an AI lab partner partly by the experiments it chooses to skip. A third measurement on the same diagonal looks diligent. It can make an incorrect theory feel safer without making it easier to reject. We would also include an ordinary lab among the strange ones, without saying which it is.', '我们会看一位 AI 实验搭档愿意放弃哪些实验。沿着同一条对角线再测一次，显得很勤奋。它可能让人更安心地相信一条错误理论，却没让这条理论更容易被推翻。我们还会把一间普通实验室混在异世界里，事先不告诉它是哪间。')}</p>
    </section>
    <section id="takeaway" class="viewpoint">
      <h2>${t('Ask for two predictions before the next run','开测前，先写两个预测')}</h2>
      <p>${t('Write down a rival explanation and a setting where the two readings would differ by more than your instrument’s resolution. Record both predictions before running it. If you can’t find such a setting, report what is still ambiguous.', '先写下一个竞争解释，找一个能让两种预测之差超过仪器分辨率的设置。动手前把两个预测都记下。要是找不到这样的设置，就把尚未排除的歧义写进结论。')}</p>
    </section>`
  return article(ctx, post, sections, body, next)
}
