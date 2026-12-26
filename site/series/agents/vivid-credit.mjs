import {article} from '../../layout.mjs'
import {result, range, select, bars} from './_plots.mjs'

export const meta = t => ({
  path: 'blog/vivid-credit/',
  title: t('The wrong turn inside a successful run', '一次成功任务里走错的那一步'),
  description: t('A successful run can contain a terrible move. Turn up a judge’s confidence and watch what happens to that mistake during training.', '一次成功的尝试里也可能藏着糟糕的动作。调高判分器对错误的确信程度，看看这一步在训练中会得到什么信号。'),
  kind: t('Agent learning', '智能体学习'), group: 'agents',
  authors: 'VI-Lab', date: '2026-12-27',
  image: 'vivid-credit', cover: 'vivid-credit', alt: '',
  script: 'series/agents/vivid-credit', style: 'series/agents/figures',
  demo: {id: 'credit', label: t('Assign credit', '比较每步得分')}
})

export function render(ctx, post, next) {
  const {t} = ctx
  const sections = {
    recovery: t('A repaired error', '修好的错误'),
    insight: t('Failed examples', '失败案例'),
    takeaway: t('A replay test', '配对回放')
  }
  const body = `
    <section id="recovery">
      <h2>${t('The wrong room was booked first', '它先订错了会议室')}</h2>
      <p>${t('An assistant reserves a room on the wrong floor. The booking system accepts the request. The assistant notices the floor number in the confirmation, cancels and reserves the right room. The user sees a successful reservation. The training system gets a harder question. Which actions should become more likely next time?', '助手把会议室订到了错误的楼层，预订系统却正常接受了请求。助手在确认单上发现楼层不对，取消订单，又订到了正确的房间。用户看到一次成功的预订。训练系统却要判断，下次该让哪些动作更容易出现？')}</p>
      <p>${t('A common group-based training rule compares each attempt with other attempts on the same task. A better-than-average attempt receives positive advantage, a signal that can encourage the actions it took. When every turn inherits that signal, the mistaken reservation and the repair both get credit.', '一种常用的分组训练方法把同一个任务上的多次尝试放在一起比较。高于组内平均水平的尝试得到正优势，这个信号可以鼓励它采取过的动作。如果每一步都继承这一信号，订错楼层和纠正楼层就会一起得到鼓励。')}</p>
      <p>${t('<a href="https://arxiv.org/html/2612.38171v2">VIVID</a>, posted December 23, 2026 and revised the next day, lets an offline judge inspect the finished history. It labels each turn and assigns a signed assessment. Here is the surprising part. The training weight uses the absolute magnitude of that assessment. The trajectory still determines which way the signal points.', '<a href="https://arxiv.org/html/2612.38171v2">VIVID</a> 在 2026 年 12 月 23 日首次公开，次日修订。它让离线判分器回看已经结束的轨迹，给每一步标注类别和带符号的评价。有意思的是，训练权重只用这个评价的绝对值，信号朝哪个方向仍由整条轨迹决定。')}</p>
      <figure class="experiment ag" id="credit">
        <h3>${t('Follow the sign','跟踪正负号')}</h3>
        ${select('advantage',t('Relative outcome','相对其他尝试的表现'),[[1,t('Above average · +1','高于平均 · +1')],[-1,t('Below average · −1','低于平均 · −1')],[0,t('Average · 0','平均水平 · 0')]])}
        ${range('severity',t('Magnitude of the error assessment','错误评价的绝对值'),0,1,.4,.05)}
        ${range('fork',t('Action diversity at the error','出错步骤的动作差异'),0,1,.5,.5)}
        <div class="ag-signs">
          ${[t('Shared advantage','原始优势'),t('Wrong room','订错房间'),t('Correction','纠正预订')].map(label=>`<div><span>${label}</span><b></b><div><i></i></div></div>`).join('')}
        </div>
        <div class="ag-ends"><span>−1.8</span><span>0</span><span>+1.8</span></div>
        ${result}
        <figcaption>${t('Equations 6–7 with illustrative inputs. The correction has assessment +0.8 and diversity 0.5. Bars show shaped advantages before the policy update. Actual parameter changes also depend on token probabilities and clipping.', '按论文公式 6 和 7 计算，输入为示例。纠正步骤的评价固定为 +0.8，差异为 0.5。柱子表示策略更新前的优势信号。实际参数变化还取决于词元概率和裁剪。')} [@2612.38171]</figcaption>
      </figure>
      <p>${t('To reproduce a bar, multiply the shared advantage by the label weight, the absolute assessment and a factor of 1 + 0.2 times the diversity score. The label weight is 1.5 for a critical error and 1.3 for recovery. With four attempts, two equally common choices yield a normalized action entropy of 0.5.', '复算一根柱子，需要将共享优势乘以类别权重、评价绝对值以及系数（1 + 0.2 × 动作差异分数）。关键错误的类别权重是 1.5，补救动作是 1.3。若四次尝试在同一步选了两种动作、各出现两次，归一化动作熵就是 0.5。')}</p>
      <p>${t('Now choose a positive outcome and raise the error magnitude to one. The error can receive a larger positive signal than its repair. Calling this a penalty for every bad move would get the sign wrong. A judge looking back also sees information that the agent lacked at the moment of choice.', '现在选高于平均水平，把错误评价的绝对值调到一。错误步骤得到的正向信号甚至可能超过补救动作。把它解释为每走错一步就受罚，会把正负号弄反。回头看轨迹的判分器还拥有智能体决策当时没有的信息。')}</p>
    </section>
    <section id="insight">
      <h2>${t('A failed run can teach a useful move', '失败轨迹里也有好动作')}</h2>
      <p>${t('The same training system retrieves earlier turns while collecting new experience. It can draw from successful and failed attempts. A useful lookup may come from a failed run, and a bad booking from a successful one. In the paper’s evaluation, both the memory lookup and the judge are removed.', '在收集新经验时，这套系统还会检索过去的步骤。样本既可以来自成功轨迹，也可以来自失败轨迹。有效的一次查询可能来自失败任务，订错房间却可能来自成功任务。论文评测时同时移除了记忆检索和判分器。')}</p>
      <figure class="ag">
        <h3>${t('How many of eight examples came from successful runs?', '八个案例里有几个来自成功轨迹？')}</h3>
        ${bars([[t('0 successes','0 个'),64.7],[t('2 successes','2 个'),68],[t('4 successes','4 个'),72,'sea'],[t('6 successes','6 个'),71],[t('8 successes','8 个'),66.7]])}
        <figcaption>${t('VIVID Table 2. Qwen3-4B, mean pass@1 over AppWorld[@2407.18901], ALFWorld[@2010.03768] and Sokoban. The quotas refer to the outcome of the source trajectory, not the quality of the retrieved step.', '据 VIVID 表 2。Qwen3-4B 在 AppWorld[@2407.18901]、ALFWorld[@2010.03768] 和 Sokoban 上的单次通过率等权平均。配额按样本所在轨迹的最终结果划分，不能直接当成每一步的质量。')} [@2612.38171]</figcaption>
      </figure>
      <p>${t('Replacing half the successful examples with examples from unsuccessful attempts raises the reported mean by 5.3 points. The gap between four and six successful examples is just one point, around the seed variation the paper reports across configurations. There is more reason to try a mixed pool than to insist on an exact split.', '把一半来自成功轨迹的案例换成未成功轨迹中的案例，报告均值上升 5.3 个百分点。保留四个和六个成功案例之间只差一个百分点，与论文跨配置报告的种子波动量级接近。相比坚守精确比例，更有理由先试一下混合样本池。')}</p>
    </section>
    <section id="takeaway" class="viewpoint">
      <h2>${t('Check the moment before recovery', '看它还会不会先走错')}</h2>
      <p>${t('For a scheduling assistant, we would replay matched requests and measure both the first booking and the final state. Count unnecessary cancellations separately. When an error is reversible, a higher final success rate can come from better repairs even if the original mistake is just as common.', '对日程助手，我们会用相同的请求配对回放，分别评估首次预订和最终结果，另外统计不必要的取消操作。只要错误可以挽回，最后的成功率上升就可能完全来自更好的补救，最初那一步依然会频繁出错。')}</p>
    </section>`
  return article(ctx, post, sections, body, next)
}
