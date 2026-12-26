import {readingLabel} from './reading.mjs'

const sun = 'https://x.com/DavidSunok47/status/'
const lecun = 'https://x.com/ylecun/status/'
const demo = 'https://roboparty.github.io/INTACT-Zero/'
const snapshot = 'https://github.com/Roboparty/INTACT-Zero/tree/d592ca1ab01f3c72c85cf135fb546392b3636644'
const original = sun + '2132123317746499813'

export const question = t => t('Has JEPA been solved?', 'JEPA 真的解决了吗？')

export function feature({t, home, root, icon}, minutes) {
  return `<header class="guide-head shell">
    <div>
      <div class="meta">
        <a class="back" href="${home}#topics">${icon('arrow','back-arrow')} ${t('Topics','专题')}</a>
        ${readingLabel(t, icon, minutes)}
      </div>
      <h1>${question(t)}</h1>
      <blockquote cite="${original}">
        <p lang="en">“I’ve completely solved JEPA.”</p>
        <a href="${original}">${t('Junhan Sun on X, December 13, 2026','孙俊涵的 X 原帖，2026 年 12 月 13 日')} ${icon('diagonal')}</a>
      </blockquote>
      <p class="lead">${t('Sun promised to open-source the work. Ten days later, he shared a robot demo without saying whether it was the result he had promised.', '孙俊涵在同一条帖文中承诺开源。十天后，他发布了真机演示，但没有说明这是否就是当初承诺的成果。')}</p>
      <div class="actions">
        <a class="pill" href="#thread">${t('Read the exchange','回看讨论')} ${icon('arrow','down')}</a>
        <a class="plain-link" href="#footage">${icon('play')} ${t('Watch the robot','看真机演示')}</a>
      </div>
    </div>
    <figure>
      <img src="${root}assets/jepa-blocks.webp" width="1536" height="1024" alt="${t('A point-cloud gripper placing the letter P between E and A','点云夹爪把字母 P 放在 E 和 A 之间')}" fetchpriority="high">
      <figcaption>${t('Concept illustration by VI-Lab','VI-Lab 概念插画')}</figcaption>
    </figure>
  </header>`
}

function conversation(t) {
  const posts = [
    ['dec13', 13, t('A promise to release the work', '一句断言，一个开源承诺'),
      t('Sun said a new multimodal era was coming and promised to open-source his work. His post gave no task, model version, or threshold for “solved”. He also questioned the direction of large language models in a reply.',
        '孙俊涵说多模态时代即将到来，并承诺开源。原帖没有指定任务、模型版本或“解决”的验收标准。他在另一条回复中也质疑了大语言模型的路线。'),
      [[original,t('Original post','原帖')],[sun + '2132133109256913271',t('Sun’s follow-up','孙俊涵补充')]]],
    ['dec14', 14, t('What did LeCun actually say?', 'LeCun 的 👀 是什么意思？'),
      t('Yann LeCun’s first reply on December 13 was a pair of eyes. The next day, in response to another reader, he credited Sun’s contribution and said, “We’ll see the results.” Neither reply evaluates a model.',
        '12 月 13 日，Yann LeCun 在原帖下回了一个 👀。次日，他在回复另一位读者时肯定了孙俊涵的贡献，并表示要等结果。两条回复都没有评价模型表现。'),
      [[lecun + '2132212969824227661',t('First reply','首次回复')],[lecun + '2132431062282244154',t('Follow-up','后续回复')]]],
    ['dec23', 23, t('The robot footage arrives', '真机录像公开了'),
      t('Sun linked to INTACT-Zero. He clarified that “one shot” describes a continuous take. The team uses “zero-shot” for transfer without fine-tuning on real robot data. The post does not identify the demo as the release promised on December 13.',
        '孙俊涵贴出了 INTACT-Zero 演示，并澄清 one shot 指连续拍摄。项目页的 zero-shot 指迁移到真机前没有用真机数据微调。他没有在这条帖文里明确说，这就是 13 日承诺开源的成果。'),
      [[sun + '2135715950850867289',t('Demo post','演示帖')],[sun + '2135726349117804762',t('Clarification','原作者澄清')]]],
    ['dec24', 24, t('A framework with many open questions', '框架里有哪些具体问题？'),
      t('In a separate conversation with Yonghao He, LeCun described JEPA as a family of self-supervised methods. How to prevent collapse and which regularizer to use are distinct design questions. This was not a review of INTACT-Zero.',
        '在与 Yonghao He 的另一条讨论中，LeCun 把 JEPA 解释为一类自监督学习方法。如何避免表征坍缩、选用什么正则项，都是具体的设计问题。这条回复没有评测 INTACT-Zero。'),
      [[lecun + '2136079963627385313',t('LeCun on JEPA','LeCun 谈框架')]]],
    ['dec25', 25, t('What should the model keep?', '模型该留下什么信息？'),
      t('LeCun returned to the tension between preserving information and making it predictable. If every input had the same representation, predicting it would be trivial. A robot would also lose the difference between a missed grasp and a successful one.',
        'LeCun 又谈到保留信息与保持可预测性之间的权衡。拿抓取来说，如果所有输入都映射到同一个向量，预测会变得毫无难度，机器人却失去了区分抓空和抓稳的线索。'),
      [[lecun + '2136464897282035908',t('Technical reply','技术长回复')]]]
  ]
  return `<section id="thread">
    <h2>${t('What the posts establish','从原帖读到技术争论')}</h2>
    <p>${t('We checked the public record through December 26, 2026. Dates below are in UTC. Bracketed descriptions of X posts in the references are our summaries. Follow the links to read the exchange in context.', '我们核对了截至 2026 年 12 月 26 日的公开材料。以下日期统一使用 UTC。参考文献中用方括号标出的 X 帖文标题是编者概括，原文见各帖链接。')}</p>
    <ol class="thread">
      ${posts.map(([id, day, title, text, links]) => `<li id="${id}">
        <time datetime="2026-12-${day}">${t('Dec ' + day, '12 月 ' + day + ' 日')}</time>
        <div>
          <h3>${title}</h3>
          <p>${text}</p>
          <div class="sources">${links.map(([url, label])=>`<a href="${url}">${label}</a>`).join('')}</div>
        </div>
      </li>`).join('')}
    </ol>
    <aside class="viewpoint">
      <h3>${t('Our reading','VI-Lab 的判断')}</h3>
      <p>${t('We can check a training result, inspect a robot run and ask for the policy that produced it. We have not found a release the author explicitly ties to the original promise. The broad claim remains unverified.', '具体的训练结果可以查表，真机行为可以看录像。我们还没有找到由作者明确指认为原帖所承诺的开源成果。现有证据不足以确认“彻底解决 JEPA”这一判断。')}</p>
    </aside>
  </section>`
}

function footage({t, icon}) {
  const segments = [
    [2, '00:02', '02:17', t('Turn a cube face', '转动魔方的一面')],
    [149, '02:29', '03:52', t('Insert a marker', '插入白板笔')],
    [245, '04:05', '06:42', t('Arrange the letters JEPA', '摆出 JEPA 四个字母')]
  ]
  return `<section id="footage">
    <h2>${t('Three tasks in one take','一镜到底，三种任务')}</h2>
    <p>${t('The INTACT-Zero team reports that a single policy with about 18 million parameters ran these three tasks on a dual-arm PiPER. It reports 500–1,000 simulated trajectories per task and no real-world fine-tuning. Pick a chapter to watch the original recording.', '据 INTACT-Zero 团队介绍，一套约 1,800 万参数的策略在双臂 PiPER 上执行了三种任务。团队报告每项任务使用 500 至 1,000 条仿真轨迹，部署前未做真机微调。点击下方章节即可跳到原始录像的对应位置。')}</p>
    <figure class="film">
      <div class="screen">
        <video id="demo" controls muted playsinline preload="none" data-video="${demo}media/rollouts/cotrain_3tasks.mp4" aria-label="${t('INTACT-Zero continuous robot recording','INTACT-Zero 真机连续录像')}" hidden></video>
        <a class="play-film" href="${demo}#cotrain">
          <img referrerpolicy="no-referrer" loading="lazy" src="${demo}media/posters/cotrain_poster.jpg" alt="">
          <span>${icon('play')} ${t('Play video', '播放录像')} 06:42</span>
        </a>
      </div>
      <div class="chapters">
        ${segments.map(([start, clock, end, label])=>`<a data-cue="${start}" data-stop="${end.split(':').reduce((time, n) => time * 60 + Number(n), 0)}" href="${demo}media/rollouts/cotrain_3tasks.mp4#t=${start}">
          <span>${clock} – ${end}</span><b>${label}</b>${icon('play')}
        </a>`).join('')}
      </div>
      <figcaption>${t('Source and recording','录像来源')} <a href="${demo}#cotrain">RoboParty / INTACT-Zero</a>${t('. The video streams from the team’s website on play. The camera keeps rolling through multiple attempts.', '。点击播放后从项目官网加载视频。同一个长镜头中包含多次尝试。')} <span id="video-status" role="status"></span> [@intactfilm]</figcaption>
    </figure>
    <div class="evidence-notes">
      <div><h3>${t('Can we score this as 3/3?', '能据此写成 3/3 吗？')}</h3>
        <p>${t('Three counts types of task. A success rate needs the number of attempts, a reset rule and a definition of success. Does a re-grasp count as a second attempt? Decide that before counting.', '这里的“三”数的是任务种类。计算成功率还得知道尝试总数、何时重置，以及怎样才算成功。抓空之后重新抓取，算不算第二次？这个规则要在计数之前确定。')}</p>
      </div>
      <div><h3>${t('Can we reproduce it?', '能复现这段录像吗？')}</h3>
        <p>${t('The ','我们检查的 ')}<a href="${snapshot}">${t('December 24 repository snapshot','12 月 24 日仓库快照')}</a>${t(' contains the website and recordings. We found no training scripts or policy weights there. The earlier INTACT code addresses a different experiment.', '里有项目网页和录像，未见策略训练脚本或模型权重。早期 INTACT 的开源代码对应另一组实验。')}</p>
      </div>
    </div>
    <details class="aside-note community" id="community">
      <summary>${t('Was 5.2% the robot’s success rate?', 'X 上流传的 5.2% 是这台机器人的成功率吗？')} <span aria-hidden="true">+</span></summary>
      <p>${t('No. The ', '不是。')}<a href="https://x.com/JinWeiyang18434/status/2136231686337876290">${t('LatentBench-Robo post', 'LatentBench-Robo 的帖文')}</a>${t(' reports a separate simulation study. Its authors fine-tuned a community implementation on each of ten MuJoCo tasks with three seeds. They report 5.2% with a language goal and 4.1% with a visual goal. Their score weights five simple tasks at 45% and five hard ones at 55%.', '介绍的是另一组仿真实验。评测者采用社区实现，在十个 MuJoCo 任务上分别微调，每个任务用三个随机种子。语言目标版本得分为 5.2%，图像目标版本为 4.1%。总分中五个简单任务占 45%，五个困难任务占 55%。')}</p>
      <p>${t('The name on the leaderboard is similar. The code, environment and scoring protocol differ from the real-robot demonstration. The numbers tell us how that community implementation did in this simulator.', '排行榜用了相近的名称，代码、环境和计分方式却与真机演示不同。这些分数只能说明该社区实现在这套仿真评测中的表现。')} ${t('The benchmark’s adapter code identifies the policy that ran[@latentadapters].', '评测框架的适配代码注明了实际运行的策略[@latentadapters]。')}</p>
      <div class="sources"><a href="https://github.com/WayneJin0918/LatentLab/blob/93311c18ca37773dd6e0c6e7821a1afc0b2f649d/latentbench-robo/README.md#L17-L30">${t('Evaluation protocol', '评测协议')}</a>
        <a href="https://github.com/WayneJin0918/LatentLab/blob/93311c18ca37773dd6e0c6e7821a1afc0b2f649d/benchmarks/v20_robo_v2_with_lewam_sft.json">${t('Reported scores', '原始分数')}</a>
        <a href="https://github.com/vanwayplus/open_solved_jepa">${t('Community implementation', '社区实现')}</a>
      </div>
    </details>
  </section>`
}

function audit({t, home}) {
  // Published aggregate counts, not individual seed identities. SADL v2, table 13.
  const rows = [
    ['Flash + SIGReg', 5, '31.92'],
    ['+ SADL', 0, '64.97'],
    ['+ SADL (exc-only)', 0, '66.67']
  ]
  return `<section id="collapse">
    <h2>${t('Which problem did the papers address?', '两篇论文究竟解决了什么问题？')}</h2>
    <p>${t('Two papers on ','在')}<a href="https://davidsunok.github.io/#publications">${t('Sun’s publication list','孙俊涵的论文列表')}</a>${t(' appeared before the December post. Their experiments answer different questions.', '中，有两篇工作早在发帖前就已公开，各自回答了不同的问题。')}</p>
    <div class="study-note">
      <h3>${t('INTACT learns how to act on a goal','INTACT 让模型从目标直接推导动作')}</h3>
      <p>${t('Instead of searching many action sequences at execution time, INTACT learns a mapping from an intended change to an action. Its Direct mode reached 95.61% mean success across four visual-control tasks. That number belongs to the paper’s evaluation and cannot be assigned to the December robot footage.', '传统规划器在执行时搜索许多候选动作。INTACT 把“要发生什么变化，就该采取什么动作”放进训练过程。在论文的四项视觉控制任务上，Direct 模式的宏平均成功率为 95.61%。这个数字对应论文中的评测，不能移用为十二月真机录像的成功率。')}</p>
      <div class="sources"><a href="https://arxiv.org/abs/2607.26056v2">${t('INTACT · July 28, revised December 3','INTACT · 7 月 28 日首发，12 月 3 日修订')}</a><a href="https://github.com/zju3dv/INTACT-JEPA">${t('Code','代码')}</a></div>
    </div>
    <div class="study-note">
      <h3>${t('SADL targets representation collapse','SADL 试图阻止表征坍缩')}</h3>
      <p>${t('A model can produce almost identical features for different scenes. A later projection can make those features look more varied again, hiding the loss of information. SADL adds a constraint at the encoder when it cannot supply the differences the projection needs.', '面对不同场景，编码器可能给出几乎相同的特征。后面的投影层又可能把微小的差异放大，掩盖前面丢掉的信息。SADL 在编码器提供的差异不足以满足投影层需求时，给编码器本身增加约束。')}</p>
      <div class="sources"><a href="https://arxiv.org/abs/2611.21596v2">${t('SADL · November 16, revised December 17','SADL · 11 月 16 日首发，12 月 17 日修订')}</a><a href="https://github.com/zju3dv/SADL">${t('Code','代码')}</a></div>
    </div>
    <figure class="experiment audit" id="seed-audit">
      <h3>${t('If the rank never dropped, did every task succeed?', '没观察到秩下降，任务就都成功了吗？')}</h3>
      <p>${t('Ten seeds, four tasks, one epoch of LeWM training. Compare rank drops with control success for the same three settings.', 'LeWM 在四项任务上联合训练一轮，共十个随机种子。切换指标，比较同一组训练设置下的秩下降事件和控制成功率。')}</p>
      <div class="choices" role="group" aria-label="${t('Choose the metric','切换指标')}" hidden>
        <button data-metric="drops" aria-pressed="true">${t('Rank drops','秩下降事件')}</button>
        <button data-metric="success" aria-pressed="false">${t('Task success','控制成功率')}</button>
      </div>
      <div class="bars">
        ${rows.map(([name, count, sr])=>`<div class="condition">
          <b>${name}</b>
          <div class="measure" data-value="drops">
            <div class="seeds" aria-hidden="true">${Array.from({length:10}, (_,i) => i < count ? '<i class="drop"></i>' : '<i></i>').join('')}</div>
            <strong>${count} / 10</strong>
          </div>
          <div class="measure" data-value="success">
            <div class="success-rate" aria-hidden="true"><i style="width:${sr}%"></i></div><strong>${sr}%</strong>
          </div>
        </div>`).join('')}
      </div>
      <p class="explain" aria-live="polite" data-value="drops">${t('Five of ten training seeds met the rank-drop criterion at baseline. Neither SADL variant recorded a drop. These marks show counts only, not which seeds failed.', '基线十次训练中有五次触发了秩下降判据。两种 SADL 方案均为零次。方格只表示总数，不对应具体种子。')}</p>
      <p class="explain" aria-live="polite" data-value="success">${t('Both variants show zero drops, yet their average task success rates are 64.97% and 66.67%. Those are separate measurements. The gap alone does not establish a reliable winner.', '两个方案的秩下降次数都是零，控制成功率却分别为 64.97% 和 66.67%。训练稳定与动作成功需要分别测量，仅凭这两个均值也不能断言哪种方案更好。')}</p>
      <figcaption><a href="https://arxiv.org/html/2611.21596v2#A4.T13">${t('SADL v2, Table 13','SADL 第二版，表 13')}</a>${t('. Both variants add SADL to Flash + SIGReg. The exc-only variant keeps just its excitation branch. Each run is paired with a same-seed reference using the explicit attention backend (MATH). A rank drop marks a decrease in effective dimensionality under the authors’ test. The rank can remain above zero. Control is the official Pure-CEM macro success rate.', '。两种 SADL 方案均基于 Flash + SIGReg，exc-only 只保留激励分支。每次训练都与使用相同种子、显式计算注意力的参照组（MATH）配对。秩下降指表征的有效维度按论文判据显著降低，不代表秩变为零。控制指标采用官方 Pure-CEM 宏平均成功率。')}</figcaption>
    </figure>
    <details class="aside-note" id="chance">
      <summary>${t('Could ten runs miss a real risk?', '十次都没遇到，以后还可能发生吗？')} <span aria-hidden="true">+</span></summary>
      <p>${t('As a thought experiment, assume independent runs with a fixed drop probability p. The chance of seeing no drops in ten runs is (1 − p)¹⁰. Try changing p. This is a hypothetical risk, not an estimate from SADL.', '做一个假想实验。设每次训练相互独立，秩下降概率都为 p，那么十次都没观察到的概率就是 (1 − p)¹⁰。拖动滑块试试。这里的 p 是假设值，不是从 SADL 估出来的风险。')}</p>
      <label for="risk">${t('Assumed risk per run','假设单次风险')} <b id="risk-label">10%</b></label>
      <input id="risk" type="range" min="0" max="50" value="10">
      <p>${t('Probability of observing 0/10','观察到 0/10 的概率')} <output for="risk">34.9%</output></p>
    </details>
    <aside class="viewpoint">
      <h3>${t('The comparison we want to see','VI-Lab 想看到的下一组对照')}</h3>
      <p>${t('Take the marker task. Train two policies on the same demonstrations with the same compute, camera timing and action horizon. Change only the predictive training objective. Shift the socket after the first miss, keep that shift identical for both policies, and record every attempt. Does the extra prediction help the robot recover before time runs out?', '以插笔为例，让两套策略使用相同的示范、算力、相机刷新频率和动作时域，只改变预测训练目标。第一次失手后，让笔筒移动一小段，两套策略遇到相同的位移，保留每次尝试。增加预测目标，能否让机器人更常在截止前补救成功？')}</p>
      <p>${t('That is our proposed test. Our ','这是我们提出的实验设想。站内的')}<a href="${home}blog/jepa/#puzzle">${t('V-JEPA 2 puzzle','V-JEPA 2 拼图')}</a>${t(' and the ','和下方的')}<a href="#current">${t('boat exercise','驾驶练习')}</a>${t(' illustrate two pitfalls in evaluation. Neither tests Sun’s policy.', '分别展示评测中的两种陷阱，两者都没有测量孙俊涵团队的策略。')}</p>
    </aside>
  </section>`
}

export function debate(ctx) {
  const {t} = ctx
  return `<nav class="reading-path" aria-label="${t('Topic sections','专题目录')}">
    <a href="#thread">${t('X discussion','X 讨论')}</a>
    <a href="#footage">${t('Robot footage','真机录像')}</a>
    <a href="#collapse">${t('Paper results','论文实验')}</a>
    <a href="#directions">${t('JEPA guide','技术路线')}</a>
    <a href="#reading">${t('Reading list','延伸阅读')}</a>
    <a href="#current">${t('Steer the boat','驾驶实验')}</a>
  </nav>${conversation(t)}${footage(ctx)}${audit(ctx)}`
}
