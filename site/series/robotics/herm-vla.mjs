import {field, lab, story, bars, range} from './_field.mjs'

export const meta = t => field(t, 'herm-vla', ['Memory retrieval', '记忆检索'],
  ['How many memories fit in 100 milliseconds?', '100 毫秒，来得及翻几段记忆？'],
  ['Suppose a robot has three views of every moment. Open HERM-VLA’s timing tables and see why asking for eight memories can be less useful than asking for four.', '假设机器人在同一时刻能看到三个视角。翻开 HERM-VLA 的测速表，看看为什么找回八条记忆，有时还不如四条。'],
  ['Inspect the timing grid', '查看检索时间表'])

export function render(ctx, post, next) {
  const {t} = ctx
  return story(ctx, post, next, [
    ['index', ['One drawer, several cameras', '一个抽屉，几台相机'],
      ['Imagine a repair bench with a camera above it and one on each wrist. The overhead view shows a battery going back into a drawer. A wrist camera catches the tiny mark that identifies which battery it was. If you have room to revisit four memories, do you want four moments, with all their views attached, or four individual views from anywhere in the recording?',
       '想象修理台上方有一台相机，两只手腕各有一台。俯拍能看见电池被放回了哪个抽屉，腕部镜头却拍到了区分电池的小记号。假如只能回看四条记忆，你希望拿到四个时刻的全套镜头，还是从整段记录里任选四个视角？'],
      ['The December 9 <a href="https://arxiv.org/abs/2612.14495">HERM-VLA preprint</a> describes how a robot keeps a small, repeatedly updated working state alongside an archive of past views. Each attention query can retrieve its own shortlist. The archive unit matters. For a shortlist of four, bundling by moment gives 78.7% average success on RMBench[@2603.01229]. Indexing views separately gives 83.6%. Four entries can mean quite different amounts of visual material.',
       '12 月 9 日发布的 <a href="https://arxiv.org/abs/2612.14495">HERM-VLA</a> 一边反复更新小型工作记忆，一边保留过去的画面。每个注意力查询都能取回自己的候选列表。以四条为例，按时刻打包的 RMBench[@2603.01229] 平均成功率是 78.7%，分视角建索引则是 83.6%。同样数四条，实际读到的画面可能差得很远。']],
    ['timing', ['Try a tight clock', '把时间卡紧一点'],
      lab(t('Which measurements fit?', '哪些实测值能赶上？'),`
        <p>${t('Pick a measurement to inspect it. The check marks show which reported means meet your budget. Each column is a per-query retrieval count.', '点一个格子查看读数。打勾代表实测平均值在预算内。每列是每个查询取回的条数。')}</p>
        ${range('limit',t('Decision budget','决策预算'),98,112,102,' ms',0.5)}
        <div id="herm-grid"><b>${t('Views','历史视角数')}</b><b>Top-2</b><b>Top-4</b><b>Top-8</b></div>`,
        t('Mean inference time in milliseconds as history grows. Values are copied from <a href="https://arxiv.org/html/2612.14495v1#S4.T7">Table 7</a>, without interpolation. This grid says nothing about the fraction of late decisions.', '历史增长时的平均推理毫秒数，直接取自<a href="https://arxiv.org/html/2612.14495v1#S4.T7">表 7</a>，没有插值。这张表不能告诉你到底有多少次决策超时。')),
      ['Set the budget to 102 milliseconds. With 30 stored views all three columns fit. At 87 views even retrieving two misses the line. This is awkward if someone promised constant cost. A fixed number of selected views bounds the token-level attention over retrieved evidence. It does not freeze the cost of looking through the index or the rest of the system.',
       '把预算调到 102 毫秒。存 30 个视角时三列都过关，存到 87 个时连取两条都来不及。看到“恒定开销”这四个字，可以追问一下。选中的视角数量固定，限制的是对取回证据做细粒度注意力计算的规模。查索引以及系统其他部分的时间仍然可能变化。']],
    ['insight', ['What makes a useful address?', '好索引值在哪里'],
      bars(t('Same trained model, different ways to pick views','同一个训练好的模型，三种选取方式'),[
        [t('Random','随机'),60.9,true],[t('Uniform spacing','均匀间隔'),66.7,true],[t('Relevance','根据相关性'),83.6]
      ],t('RMBench success rates from <a href="https://arxiv.org/html/2612.14495v1#S4.T5">Table 5</a>. A separate budget sweep in Table 4 gives 82.7%, 83.6% and 83.1% at two, four and eight individual views.', 'RMBench 成功率取自<a href="https://arxiv.org/html/2612.14495v1#S4.T5">表 5</a>。另一组预算扫描见表 4，单视角检索两条、四条、八条分别是 82.7%、83.6%、83.1%。')),
      ['Check a different row before setting a hard deadline. In the paper’s <a href="https://arxiv.org/html/2612.14495v1#S4.T6">configuration comparison</a>, the four-view setup averages 98.97 milliseconds. In the history sweep above, every four-view cell exceeds 100. Both readings can be right because they summarize different timing runs. A product requirement written around the first number would need to specify history length, hardware, and what happens if the next decision arrives late. Even a passing average could hide occasional very long stalls.',
       '设硬时限之前，再看另一行。论文的<a href="https://arxiv.org/html/2612.14495v1#S4.T6">配置对照</a>里，四视角设置平均用时 98.97 毫秒。上面的历史长度扫描中，四视角那一列每格却都超过 100。两种读数可以同时成立，因为它们来自不同的测速实验。拿前一个数字写产品要求，还得说明历史多长、用什么硬件、决策晚到时如何处理。就算均值过关，也可能偶尔停很久。'],
      ['Our bet is that indexing quality deserves the next engineering week. Swapping relevant views for uniformly spaced ones costs 16.9 points here. Doubling the shortlist from four to eight fails to buy even a point. A wrist image containing the mark might be worth many perfectly clear overhead shots. We would check whether that image actually made the shortlist before paying to read more of them.',
       '我们愿意把下一周的工程时间花在索引质量上。把相关视角换成均匀采样，成绩掉了 16.9 个百分点。把候选从四条翻到八条，却连一个点都没多买到。带记号的那张腕部画面，可能比许多清晰的俯拍更有用。扩大读取量之前，我们会先查它到底有没有进候选。']],
    ['takeaway', ['Find the decisive frame', '查查关键帧进没进候选'],
      ['Mark the earliest frame that resolves each ambiguous choice. Log how often retrieval returns it, plus the 95th-percentile decision time at the longest intended history. Those two numbers would tell us whether to improve selection or buy more latency.',
       '给每个有歧义的选择标出最早能消除歧义的画面。记录它被取回的比例，再测目标最长历史下的决策时间第 95 百分位。看完这两个数，再决定该改检索，还是多留时间。']]
  ])
}
