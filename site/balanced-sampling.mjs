import {article, base, paper} from './layout.mjs'

export const meta = t => ({
  path: 'blog/balanced-sampling/',
  title: t('What happens after a robot misses?', '机器人失手之后，还能再试一次吗？'),
  description: t('A robot has six seconds to fit a peg into a hole. Should it move fast or yield on contact? Try both wrists and see how a single miss can change the answer.', '机器人有六秒钟把方销插进孔里。该追求速度，还是碰到孔边时让一让？试试两种手腕，看看一次失误如何改变选择。'),
  kind: t('Lab research', '创刊研究'),
  group: 'robotics',
  authors: 'Cheng Yin, Peng Zheng',
  date: '2026-12-26',
  image: 'peg',
  cover: 'balanced-sampling',
  demo: {id:'trace', label:t('Replay the insertion','回放插孔实验')},
  alt: t('Illustration of an orange square peg above a machined hole', '橙色方销悬在金属方孔上方的概念插图'),
  pdf: 'papers/balanced-sampling.pdf',
  citation: {title:paper, authors:['Yin, Cheng', 'Zheng, Peng']},
  script: 'sampling'
})

export function render(ctx, post, next) {
  const {t, root, icon} = ctx
  const pdf = root + post.pdf
  const sections = {
    contact: t('Two wrists', '两种手腕'),
    retry: t('The cost of a miss', '失手的代价'),
    reserve: t('Five simulations', '五次模拟怎么用'),
    results: t('What changed?', '实验发现'),
    paper: t('Paper & citation', '论文与引用')
  }
  const body = `
    <section id="contact">
      <h2>${t('Would you bet on the faster wrist?', '你会押注更快的手腕吗？')}</h2>
      <p>${t('Imagine you have to choose one controller before the robot starts. You can’t switch halfway through. The fast wrist takes 96 milliseconds per attempt. A compliant wrist yields when the peg brushes the rim, but takes twice as long.', '任务开始前，你得为机器人选定一种控制器，途中不能更换。快速腕每次用 96 毫秒。柔顺腕碰到孔边时会让步，有机会沿着倒角滑进去，但每次耗时翻倍。')}</p>
      <p>${t('We study this choice in our preprint', '这个问题来自我们的预印本')} <a lang="en" href="${pdf}">${paper}</a>${t('.', '。')}</p>
      <figure class="pair">
        <div>
          <img loading="lazy" src="${root}assets/experiment/peg-stuck.webp" alt="${t('Fast wrist jammed at the rim', '快速腕的方销卡在孔口')}">
          <strong>${t('Fast','快速腕')}</strong> 0.37 mm
        </div>
        <div>
          <img loading="lazy" src="${root}assets/experiment/peg-seated.webp" alt="${t('Compliant wrist with the peg seated','柔顺腕已将方销插入孔中')}">
          <strong>${t('Compliant','柔顺腕')}</strong> 9.17 mm
        </div>
        <figcaption>${t('Two MuJoCo simulations start from exactly the same pose. The black stripe sits 7 mm from the tip. Both runs use a friction coefficient of 0.65.', '两次 MuJoCo 仿真的起始位姿完全相同，摩擦系数均为 0.65。方销上的黑线距尖端 7 毫米。')} <a href="${pdf}#page=1">${t('Figure 1a','图 1a')}</a></figcaption>
      </figure>
      <p>${t('The compliant wrist wins this round. Try lowering the friction for the fast wrist. The starting pose is identical, but this time the peg slides past the edge.', '这一局柔顺腕赢了。试着调低快速腕的摩擦系数。初始位姿完全相同，这回方销却能顺利滑过孔边。')}</p>
      <figure class="experiment" id="trace">
        <h3>${t('Replay the insertion','回放插入过程')}</h3>
        <div class="choices" role="group" aria-label="${t('Fast wrist friction','快速腕的摩擦系数')}">
          <button data-curve="stuck" aria-pressed="true">${t('Fast','快速腕')} μ = 0.65</button>
          <button data-curve="free" aria-pressed="false">${t('Fast','快速腕')} μ = 0.20</button>
        </div>
        <div class="readout">
          <span>${t('Fast','快速腕')} <b class="fast" id="fast-depth">0.37 mm</b></span>
          <span>${t('Compliant','柔顺腕')} <b class="compliant" id="soft-depth">9.17 mm</b></span>
        </div>
        <svg viewBox="0 0 540 188" class="chart" role="img" aria-label="${t('Insertion depth in millimeters across 192 milliseconds. The fast controller stops at 96 ms.', '192 毫秒内的插入深度，单位为毫米。快速腕在 96 毫秒时停止。')}">
          <path d="M36 24H522M36 124H522M36 174H522" stroke="#ccd7e2" fill="none"/>
          <path d="M36 54H522" stroke="#71859b" stroke-dasharray="4 4"/>
          <g fill="#485d77" font-size="14">
            <text x="9" y="29">10</text><text x="16" y="59">7</text>
            <text x="16" y="129">0</text><text x="4" y="178">−5</text>
            <text x="45" y="46">${t('Threshold','成功阈值')} 7 mm</text>
          </g>
          <g fill="none" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
            <polyline id="soft-line" class="compliant" stroke="currentColor"/>
            <polyline id="fast-line" class="fast" stroke="currentColor"/>
          </g>
          <path id="cursor" d="M0 10V174" stroke="#7b879a" stroke-dasharray="3 4"/>
          <circle id="soft-dot" r="5" class="compliant" fill="currentColor"/>
          <circle id="fast-dot" r="5" class="fast" fill="currentColor"/>
        </svg>
        <div class="scrub">
          <button class="action" id="replay">${icon('play')} ${t('Replay','回放')}</button>
          <input id="elapsed" type="range" min="1" max="192" value="192" aria-label="${t('Elapsed milliseconds','已过毫秒数')}">
          <output for="elapsed">192 ms</output>
        </div>
        <figcaption>${t('Drag through the recorded depths at 1 ms intervals. The fast wrist stops at 96 ms. The compliant wrist always uses μ = 0.65. A successful insertion stays at least 7 mm deep for the final 8 ms.', '拖动滑块，每隔 1 毫秒查看一次深度。快速腕的轨迹在 96 毫秒结束。柔顺腕始终采用 μ = 0.65。最后 8 毫秒内深度要持续达到 7 毫米才算成功。')} <a href="${pdf}#page=6">${t('Figure 2c','图 2c')}</a></figcaption>
      </figure>
      <p>${t('Now zoom out to the whole job. On one stationary fixture, the compliant wrist succeeds on 2.71% of attempts and the fast one on 2.41%. In 6.144 seconds, ignoring handling time, the fast wrist gets 64 tries to the compliant wrist’s 32. With independent retries, the faster wrist wins by the deadline, 79.1% to 58.5%.', '再看整项任务。在一个固定夹具上，柔顺腕每次成功的概率为 2.71%，快速腕为 2.41%。忽略重新抓取的耗时，6.144 秒足够快速腕试 64 次，柔顺腕只能试 32 次。每次独立重试，最终反而是快速腕赢了，限时成功率为 79.1%，柔顺腕为 58.5%。')}</p>
    </section>
    <section id="retry">
      <h2>${t('What if the next hole moves?', '如果下一个孔会移动呢？')}</h2>
      <p>${t('A sliding feeder moves the next hole according to where the wrist stops. Push it too far and there is no reachable hole left. Time on the clock no longer guarantees another attempt.', '送料台根据手腕停下时的偏移量移动下一个孔。推得太远，孔就超出了可达范围。即使时间还有富余，机器人也失去了下一次机会。')}</p>
      <p>${t('Consider two attempts. Each has two equally likely starting poses, one hit and one miss. Only one of the misses exhausts the feeder’s travel. Swap the order of the misses and see which controller you would choose against a rival that finishes 60% of the time.', '把问题缩小到两次尝试。每次都有两种等可能的初始位姿，一种能插入，另一种会失败。两次失败中，只有一次会耗尽行程。交换它们的顺序，再和最终成功率为 60% 的对手比一比。')}</p>
      <figure class="experiment" id="swap">
        <div class="experiment-heading">
          <h3>${t('Two chances, one hard stop','两次机会，一次越界')}</h3>
          <button class="action" id="swap-order">${icon('swap')} ${t('Swap misses','交换失败顺序')}</button>
        </div>
        <div class="outcomes">
          <div><small>${t('First miss','第一次失手')}</small><strong id="first-miss">${t('Out of travel','行程耗尽')}</strong></div>
          ${icon('arrow')}
          <div><small>${t('Second miss','第二次失手')}</small><strong id="last-miss">${t('Within reach','仍在范围内')}</strong></div>
        </div>
        <div class="probability">
          <i></i><i id="extra"></i><span></span>
        </div>
        <div class="comparison"><b id="probability">50%</b><span>${t('Rival','对手')} 60%</span></div>
        <p id="verdict" aria-live="polite">${t('50%. The rival wins. A first miss rules out a second try.', '50%。对手更优。第一次失败就耗尽行程，无法重试。')}</p>
        <figcaption>${t('Illustrative example from the introduction. A reachable second try adds ½ × ½ = ¼ to the initial ½. The single-attempt hit rates stay fixed.', '引言中的示例。若第一次失败后还能重试，总成功概率就从 ½ 增加到 ½ + ½ × ½ = ¾。两次的单步命中率始终不变。')}</figcaption>
      </figure>
      <p>${t('In our six-axis simulations we regrouped equal-weight poses within the same localization mode across attempts. Every one of the 442,368 single-attempt estimates stayed the same. Across 36 held-out fixtures, no fixed-fixture choice changed. With random drive reversals, 8,148 of 165,888 choices changed.', '在六轴插孔仿真中，我们把同一定位模式下权重相等的部分位姿跨次重新配对。442,368 个单次成功率估计全部保持不变。在 36 个留出夹具上，固定夹具的选择没有改变。送料台随机换向时，165,888 次选择中有 8,148 次改变。')}</p>
      <p><strong>${t('That 4.91% measures disagreement.', '4.91% 衡量的是选择分歧。')}</strong> ${t('To tell which decisions were better, we scored them separately. Of those 8,148 disagreements, the independent evaluation favored the original grouping in 4,831 cases.', '要判断哪种选择好，还得单独评估。在这 8,148 次分歧中，独立评估有 4,831 次支持原来的分组。')}</p>
    </section>
    <section id="reserve">
      <h2>${t('You have five simulations. Where do you spend them?', '只有五次模拟，应该用在哪里？')}</h2>
      <p>${t('Each dot below is a possible starting pose. Switch wrists to see which insertions succeed. Even at the same horizontal offset, a small tilt can put the peg on the wrong side of the rim.', '图中每个点代表一种可能的起始位姿。切换手腕，看看哪些点能成功插入。即使水平偏移相同，微小的倾角也足以让方销卡在孔边。')}</p>
      <figure class="experiment" id="poses">
        <h3>${t('Where does the peg fit?', '方销从哪里能插进去？')}</h3>
        <div class="choices" role="group" aria-label="${t('Wrist controller','手腕控制器')}">
          <button data-wrist="2" aria-pressed="true">${t('Fast','快速腕')}</button>
          <button data-wrist="3" aria-pressed="false">${t('Compliant','柔顺腕')}</button>
        </div>
        <div class="point-view">
          <canvas width="720" height="720" aria-label="${t('Scatter plot of tip offsets. Blue dots represent successful insertions.', '尖端偏移散点图，蓝点代表插入成功。')}" role="img"></canvas>
          <div aria-live="polite">
            <strong id="rate">8.5%</strong>
            <span><b id="hits">175</b> / 2,048 ${t('seated','次插入成功')}</span>
            <small>${t('Horizontal offsets within a 1.3 mm radius','半径 1.3 毫米内的水平偏移')}</small>
          </div>
        </div>
        <figcaption>${t('The same 2,048 fine-localization poses, μ = 0.65. Blue marks a hit, gray a miss. The wrists seat 175 and 679 pegs respectively. This restricted sample differs from the full distribution used for the deadline example.', '两只手腕使用相同的 2,048 个精定位位姿，μ = 0.65。蓝点表示成功，灰点表示失败。两种手腕分别成功 175 和 679 次。这里只取精定位的一组样本，与前面限时例子的完整分布不同。')} <a href="${pdf}#page=6">${t('Figure 2','图 2')}</a></figcaption>
      </figure>
      <p>${t('If you concentrate every sample near the opening, you learn a lot about hits and very little about where the wrist ends up after a miss. If you scatter samples at random, an accidental lean to one side can make the feeder appear to drift.', '把所有样本都放在孔口附近，能看清哪些情况容易成功，却很难知道失败时手腕会停在哪里。随意撒点又可能恰好偏向一侧，让规划器误以为送料台会持续漂移。')}</p>
      <p>${t('Our method, <strong>Reserve</strong>, accounts for coarse and fine localization separately. With symmetric errors, one pair of opposite poses per mode preserves the mean. Four calls cover both pairs. The fifth can probe the opening if we adjust the weights to keep the mean fixed. Both controllers see the same poses.', '我们提出的 <strong>Reserve</strong> 把粗定位和精定位分开处理。误差对称时，每种模式各取一对方向相反的位姿，四次模拟就能保持两种模式各自的均值。第五次可以用来试探孔口，同时调整权重，维持均值不变。两个控制器看到同一组位姿。')}</p>
      <details class="aside-note">
        <summary>${t('What if the errors are asymmetric?', '误差不对称时怎么办？')} ${icon('plus')}</summary>
        <p>${t('An overall mean of zero does not guarantee that opposite directions balance along each line. Some draws need a third point in one mode. The paper uses the Y operator to locate the tail that needs separate treatment. In the rotary latch example, the minimum average is about 4.079 points, even though some steps still need five.', '即使总体均值是零，也未必能沿每条过原点的直线两两配平。有时一种模式需要第三个点。论文用 Y 算子找出需要单独处理的尾部。转动锁存器算例中，最低平均点数约为 4.079，部分步骤仍然需要五点。')}</p>
        <p>${t('Keeping the weighted mean fixed controls spurious motion. Unbiased finite-horizon values additionally require the right distribution on average and, for our guarantee, independently refreshed sets. The guarantee does not automatically extend to Ordered Reserve.', '每次配平控制虚假位移。要得到论文中的有限时域无偏保证，还需要平均恢复完整分布，并在不同时间步独立刷新采样组。这个保证不能直接套用到 Ordered Reserve。')} <a href="${pdf}#page=3">${t('Theorems 1 and 2','定理 1 和定理 2')}</a></p>
      </details>
    </section>
    <section id="results">
      <h2>${t('Better estimates can still lead to the same choice', '估计更准，选择就会改变吗？')}</h2>
      <p>${t('Suppose you overestimate both wrists by ten percentage points. Their ranking stays intact. In a test on 1,024 new simulated fixtures with random drive reversals, replacing four-step error cancellation with Ordered Reserve improved insertion success by just 0.031 percentage points. Much of the error was shared.', '如果两只手腕的成功率同时高估十个百分点，排名依然不变。在 1,024 个新的模拟夹具上，送料台随机换向时，用 Ordered Reserve 替代四步抵消，插入成功率只提高了 0.031 个百分点。两只手腕的大部分误差在比较时相互抵消了。')}</p>
      <p>${t('On a simulated rotary latch, the decision was which of two mounting angles to use. With equal sample counts at 1,024 pulses, Reserve reduced wrong choices from 7.9% to 1.73% against the Axis sampler. Success for the chosen mounting rose by 0.31 percentage points. Those numbers answer different questions.', '在另一个转动锁存器仿真中，任务是在两个安装角度中二选一。固定为 1,024 次脉冲、采样数量相同时，与 Axis 采样相比，Reserve 把选错角度的比例从 7.9% 降到 1.73%。所选方案的模拟成功率提高了 0.31 个百分点。选错的次数和每次选错的代价是两个不同的问题。')} <a href="${pdf}#page=8">${t('Section 6.1','第 6.1 节')}</a></p>
      <aside class="viewpoint">
        <h3>${t('Our take','VI-Lab 的看法')}</h3>
        <p>${t('Before adding more simulation, try changing the order of the misses you already have. If the decision flips, track the state left behind by each miss. If every failure resets the task, extra samples near the opening may be more valuable. On the stationary fixture, stratified Sobol sampling beat Ordered Reserve.', '增加仿真次数之前，可以先调换已有失败样本的顺序。若选择跟着翻转，就值得记录每次失手留下的状态。若失败后总能完全复位，把更多样本留给孔口可能更划算。在固定夹具上，分层 Sobol 采样确实优于 Ordered Reserve。')}</p>
      </aside>
      <p>${t('All results here come from simulation. The feeder’s hard travel limit falls outside the smoothness assumptions of the paper’s third theorem. We treat the insertion experiment as its own evidence.', '以上结果均来自仿真。送料台的硬限位不满足论文定理 3 的光滑性假设，插孔实验提供的是独立的仿真证据。')}</p>
    </section>
    <section id="paper">
      <h2>${sections.paper}</h2>
      <p><strong lang="en">${paper}</strong><br>Cheng Yin, Peng Zheng<br>Vision Intelligence, 2026</p>
      <div class="actions">
        <a class="pill" href="${pdf}">${t('Preprint','预印本')} PDF ${icon('diagonal')}</a>
        <button class="action" id="copy">${icon('copy')} <span>${t('Copy BibTeX','复制 BibTeX')}</span></button>
      </div>
      <details class="citation">
        <summary>${t('Show citation','查看引用格式')}</summary>
        <pre id="bibtex">@misc{yin2026balanced,
  author = {Yin, Cheng and Zheng, Peng},
  title = {${paper}},
  year = {2026},
  note = {Vision Intelligence preprint},
  url = {${base + post.pdf}}
}</pre>
      </details>
    </section>`
  return article(ctx, post, sections, body, next)
}
