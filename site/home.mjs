import {dateLabel, maskTiles} from './layout.mjs'
import {readingLabel} from './reading.mjs'
import {question} from './jepa-debate.mjs'
import {collection} from './series/index.mjs'

export function homepage({t, zh, root, icon}, entries, translations, jepaMinutes) {
  const categories = [
    ['all', t('All', '全部')],
    ['models', t('Models', '模型')],
    ['agents', t('Agents', '智能体')],
    ['vision', t('Multimodal', '多模态')],
    ['robotics', t('Robotics', '机器人')]
  ]
  // Include the translated controls so changing language preserves the same search results.
  const aliases = (entry, other) => [
    entry.path, entry.terms, entry.date, other.title, other.kind, other.description, other.demo?.label,
    dateLabel(entry.date, !zh, 'short').replace(/<[^>]+>/g, ''), entry.idea, other.idea,
    entry.image === 'peg' ? 'UOC balanced sampling 平衡采样' : ''
  ].join(' ').replaceAll('&', '&amp;').replaceAll('"', '&quot;')
  const card = (entry, i) => `<article class="entry" data-group="${entry.group}" data-aliases="${aliases(entry, translations[i])}">
        <a href="${entry.path}">
          <div class="cover${entry.masked ? ' masked-cover' : ''}">
            <img src="${root}assets/thumbs/${entry.image}.webp" alt="${entry.alt}" loading="${i ? 'lazy' : 'eager'}" decoding="async">
            ${entry.masked ? maskTiles : ''}
          </div>
          <p class="meta">${entry.kind} <span></span> ${dateLabel(entry.date, zh, 'short')} ${readingLabel(t, icon, entry.minutes)}</p>
          <h3>${entry.title} ${icon('diagonal')}</h3>
        </a>
        <p class="summary">${entry.description}</p>
        ${entry.demo ? `<a class="quick" href="${entry.path}#${entry.demo.id}">${icon('play')}${entry.demo.label}</a>` : ''}
      </article>`

  return {
    title: t('Vision Intelligence — VI-Lab', 'Vision Intelligence 视觉智能实验室 — VI-Lab'),
    description: t('Interactive essays on large language models, AI agents, vision, and robotics from Vision Intelligence.', 'Vision Intelligence 的双语互动博客。通过可以亲手操作的实验，探索大模型、智能体、多模态和机器人研究。'),
    cover: 'vision-intelligence',
    script: 'landscape',
    content: `    <section class="hero" aria-labelledby="name">
      <div class="landscape" aria-hidden="true">
        <img width="1832" height="859" srcset="${root}assets/terrain-small.webp 1120w, ${root}assets/terrain.webp 1832w" sizes="(max-width: 760px) 118vw, 100vw" src="${root}assets/terrain.webp" alt="" fetchpriority="high">
        <canvas></canvas>
      </div>
      <div class="shell hero-text">
        <h1 id="name">Vision Intelligence</h1>
        <p>${t('Interactive essays and experiments on how machines see, learn, and act.', '在双语文章里亲手做实验，<br>探索机器如何感知、学习与行动。')}</p>
        <div class="hero-links">
          <a class="pill" href="${collection}">${t('50 AI experiments','50 个 AI 互动实验')} ${icon('arrow')}</a>
          <a class="plain-link feature-link" href="topics/jepa/">${t('JEPA solved?', 'JEPA 解决了吗？')} ${icon('arrow')}</a>
        </div>
      </div>
      <button class="motion" aria-label="${t('Pause animation','暂停动画')}" hidden>${icon('pause')}${icon('play')}</button>
    </section>

    <section class="shell latest" id="blog" aria-labelledby="recent">
      <div class="section-heading">
        <h2 id="recent" tabindex="-1">${t('All posts','全部文章')}</h2>
        <label class="search" hidden>${icon('search')}<input type="search" autocomplete="off" maxlength="100" aria-label="${t('Search posts','搜索文章')}" placeholder="${t('Search in English or 中文','用中文或英文搜索')}"></label>
      </div>
      <div class="browse" hidden>
        <div class="filters" role="group" aria-label="${t('Filter posts','筛选文章')}">
          ${categories.map(([key, name]) => `<button data-filter="${key}" aria-pressed="${key === 'all'}">${name}</button>`).join('')}
        </div>
        <span role="status" id="results"></span>
      </div>
      <div class="no-results" hidden>
        <p>${t('No stories match this search and topic.','这个分类下没有匹配的文章。')}</p>
        <button class="plain-link">${t('Clear search and filters','清除搜索和筛选')} ${icon('arrow')}</button>
      </div>
      <div class="entries">
        ${entries.map(card).join('\n        ')}
      </div>
      <nav class="pages" aria-label="${t('Post pages','文章翻页')}" hidden></nav>
    </section>

    <section id="topics" class="shell focus" aria-labelledby="focus-title">
      <h2 id="focus-title">${t('Topics','专题')}</h2>
      <a class="topic-link" href="${collection}">
        <img src="${root}assets/moving-dot.webp" alt="" width="1376" height="860" loading="lazy">
        <div>
          <h3>${t('50 AI experiments to try','50 个 AI 互动实验')}</h3>
          <p>${t('Search for a faint planet, follow a cup through five swaps or put 32 agents on a deadline. Explore our guide to models, agents, multimodal AI and robotics.', '从旧星图里追踪候选矮行星，跟住五次换杯，或者给 32 个智能体设一道时限。按方向浏览本期的模型、智能体、多模态和机器人研究。')}</p>
          <span class="plain-link">${t('Browse the collection','浏览这 50 篇')} ${icon('arrow')}</span>
        </div>
      </a>
      <a class="topic-link" href="topics/jepa/">
        <img srcset="${root}assets/jepa-blocks-small.webp 792w, ${root}assets/jepa-blocks.webp 1536w" sizes="(max-width: 760px) 90vw, 46vw" src="${root}assets/jepa-blocks.webp" alt="" width="1536" height="1024" loading="lazy">
        <div>
          ${readingLabel(t, icon, jepaMinutes)}
          <h3>${question(t)}</h3>
          <p>${t('What did Junhan Sun claim on X? Follow the replies, watch the INTACT-Zero recording, and check what the experiments actually measured.', '孙俊涵在 X 上说的“彻底解决”指什么？读原帖和后续回复，看 INTACT-Zero 录像，再动手核对论文里的两组数字。')}</p>
          <span class="plain-link">${t('Explore the topic','进入专题')} ${icon('arrow')}</span>
        </div>
      </a>
    </section>

    <section class="shell about" id="about" aria-labelledby="about-title">
      <img srcset="${root}assets/gripper-small.webp 792w, ${root}assets/gripper.webp 1536w" sizes="(max-width: 760px) 90vw, 46vw" src="${root}assets/gripper.webp" width="1536" height="1024" alt="${t('A blue point-cloud gripper holding an orange cube','蓝色点云构成的机械夹爪正夹住橙色方块')}" loading="lazy">
      <div>
        <h2 id="about-title">${t('About VI-Lab','关于 VI-Lab')}</h2>
        <p>${t('Vision Intelligence is a research lab studying how machines make sense of the physical world.', 'Vision Intelligence 是一家研究机器如何理解物理世界的实验室。')}</p>
        <p>${t('We turn questions from the AI community into experiments you can try. We write in English and Chinese, sharing our own research alongside our take on papers that caught our attention.', '我们把 AI 社区正在讨论的问题做成可以亲手尝试的实验。这里有实验室的原创研究，也有我们对前沿论文的解读和判断。每篇文章都有中英两个版本。')}</p>
        <a class="quick" href="blog/balanced-sampling/">${t('Our first paper on robot recovery', '创刊研究 · 机器人失手后，如何再试一次')} ${icon('arrow')}</a>
      </div>
    </section>`
  }
}
