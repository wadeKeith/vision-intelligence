import {field, lab, story, bars} from './_field.mjs'

export const meta = t => field(t, 'dex-gauge', ['Dexterous hands', '灵巧操作'],
  ['The robot lifts the can. Did it cheat?', '罐子拿起来了，机械手却犯规了？'],
  ['DexGauge catches a shortcut before the can even gets heavier. Rescore a grip test with and without the rules for contact.', 'DexGauge 在罐子变重之前就发现了捷径。亲自给机械手打分，看看加上接触规则后谁能过关。'],
  ['Be the referee', '当一回裁判'])

export function render(ctx, post, next) {
  const {t} = ctx
  return story(ctx, post, next, [
    ['can', ['Before the load arrives', '加重之前'],
      ['Imagine two identical videos of a hand picking up a can. Halfway through, a weight drops inside. The first hand senses a slip and tightens its grip. The second has already squeezed so hard that the extra weight makes no difference. Freeze the last frame. Which trick did you see?',
       '想象两段看起来完全一样的录像。一只手拿起金属罐，半途罐里掉进一个砝码。第一只手察觉打滑才握紧，第二只手从一开始就攥得很紧，多一个砝码也没什么区别。把画面定格在最后一帧。你能看出用了哪一招吗？'],
      ['In a local simulation from the December 23 <a href="https://arxiv.org/abs/2612.38303">DexGauge preprint</a>, the evaluators add an early checkpoint. Before the new load arrives, grip must stay within twice the minimum needed to hold the object. The benchmark also checks other constraints, including how far simulated surfaces penetrate each other. A perfect sequence of events can still end in a failed trial.',
       '在 12 月 23 日发布的 <a href="https://arxiv.org/abs/2612.38303">DexGauge 预印本</a>的一项本地仿真实验里，评测者把一道检查放在了前面。额外负载到来之前，握力不能超过维持物体所需最小值的两倍。评测还会查其他约束，包括仿真物体的表面互相穿透了多少。七步全走完，整局照样可能失败。'],
      lab(t('What earns a point?','怎样才算得分？'),`
        <p>${t('Compare the same learned controller with its fingertip signal present or hidden. Each cell stands for one of 20 trials.', '同一个学好的控制器，一次保留指尖触觉，一次遮掉。每格代表 20 次试验中的一次。')}</p>
        <div class="choices" id="judges">
          <button data-rule="0" aria-pressed="true">${t('All seven stages','七步走完')}</button>
          <button data-rule="1" aria-pressed="false">${t('Initial grip within limit','初始握力合规')}</button>
          <button data-rule="2" aria-pressed="false">${t('Official pass','正式通过')}</button>
        </div>
        <div id="can-scores"></div>`,
        t('Counts derived from controllers D and C in <a href="https://arxiv.org/pdf/2612.38303#page=15">Table 6</a>. Cells are sorted afresh for each rule. They cannot identify individual paired trials.', '根据<a href="https://arxiv.org/pdf/2612.38303#page=15">表 6</a> 的 D、C 两个条件重算。每次切换标准都会重新排序，不能按格子追踪同一局。')),
      ['Try to reconstruct the last score from the first two. With touch, thirteen runs reach the final stage and fifteen satisfy the initial grip rule. Even if every failed grip occurred on a run that reached the end, at least eight runs must satisfy both checks. Only six pass officially. That arithmetic alone tells us there is another condition worth inspecting, before we even open the appendix.',
       '试着用前两种分数还原第三种。保留触觉时，十三次走完流程，十五次满足初始握力。即便五次握力违规都落在走完全程的试验里，也至少有八次同时满足这两个条件。正式通过的却只有六次。不用翻附录，光凭这笔算术就能知道，还有别的约束值得检查。'],
      ['The no-touch run looks surprisingly competent on milestones. In the nine matched starts where both conditions reached every stage, looking harder at progress cannot separate them. Inspect the grip before loading and all nine masked trials are already over the limit. The can has barely had a chance to slip.',
       '只数阶段，遮掉触觉那组甚至有点出人意料。两组有九对相同初始条件的试验都走完了七步，细看进度也分不出高下。回看加重前的握力，那九次遮掉触觉的试验已经全部超限。此时罐子几乎还没机会打滑。']],
    ['sensor', ['What did we remove?', '拿走的究竟是什么'],
      bars(t('Passes on 20 heavy-can starts','20 次重罐试验中通过的次数'), [
        [t('Touch intact (D)','保留触觉 D'),6], [t('Same weights, masked (C)','相同权重，遮蔽触觉 C'),0],
        [t('Trained without touch (B)','无触觉训练 B'),4,true]
      ], t('One O6 hand setup. These are three conditions from the local test. The green bar changes the training recipe.', '同一套 O6 手部设置，取自本地实验的三个条件。绿色一行改变了训练方式。') + ' [@2612.38303]',20,' / 20'),
      ['A broken sensor and a design that never included one are different experiments. The latter gets time to learn what its remaining signals mean. Four passes for the controller trained without touch are enough to puncture a tempting claim that this setup is physically impossible without fingertip input.',
       '传感器突然坏掉，和设计之初就没装这个传感器，是两个实验。后者有时间学会如何使用剩下的信号。无触觉训练的控制器做成了四次，足以戳破一个很有诱惑力的推论，那就是在这个设定里没有指尖信号就绝无可能做成。']],
    ['insight', ['A shortcut has a timestamp', '捷径也有时间戳'],
      ['We would spend our next annotation budget on the instant before the perturbation. Comparing only the recovery phase rewards a hand that arranged never to need recovery. The counts are small, and the paper reports substantial uncertainty for the pass-rate difference after correcting for multiple comparisons. The timing of the violation gives us a sharper hypothesis to test.',
       '如果还有一笔标注预算，我们会花在扰动发生前一刻。只比较恢复阶段，就会奖励一只提前让自己无需恢复的手。试验数量有限，论文对多重比较做了校正，通过率差异仍有相当大的不确定性。违规发生的时刻，反倒给了我们一个更容易检验的假设。']],
    ['takeaway', ['Log the moment before the surprise', '把扰动前一刻记下来'],
      ['For any recovery benchmark, define one condition that must hold just before the surprise. Log that value alongside the first missed step and the final outcome. Then repeat with an agent trained under the missing-sensor condition before deciding which hardware is essential.',
       '凡是测恢复能力，先定一条意外发生前必须满足的条件。把那一刻的读数、第一个没完成的步骤和最终结果一起记下来。判断硬件是否必需之前，再补一组从训练起就缺少该传感器的对照。']]
  ])
}
