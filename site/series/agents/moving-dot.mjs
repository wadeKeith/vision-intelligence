import {article} from '../../layout.mjs'
import {range, result} from './_plots.mjs'

export const meta = t => ({
  path: 'blog/moving-dot/',
  title: t('Hunting for a faint dot in the sky archives', '在旧星图里寻找一颗候选矮行星'),
  description: t('An AI-assisted search and a team at MIT arrived at the same faint object. Shift a stack of noisy exposures until the object comes into focus.', '一次由 AI 参与的搜索与 MIT 团队找到了同一个暗天体。试着平移一叠带噪曝光图，让微弱的光聚到一起。'),
  kind: t('Discovery', '科学发现'), group: 'agents',
  authors: 'VI-Lab', date: '2026-12-27',
  image: 'moving-dot', cover: 'moving-dot', alt: '',
  script: 'series/agents/moving-dot', style: 'series/agents/figures',
  demo: {id: 'stack', label: t('Align the sky', '对齐星空')}
})

export function render(ctx, post, next) {
  const {t} = ctx
  const sections = {
    archive: t('A narrow search', '搜索范围'),
    insight: t('A second telescope', '另一台望远镜'),
    takeaway: t('Keep a reserve', '留一份新证据')
  }
  const body = `
    <section id="archive">
      <h2>${t('A faint point in a crowded sky', '拥挤星野中的一个暗点')}</h2>
      <p>${t('The brightest thing in a telescope exposure can be a distraction. If you want a distant moving object, a perfectly sharp star is a strong signal for the wrong answer. You need a way to make the star blur and a nearly invisible speck stand still.', '在望远镜的一次曝光中，最亮的东西可能最碍事。想找一个遥远的移动天体，清晰的恒星反倒给出了一个强烈的错误答案。你得想办法让恒星变模糊，让那个几乎看不见的小点停住。')}</p>
      <p>${t('On December 8, 2026, astrophysics student Nolan Koblischke <a href="https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data">described a search</a> he gave Claude Fable 5.2. His ambitious target was the hypothetical Planet Nine. He also named a smaller prize, a bright dwarf planet candidate, and pointed to earlier work on stacking archival images[@2610.40106]. Within five hours the search had turned up a candidate for that second goal.', '2026 年 12 月 8 日，天体物理博士生 Nolan Koblischke <a href="https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data">讲述了一次搜索</a>。他给 Claude Fable 5.2 的目标是寻找假说中的第九行星。他也写下了一个小目标，找到一颗明亮的候选矮行星，还提示了已有的档案图像叠加工作[@2610.40106]。不到五小时，搜索就找到了符合第二个目标的候选。')}</p>
      <p>${t('TESS[@1406.0151] takes more than a thousand images of a patch over 27 days. If you simply add the images, light from a moving body spreads across different pixels. Guess a velocity first, shift every exposure back by the expected displacement and then add. A correct guess concentrates the light. The same stationary stars now draw trails.', 'TESS[@1406.0151] 在 27 天里会给一片天区拍下一千多张图像。直接相加，运动天体的光会散落在不同像素上。先猜一个速度，按预计位移把每张曝光图反向平移，再做叠加。猜得准，光就聚在一起，原本静止的恒星则会拉出轨迹。')}</p>
      <figure class="ag experiment" id="stack">
        <h3>${t('Bring the dot into focus','让暗点聚起来')}</h3>
        <p>${t('A source is hiding between the four marks. Adjust its assumed speed. Watch what happens when you remove the stationary stars.', '四个短线标记之间藏着一个光源。调整假设的移动速度，再试试减去静止恒星的影响。')}</p>
        <canvas id="sky-stack" width="144" height="80" role="img" aria-label="${t('Synthetic sky after shifting and stacking exposures','合成星野多次曝光平移叠加的结果')}"></canvas>
        ${range('speed',t('Horizontal pixels per exposure','每次曝光横移的像素'),-1,3,0,.1)}
        ${range('frames',t('Exposures','曝光张数'),1,25,21)}
        <label class="ag-check"><input id="subtract" type="checkbox"> ${t('Subtract known stars','减去已知恒星')}</label>
        ${result}
        <figcaption>${t('Synthetic detector, fixed noise samples, one moving Gaussian spot. The readout compares its expected central intensity to perfect alignment, excluding stars and noise. This is not a TESS image.', '教学用合成探测器，使用固定噪声样本和一个移动的高斯光斑。读数把目标在中心的预期亮度与完美对齐时比较，排除恒星和噪声。画面没有使用真实 TESS 图像。')}</figcaption>
      </figure>
    </section>
    <section id="insight">
      <h2>${t('More paths also mean more chances to be fooled', '试得越多，也越容易碰巧对上')}</h2>
      <p>${t('Set the speed to one pixel per exposure and the hidden source sharpens. With just one exposure, every guess scores equally. Real searches have a second complication. Koblischke reports that Claude tried up to 25,000 possible paths per field. Some line up leftover starlight by accident. Checking the brightest stack on the same images can reward a lucky alignment.', '把速度设为每张图一个像素，隐藏光源就会变清楚。只用一张图时，怎么猜都能拿到相同分数。真实搜索还有一道难题。按 Koblischke 的描述，Claude 在每个视场最多尝试 25,000 条轨迹，其中总有一些会碰巧把残留星光排成一线。在同一批图里挑最亮的叠加结果，很容易奖励运气。')}</p>
      <figure class="ag">
        <h3>${t('The order of evidence','证据的发现顺序')}</h3>
        <div class="ag-flow">
          <div><b>2019</b>TESS<small>${t('First candidate field','首次定位候选')}</small></div>
          <div><b>2022–23</b>TESS<small>${t('New positions','追踪后续位置')}</small></div>
          <div><b>2019</b>Subaru<small>${t('Held out of the fit','拟合时未使用')}</small></div>
        </div>
        <figcaption>${t('Selected checks from Koblischke’s account. Years date the observations. The Subaru exposure was old, but new to the orbit estimate.', '根据 Koblischke 自述选取的三个节点。年份代表观测时间。昴星团望远镜的底片虽然旧，对这次轨道估计却是新证据。')} [@planetpost]</figcaption>
      </figure>
      <p>${t('The most informative check came from a Subaru image taken on December 3, 2019. The orbit had been estimated without it. The object appeared where the fit predicted. An old file can provide a fresh test when it was never available to the search that proposed the answer.', '最有说服力的核对之一来自 2019 年 12 月 3 日昴星团望远镜的图像。轨道拟合时没有用它，图上的天体却出现在预测位置。只要提出答案时没见过那份数据，一张旧底片同样可以提供新的检验。')}</p>
      <p>${t('An MIT team led by Te Han independently found the same object, TESS TNO-2, in <a href="https://arxiv.org/abs/2611.18452">a broader survey</a>. Koblischke reports that the two groups subsequently combined observations to refine the orbit. The estimated diameter of 700–900 km depends on reflectivity[@planetpost]. The object remains a dwarf planet candidate. The original Planet Nine question stays open.', 'Te Han 带领的 MIT 团队在<a href="https://arxiv.org/abs/2611.18452">更大规模的巡天研究</a>中独立找到了同一天体 TESS TNO-2。按 Koblischke 的回顾，双方随后合并观测数据，改进了轨道估计。约 700 到 900 千米的直径估计依赖反射率[@planetpost]。它的身份仍是候选矮行星，最初的第九行星问题依然开放。')}</p>
    </section>
    <section id="takeaway" class="viewpoint">
      <h2>${t('Write the prediction before opening the archive', '先写下预测，再打开档案')}</h2>
      <p>${t('Our rule for an AI-assisted search would be to reserve an instrument or observing season. Log the predicted position and its tolerance before opening those files. If a failed check sends you back to change the model, label that archive as development data and reserve another test. A calendar date alone cannot protect a holdout.', '如果用智能体帮忙搜索，我们会预留一台设备或一个观测季的数据。打开文件前，先写下预测位置和误差容限。一旦核对失败后回头修改了模型，就把这份档案划入开发集，另留一份做检验。单靠观测日期，保护不了留出的样本。')}</p>
    </section>`
  return article(ctx, post, sections, body, next)
}
