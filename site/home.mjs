import {dateLabel, maskTiles} from './layout.mjs'

export function homepage({t, zh, root, icon}, entries) {
  const card = entry => `<article class="entry" data-group="${entry.pdf ? 'research' : 'essay'}">
        <a href="${entry.path}">
          <div class="cover${entry.masked ? ' masked-cover' : ''}">
            <img src="${root}assets/${entry.image}.webp" alt="${entry.alt}">
            ${entry.masked ? maskTiles : ''}
          </div>
          <p class="meta">${entry.kind} <span></span> ${dateLabel(entry.date, zh)}</p>
          <h3>${entry.title} ${icon('diagonal')}</h3>
        </a>
        <p class="summary">${entry.description}</p>
      </article>`

  return {
    title: t('Vision Intelligence — VI-Lab', 'Vision Intelligence 视觉智能实验室 — VI-Lab'),
    description: t('Interactive essays and experiments from Vision Intelligence on machine perception, world models, and robotics.', 'Vision Intelligence 的双语互动博客。通过可以亲手操作的实验，探索机器感知、世界模型与机器人研究。'),
    cover: 'vision-intelligence',
    script: 'landscape',
    content: `    <section class="hero" aria-labelledby="name">
      <div class="landscape" aria-hidden="true">
        <img width="1832" height="859" src="${root}assets/terrain.webp" alt="" fetchpriority="high">
        <canvas></canvas>
      </div>
      <div class="shell hero-text">
        <h1 id="name">Vision Intelligence</h1>
        <p>${t('Interactive essays and experiments on how machines see, learn, and act.', '在双语文章里亲手做实验，<br>探索机器如何感知、学习与行动。')}</p>
        <a class="pill" href="#blog">${t('Explore the blog','探索博客')} ${icon('arrow','down')}</a>
      </div>
      <button class="motion" aria-label="${t('Pause animation','暂停动画')}" hidden>${icon('pause')}${icon('play')}</button>
    </section>

    <section class="shell latest" id="blog" aria-labelledby="recent">
      <div class="section-heading">
        <h2 id="recent">${t('Latest posts','最新文章')}</h2>
        ${entries.length > 1 ? `<div class="filters" role="group" aria-label="${t('Filter posts','筛选文章')}" hidden>
          <button data-filter="all" aria-pressed="true">${t('All','全部')}</button>
          <button data-filter="research" aria-pressed="false">${t('Research','研究论文')}</button>
          <button data-filter="essay" aria-pressed="false">${t('Essays','观点文章')}</button>
        </div>` : ''}
      </div>
      <div class="entries">
        ${entries.map(card).join('\n        ')}
      </div>
    </section>

    <section id="topics" class="shell focus" aria-labelledby="focus-title">
      <h2 id="focus-title">${t('Topics','专题')}</h2>
      <a class="topic-link" href="topics/jepa/">
        <img src="${root}assets/sail.webp" alt="" width="1254" height="1254" loading="lazy">
        <div>
          <h3>JEPA</h3>
          <p>${t('Can a model reason about the future without drawing every frame? Explore five approaches and try steering a boat through a cross-current.', '不必画出未来的每一帧，模型能否推理接下来会发生什么？沿着五条研究路线读下去，再试着驾驶一艘船穿过横流。')}</p>
          <span class="plain-link">${t('Explore the topic','进入专题')} ${icon('arrow')}</span>
        </div>
      </a>
    </section>

    <section class="shell about" id="about" aria-labelledby="about-title">
      <img src="${root}assets/gripper.webp" width="1536" height="1024" alt="${t('A blue point-cloud gripper holding an orange cube','蓝色点云构成的机械夹爪正夹住橙色方块')}" loading="lazy">
      <div>
        <h2 id="about-title">${t('About VI-Lab','关于 VI-Lab')}</h2>
        <p>${t('Vision Intelligence is a research lab studying how machines make sense of the physical world.', 'Vision Intelligence 是一家研究机器如何理解物理世界的实验室。')}</p>
        <p>${t('We turn questions from the AI community into experiments you can try. We write in English and Chinese, sharing our own research alongside our take on papers that caught our attention.', '我们把 AI 社区正在讨论的问题做成可以亲手尝试的实验。这里有实验室的原创研究，也有我们对前沿论文的解读和判断。每篇文章都有中英两个版本。')}</p>
      </div>
    </section>`
  }
}
