import {article, repo} from './layout.mjs'

export const meta = t => ({
  path: 'blog/jepa/',
  title: t('What does JEPA see behind a mask?', '遮住画面之后，JEPA 看见了什么？'),
  description: t('Play a missing-piece game against V-JEPA 2. Then see how far you can get by looking only at the seam.', '和 V-JEPA 2 玩一局拼图。再试试一个只看接缝的简单规则，看它能不能赢过你和模型。'),
  kind: t('Essay', '观点文章'),
  group: 'vision',
  authors: 'VI-Lab',
  date: '2026-12-26',
  image: 'kingfisher',
  cover: 'jepa',
  demo: {id:'puzzle', label:t('Play the puzzle','挑战拼图')},
  masked: true,
  topic: {path: 'topics/jepa/', label: t('JEPA on X', 'JEPA 热议专题')},
  alt: t('A blue and orange kingfisher about to dive into a river', '一只蓝橙相间的翠鸟正要俯冲入水'),
  script: 'jepa'
})

export function render(ctx, post, next) {
  const {t, root, home, icon} = ctx
  const sections = {
    play: t('Find the missing piece','找出缺失的图块'),
    target: t('What JEPA predicts','JEPA 预测什么'),
    seam: t('A shortcut','藏在接缝里的捷径'),
    doubt: t('Our take','我们的看法'),
    method: t('Try it yourself','复现实验')
  }
  const body = `
    <section id="play">
      <h2>${t('Can you spot the mirrored tram?', '你能分清电车有没有被翻转吗？')}</h2>
      <p>${t('Look at the tracks, the reflection in the windows, or the way the shadows fall. One of the three tiles comes from the original scene. One is its mirror image. The last is from somewhere else entirely.', '看看轨道的走向、车窗的反光，还有影子落在哪一边。三块拼图里，一块来自原图，一块左右翻转过，还有一块来自完全不同的场景。')}</p>
      <p>${t('Pick the original. Once you’ve guessed, you can see which tile scored highest against V-JEPA 2’s prediction. Change the size of the hole, or keep the same outer rim on every tile to make the puzzle harder.', '选出原图。作答之后，看看哪一块和 V-JEPA 2 的预测最接近。你可以改变缺口大小，也可以让三块拼图共用相同的外沿，提高难度。')}</p>
      <figure class="experiment wide" id="puzzle">
        <div class="tally" hidden>
          <span>${t('First picks','首次作答')} <b id="played">0 / 9</b></span>
          <span>${t('You','你')} <b id="human">0</b></span>
          <span>V-JEPA 2 <b id="model">0</b></span>
          <button id="reset-game">${t('Reset','重新开始')}</button>
        </div>
        <div class="game-controls">
          <label>${t('Scene','场景')}
            <select id="scene">
              <option value="tram">${t('Tram','电车')}</option>
              <option value="sail">${t('Sailboat','帆船')}</option>
              <option value="kingfisher">${t('Kingfisher','翠鸟')}</option>
            </select>
          </label>
          <label>${t('Mask','遮挡区域')}
            <select id="size"><option value="6">6 × 6</option><option value="10" selected>10 × 10</option><option value="14">14 × 14</option></select>
          </label>
          <label class="rim"><input type="checkbox" id="rim"> ${t('Keep the rim','保留外沿')}</label>
        </div>
        <div class="load-warning" hidden role="status">
          <span></span><button class="action" id="try-again">${t('Try again','重试')}</button>
        </div>
        <div class="game-board">
          <div>
            <div class="masked-image">
              <img id="full-scene" src="${root}assets/tram.webp" alt="${t('A square center hidden in the street scene','街景中央的正方形区域被遮住')}">
              <div class="hole"><b>?</b></div>
              <canvas width="448" height="448" id="cell-map" hidden></canvas>
            </div>
            <div class="map-tools" hidden>
              <button id="show-map" aria-pressed="false">${t('Show similarity map','显示相似度图')}</button>
              <span class="map-scale" hidden>0 <i></i> 1</span>
            </div>
          </div>
          <div class="game-right">
            <h3>${t('Which tile fits?', '哪一块是原图？')}</h3>
            <div class="score-options" hidden>
              <label for="metric">${t('Rank by', '评分方式')}</label>
              <select id="metric">
                <option value="cosine">${t('Model similarity', '模型相似度')}</option>
                <option value="seam">${t('Edge color gap', '外沿色差')}</option>
                <option value="inner_seam">${t('Inner color gap', '内圈色差')}</option>
              </select>
            </div>
            <div class="picks" role="group" aria-label="${t('Choose a tile', '选择图块')}">
              ${['A','B','C'].map(letter => `<button><span class="candidate-img"></span><b>${letter}</b><small></small></button>`).join('')}
            </div>
            <div id="judgement" aria-live="polite">${t('Loading the tiles…', '正在加载图块…')}</div>
            <button id="next" class="action">${t('Next puzzle','下一题')} ${icon('arrow')}</button>
          </div>
        </div>
        <figcaption>${t('Three generated images, three mask sizes. Only the first pick per scene and size counts for both players. Each scene has 16 × 16 patches. After a guess, select another tile to compare it or turn on the map. Darker blue means a closer feature match at that position. All model scores were computed in advance.', '三张合成图，每张图有三种遮挡大小。双方每题只计首次作答，答对得一分。整张方图分成 16 × 16 个小格。答题后可切换图块进行比较，也可以打开相似度图。蓝色越深，该位置的特征越接近预测。所有模型分数均已离线计算。')}</figcaption>
      </figure>
    </section>

    <section id="target">
      <h2>${t('An answer without a picture', '答案为什么不是一张图？')}</h2>
      <p>${t('If you were restoring a photograph, every pixel would matter. But to decide when to close a gripper, you might care much more about the edge of an object than the exact pattern on its surface. Which details should a model learn to preserve?', '修复一张照片时，每个像素都很重要。可要判断夹爪何时闭合，物体边缘的位置往往比表面的花纹更关键。模型应该学会保留哪些细节？')}</p>
      <p>${t('JEPA stands for <strong>Joint-Embedding Predictive Architecture</strong>[@lecun2022]. The prediction and its target live in a shared space of learned features. In <a href="https://arxiv.org/pdf/2301.08243#page=3">I-JEPA</a>, the context encoder sees visible patches. A predictor receives those features and the positions to predict. A second encoder processes the whole image to supply targets at those positions. Its weights slowly follow the context encoder through a moving average.', 'JEPA 是<strong>联合嵌入预测架构</strong>[@lecun2022]。预测值和目标值都位于模型学到的同一个特征空间。以 <a href="https://arxiv.org/pdf/2301.08243#page=3">I-JEPA</a> 为例，上下文编码器只看露出的图块。预测器拿到这些特征和需要预测的位置。另一个编码器读取完整图像，提供对应位置的目标特征，它的参数通过移动平均跟随上下文编码器更新。')}</p>
      <figure class="encoding">
        <div><div class="input-photo"><img src="${root}assets/sail.webp" loading="lazy" alt="${t('A sailboat with the center hidden','中心被遮住的帆船图')}"><i></i></div><b>${t('Visible context','可见区域')}</b><small>${t('Predict the hidden features','预测遮挡区特征')}</small></div>
        ${icon('arrow')}
        <div><canvas id="example-map" width="320" height="320" role="img" aria-label="${t('Similarity of predicted and observed features for each hidden patch','各个遮挡位置预测特征与目标特征的相似度')}"></canvas><b>${t('Compare','逐格比较')}</b><small>${t('Cosine similarity','余弦相似度')}</small></div>
        ${icon('arrow','back-arrow')}
        <div><img src="${root}assets/sail.webp" loading="lazy" alt="${t('The original red sailboat on the water','原图中的红帆船')}"><b>${t('Full candidate','完整候选图')}</b><small>${t('Encode the target','编码目标特征')}</small></div>
        <figcaption>${t('Our probe compares the two feature vectors at every hidden location. The middle grid shows measured similarities for the original sailboat with a 10 × 10 mask. The colors encode scores. The model never drew a sail.', '实验逐格比较遮挡区中的两个特征向量。中间的网格展示帆船原图在 10 × 10 遮挡下的实测相似度。网格颜色代表分数，不能把它当作模型重建的船帆。')} [@jepascores]</figcaption>
      </figure>
      <p>${t('We used the V-JEPA 2 architecture[@2506.09985] with the released <a href="https://huggingface.co/facebook/vjepa2-vitl-fpc64-256">V-JEPA 2 ViT-L</a> checkpoint with a repeated still image. The predictor produces one vector per hidden patch. We place each candidate tile in the hole, encode the completed image, and compare its vectors with the prediction. We rank candidates by mean cosine similarity. The score measures similarity. You cannot read 0.56 as a 56% chance of being correct.', '这次游戏采用 V-JEPA 2 架构[@2506.09985]和公开的 <a href="https://huggingface.co/facebook/vjepa2-vitl-fpc64-256">V-JEPA 2 ViT-L</a> 权重，把同一帧输入两次。预测器为每个被遮住的小格输出一个向量。我们依次填上候选图块，编码完整图片，再用对应位置的向量与预测做比较，按平均余弦相似度排序。0.56 是相似度，不能解读为 56% 的正确概率。')}</p>
    </section>
    <section id="seam">
      <h2>${t('Nine out of nine. What did we actually test?', '九题全对，我们到底测到了什么？')}</h2>
      <p>${t('With the plain cut, the model gave the highest score to the original in every puzzle. That sounded promising until we tried a baseline that knows nothing about birds, boats, or trams. It compares the colors of adjacent pixels across the four sides of the cut and chooses the smallest average jump.', '直接裁切图块时，九道题里原图的得分都是最高的。听起来不错。于是我们试了一个完全不懂翠鸟、帆船和电车的办法。只看缺口四条边上相邻像素的颜色，选平均色差最小的图块。')}</p>
      <p><strong>${t('That rule got all nine right too.', '这个规则也答对了全部九题。')}</strong> ${t('So we kept a 16-pixel rim of the original inside each tile. All three options now touch the outside with exactly the same pixels. Try the three comparisons below.', '于是我们把每个图块最外侧的 16 像素保留为原图。三个选项与外面接触的像素完全相同。切换下面的三组对照，看看哪里变了。')}</p>
      <figure class="experiment" id="scoreboard">
        <h3>${t('Move the seam detector','移动接缝检测线')}</h3>
        <div class="choices" role="group" aria-label="${t('Comparison','对照条件')}">
          <button data-test="raw" aria-pressed="true">${t('Plain cut','直接裁切')}</button>
          <button data-test="rim" aria-pressed="false">${t('Same rim','保留外沿')}</button>
          <button data-test="inside" aria-pressed="false">${t('Check inside','检测内圈')}</button>
        </div>
        <div class="score-wrap">
          <div class="seam-picture"><img src="${root}assets/tram.webp" loading="lazy" alt="${t('Tram with a guide to the measured boundary','电车图上的检测边界')}"><i></i></div>
          <div class="score-blocks" aria-live="polite">
            <div><span>V-JEPA 2</span><b id="network-n">9 / 9</b><div id="network-grid"></div></div>
            <div><span>${t('Color rule','色差规则')}</span><b id="edge-n">9 / 9</b><div id="edge-grid"></div></div>
          </div>
        </div>
        <p id="test-note" aria-live="polite">${t('Both pick the original every time. The white line shows the boundary checked by the color rule.', '两种方法每次都选中原图。白线标出了色差规则检查的边界。')}</p>
        <figcaption>${t('Symbols show whether the original was the unique top choice. A dash means a tie. Pick any symbol to open that puzzle. The groups are kingfisher, tram and sailboat. Each runs from 6 to 10 to 14 patches.', '对勾表示原图独占第一，叉号表示其他图块领先，横线表示并列。点击任意符号可打开对应题目。三组依次为翠鸟、电车、帆船，各组遮挡宽度依次为 6、10、14 格。')} [@jepascores]</figcaption>
      </figure>`
  const conclusion = `
      <p>${t('With a shared rim, the color rule ties all three candidates nine times. The model still picks the original in seven cases. On the 10 × 10 tram, it narrowly prefers the mirrored center, 0.5660 to 0.5640. On the 6 × 6 sailboat, the patch from the kingfisher wins, 0.5790 to 0.5531.', '保留外沿之后，色差规则九次都给出三方并列，模型仍有七次把原图排在第一。电车遮挡 10 × 10 格时，镜像以 0.5660 略胜原图的 0.5640。帆船遮挡 6 × 6 格时，来自翠鸟的图块以 0.5790 胜过原图的 0.5531。')}</p>
      <p>${t('There’s one more catch. We moved the cut inward when we added that rim. Give the simple rule the new location and it’s back to nine out of nine. We know exactly where the edit was made, so the rule has an advantage. We still don’t know which cues the network used.', '还有个细节。加上外沿时，我们其实把拼接线向内移动了。把新位置告诉色差规则，它又能九题全对。这个规则占了提前知道编辑位置的便宜。仅凭这些分数，我们依然无法断定神经网络究竟用了哪些线索。')}</p>
    </section>
    <section id="doubt">
      <h2>${t('What would change our minds?', '什么样的证据能说服我们？')}</h2>
      <aside class="viewpoint">
        <h3>${t('Our take','VI-Lab 的看法')}</h3>
        <p>${t('A satisfying puzzle can be a poor test of understanding. Here, a few pixels near a cut can reveal the answer. For a robot, we would ask a different question. If two scenes look almost identical but need opposite actions, does the representation keep the detail that changes the decision?', '好玩的谜题，未必适合检验理解能力。这次只靠接缝附近的几个像素就能找到答案。对机器人，我们更想追问的是，两幅画面几乎一样，却需要采取相反动作时，表征能否保留那个足以改变选择的细节？')}</p>
      </aside>
      <p>${t('Take our <a href="../balanced-sampling/#retry">peg insertion task</a>[@yin2026balanced]. A miss with room to retry can look almost identical to a miss at the feeder’s limit. We would pair those states, vary the background independently, and score how often a planner chooses the better controller. That is an experiment we would like to run. This puzzle only tests how a frozen predictor ranks edited stills.', '以我们的<a href="../balanced-sampling/#retry">方销插孔任务</a>[@yin2026balanced]为例，一次仍可重试的失败，和一次刚好耗尽送料台行程的失败，看起来可能几乎一样。我们想把这两种状态配成一对，另外独立改变背景，统计规划器选中更优控制器的次数。这是待验证的设想。上面的拼图只检验冻结的预测器如何给编辑过的静态图片排序。')}</p>
      <p>${t('Going from a missing patch to an action takes another step. <a href="https://arxiv.org/abs/2506.09985">V-JEPA 2-AC</a> uses robot trajectories to learn the consequences of actions. In our <a href="../../topics/jepa/#current">interactive JEPA guide</a>, you can steer a boat twice and see why a fair comparison also has to account for the current.', '从补全特征到规划动作，中间还隔着一步。<a href="https://arxiv.org/abs/2506.09985">V-JEPA 2-AC</a> 借助机器人轨迹学习动作的后果。在<a href="../../topics/jepa/#current">互动专题</a>里，你可以试着驾驶一艘船，看看为什么比较两次操舵效果时，还得管住水流这个变量。')}</p>
    </section>
    <section id="method">
      <h2>${sections.method}</h2>
      <p>${t('We used three AI-generated scenes and a frozen model. The nine puzzles reuse the same images, so the counts describe this game alone. A small color difference or a narrow cosine margin says little about real video prediction or robot control.', '我们使用三张 AI 生成的场景图和冻结的模型。九道题重复使用同一组图片，计数只描述这组拼图。接缝色差和微小的余弦分差都不足以衡量真实视频预测或机器人控制能力。')} ${t('The model implementation is pinned to Transformers 5.13.0[@transformers].', '模型实现固定在 Transformers 5.13.0 版[@transformers]。')}</p>
      <details class="aside-note">
        <summary>${t('How we hid the answer','如何避免泄漏答案')} ${icon('plus')}</summary>
        <p>${t('We center-cropped each image to a square, resized it to 256 × 256, and duplicated it to form one two-frame tubelet. For a 10 × 10 hole we removed the 100 hidden tokens before the first encoder attention layer and kept the coordinates of the other 156. Swapping the center among all five variants gave exactly the same predicted vectors on our CPU run.', '每张图先取中央正方形，缩放到 256 × 256，再复制成两帧，构成一个时间单元。以 10 × 10 的缺口为例，我们在编码器第一层注意力之前移除 100 个被遮挡的图块，保留其余 156 个的位置坐标。在本次 CPU 运行中，同一缺口的五种内容产生完全一致的预测向量。')}</p>
        <p>${t('For scoring, the same released encoder saw each finished candidate separately. We averaged the per-patch cosines on just the hidden square, including the shared rim when present. The color rule averages absolute RGB differences across adjacent pixel pairs on all four sides. The game uses our own ranking procedure and static images, outside the original video benchmark.', '评分时，同一发布版编码器单独读取每张完整候选图。我们仅在遮挡区内逐格计算余弦相似度并取平均，保留外沿时也计入外沿。色差规则则对正方形四条边两侧相邻像素的 RGB 绝对差取平均。这里的排名方法是我们为静态图片设计的，和原论文的视频评测分开解读。')}</p>
      </details>
      <div class="actions">
        <a class="pill" href="${repo}/blob/main/experiments/score_jepa.py">${t('Experiment code','实验代码')} ${icon('diagonal')}</a>
        <a href="${root}assets/experiment/jepa.json" download>${t('Download scores','下载实验分数')}</a>
        <a href="${home}topics/jepa/">${t('JEPA reading guide','JEPA 阅读专题')}</a>
      </div>
    </section>`
  return article(ctx, post, sections, body + conclusion, next)
}
