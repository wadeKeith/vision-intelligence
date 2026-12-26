import {field, lab, story, bars, range} from './_field.mjs'

export const meta = t => field(t, 'pi-horizon', ['Physical autonomy', '物理自主性'],
  ['What do π1’s seven minutes measure?', 'π1 的七分钟，量的是谁的时间？'],
  ['Change the speed of a human operator without touching the robot. A headline measure of physical autonomy moves anyway.', '机器人一动不动，只改人类操作员的速度，衡量物理自主性的时间指标就会跟着变。'],
  ['Move the threshold', '移动进度门槛'])

export function render(ctx, post, next) {
  const {t} = ctx
  return story(ctx, post, next, [
    ['clock', ['Whose stopwatch is running?', '秒表在给谁计时'],
      ['Imagine a laundry basket with ten towels. Your robot folds five, then gets stuck on a corner. If the towels count equally, that is 50% progress and zero complete baskets. Now suppose an expert, operating the same machine remotely, could fold the entire basket in seven minutes. Which part of that story tells you how long the robot ran by itself?',
       '想象一只洗衣篮里有十条毛巾。机器人叠好五条，在第六条的边角处卡住了。每条等权就是完成了一半，整篮交付数却是零。再假设专家遥控同一台设备，七分钟能叠完这篮衣服。这个故事讲到哪里，告诉了你机器人独自运行了多久？'],
      ['None of it. In its <a href="https://www.pi.website/blog/pi1">December 16 blog post on π1</a>, Physical Intelligence estimates progress as a function of task duration. That duration comes from an expert teleoperator. Following the idea of a human-time horizon in software evaluation[@metr2025], the blog reads off the duration where fitted progress reaches 50%. The resulting estimates are eight seconds for π₀.₅, 39 seconds for π₀.₇ and just under seven minutes for π₁.',
       '哪里都没有。Physical Intelligence 在 <a href="https://www.pi.website/blog/pi1">12 月 16 日的 π1 博客</a>里，用任务时长拟合模型的完成进度。任务时长取自专家遥操作，借用了软件任务评测中以人类用时衡量难度的思路[@metr2025]。博客读出拟合曲线达到 50% 进度时对应的时长。π₀.₅ 约八秒，π₀.₇ 约 39 秒，π₁ 则接近七分钟。'],
      ['One detail matters here. The blog describes the 50% point on a fitted progress curve. The <a href="https://www.pi.website/download/pi1.pdf#page=8">technical report, p. 8</a> defines the horizon through a 50% chance of completing more than half the steps. A robot that always folds exactly five of ten towels averages 50% progress but never clears that second threshold. This towel count is just an illustration. The evaluation does not extend task duration by repeating one action. Our chart follows the blog’s wording.',
       '这里要分清两种口径。博客取进度拟合曲线的 50% 交点。<a href="https://www.pi.website/download/pi1.pdf#page=8">技术报告第 8 页</a>则看完成超过一半步骤的概率何时达到 50%。假如机器人每次都恰好叠完十条毛巾中的五条，平均进度就是 50%，却从未超过一半。毛巾数量只用来解释两种门槛。正式评测不会靠重复同一动作来延长参照时长。下面的示意图采用博客的表述。'],
      lab(t('Keep the robot’s work fixed','保持机器人表现不变'),`
        <p>${t('Move the speed slider. Every blue dot keeps the same height. Then ask for a different amount of work to be finished.', '先改专家速度。每个蓝点的高度都不变。再换一条对工作完成度的要求。')}</p>
        <svg viewBox="0 0 480 280" class="field-scene" id="horizon-plot" aria-hidden="true"></svg>
        ${range('operator',t('Expert speed','专家速度'),50,200,100,'%',5)}
        ${range('criterion',t('Required progress','要求进度'),30,80,50,'%')}
        <div class="choices"><button id="same-work">${t('Twice as fast','专家快一倍')}</button><button id="clock-reset">${t('Reset','恢复初始值')}</button></div>`,
        t('Illustration only. Four invented points at 1, 3, 7 and 12 expert minutes have 92%, 75%, 50% and 18% progress. We join them with straight lines. The source uses its own fitted curve and evaluation data.', '仅作图解。四个自设样本在专家用时 1、3、7、12 分钟时进度分别为 92%、75%、50%、18%，这里用直线连接。原报告有独立的拟合曲线和评测数据。')),
      ['Double the expert’s speed. Our seven-minute crossing moves to three and a half minutes even though the robot folded exactly the same towels. A consistent reference operator makes comparisons across model versions meaningful. The exercise also shows why two labs with different teleoperation tools could report different horizons for the same policy.',
       '把专家速度调成两倍，示例里的七分钟就变成三分半。机器人叠完的还是那几条毛巾。参照操作员保持一致，跨模型版本的比较才有意义。两个实验室用不同遥操作工具测试同一个策略，也可能测出不同的时长。']],
    ['mix', ['Longer jobs were also less familiar', '越长的任务，也越陌生'],
      ['The evaluation covers more than 300 prompts. The team reports over ten thousand episodes and 600 hours across development versions, the final policy and earlier models combined. A detail in their retrospective analysis changes how we read the right end of the curve. The longest requests were much less likely to resemble requests seen during training.',
       '评测覆盖三百多条指令。报告中的一万多回合和 600 小时，合计了开发中版本、最终策略以及更早的模型。回顾分析里还有一个细节，影响了我们对曲线右端的解读。时长最长的那些请求，与训练指令相似的比例也低得多。'],
      bars(t('Prompts with a similar request in training','训练中出现过语义相似请求的比例'),[
        [t('8–30 seconds','8–30 秒'),49],[t('30–60 seconds','30–60 秒'),21],
        [t('1–2.5 minutes','1–2.5 分钟'),3],[t('2.5–32 minutes','2.5–32 分钟'),0]
      ], t('Four duration groups from the π1 report’s post-hoc prompt check. Similarity was assessed at the instruction level. Familiar objects or movements may still recur in a novel request.', 'π1 报告按时长分成四组，事后检查指令相似性。一条新指令里仍然可能出现熟悉的物体或动作。') + ' [@piwebsite][@pireport]')],
    ['insight', ['Two difficulties on one axis', '横轴上挤了两种困难'],
      ['Try moving the progress line from 50% to 75% at the original speed. The crossing now sits at three minutes. That shift describes a more demanding standard for partial work. It gives no information about how many baskets left the room completely finished, which would require a separate count of completed jobs.',
       '保持原始速度，把进度线从 50% 提到 75%。交点现在落在三分钟处。这反映的是对部分完成提出了更高要求。究竟有几篮全部叠完送出房间，仍然得单独清点。'],
      ['Our worry is that length and novelty travel together. A model could struggle because a long job offers more chances to make an irreversible mistake. It could also struggle because it has never been asked for that particular arrangement of familiar skills. The published groups leave those explanations entangled. The progression across versions is interesting enough to deserve a cleaner separation.',
       '我们担心的是时长和新颖度结伴变化。长任务有更多机会犯下无法挽回的错误。另一种可能是，每个小技能都见过，偏偏没人要求过把它们这样组合。现有分组让这两种解释缠在一起。各代模型表现的变化值得再做一次更清楚的拆分。']],
    ['takeaway', ['Split long from unfamiliar', '分开测时长和陌生度'],
      ['Build a small two-by-two evaluation. Pair short and long jobs at each of two familiarity levels. Keep expert timing fixed and publish progress, whole-job completion and intervention-free robot time separately. Each answers a different question someone buying a laundry robot will ask.',
       '补一张二乘二的评测表。熟悉和陌生各一组，每组再配短任务和长任务。专家计时方法固定，分别公布完成进度、整单完成率和机器人无干预运行时长。买洗衣机器人的人关心的三个问题，各有一个对应的答案。']]
  ])
}
