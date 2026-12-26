import {field, lab, story} from './_field.mjs'

export const meta = t => field(t, 'wam-score', ['World action models', '世界动作模型'],
  ['WAM wins. Which task decided it?', 'WAM 赢了，哪一项任务决定了胜负？'],
  ['Two robot policies, a six-trial lead and one unusually influential sign. Pick a different shift for the robot and the ranking turns over.', '两种机器人策略相差六次成功。给它们换一张排班表，看看哪项工作能让排名反转。'],
  ['Pick the tasks', '重排评测任务'])

export function render(ctx, post, next) {
  const {t} = ctx
  const tasks = [
    [t('Flip a stand', '翻转立牌'), 25, 16],
    [t('Basket the produce', '果蔬入篮'), 23, 20],
    [t('Stack blocks', '堆叠积木'), 17, 19],
    [t('Insert a cylinder', '插入圆柱'), 13, 17]
  ]
  const shifts = [
    [t('Background','背景'),39.41,79.37], [t('Robot state','机器人状态'),62.45,65.16],
    [t('Camera','相机'),59.29,48.03], [t('Language','语言'),88.87,44.70],
    [t('Sensor noise','传感器噪声'),71.02,68.89], [t('Layout','物体布局'),77.84,73.18],
    [t('Lighting','光照'),95.97,82.57]
  ]
  const dots = count => `<span><i aria-hidden="true">${Array.from({length:25}, (_,i) => `<i${i<count?' class="hit"':''}></i>`).join('')}</i>${count}/25</span>`
  return story(ctx, post, next, [
    ['shift', ['A robot for the morning shift', '早班机器人要干什么'],
      ['You buy a robot for a shop. It turns the sign to “open”, puts fruit in baskets and sorts boxes. Two suppliers submit their results on the same four tasks. One machine completes 78 of 100 trials, the other 72. Before signing, ask the manager a gloriously mundane question. How many times a day does someone turn the sign?',
       '想象你给店铺选机器人。它要把立牌翻到营业面，把水果装进篮子，再把箱子码好。两家供应商交来同样四项任务的成绩单。一台做成了 100 次里的 78 次，另一台做成 72 次。签字之前，先问店长一句再普通不过的话。咱们一天翻几次牌子？'],
      ['The shop is fictional. The counts come from <a href="https://arxiv.org/abs/2612.41454">Wu and colleagues</a> in their December 24 preprint. W-WAM starts with a video generator. Q-VLA starts with a vision-language model. Both learn to act on the same demonstrations with separate copies of the same action network design. The standard W-WAM learns to predict future frames during training. At test time both can go straight from observation to action.',
       '店铺是虚构的，成绩来自 <a href="https://arxiv.org/abs/2612.41454">Wu 等人 12 月 24 日发布的预印本</a>。W-WAM 从视频生成模型出发，Q-VLA 从视觉语言模型出发。两者使用同样的机器人示范，动作网络设计相同、分别训练。标准版 W-WAM 在训练时还要预测未来画面，测试时两种策略都可以直接根据观测输出动作。'],
      lab(t('Build a four-job scorecard','排一张四项任务的成绩单'),
        `<p>${t('Include any combination. Start by taking the sign off the rota.', '任意勾选任务。先试着取消翻牌。')}</p>
        <div class="wam-jobs"><div><b>${t('Count','计入')}</b><b>W-WAM</b><b>Q-VLA</b></div>
        ${tasks.map(([label,w,q]) => `<div><label><input type="checkbox" checked data-w="${w}" data-q="${q}">${label}</label>${dots(w)}${dots(q)}</div>`).join('')}</div>`,
        t('Standard real-world trials in <a href="https://arxiv.org/html/2612.41454v1#S4.T6">Table 6</a>. Filled dots count completions, grouped for legibility. The original order of trials is unknown.', '取自<a href="https://arxiv.org/html/2612.41454v1#S4.T6">表 6</a>的标准真机试验。实心点表示完成，按结果分组排列，不代表实际试验次序。')),
      ['Removing the stand leaves 53 against 56 in 75 attempts each. Add it back and W-WAM gains nine completions relative to its rival, more than the entire six-trial lead. The stand belongs on the test. Its implicit 25% share of the working day deserves a conversation.',
       '拿掉立牌之后，两台各做 75 次，成功次数变成了 53 对 56。把立牌放回来，W-WAM 在这一项就净赚九次，比总领先的六次还多。翻牌当然有理由留在测试里。值得商量的是，它凭什么占掉四分之一的工作日。']],
    ['perturb', ['Change the room', '换一间屋子'],
      ['A broader result makes the comparison worth taking seriously. Across 114 simulation tasks W-WAM wins 62 and draws 20. Now try to picture the first day in a new shop. Is the most surprising change likely to be a colleague rephrasing a request, or a busy wall where the blank backdrop used to be?',
       '更大范围的结果也值得认真看。114 项仿真任务里，W-WAM 赢下 62 项、打平 20 项。再想想新店开业第一天，最可能冒出来的变化是什么？同事换了种说法，还是原本空白的墙面贴满了海报？'],
      `<figure class="evidence"><h3>${t('W-WAM minus Q-VLA, in percentage points','W-WAM 减去 Q-VLA，单位为百分点')}</h3>
      ${shifts.map(([label,a,b]) => `<div class="wam-diff"><span>${label}</span><i aria-hidden="true"><i style="left:${50+Math.min(0,a-b)}%;width:${Math.abs(a-b)}%" class="${a>b?'positive':'negative'}"></i></i><b>${a>b?'+':''}${(a-b).toFixed(2)}</b></div>`).join('')}
      <figcaption>${t('LIBERO-Plus[@2510.13626] simulation, <a href="https://arxiv.org/html/2612.41454v1#S4.T4">Table 4</a>. The center line is a tie. Positive gaps favor W-WAM.', 'LIBERO-Plus[@2510.13626] 仿真，见<a href="https://arxiv.org/html/2612.41454v1#S4.T4">表 4</a>。中线表示平局，正值代表 W-WAM 领先。')}</figcaption></figure>`],
    ['insight', ['The invisible bet in a mean', '均值里藏着怎样的押注'],
      ['Our reading of these two figures is that choosing a model commits you to a forecast about the work. Even the word “robust” hides one. Language changes and background changes pull the gap almost forty points in opposite directions. A store with one script and many seasonal displays might care much more about the latter.',
       '我们从这两张图读到的是，选择模型的同时，你也给未来的工作做了预测。连“鲁棒”这个词里也藏着一份预测。改语言和换背景把差距拉向了相反的方向，两边的幅度都在四十个百分点上下。一家话术固定、橱窗常换的店，大约更担心后者。'],
      ['There is a limit to the thought experiment. We cannot splice a simulated background penalty into a real insertion score. Twenty-five trials per job also leave plenty of room for sampling noise. Selecting rows after seeing them is useful for diagnosis and terrible for crowning a universal winner.',
       '这场思想实验有边界。不能把仿真中换背景损失的分数硬扣到真机插入任务上。每项只有 25 次，抽样波动也不小。看完结果再挑行适合用来诊断，不足以宣布谁能通吃。']],
    ['takeaway', ['Leave one job out', '每次删掉一项再算'],
      ['Write down the expected job mix before opening the results. Report that score alongside the balanced one. Then delete each job once. If any deletion flips the decision, spend the next trials on that job, with the kinds of changes the workplace actually sees.',
       '拆成绩单之前，先写下预期任务占比。把按这个比例算出的分数和等权分数并排放，然后每次删掉一项再算。如果某一项足以翻转结论，下一轮就把试验预算花在这项上，并带上工作现场真正会发生的变化。']]
  ])
}
