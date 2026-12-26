import {article} from '../../layout.mjs'
import {choice, slider, bars} from './_visual.mjs'

export const meta = t => ({
  path: 'blog/clip-contract/',
  title: t('The suitcase that changed between shots', '镜头一切，行李牌就变了色'),
  description: t('Hide a suitcase for three shots. Can a continuity check catch its luggage tag changing color while the camera looks away?', '让行李箱消失三个镜头。行李牌在镜头外换了颜色，连续性检查能发现吗？'),
  kind: t('Video generation', '视频生成'), group: 'vision', authors: 'VI-Lab', date: '2026-12-27',
  image: 'clip-contract', cover: 'clip-contract', alt: '',
  script: 'series/vision/clip-contract', style: 'series/vision/vision',
  demo: {id: 'cuts', label: t('Track the suitcase', '追踪行李箱')}
})

export function render(ctx, post, next) {
  const {t} = ctx
  const sections = {
    cut: t('Ten shots','十个镜头'), claims: t('What the report measured','报告测了什么'),
    insight: t('A wrong color','错误的颜色'), takeaway: t('Continuity sheet','场记单')
  }
  const body = `
    <section id="cut">
      <h2>${t('Keep an eye on the yellow suitcase', '盯紧那只黄色行李箱')}</h2>
      <p>${t('A suitcase leaves an apartment, rolls through a station and arrives at a hotel. The director wants ten shots of nine seconds each. A blue luggage tag should stay on the handle all the way. The film opens with a clear view of the tag. At the station a crowd hides the case. By the time it reappears the tag is red.', '一只行李箱从公寓出发，经过车站，最后抵达酒店。导演想要十个镜头，每个九秒。提手上的蓝色行李牌应该全程保留。开场镜头拍清了牌子，到了车站，人群挡住了箱子。等它重新出现，行李牌竟然变红了。')}</p>
      <p>${t('Start with a common editing check. Compare the tag in every pair of neighboring shots where you can see both tags. Then let the checker remember the last clearly visible tag across a gap. Which cut changes the verdict?', '先做一项常见的剪辑检查。逐对比较相邻镜头，只检查两边都能看到行李牌的情况。再让检查程序记住遮挡前最后一次看清的牌子。哪一处衔接改变了判定？')}</p>
      <figure class="experiment v-chart" id="cuts">
        <h3>${t('Follow one prop through ten shots', '追踪十个镜头里的同一件道具')}</h3>
        <div id="negatives" class="v-reels"></div>
        ${choice('tag',t('Tag continuity','行李牌连续性'),[t('Keep blue','始终蓝色'),t('Switch to red','换成红色')],1)}
        ${slider('switchAt',t('First shot after the change','从第几个镜头开始换色'),2,10,6)}
        ${slider('hiddenShots',t('Shots obscured from shot 4','从第 4 镜头起遮挡几段'),0,5,3)}
        <div class="v-numbers">
          <span>${t('Adjacent matches','相邻镜头一致')}<b id="adjacent"></b></span>
          <span>${t('Across visible shots','所有可见衔接一致')}<b id="linked"></b></span>
          <span>${t('Blue tags seen','可见蓝牌')}<b id="blue-count"></b></span>
        </div>
        <p id="reel-note" class="v-status" aria-live="polite"></p>
        <figcaption>${t('VI-Lab storyboard. Each tile summarizes a nine-second shot. B and R mark blue and red. Gray represents occlusion. One check compares consecutive shot numbers. The other links consecutive sightings of the same case.', 'VI-Lab 虚构分镜，每格概括一个九秒镜头。B 为蓝色，R 为红色，灰色表示被遮挡。第一种规则只比较连续编号的镜头，第二种比较同一只箱子连续两次露面的镜头。')}</figcaption>
      </figure>
      <p>${t('At the default settings shots four through six hide the suitcase. All five eligible adjacent pairs agree. Link shot three to shot seven and the sixth comparison reveals the change. One extra comparison catches a failure that every local check missed. The tag is blue in just three of the seven visible shots.', '默认情况下，第四至第六个镜头挡住了行李箱。能查的五对相邻镜头全部一致。把第三个和第七个镜头接起来，第六次比较就暴露了变化。多做一次比较，便发现了所有局部检查都漏掉的错误。七次露面里，牌子只有三次是蓝色。')}</p>
    </section>
    <section id="claims">
      <h2>${t('A duration is easy to count', '时长很好量，连贯性呢？')}</h2>
      <p>${t('On December 16, 2026, the <a href="https://arxiv.org/abs/2612.25958">PixVerse-Omni technical report</a> described a model capable of generating up to 90 seconds at 2K resolution, with controls for up to 40 shots. Its <a href="https://arxiv.org/pdf/2612.25958#page=9">availability note</a> says inference capacity prevented the online platform from offering 90-second generation at the time of publication. A useful follow-up question for an editor is how often a promised detail survives the entire sequence.', '2026 年 12 月 16 日发布的 <a href="https://arxiv.org/abs/2612.25958">PixVerse-Omni 技术报告</a>介绍了最长 90 秒、2K 分辨率的视频生成能力，也提到最多可控制 40 个镜头。报告的<a href="https://arxiv.org/pdf/2612.25958#page=9">上线说明</a>写明，受推理资源限制，报告发布时线上平台尚未开放 90 秒生成。对剪辑师，紧接着的问题是，指定的细节有多少次能从开头一直保持到结尾？')}</p>
      <p>${t('The team built V-Pitfalls around 15 categories, including object continuity through occlusion and changes that should follow a physical event. Their comparison uses 297 prompts with complete scores across four systems. Three model judges rate each dimension on a five-point scale.', '团队构建的 V-Pitfalls 包含 15 类情况，涉及物体被遮挡后能否延续、物理事件之后应当发生什么变化等。四套系统的对照使用了 297 条评分齐全的提示词，三个模型评委按五分量表逐项打分。')}</p>
      <figure class="experiment v-chart">
        <h3>${t('The same videos, four questions', '同样一组视频，四个评分问题')}</h3>
        ${bars([[t('Visual realism','视觉真实感'),4.67],[t('Temporal consistency','时间一致性'),4.59],[t('Instruction following','指令遵循'),4.31],[t('Freedom from critical defects','无关键缺陷'),4.11]],5,' / 5')}
        <figcaption>${t('Four of the six mean ratings reported for PixVerse-Omni in','选取')} <a href="https://arxiv.org/pdf/2612.25958#page=11">${t('Table 3','表 3')}</a>${t('. Each judge has equal weight. The tag exercise uses a separate set of rules.', ' 中 PixVerse-Omni 六个维度里的四项均分，三个评委等权。行李牌实验的规则由我们自行设定。')}</figcaption>
      </figure>
    </section>
    <section id="insight">
      <h2>${t('A chain can agree on the wrong color','一串镜头可以一直错得很稳定')}</h2>
      <p>${t('Remove the occlusion and move the switch from shot two to shot ten. Both versions have eight matching transitions out of nine. In one, the prop is correct for one shot. In the other it is correct for nine. Counting transitions tells you how often the film changes its mind. Checking against the director’s reference tells you how long it stays wrong.', '去掉遮挡，把换色时刻从第二个镜头移到第十个。两版都有九次衔接中的八次保持一致。可在第一版里，道具只有一个镜头正确，另一版却有九个镜头正确。统计衔接检查的是影片改了几次主意，对照导演的样张才能看出错误持续了多久。')}</p>
      <p>${t('A five-point rating cannot tell us the probability that a specific tag survives forty cuts. Our example assumes we know the case is the same object after the crowd passes. Real footage makes identity association a separate challenge. Two passengers can own identical luggage.', '五分量表无法给出一块指定行李牌跨越四十次切镜后仍然正确的概率。练习中我们预先知道，人群过后出现的还是那只行李箱。实拍中，判断身份本身就是难题。两位旅客完全可以买到一模一样的箱子。')}</p>
    </section>
    <section id="takeaway" class="viewpoint">
      <h2>${t('Write a continuity sheet before rendering','渲染之前写好场记单')}</h2>
      <p>${t('Give each prop an identifier, its expected attributes and any scripted change times. Mark the last view before every occlusion and the first view after it. Report how many comparisons you could actually make. Then count visible seconds that violate the reference and flag uncertain identities for human review. This keeps a shot with no usable evidence from quietly improving a consistency score.', '给每件道具记录编号、预期属性和剧本允许它变化的时刻。标出每次遮挡前的最后一次露面和遮挡后的第一次露面。先报告实际能比较几次，再统计道具与样张不符的可见秒数，把身份不确定的镜头交给人复核。这样，缺乏证据的镜头就不会悄悄抬高一致性分数。')}</p>
    </section>`
  return article(ctx, post, sections, body, next)
}
