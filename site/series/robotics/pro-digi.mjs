import {field, lab, story, bars, range} from './_field.mjs'

export const meta = t => field(t, 'pro-digi', ['Robot agents', '机器人智能体'],
  ['Give the robot more time, or give it a waist?', '给机器人多一点思考时间，还是让它扭扭腰？'],
  ['ProDigi can plan for 57 joints. Put its reasoning settings on a clock, then see what changes when its waist is locked.', 'ProDigi 能给 57 个关节规划动作。先给它的思考设个时限，再试试锁住腰部会发生什么。'],
  ['Set a time budget', '给推理设时限'])

export function render(ctx, post, next) {
  const {t} = ctx
  return story(ctx, post, next, [
    ['reach', ['A banana just out of reach', '差一点就能够到'],
      ['Sit back in your chair and reach for the far corner of the table. Now lean forward. It takes a remarkably small change in posture to turn an impossible reach into an ordinary one. If you briefed an assistant using only a picture of your hand, how many plans would it try before it asked about your chair?',
       '坐在椅子上，背贴椅背，伸手够桌子的远角。现在上身前倾。只改一点姿势，原本够不着的位置就能轻松碰到。如果只给助手看一张手的照片，它会先试多少种方案，才想起问问椅子在哪里？'],
      ['In the December 24 <a href="https://arxiv.org/abs/2612.41434">ProDigi report</a>, an agent prepares perception and motion code before seeing the tasks. It then plans about a second of movement at a time for a two-handed robot and inspects the result. The 120-task simulation comes with two scores worth keeping separate. The default grader accepts 110 tasks. Corrections to the grading bring that to 113.',
       '12 月 24 日的 <a href="https://arxiv.org/abs/2612.41434">ProDigi 报告</a>让智能体在见到任务前编写和测试感知与运动代码，执行时每轮为双手机器人规划约一秒的动作，再观察结果。这套 120 项仿真测试有两个需要分清的数字。默认评分器判定完成 110 项，修正评分后是 113 项。']],
    ['clock', ['Put reasoning on a clock', '给思考计时'],
      lab(t('Which setting fits the wait budget?', '哪个配置符合等待预算？'),
        `<p>${t('Set a ceiling on the median wait per episode. Try making room for a longer plan, then letting the robot lean.', '给每回合等待时间的中位数设上限。试试放宽时限，再让机器人活动腰部。')}</p>
        ${range('wait', t('Budget','预算'),180,660,270,t(' s',' 秒'))}
        <label class="field-check"><input type="checkbox" id="hinge" checked>${t('Movable waist','腰部可动')}</label>
        <div id="digi-chart"></div>`,
        t('Corrected RoboLab-Dex counts. Each line ends at the median agent wait for that configuration. A locked waist was tested at medium effort only. <a href="https://arxiv.org/html/2612.41434v1#S4.T3">Tables 3 and 4</a>.', '修正评分后的 RoboLab-Dex 数据。线的终点是该配置的智能体等待中位数。锁腰只测了中等推理强度。见<a href="https://arxiv.org/html/2612.41434v1#S4.T3">表 3、4</a>。')),
      ['Look closely at the three corrections. In two trials, utensils stuck out over the rims of their containers. In another, the evaluator recorded both cartons in place without marking the job complete. The team checked these tasks across configurations. That is a useful precaution when a change of reasoning effort moves the score by just one task. A single inconsistent judgment could be as large as the advantage under discussion.',
       '再看那三次改判。两次是餐具露出了容器边缘，另一次是评分器记下了两个纸盒都放好，却没有标记任务完成。团队在各配置中都复查了这几题。这一点很有用。提高推理强度只多做成一项时，单次判定标准不一致，就足以抵掉讨论中的全部优势。'],
      ['On Astra 6.3, going from low to medium effort adds 16 solved tasks for 49 more seconds of median waiting. Another 75 seconds buys a net gain of one task at high effort. The medians come from separate runs. We cannot tell which particular orders finished by a deadline, or multiply a median by 120 to get the total bill.',
       'Astra 6.3 从低推理强度到中等，等待中位数多 49 秒，净多解出 16 项。从中等调到高，再多等 75 秒只净多一项。这是各组独立统计的中位数。没法据此推断具体哪一单能准时结束，也不能乘以 120 就当成总开销。'],
      bars(t('Change one part of the setup', '一次改变一项设置'),[
        [t('Medium effort','中等推理强度'),113],[t('No preparation','省去预备阶段'),91,true],[t('Fixed waist','固定腰部'),69,true],
        [t('High effort','高推理强度'),114]
      ],t('Tasks solved out of 120. Each intervention starts from the same reference configuration. The effects cannot be added together.', '120 项任务中完成的数量。每次干预都从同一个参考配置出发，几行的影响不能直接相加。') + ' [@2612.41434]',120,'')],
    ['insight', ['A slower robot may be stuck', '等得更久，可能是卡住了'],
      ['Locking the waist cuts the solved count by 44 and takes median waiting past ten minutes. The median decision count goes from 12.5 to 28. We suspect some long deliberations are the visible trace of a bad physical option set. A model can keep proposing approaches to a corner that its fingers simply cannot reach from here.',
       '固定腰部后少解了 44 项，等待中位数超过十分钟，决策次数中位数从 12.5 增到 28。我们怀疑，某些漫长的思考是因为身体能做的选择太少。模型可以不断建议怎样靠近那个角，可是从这个位置伸出手指，始终差一点。'],
      ['The comparison cannot say which failures were geometric. A controller may also struggle to plan with a changed body. And the physical demonstration covers five tasks, with 12 successes in 15 trials. Treating 94.2% as a real-world service guarantee would quietly swap both the robot conditions and the sample.',
       '这组对照无法点名哪些失败确实来自几何限制，身体变了，控制器也可能更难规划。真机展示只覆盖五项任务，15 次中成功 12 次。拿 94.2% 给真实服务做保证，就悄悄换掉了试验条件和样本。']],
    ['takeaway', ['Check the reach first', '先查够不够得着'],
      ['Before buying more reasoning time, replay a handful of slow failures. For each repeated attempt, mark whether the target ever entered the reachable workspace. Use the next experiment to change posture for one group and reasoning effort for another.',
       '在购买更多推理时间之前，先回放几段耗时很长的失败。每次重复尝试时，标出目标有没有进入可达空间。下一轮实验分成两组，一组改姿态，另一组改推理强度。']]
  ])
}
