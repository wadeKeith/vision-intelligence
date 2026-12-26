import {field, lab, story, bars} from './_field.mjs'

export const meta = t => field(t, 'web-vla', ['Video pretraining', '视频预训练'],
  ['Can a robot learn from someone else’s camera?', '别人的镜头，能教会机器人干活吗？'],
  ['Web-VLA starts with 1.5 million hours of video. Pick two training runs and see how much of the gain you can actually credit to third-person footage.', 'Web-VLA 从 150 万小时视频开始。挑两组训练结果，算算有多少提升能归到第三人称画面头上。'],
  ['Match two runs', '配一组对照'])

export function render(ctx, post, next) {
  const {t} = ctx
  const names=[t('From scratch','从头训练'),t('Middle stage only','只用中段训练'),t('Internet only','只做网络视频预训练'),t('First-person subset + bridge','第一人称子集加中段训练'),t('Full video mix + bridge','混合视角加中段训练'),t('Adaptive mix, no replay','自适应混合，不回放'),t('Full recipe','完整配方')]
  const pick = (id,label,selected) => `<label>${label}<select id="${id}">${names.map((name,i)=>`<option value="${i}"${i===selected?' selected':''}>${name}</option>`).join('')}</select></label>`
  return story(ctx, post, next, [
    ['footage', ['Who held the camera?', '谁拿着相机'],
      ['Watch a cook peel a tangerine from across the counter. You can see where the thumb breaks the skin, even though the motion points the wrong way for your own hand. If you had to teach a robot from this clip, what would you keep? The pixels are easy to get. A usable record of the motion takes work.',
       '隔着柜台看人剥橘子。你看得清拇指在哪里掀开橘皮，画面里的方向却和你自己上手时相反。要是拿这段视频教机器人，你会留下什么？像素随手就能得到，能用的动作记录却要费一番功夫。'],
      ['In its December 16 preprint, the <a href="https://arxiv.org/abs/2612.25745">Web-VLA team</a> extracts manipulation clips, estimates 3D hand motion, filters and resamples the material. Around 85,000 hours remain from 1.5 million. The next training stage connects that material to first-person, robot and simulation trajectories. A final procedure called RSI adjusts the fine-tuning mixture using task feedback.',
       '在 12 月 16 日的预印本中，<a href="https://arxiv.org/abs/2612.25745">Web-VLA 团队</a>先挑出操作片段，估计三维手部运动，再做筛选和重采样。150 万小时的原始视频最后留下约 8.5 万小时。中段训练把这些材料和第一人称、机器人及仿真轨迹接起来。最后还有一步 RSI，用任务反馈调整微调时的数据配比。']],
    ['pairs', ['Find a fair comparison', '哪两行值得比'],
      lab(t('How much belongs to the viewpoint?', '多少提升来自视角？'),`
        <p>${t('Choose two measured runs. Can you narrow the comparison to the source of the footage?', '选择两个实测配置。能把对比范围缩到视频来源吗？')}</p>
        <div id="web-pair">${pick('run-a','A',0)}${pick('run-b','B',6)}</div>
        <div id="recipe"></div>
        <div class="choices"><button id="video-match">${t('Compare viewpoints','比较视角')}</button><button id="replay-match">${t('Compare replay','比较回放')}</button><button id="mix-match">${t('Compare RSI','比较 RSI')}</button></div>`,
        t('All seven rows are from <a href="https://arxiv.org/html/2612.25745v1#S5.T2">Table 2</a>. The score is mean success across 50 simulated RoboTwin 2.0[@2506.18088] C2R tasks. Replay mixes the corresponding video source back into the middle stage.', '七种配置均取自<a href="https://arxiv.org/html/2612.25745v1#S5.T2">表 2</a>。分数是 RoboTwin 2.0[@2506.18088] C2R 的 50 项仿真任务平均成功率。回放指在中段训练时重新混入相应来源的视频数据。')),
      ['Scratch to full is a jump of 37.42 percentage points. Swap the first-person subset for the full video mix with the middle stage and replay enabled, leaving RSI off in both runs. The difference is 7.96 points. Even here, corpus size, contents and the source of replay move with the camera angle. An equal-hours swap would be an informative next test.',
       '从头训练到完整方案相差 37.42 个百分点。两边都保留中段训练和回放，都关掉 RSI，只把第一人称子集换成混合视角全集，差距就变成 7.96 个百分点。即便如此，语料规模、内容和回放来源也跟着视角一起变了。下一步值得做一次等时长的替换。']],
    ['insight', ['Which skill traveled?', '到底迁移了哪种能力'],
      bars(t('Web-VLA on a physical two-arm robot','Web-VLA 在实体双臂上的表现'),[
        [t('New objects','新物体'),'70.0'],[t('Table texture','桌面纹理变化'),'65.0'],[t('Lighting change','光照变化'),'66.0'],
        [t('Tube insertion · new texture','插管 · 新桌面纹理'),'35.0',true]
      ],t('PiPER out-of-distribution evaluation, <a href="https://arxiv.org/html/2612.25745v1#S5.T1">Table 1</a>. The first three rows average five tasks. The last zooms into one of those tasks.', 'PiPER 分布外评测，见<a href="https://arxiv.org/html/2612.25745v1#S5.T1">表 1</a>。前三行分别是五项任务的均值，末行放大其中一个具体任务。')),
      ['There is a subtle control in the viewpoint comparison. The authors match the training token budget. They still have about 31,000 distinct hours to draw from in one case and 85,000 in the other. Rewatching a small set of cooks and seeing twice as many kitchens need not teach the same thing, even if both courses require the same amount of study.',
       '视角对照里有个容易漏掉的控制变量。作者把两边的训练 token 预算设成一样，可供抽取的视频时长却分别约为 3.1 万和 8.5 万小时。反复看几位厨师操作，和多看一倍的厨房，即使课时相同，学到的也可能不同。'],
      ['Now compare the two runs with adaptive mixing. Turning replay on adds 7.78 points. That is close to the viewpoint gap, yet it answers a separate question about keeping earlier data in circulation during the transition to robot control. Adding the two differences together would quietly mix two different reference runs.',
       '再看两组都做自适应混合的配置。打开回放多出 7.78 个百分点。它和视角差距大小相近，回答的却是转向机器人控制的过程中要不要继续接触早期数据。把两段差值直接相加，就混用了不同的参考组。'],
      ['We would bet that a distant camera is more generous with examples of how to approach an object than how to finish a tight insertion. The low tube result is a reason to investigate that idea. The table compares entire policies, so it cannot tell us which part of the motion improved, or credit the camera angle for it.',
       '我们猜，远处的相机更容易提供大量“手该怎么靠近”的范例，精密插入最后几毫米的细节则少得多。插管这格低分让这个猜想值得一查。表里比较的是整套策略，既没告诉我们动作的哪一段改善了，也无法把变化归给镜头角度。']],
    ['takeaway', ['Match the hours behind the camera', '对齐镜头背后的课时'],
      ['Hold the replay pool and adaptation procedure fixed. Trade equal hours of first-person and external footage. Score approach, first contact and completion separately. That is the comparison we would use to decide where to put the next camera.',
       '固定回放池和适配流程，用等时长的第一人称与外部视角互换。靠近、首次接触、完成分别记分。下一台相机该架在哪里，我们会依据这组对照来定。']]
  ])
}
