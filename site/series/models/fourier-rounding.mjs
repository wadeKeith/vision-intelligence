import {article} from '../../layout.mjs'
import {bars, range} from './_figures.mjs'

export const meta = t => ({
  path: 'blog/fourier-rounding/',
  title: t('Which way should a gradient go after rounding?', '四舍五入以后，梯度应该往哪走？'),
  description: t('Two weights round to the same integer. Drag one toward a rounding boundary and see how the backward signal changes.', '两个权重舍入到同一个整数。把其中一个推到舍入边界附近，看反向传播的信号如何分开。'),
  date: '2026-12-27', group: 'models', kind: t('Quantization', '量化训练'), authors: 'VI-Lab',
  demo: {id: 'rounding-lab', label: t('Move a weight', '移动权重')},
  image: 'fourier-rounding', cover: 'fourier-rounding', alt: '',
  script: 'series/models/fourier-rounding', style: 'series/models/models'
})

export function render(ctx, post, next) {
  const {t} = ctx
  const sections = {
    question: t('One integer', '同一个整数'),
    mechanism: t('A wave', '旋转后的波形'),
    insight: t('A baseline', '参照系'),
    takeaway: t('A control', '实验对照')
  }
  const body = `
    <section id="question">
      <h2>${t('A small change that does nothing', '微调了一下，输出却没动')}</h2>
      <p>${t('Take two real-valued weights, 0.01 and 0.49. Round each to the nearest integer. Both become zero. Add 0.02 and round again. The first stays put while the second jumps to one. A training algorithm has to decide what information to send back through a function that is flat almost everywhere and discontinuous exactly where the decision changes.', '取两个实数权重，0.01 和 0.49，舍入到最近的整数。两者都变成零。各加 0.02，再舍入一次。第一个原地不动，第二个却跳到了 1。训练算法得决定怎样把信号传回去。眼前这个函数几乎处处平坦，偏偏在改变选择的位置又不连续。')}</p>
      <p>${t('A straight-through estimator, or STE, takes an economical shortcut. During the forward pass it uses the rounded value. On the way back it passes the incoming gradient through unchanged inside the unclipped range. Both weights receive the same multiplier of one. Simplicity makes this attractive, but a weight already sitting near the next bin gets no special treatment.', '直通估计器 STE 采取了很省事的处理方式。前向传播使用舍入值，反向传播时，在未触发裁剪的区间内直接传回上游梯度。两个权重都乘以 1。简单是它的优点，但一个马上就要进入下一档的权重，也得不到任何特殊对待。')}</p>
    </section>
    <section id="mechanism">
      <h2>${t('Turn the staircase sideways', '把台阶旋转 45 度')}</h2>
      <p>${t('The authors of <a href="https://arxiv.org/abs/2612.00568">Rotated Fourier Surrogate</a>, first submitted November 30 and revised December 5, 2026, rotate the staircase into a periodic triangular wave. They approximate that wave with its first harmonic, then transform back. The resulting surrogate varies with distance from the closest integer. Set the amplitude to zero and you recover the STE rule.', '<a href="https://arxiv.org/abs/2612.00568">Rotated Fourier Surrogate 论文</a>于 2026 年 11 月 30 日首次提交，12 月 5 日更新。作者将阶梯旋转成周期性的三角波，取第一谐波近似，再变换回原来的坐标。得到的代理梯度随权重与最近整数之间的距离变化。把振幅调成零，就回到了 STE 规则。')}</p>
      <figure class="experiment model-lab" id="rounding-lab">
        <h3>${t('Keep the forward value fixed','试着让前向结果不变')}</h3>
        <p>${t('Slide from 0.01 to 0.49. Compare the orange rounding steps with the blue gradient multiplier.','从 0.01 滑到 0.49。橙色画的是舍入台阶，蓝色是反向梯度的乘数。')}</p>
        <svg id="rfs-curve" viewBox="0 0 450 245" role="img" aria-label="${t('The rounded output jumps at one half. The surrogate multiplier rises near that boundary.', '舍入值在 0.5 处跳跃，代理梯度乘数在边界附近上升。')}"></svg>
        ${range('weight-pos',t('Normalized weight','归一化权重'),0,1,0.01,0.01)}
        ${range('amplitude',t('Amplitude A','振幅 A'),0,0.22,0.184,0.001)}
        <div class="model-kpis" aria-live="polite">
          <span>${t('Rounded','舍入结果')}<b id="rounded"></b></span><span>STE<b>1.000</b></span><span>RFS<b id="rfs-gain"></b></span>
        </div>
        <figcaption>${t('Equation 7 with unit spacing and no clipping. We round 0.5 upward for this example. For q = round(x), let z = √2 π A cos(π(x + q)). The blue curve is (1 − z) / (1 + z).', '按式 7 计算，档间距为 1，不裁剪。演示把 0.5 向上取整。记 q 为 x 的舍入结果，令 z = √2 π A cos(π(x + q))，蓝线表示 (1 − z) / (1 + z)。')} [@2612.00568]</figcaption>
      </figure>
      <p>${t('At the paper’s illustrative amplitude of 0.184 the multiplier at an integer is about 0.10. At the halfway mark it reaches one. A gradient of the same sign and size upstream can therefore move one weight roughly ten times as far as another in a plain gradient step. The true derivative of rounding has not changed. We changed the learning rule.', '取论文给出的典型振幅 0.184，整数处的乘数约为 0.10，半整数处达到 1。即便上游传来同方向、同大小的梯度，做一次朴素梯度更新时，一个权重的位移也可能接近另一个的十倍。舍入函数本身的导数没变，改变的是学习规则。')}</p>
    </section>
    <section id="insight">
      <h2>${t('Which gain belongs in the headline?', '最值得看的提升是哪一个？')}</h2>
      ${bars(t('Three-bit weights, eight-task score','三位权重下的八项任务成绩'),[
        [t('ParetoQ · mean','ParetoQ · 均值'),58.80,'58.80 ± 0.63'],
        [t('RFS · mean','RFS · 均值'),59.93,'59.93 ± 0.14',true],
        [t('ParetoQ · best','ParetoQ · 最佳'),59.57,'59.57'],
        [t('RFS · best','RFS · 最佳'),60.12,'60.12',true]
      ],t('Table 2, Llama 3.2 1B, three-bit weights, 16-bit activations and 20B continued pretraining tokens. Learning rate 0.0002, RFS amplitude 0.21. The paper reports best-of-five and mean with standard deviation.', '表 2，Llama 3.2 1B，三位权重、十六位激活、继续预训练 200 亿词元。学习率 0.0002，RFS 振幅 0.21。表中分别报告五次最佳表现及均值与标准差。') + ' [@2612.00568]',65)}
      <p>${t('In <a href="https://arxiv.org/html/2612.00568v2">Table 2</a>, subtract the two best scores and the gain over ParetoQ[@2502.02631] is 0.55 points. Subtract the means and it becomes 1.13 points. The same row displays a delta of 2.70, which matches the gap to a different method, DSQ[@1908.05033]. Naming the comparator matters more than carrying another decimal place.', '在<a href="https://arxiv.org/html/2612.00568v2">表 2</a>里，用两组最佳成绩相减，RFS 相对 ParetoQ[@2502.02631] 高 0.55 分。改用均值相减，差距变成 1.13 分。同一行还列出了 2.70 的差值，它与另一种方法 DSQ[@1908.05033] 的最佳成绩之差相符。说清和谁比，比多写一位小数重要。')}</p>
      <p>${t('The smaller reported spread is interesting for someone who can afford only one training run. Five trials give a limited view of that variability. They also tell us little about a different model or the cost of training at a different precision.', '对只能负担一次训练的人，表里较小的波动也许更值得关心。但五次试验只能让人初步了解这种波动。换一个模型，或换一个训练精度，情况还得另测。')}</p>
    </section>
    <section id="takeaway" class="viewpoint">
      <h3>${t('Freeze the forward pass first', '先固定前向计算')}</h3>
      <p>${t('Compare two copies of the same checkpoint on identical batches. Verify that they round every weight identically before the first update. Then change only the backward estimator and count how many weights cross a bin boundary per step. Compare validation quality at the same token budget across several seeds before choosing an amplitude.', '准备两份相同的检查点，输入同一批数据。先验证第一次更新前两者对每个权重的舍入结果完全相同。然后只改反向估计器，统计每一步有多少权重跨过量化边界。固定训练词元量，比较多个随机种子下的验证表现，再决定振幅。')}</p>
    </section>`
  return article(ctx, post, sections, body, next)
}
