import {article} from './layout.mjs'

export const meta = t => ({
  path: 'blog/glm-loop/',
  title: t('How does GLM-5.4 turn 78 layers into 106 steps?', 'GLM-5.4 的 78 层怎样跑出 106 层？'),
  description: t('Follow one token through the same weights twice. Then find out how much shorter an answer would have to get to pay for the extra pass.', '跟着一个词元走完两轮共享层。多算了一轮，回答要缩短多少，才能抵消这笔开销？'),
  authors: 'VI-Lab',
  date: '2026-12-27',
  kind: t('Architecture', '模型架构'),
  group: 'models',
  demo: {id: 'loop-track', label: t('Trace a token', '追踪词元')},
  image: 'glm-loop', cover: 'glm-loop', script: 'glm-loop', style: 'glm-loop',
  alt: t('An orange ball on a looping blue glass track', '蓝色玻璃回环轨道上的橙色球')
})

export function render(ctx, post, next) {
  const {t, icon} = ctx
  const config = 'https://huggingface.co/zai-org/GLM-5.4/blob/e123c583d8cea643b7fec941d9b4b925a4ca4c2b/config.json'
  const overview = 'https://docs.z.ai/guides/llm/glm-5.4'
  const sections = {
    route: t('The 55th step', '第 55 步'),
    update: t('A second look', '再看一次'),
    bill: t('The cost of a loop', '多走一轮的代价'),
    test: t('What to measure', '值得测什么')
  }
  const rows = [
    [0, 26, t('Entry','前段')],
    [26, 28, t('Shared','共享段')],
    [54, 24, t('Exit','后段')]
  ]
  const body = `
    <section id="route">
      <h2>${t('Which layer runs after layer 53?', '第 53 号层之后，轮到谁？')}</h2>
      <p>${t('The answer depends on when you ask. On the first visit, GLM-5.4 goes back to layer 26. On the second, it moves on to 54. A profiler would record two calls to the same layer, with a different input each time.', '这要看你问的是哪一次。第一次经过 53 号层，GLM-5.4 会回到 26 号层。第二次经过，它才进入 54 号层。在执行记录里，同一层会出现两次，收到的输入也不同。')}</p>
      <p>${t('Z.ai <a href="https://huggingface.co/zai-org/GLM-5.4/commits/main">published the weights on December 23, 2026</a>. The <a href="' + config + '">text configuration</a> lets us reconstruct the route. Its 78 decoder layers split into 26 at the entrance, 28 in the middle and 24 at the exit. Only the middle group runs twice. We count the text backbone here, leaving out the vision encoder and the auxiliary prediction head.', '智谱于 <a href="https://huggingface.co/zai-org/GLM-5.4/commits/main">2026 年 12 月 23 日开放权重</a>。从<a href="' + config + '">文本模型配置</a>可以还原出路线。78 个解码层分成前段 26 层、中段 28 层和后段 24 层。只有中段走两遍。这里统计文本主干，视觉编码器和辅助预测头单独计算。')} ${t('The base GLM-5 report[@2602.15763] provides the architectural background. The pass counts here come from version 5.4.', '基座模型的架构背景见 GLM-5 报告[@2602.15763]。这里的执行次数取自 5.4 版本。')}</p>
      <figure id="loop-track" class="experiment glm-figure">
        <h3>${t('Take the next step', '往前走一步')}</h3>
        <p>${t('Start at step 54. Move one step forward, then jump to 82 and try again.', '从第 54 步开始，往前走一步。再跳到第 82 步，重复同一个动作。')}</p>
        <svg class="glm-track" viewBox="0 0 460 231" role="img" aria-labelledby="loop-desc">
          <title id="loop-desc">${t('Each bar represents one physical layer. The orange marker moves back to the start of the middle row at step 55.', '每根短柱代表一个物理层。第 55 步时，橙色标记回到中间一排的起点。')}</title>
          <defs>
            <marker id="loop-tip" orient="auto" markerWidth="6" markerHeight="6" refX="4" refY="3">
              <path fill="context-stroke" d="M0 0 5 3 0 6Z"/>
            </marker>
          </defs>
          <g fill="none" stroke-width="2" marker-end="url(#loop-tip)" stroke="#8399b4">
            <path d="M389 38h30q11 0 11 12v6q0 12-11 12H41q-16 0-16 14v5"/>
            <path d="M418 104h11q18 0 18 18v33q0 18-18 18H39q-14 0-14 12v3"/>
            <path class="return" d="M418 104q12 0 12 12v11q0 12-12 12H25q-15 0-15-15v-5q0-7 5-10"/>
          </g>
          ${rows.map(([start, count, label], r) => `
          <g transform="translate(21 ${[25,91,197][r]})">
            <text x="12" y="-8">${label} · ${start}–${start + count - 1}</text>
            ${Array.from({length:count},(_,i) => `<rect x="${i * 14.3}" width="9" height="26" rx="3"/>`).join('')}
          </g>`).join('')}
          <text x="224" y="161" text-anchor="middle" class="turn-label">${t('Second pass through 26–53', '第二轮再次经过 26–53 号层')}</text>
          <circle id="loop-token" r="8" cx="411.6" cy="104"/>
        </svg>
        <div class="glm-counter">
          <label for="visit">${t('Step','执行步')} <output id="step-no" for="visit">54</output> / 106</label>
          <b id="layer-name" aria-live="polite"></b>
        </div>
        <div class="glm-controls">
          <button class="action" id="step-back" aria-label="${t('Previous step','上一步')}">${icon('arrow','back-arrow')}</button>
          <input id="visit" type="range" min="1" max="106" value="54">
          <button class="action" id="step-forward" aria-label="${t('Next step','下一步')}">${icon('arrow')}</button>
        </div>
        <div class="choices">
          <button data-step="54">${t('Step 54', '第 54 步')}</button>
          <button data-step="82">${t('Step 82', '第 82 步')}</button>
          <button data-step="106">${t('Finish', '走到终点')}</button>
        </div>
        <p id="layers-seen"></p>
        <figcaption>${t('Layer IDs start at 0. Steps start at 1. Blue marks layers visited at least once. This trace follows the published configuration, without running the model.', '层号从 0 开始，执行步从 1 开始。蓝色表示至少访问过一次的层。轨迹根据公开配置还原，页面不运行模型。')} [@glmconfig]</figcaption>
      </figure>
      <p>${t('Count distinct layers and you get 26 + 28 + 24 = 78. Count visits and you get 26 + 28 × 2 + 24 = <strong>106</strong>. All 28 extra visits happen before the decoder produces its next output. A user watching text stream in would never see a second draft.', '按层号去重，结果是 26 + 28 + 24 = 78。按执行次数统计，则是 26 + 28 × 2 + 24 = <strong>106</strong>。多出来的 28 步都发生在下一次输出之前。即使你盯着屏幕上逐字出现的回答，也看不到两份草稿。')}</p>
    </section>

    <section id="update">
      <h2>${t('Why does the same layer do different work?', '同一层为什么能做两次不同的工作？')}</h2>
      <p>${t('Imagine reading “bank” after “the river overflowed its”. By the second visit, the token already carries information gathered by the entire middle block. Even a fixed function can produce a different result when its own output comes back as input.', '读到 bank 一词，你或许会想到银行。若它前面紧挨着 the river overflowed its，河岸就更合理了。等它再次经过中段时，向量里已经带着上一轮从整段上下文中收集的信息。即使用同一个函数，把上次的输出送回去，结果也可能改变。')}</p>
      <p>${t('There is a practical complication. Writing a full update on every pass can let the magnitude of the hidden state grow too far. According to <a href="' + overview + '">Z.ai’s architecture notes</a>, each pass has its own gate for each token. The first tends to write cautiously and the second more strongly. The gate changes the size of the update. The released model still makes two passes.', '这里有个实际问题。每轮都把更新量全部写回去，隐藏状态的幅度可能越积越大。按<a href="' + overview + '">智谱的架构说明</a>，每轮都有独立的门控，逐词元决定写回多少。第一轮通常更克制，第二轮写入更多。门控调的是更新幅度，公开模型的循环次数仍固定为两轮。')}</p>
      <p>${t('The two passes also share memory. Attention reads stored keys and values, often called the KV cache. The second pass reuses the first pass’s sparse selection and keeps a separate window of 128 recent positions. A nearby word can appear in both streams. This distinction matters when pricing long contexts. Counting two complete copies of the history would overstate this part of the cache.', '两轮还会共享记忆。注意力会读取先前存下的键和值，这就是常说的 KV 缓存。第二轮复用第一轮选出的稀疏索引及对应的键值，同时为自己保留最近 128 个位置的窗口。近处的同一个词可能出现在两路信息中。估算长上下文的开销时，若把整段历史算两份，就会高估这部分缓存。')}</p>
    </section>

    <section id="bill">
      <h2>${t('Can a shorter answer pay for the loop?', '少写几行，能省回这一轮吗？')}</h2>
      <p>${t('Try a deliberately simple budget. Give every decoder layer visit the same price. Suppose a single-pass reference emits 1,000 tokens. It spends 78,000 visits. How many tokens could the two-pass route emit on that budget?', '先做一个刻意简化的预算。假设每执行一层都收同样的费用。单轮参照模型输出 1,000 个词元，花掉 78,000 次层执行。额度相同，双轮路线最多能输出多少个词元？')}</p>
      <figure class="experiment glm-figure" id="loop-budget">
        <h3>${t('Fit under the dashed line','试着刚好不超过虚线')}</h3>
        <p>${t('Find the longest reply that fits. Use the arrow keys to change one token at a time.', '找出额度内最长的回答。用方向键逐个增减词元。')}</p>
        <div class="glm-bars">
          <div>${t('One pass × 1,000 tokens', '单轮 × 1,000 词元')} <b>78,000</b></div>
          <div class="glm-bar"><i></i></div>
          <div>${t('Two passes × ', '双轮 × ')}<output for="reply" id="length">860</output> ${t('tokens','词元')} <b id="cost">91,160</b></div>
          <div class="glm-bar"><i id="spent"></i></div>
        </div>
        <input id="reply" type="range" min="400" max="1000" value="860" aria-label="${t('Two-pass reply length in tokens','双轮回答的词元数')}">
        <div class="choices">
          <button data-length="1000">${t('Same length','一样长')}</button>
          <button data-length="860">${t('14% shorter','缩短 14%')}</button>
          <button data-length="700">${t('30% shorter','缩短 30%')}</button>
        </div>
        <p id="bill-result" aria-live="polite"></p>
        <figcaption>${t('The bars count layer visits during decoding. This hypothetical comparison leaves out prompt processing, caching details and hardware costs.', '柱长表示解码阶段的层执行次数。这个假设对照省略了提示词处理、缓存实现和硬件成本。')}</figcaption>
      </figure>
      <details class="aside-note" id="loop-answer">
        <summary>${t('Check the arithmetic','核对答案')} ${icon('plus')}</summary>
        <p>${t('78,000 ÷ 106 ≈ 735.85. A reply of 735 tokens fits with 90 visits to spare. Token 736 would put us 16 visits over budget. In the continuous approximation, the required reduction is 1 − 78 / 106 ≈ 26.4%.', '78,000 ÷ 106 ≈ 735.85。输出 735 个词元，还剩 90 次层执行。再写第 736 个，就超出 16 次。忽略整数取整时，所需缩减幅度为 1 − 78 / 106 ≈ 26.4%。')}</p>
      </details>
      <p>${t('A tempting comparison comes from <a href="' + overview + '">Z.ai’s controlled study</a>. The team reports 10–14% shorter average outputs on most tested benchmarks, including GPQA Diamond[@2311.12022] and MMLU-Pro[@2406.01574]. That experiment used <strong>30B models</strong> with equal parameter counts, thinking enabled after 200K long-context supervised fine-tuning, and roughly 10% more total training compute for the looped model.', '有一组数据很容易被拿来直接比较。<a href="' + overview + '">智谱的对照实验</a>报告，在包括 GPQA Diamond[@2311.12022] 和 MMLU-Pro[@2406.01574] 在内的多数评测上，平均输出缩短了 10%–14%。这组实验用的是<strong>参数量相同的 30B 模型</strong>，经过 200K 长上下文监督微调后开启思考模式评测。循环版本的总训练计算量约多 10%。')}</p>
    </section>
    <section id="test">
      <h2>${t('What would we time?', '我们会怎么测？')}</h2>
      <aside class="viewpoint">
        <h3>${t('Our take','VI-Lab 的看法')}</h3>
        <p>${t('The 30B experiment measures answer length under a particular training recipe. Our arithmetic counts visits on the flagship’s route. Neither gives the seconds a user waits. We would give both systems the same tasks and hardware, set a quality floor, and compare time to a correct answer, including retries. The second pass could earn its keep by avoiding a single failed attempt.', '30B 实验测的是特定训练条件下的回答长度，前面的算术题统计旗舰模型路线中的层执行次数。两者都不能直接换算成用户要等几秒。我们会固定任务和硬件，给出合格标准，把重试也算进去，比较多久能拿到一份正确答案。多跑一轮的价值，可能恰好在于少重试一次。')}</p>
      </aside>
    </section>`
  return article(ctx, post, sections, body, next)
}
