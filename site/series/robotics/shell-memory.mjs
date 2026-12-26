import {field, lab, story, bars} from './_field.mjs'

export const meta = t => field(t, 'shell-memory', ['Robot memory', '机器人记忆'],
  ['Five swaps and one missing memory', '五次换杯，丢失的一段记忆'],
  ['Track five swaps, then erase one. LongContextVLA makes a useful distinction between keeping a long history and learning how to read it.', '跟住五次换位，再擦掉其中一次。借 LongContextVLA 看看，存下长历史和学会读历史到底差在哪儿。'],
  ['Play the shell game', '玩一局猜杯子'])

export function render(ctx, post, next) {
  const {t} = ctx
  return story(ctx, post, next, [
    ['game', ['Start in the middle', '先看中间'],
      ['The ball starts under cup B. A, B and C are places on the table. When A and B trade places, whatever was under B travels to A. Five swaps later, every cup looks exactly the same as it did before. Resist the urge to stare harder at the last picture. The evidence you need is in the transitions.',
       '小球一开始藏在 B 杯下面。A、B、C 标记的是桌上的位置。A 和 B 的杯子对调时，B 下面的东西也会跟着去 A。五次交换以后，每只杯子看上去都和最开始一模一样。别盯着最后一张图看了，真正的线索在中间那几次变化里。'],
      lab(t('Follow the ball through five swaps','跟着小球走过五次换位'),`
        <p>${t('Read left to right, then lift a cup. Tap a swap to hide or restore it. A hidden step could be any one of the three pairs.', '从左向右读完，再揭开一只杯子。点一次交换记录就能隐藏或恢复它。被遮住的交换可能是三种配对中的任意一种。')}</p>
        <div id="swaps">${[1,2,3,4,5].map(i=>`<button><small>${i}</small><b></b></button>`).join('')}</div>
        <div id="cups">${['A','B','C'].map(name=>`<button aria-label="${t('Lift cup ','揭开杯子 ')}${name}"><svg viewBox="0 0 126 118" aria-hidden="true">
          <ellipse cx="63" cy="102" rx="45" ry="6" fill="#cfdeed"/><circle cx="63" cy="90" r="13" fill="#0f54c8"/>
          <g><path d="M35 44L23 98Q61 108 103 98L91 44Z" fill="#ac4d1b"/><path d="M44 46L35 99H51L55 46Z" fill="#e79152"/><ellipse cx="63" cy="44" rx="28" ry="6" fill="#f8b478" stroke="#aa4e1e" stroke-width="2"/></g>
        </svg>${name}</button>`).join('')}</div>
        <div class="choices"><button id="trace">${t('Show the path','查看轨迹')}</button><button id="shuffle">${t('New shuffle','再来一局')}</button></div>`,
        t('VI-Lab puzzle. A concealed move is unknown to the reader. The underlying shuffle stays fixed when you restore the move. The research task used a red block and real cups.', 'VI-Lab 自制谜题。遮住的动作对读者不可见，恢复时底下的换位顺序保持不变。论文的真实任务使用红色方块和实体杯子。')),
      ['Erase the second swap. Even if you know the ball’s exact position going into that step, one pair leaves it alone and two move it elsewhere. Every later visible exchange is reversible. It can rearrange the three candidate positions, but it cannot make them collapse into one. A lucky guess gets full credit while the evidence remains insufficient.',
       '擦掉第二步。即使你完全确定这一步之前球在哪里，仍有一对杯子交换后会让小球原地不动，另两对会把它分别带去别处。后面看得见的交换全都可逆，只会重排三个候选位置，没法把它们合成一个。碰巧猜中能得满分，可线索依然不够。']],
    ['evidence', ['What the robot was taught', '机器人学到了什么'],
      ['The December 2 <a href="https://arxiv.org/abs/2612.03534">LongContextVLA study</a> gives a robot a dense sequence of observations and trains it to reason over events. The physical tests include both five and six swaps, plus a drawer task that depends on remembered object locations and usage. The most informative comparison for us is between variants that study the same history with different supervision.',
       '12 月 2 日发布的 <a href="https://arxiv.org/abs/2612.03534">LongContextVLA 研究</a>给机器人一段密集的观测，并训练它推断事件。真机评测有五次和六次换杯两种情况，还有一项需要记住物品位置和使用情况的抽屉任务。我们最关心的是看同一份历史、却接受不同监督的几种训练版本。'],
      bars(t('Average physical success across three conditions','三个真机条件下的平均成功率'),[
        ['SimpleMemVLA',44.4,true], [t('LC-VLA · subtask only','LC-VLA · 仅子任务'),51.1],
        [t('Explicit reasoning + subtask','显式推理加子任务'),53.3],[t('Full LC-VLA','完整 LC-VLA'),74.4]
      ],t('Figure 5g. Each condition has 30 physical trials. The first row is a separate baseline, SimpleMemVLA[@2609.05533]. The other three share the LongContextVLA family.', '图 5g。每个条件有 30 次真机试验。首行是独立基线 SimpleMemVLA[@2609.05533]，后三行是 LongContextVLA 的不同版本。') + ' [@2612.03534]')],
    ['insight', ['An archive can still be unreadable', '存得下，也得读得懂'],
      ['Here is a second way to play. Keep just one letter in mind and update it after every exchange. Throw away the previous letter. For this question a single location is a sufficient summary of the entire visible history. Now have a friend ask when the ball first reached the left side. Your summary has lost that answer. Whether a few bytes of memory suffice depends on which question arrives at the end. In a drawer task, the last place you saw an item and the number of times someone used it are two different questions.',
       '还可以换一种玩法。脑子里只记一个字母，每次交换后更新，旧字母立刻丢掉。如果只问最后在哪里，一个位置足以概括全部可见历史。现在请朋友追问一句，球第一次到左边是在什么时候？刚才的摘要已经丢掉了答案。几字节记忆够不够，取决于最后要回答的问题。在抽屉任务里，最后一次看到物品的位置和物品一共被用过几次，就是两道不同的题。'],
      ['The full version gains 23.3 points over subtask-only training. That gap makes the reading strategy worth studying. Extra computation during reasoning may matter too. The separate speed test at a million visual tokens takes 824 milliseconds on one H100. It measures inference at that context size. It never asked a robot to find a ball after a million meaningful swaps.',
       '完整版比仅用子任务监督高 23.3 个百分点，说明怎样读这段记录值得研究，推理时增加的计算量也可能有贡献。另一项单独的测速里，一百万视觉 token 在一张 H100 上耗时 824 毫秒。它量的是给定上下文长度下的推理时间，并没有让机器人在一百万次有意义的换位之后找球。']],
    ['takeaway', ['Give uncertainty a score', '让“不确定”也能得分'],
      ['Run the same recorded episode twice. In one copy remove an uneventful pause, in the other remove a decisive swap of equal duration. Score both the predicted location and the choice to say “I can’t tell.” We would trust a memory test more if it rewarded that distinction.',
       '把同一段录像放两次。一次删掉平静的停顿，一次删掉等长、却决定答案的换位。既评估位置预测，也允许回答“无法判断”。能区分这两种缺失的记忆测试，更值得我们信赖。']]
  ])
}
