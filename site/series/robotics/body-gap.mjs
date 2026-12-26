import {field, lab, story, bars} from './_field.mjs'

export const meta = t => field(t, 'body-gap', ['Robot benchmarks', '机器人评测'],
  ['Would you trust a robot with a 75 on dishes?', '叠碗得 75 分，你敢让它收餐桌吗？'],
  ['Grade a few wobbly stacks. CurrentDojo shows why a high progress score on tabletop arms can hide a weak finish on a different body.', '给几摞摇摇欲坠的碗打分。跟着 CurrentDojo 看看，桌面机械臂上的高进度分，换了身体还能说明什么。'],
  ['Grade the stacks', '给碗打分'])

export function render(ctx, post, next) {
  const {t} = ctx
  const labels = [t('Scattered','散开'),t('Two overlap','两只相叠'),t('Two nested','两只套好'),t('Three overlap','三只相叠'),t('Stable stack','三只稳稳套好')]
  return story(ctx, post, next, [
    ['dishes', ['Four chances to clear a table', '四次收桌的机会'],
      ['Suppose you run a café. Your robot is supposed to nest three bowls so the dish cart can carry them downstairs. In one run two bowls sit perfectly together while the third stays behind. In another, all three rims overlap but the tower leans. Which attempt should earn more credit? Now answer as the person pushing the cart.',
       '假设你经营一家咖啡馆。机器人要把三只碗套成一摞，方便餐车送到楼下。第一次，两只碗套得严丝合缝，第三只留在桌上。第二次，三只碗的边缘都叠在一起，整摞却歪歪扭扭。哪一次更值得加分？再站在推餐车的人那边想一遍。'],
      ['The bowl rubric in <a href="https://arxiv.org/html/2612.19531v1#A1.T6">CurrentDojo</a> gives the second scene 75 points and the first 50. A stable stack earns 100. That distinction is useful while teaching a robot. If you are counting trips saved, you might give both scenes a zero.',
       '<a href="https://arxiv.org/html/2612.19531v1#A1.T6">CurrentDojo 的叠碗评分表</a>给第二幕 75 分，给第一幕 50 分。三只碗稳稳套好才能拿 100 分。教机器人时，这个区别有用。可要是按省掉几趟人工来算，你可能会给两幕都打零分。'],
      lab(t('Can you keep 75 points and finish more orders?', '平均分保持 75，能多交几单？'),
      `<p>${t('Tap a picture to advance one grade. Try replacing four near-finishes with three perfect stacks and one empty result.', '点按图案让这一局升一档。试试把四次差一点成功变成三次满分和一次零分。')}</p>
      <div id="dish-grid">${Array.from({length:4},(_,i)=>`<button data-trial="${i+1}"><svg viewBox="0 0 180 120" aria-hidden="true"></svg><span></span></button>`).join('')}</div>
      <div id="dish-grades" hidden>${labels.map(label=>`<span>${label}</span>`).join('')}</div>
      <div class="choices"><button id="dish-reset">${t('Four near-finishes','四次差一点')}</button><button id="dish-split">${t('Same mean, other shift','同样均分，另一班次')}</button></div>`,
      t('Our four fictional orders use the paper’s scoring ladder. We assign zero to three separate bowls. A complete order requires all three to nest stably.', '四单均为构造示例，采用论文中的评分分档。三只分散时这里记零分，三只稳定套好才算交单。'))],
    ['body', ['Give the model a different body', '换一具身体'],
      ['Now take the real evaluation seriously on its own terms. In their December 12 preprint, the researchers used four physical platforms across 18 tasks. Eight models appear in the study, but only three span all four platforms. On the fixed arms Gemini 4 Neon led on mean progress, scoring 64.4 against 56.5 for GPT-6.2 Astra. On the humanoid the gap opens dramatically in the other direction.',
       '回看 12 月 12 日发布的真机评测。研究覆盖四种实体平台和 18 项任务。总共八款模型，只有三款跑遍了全部平台。固定底座双臂上，Gemini 4 Neon 的平均进度 64.4 分，超过 GPT-6.2 Astra 的 56.5 分。换到人形平台，差距向相反方向大幅拉开。'],
      bars(t('How far did the robot get?', '机器人走到了哪一步？'),[
        [t('Fixed arms · Neon','固定双臂 · Neon'),64.4],[t('Fixed arms · Astra','固定双臂 · Astra'),56.5,true],
        [t('Humanoid · Neon','人形 · Neon'),36.3],[t('Humanoid · Astra','人形 · Astra'),87.3,true],
        [t('Hands · Neon','灵巧手 · Neon'),'45.0'],[t('Hands · Astra','灵巧手 · Astra'),78.3,true]
      ],t('Mean progress out of 100 on three platforms, <a href="https://arxiv.org/abs/2612.19531">CurrentDojo</a>, Figure 4 and discussion. Each platform comes with its own tasks.', '三种平台的平均进度，满分 100。见 <a href="https://arxiv.org/abs/2612.19531">CurrentDojo</a> 图 4 及相关讨论。不同平台各有一套任务。'),100,'')],
    ['insight', ['The last handoff is missing', '谁来接最后一棒'],
      ['We think the missing variable in a public score is the next worker. A researcher can reuse a good partial grasp to debug the alignment step. A cart cannot reuse an unstable stack. Across all 18 tasks, Astra’s 70.5 progress points coexist with a 45.6% full success rate. Both numbers can describe the very same system.',
       '我们觉得公开分数里少了一位角色，接手下一步的人。研究员能拿一次漂亮的半成品抓取去调对齐，餐车却没法利用一摞站不稳的碗。把 18 项任务等权汇总，Astra 的平均进度有 70.5 分，完全成功率为 45.6%。两者描述的是同一个系统。'],
      ['Time changes the choice again. On the fixed arms, Neon averaged 3.1 times as much active robot time per attempt as Astra. Suppose you have a single machine and a queue of trays. A policy can earn more points on each tray while leaving more of the queue untouched at closing time. To work that out you would need the actual durations and completions together, including the cost of resetting failed attempts.',
       '再把时间加进来，选择还可能变化。在固定双臂上，Neon 每次尝试占用机器人的活动时间平均是 Astra 的 3.1 倍。设想店里只有一台机器，托盘正排着队。某个策略每盘得分更高，关店时却可能留下更多没开始收的盘子。要算清这笔账，需要把每次耗时和完成情况配在一起，连失败后复位的时间也得记。'],
      ['A ranking reversal does not isolate the effect of adding legs or fingers. The job, available observations and actions change too. We would use the reversal to choose where to look for a bottleneck. A matched task across two bodies would be a much better follow-up.',
       '排名反转也不能独立证明加上腿或手指会怎样。任务、能看见的信息和可执行的动作都跟着变了。我们会用这次反转来选排查瓶颈的位置，再找两具身体都能做的同一件事复测。']],
    ['takeaway', ['Let the next worker set the bar', '让下一位接手者定标准'],
      ['Keep partial credit for training. For a handoff, publish the fraction of trials the next worker can accept without fixing anything, split by platform. Ask that worker to define “ready” before the first trial.',
       '训练时保留部分分。交接时，按平台分别报出下一位接手者完全不用返工的比例。开测之前，先请那个人写清楚怎样才算能接手。']]
  ])
}
