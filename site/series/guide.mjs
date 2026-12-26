import {dateLabel} from '../layout.mjs'
import {readingLabel} from '../reading.mjs'

export function experiments({t, zh, root, home, icon}, posts) {
  const groups = [
    ['models', t('Models','模型架构'), t('Where does a model spend its time?', '模型把时间花在哪儿？')],
    ['agents', t('Agents','智能体'), t('Which part of the work did the agent do?', '智能体究竟接手了哪一步？')],
    ['vision', t('Multimodal','多模态'), t('What can a camera or a microphone miss?', '镜头和麦克风漏掉了什么？')],
    ['robotics', t('Robotics','机器人'), t('What changes when an AI has a body?', 'AI 有了身体，会发生什么变化？')]
  ].map(([id, label, question]) => ({id, label, question, items: posts.filter(post => post.group === id)}))
  const title = t('50 AI experiments to try', '50 个 AI 互动实验')
  const description = t('Change one thing and watch the result. Each essay pairs a finding from AI research with an interactive figure and a test we would run next.', '改一个条件，亲眼看结果。每篇都从一项 AI 研究出发，配上能动手的图解，再写下我们最想验证的一件事。')
  const covers = ['dflash-tree', 'moving-dot', 'clip-contract', 'dex-gauge'].map(slug => posts.find(p => p.image === slug))
  const picture = (post, eager = false) => `<img src="${root}assets/thumbs/${post.image}.webp" alt="" width="680" height="425"${eager ? '' : ' loading="lazy"'} decoding="async">`
  const story = post => {
    const href = home + post.path
    return `<li class="digest" id="${post.image}">
      <a class="digest-title" href="${href}">${picture(post)}
        <div><span>${post.kind} ${readingLabel(t, icon, post.minutes)}</span><h3>${post.title} ${icon('diagonal')}</h3></div>
      </a>
      <p>${post.idea}</p>
      <div class="digest-links">
        <a class="quick" href="${href}#${post.demo.id}">${icon('play')}${post.demo.label}</a>
        <a href="${href}#insight" aria-label="${t('Insight','我们的判断')} · ${post.title}">${t('Insight','我们的判断')}</a>
        <a href="${href}#takeaway" aria-label="${t('Takeaway','实践建议')} · ${post.title}">${t('Takeaway','实践建议')}</a>
      </div>
    </li>`
  }
  return {title, description, cover:'ai-50', style:'series/guide', script:'series/guide',
    content: `<div class="shell collection">
      <a class="back" href="${home}#blog">${icon('arrow','back-arrow')} ${t('All posts','全部文章')}</a>
      <header class="collection-head">
        <div>
          <p class="meta">VI-Lab <span></span> ${dateLabel(posts[0].date, zh)}</p>
          <h1>${title}</h1>
          <p class="lead">${description}</p>
          <button class="pill" id="surprise" hidden>${icon('swap')} ${t('Pick one for me','随机试一篇')}</button>
        </div>
        <div class="gallery">${covers.map(post => `<a href="${home + post.path}#${post.demo.id}" aria-label="${post.demo.label}" title="${post.demo.label}">${picture(post,true)}</a>`).join('')}</div>
      </header>
      <nav class="routes" aria-label="${t('Sections','主题导航')}">
        ${groups.map(({id,label,items})=>`<a href="#${id}">${label}<span>${items.length}</span></a>`).join('')}
      </nav>
      <div class="shelves">
        ${groups.map(({id,label,question,items})=>`<section id="${id}">
          <div class="shelf-heading"><h2>${label}</h2><p>${question}</p></div>
          <ol>${items.map(story).join('\n')}</ol>
        </section>`).join('')}
      </div>
      <p class="small">${t('The interactive figures run in your browser. Captions distinguish published measurements from our illustrations. Cover images are AI-generated editorial illustrations.', '互动图在浏览器本地运行。图注区分了公开实测和自制示例。文章封面为 AI 生成的概念插画。')}</p>
    </div>`}
}
