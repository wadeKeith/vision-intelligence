import {readingMinutes, readingLabel} from './reading.mjs'
import {references} from './references.mjs'

export const base = 'https://yincheng429.cn/vision-intelligence/'
export const repo = 'https://github.com/wadeKeith/vision-intelligence'
export const maskTiles = '<div class="cover-tiles" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>'
export const paper = 'Balanced Sampling for Long-Horizon Decisions in Contact Tasks'

export function locale(zh, path) {
  const t = (en, cn) => zh ? cn : en
  const dir = (zh ? 'zh/' : '') + path
  const root = '../'.repeat(dir.split('/').length - 1) || './'
  const home = path ? '../../' : './'
  const alt = root + (zh ? '' : 'zh/') + path
  const icon = (id, cls = '') => `<svg class="icon${cls && ' ' + cls}" aria-hidden="true"><use href="${root}assets/icons.svg#${id}"/></svg>`
  return {t, zh, dir, root, path, home, alt, icon}
}

export function layout(ctx, {title, description, cover, script, style, content, date, pdf, citation}) {
  const {zh, t, dir, root, home, path, alt, icon} = ctx
  const lang = t('en', 'zh-CN')
  const brand = `<a class="brand" href="${home}" aria-label="${t('VI-Lab home', 'VI-Lab 首页')}"><img src="${root}assets/mark.svg" width="43" height="36" alt="">VI-Lab</a>`
  const pageTitle = path ? title + ' | Vision Intelligence' : title
  const isPost = path.startsWith('blog/')
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${pageTitle}</title>
  <meta name="description" content="${description}">
  <link rel="canonical" href="${base + dir}">
  <link rel="alternate" hreflang="en" href="${base + path}">
  <link rel="alternate" hreflang="zh-CN" href="${base}zh/${path}">
  <link rel="alternate" hreflang="x-default" href="${base + path}">
  <meta property="og:type" content="${isPost ? 'article' : 'website'}">
  <meta property="og:site_name" content="Vision Intelligence">
  <meta property="og:title" content="${pageTitle}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${base + dir}">
  <meta property="og:image" content="${base}assets/${cover}.jpg">
  <meta property="og:locale" content="${t('en_US', 'zh_CN')}">
  <meta name="twitter:card" content="summary_large_image">
  ${date ? `<meta property="article:published_time" content="${date}">` : ''}
  ${citation && !zh ? `<meta name="citation_title" content="${citation.title}">
  ${citation.authors.map(author => `<meta name="citation_author" content="${author}">`).join('\n  ')}
  <meta name="citation_publication_date" content="${date.replaceAll('-', '/')}">
  <meta name="citation_pdf_url" content="${base + pdf}">` : ''}
  <link rel="icon" type="image/svg+xml" href="${root}assets/mark.svg">
  <link rel="preload" href="${root}assets/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${root}assets/site.css">
  ${path ? `<link rel="stylesheet" href="${root}assets/article.css">` : ''}
  ${path.endsWith('jepa/') ? `<link rel="stylesheet" href="${root}assets/jepa.css">` : ''}
  ${style ? `<link rel="stylesheet" href="${root}assets/${style}.css">` : ''}
  <script defer src="${root}assets/site.js"></script>
  ${script ? `<script type="module" src="${root}assets/${script}.js"></script>` : ''}
</head>
<body id="top" class="${isPost ? 'post' : path ? 'topic' : 'home'}">
  <a class="skip" href="#main">${t('Skip to content','跳到正文')}</a>
  <header class="site-header">
    <div class="nav-wrap">
      ${brand}
      <nav id="navigation" aria-label="${t('Main','主导航')}">
        <a href="${home}#blog">${t('Blog','博客')}</a>
        <a href="${home}#topics">${t('Topics','专题')}</a>
        <a href="${home}#about">${t('About','关于我们')}</a>
        <a class="ext" href="${repo}">GitHub ${icon('diagonal')}</a>
      </nav>
      <a class="language" lang="${t('zh-CN','en')}" hreflang="${t('zh-CN','en')}" href="${alt}">${icon('globe')}${t('中文','English')}</a>
      <button class="menu" aria-controls="navigation" aria-expanded="false" aria-label="${t('Menu','导航菜单')}" hidden>${icon('menu')}${icon('close')}</button>
    </div>
  </header>
  <main id="main">
${content}
  </main>
  <footer class="shell">
    ${brand}
    <span>© 2026 Vision Intelligence</span>
    <a class="to-top" href="#top">${t('Back to top','返回顶部')} ${icon('arrow','up')}</a>
  </footer>
</body>
</html>
`
}

export function dateLabel(iso, zh, month = 'long') {
  const formatted = new Intl.DateTimeFormat(zh ? 'zh-CN' : 'en-US', {
    year: 'numeric', month, day: 'numeric', timeZone: 'UTC'
  }).format(new Date(iso))
  return `<time datetime="${iso}">${formatted}</time>`
}

export function article(ctx, post, sections, body, next) {
  const {t, zh, root, home, icon} = ctx
  const refs = references(ctx, body)
  const minutes = readingMinutes(post.description, body)
  const content = `<article>
    <header class="article-head shell">
      <a href="${home}#blog" class="back">${icon('arrow','back-arrow')} ${t('All posts','全部文章')}</a>
      <p class="meta">${post.kind} <span></span> ${dateLabel(post.date, zh)} ${readingLabel(t, icon, minutes)}</p>
      <h1>${post.title}</h1>
      <p class="lead">${post.description}</p>
      <div class="byline">
        <span>${post.authors}</span>
        ${post.pdf ? `<a class="pill" href="${root + post.pdf}">${t('Read paper','阅读论文')} ${icon('diagonal')}</a>` : ''}
        ${post.demo ? `<a class="quick" href="#${post.demo.id}">${icon('play')}${post.demo.label}</a>` : ''}
        ${post.topic ? `<a class="pill" href="${home + post.topic.path}">${post.topic.label} ${icon('arrow')}</a>` : ''}
      </div>
      ${post.idea ? `<noscript><p class="small">${t('You can read the essay and the reported results here. Enable JavaScript to try the interactive figures.', '正文和论文数据可以直接阅读。启用 JavaScript 即可操作互动图。')}</p></noscript>` : ''}
    </header>
    <figure data-cover="${post.image}" class="article-cover shell${post.masked ? ' masked-cover' : ''}">
      <img src="${root}assets/${post.image}.webp" alt="${post.alt}" fetchpriority="high">
      ${post.masked ? `${maskTiles}
      <button id="reveal-cover" class="action" aria-pressed="false" hidden>${t('Reveal image','显示原图')}</button>` : ''}
    </figure>
    <div class="reading shell">
      <nav class="contents" aria-label="${t('In this article','本文目录')}">
        ${Object.entries({...sections, references:refs.title}).map(([id, text]) => `<a href="#${id}">${text}</a>`).join('\n        ')}
      </nav>
      <div class="prose">
        ${refs.body}
        ${refs.section}
      </div>
    </div>
    ${post === next ? '' : `<aside class="more shell">
      <a href="${home + next.path}">
        <img loading="lazy" src="${root}assets/thumbs/${next.image}.webp" alt="">
        <span><small>${t('Keep reading','继续阅读')}</small>${next.title}</span>
        ${icon('arrow')}
      </a>
    </aside>`}
  </article>`
  return {content, minutes, bibliography: {file:refs.file, bibtex:refs.bibtex}}
}
