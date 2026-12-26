import {field, lab, story, bars, range} from './_field.mjs'

export const meta = t => field(t, 'vision-first', ['Visual pretraining', '视觉预训练'],
  ['Designing a test a robot can ace without listening', '一张让机器人不听指令也能得满分的考卷'],
  ['Design a test that catches a robot following a visual shortcut. A vision-first policy gives us a reason to be fussy about which words we change.', '设计一份能抓住视觉捷径的考卷。视觉优先的机器人策略提醒我们，改写指令时，究竟换了哪些词很重要。'],
  ['Catch the shortcut', '抓住视觉捷径'])

export function render(ctx, post, next) {
  const {t} = ctx
  return story(ctx, post, next, [
    ['exam', ['An embarrassingly easy exam', '一场过分简单的考试'],
      ['Give a robot twenty trays. On each tray sit a blue block and a yellow cone. The person writing the instructions happens to ask for whichever object is on the left, alternating the objects often enough to keep the color counts perfectly balanced. A machine that cannot hear a word gets a perfect score. What would you change about the exam?',
       '给机器人二十个托盘，每盘都有一块蓝色积木和一个黄色圆锥。出题人碰巧总是要求拿左边的东西。两个物体经常互换位置，蓝色和黄色被问到的次数完全平衡。一台听不懂任何话的机器就这样考了满分。换你出题，会怎么改？'],
      lab(t('Keep every picture. Change the requests.', '保留全部画面，改变提问'),`
        <p>${t('The machine always picks left. In each pair of pictures, the block and cone swap seats. Replace both requests in some pairs, or just paraphrase every sentence.', '机器永远拿左边。每对画面里，积木和圆锥互换位置。你可以把几对里的两个目标都换掉，也可以仅仅改写所有句子。')}</p>
        <div id="exam-example"></div>
        <div id="exam-grid" aria-hidden="true"></div>
        ${range('flips',t('Pairs with target reversed','目标反转的题组'),0,10,0,t(' / 10',' / 10'))}
        <label class="field-check"><input id="paraphrase" type="checkbox">${t('Rewrite every request, keep its meaning','所有指令换一种说法，意思保持不变')}</label>
        <div class="choices"><button id="balanced">${t('Balance left and right','左右各一半')}</button><button id="exam-reset">${t('Original exam','原始考卷')}</button></div>`,
        t('Our constructed example contains ten pairs and twenty requests. A check means the fixed left-side rule succeeds. This is a test of the exam design, not a result for the published model.', '自制例题共十组、二十条指令。勾号表示固定拿左边就能做对。这里测试的是出题方式，不能当作论文模型的成绩。')),
      ['The count of each requested object stays at ten even when every answer flips. Paraphrasing changes every sentence and leaves the score untouched. Changing the requested object for half the pairs brings the same policy to chance. The difference between those two edits is a small experiment in what “language robustness” can mean.',
       '哪怕把每题的正确答案全部反转，两种物体依然各被要求十次。只改写措辞，每句话都变了，分数纹丝不动。把一半题组里的目标对调，同一条策略就回到了随机猜测的水平。比较这两次修改，就能感到“语言鲁棒性”里装着多么不同的问题。']],
    ['paper', ['Putting vision in the driver’s seat', '让视觉负责主干计算'],
      ['The December 15 paper <a href="https://arxiv.org/abs/2612.24082">From Visual Priors to Actions</a> builds a manipulation policy around DINO-v3[@2508.10104] and PE-Spatial[@2504.13181]. Two pretrained visual backbones exchange information across layers. Language conditions the task, and a hierarchical readout produces chunks of motion. The authors report 96.95% average success on LIBERO[@2306.03310] without large-scale robot-action pretraining. The visual pretraining is doing important work here.',
       '12 月 15 日的论文 <a href="https://arxiv.org/abs/2612.24082">From Visual Priors to Actions</a> 用 DINO-v3[@2508.10104] 和 PE-Spatial[@2504.13181] 搭建操作策略。两条预训练视觉主干在不同层交换信息，语言提供任务条件，分层读出模块生成连续动作片段。没有经过大规模机器人动作预训练，论文在 LIBERO[@2306.03310] 上报告了 96.95% 的平均成功率。这里的视觉预训练仍然很重要。'],
      bars(t('The same checkpoint meets seven changes','同一检查点遇到七种变化'),[
        [t('Lighting','光照'),93.9],[t('Background','背景'),85.5],[t('Noise','噪声'),74.7],
        [t('Layout','布局'),74.3],[t('Camera','相机'),'66.0'],[t('Language','语言'),53.2,true],[t('Robot state','机器人状态'),45.4,true]
      ],t('LIBERO-Plus[@2510.13626] success rates in <a href="https://arxiv.org/html/2612.24082v1#S4.T4">Table 4</a>. The official 68.3% aggregate pools generated instances. It is not the simple mean of these bars.', 'LIBERO-Plus[@2510.13626] 成功率取自<a href="https://arxiv.org/html/2612.24082v1#S4.T4">表 4</a>。官方总分 68.3% 按生成的实例汇总，直接对七根柱子取平均会得到另一个数。'))],
    ['insight', ['A test needs two kinds of edits', '改指令需要两把尺子'],
      ['There is a clue in the ablations. Even a PE-only variant with language conditioning removed reaches 92.65% on LIBERO. That does not prove the full model ignores its instructions. It says the original task distribution leaves considerable room for a policy to succeed from visual evidence. Our left-side rule is a deliberately extreme example of how that could happen.',
       '消融实验给了一条线索。即使撤掉语言条件，单独用 PE 的版本在 LIBERO 也有 92.65%。这不足以证明完整模型忽略指令。它告诉我们，在原始任务分布里，仅从视觉证据出发也有很大的得分空间。我们的“永远拿左边”是这种情况的极端例子。'],
      ['Balancing left and right would catch our toy trick. It could miss a policy that always reaches for the brighter object. Forcing the same photograph to support two legitimate targets rules out both shortcuts in one go. A policy that relies only on a fixed image must give the same answer twice, and one of those answers has to be wrong.',
       '左右均衡能抓住这里的小把戏，却可能放过一个总去拿更亮物体的策略。给完全相同的照片配上两个都合理的目标，就能同时排除这两条捷径。只靠固定图像做决定的确定性策略只能给出两次相同答案，其中一次必然出错。'],
      ['We want invariance when the request is paraphrased and sensitivity when its meaning changes. A benchmark can look difficult on the first property while barely touching the second. We would keep the image fixed and measure both before drawing conclusions about how much language the robot understands.',
       '同义改写时，我们希望机器人保持动作。指令换了目标时，我们又希望它对变化足够敏感。一套评测可能把前一种考得很难，后一种几乎没碰到。判断机器人听懂了多少语言之前，我们会固定画面，把两件事都测一遍。']],
    ['takeaway', ['Write three requests per scene', '给一个场景写三条指令'],
      ['For each scene, collect an original request, a paraphrase and a different valid request. Only give the trio full credit if the first two actions agree on the correct target and the third switches correctly. Report which part broke.',
       '每个场景收三条指令，原句、同义句和另一条同样能执行的请求。前两条都选中原目标，第三条正确换目标，这一组才给满分。最后把失分发生在哪一步单独报出来。']]
  ])
}
