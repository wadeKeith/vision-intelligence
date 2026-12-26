const menu = document.querySelector('.menu')
const nav = document.querySelector('#navigation')
menu.hidden = false

function closeNav() {
  menu.setAttribute('aria-expanded', 'false')
}
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true'
  menu.setAttribute('aria-expanded', String(open))
  if (open) nav.querySelector('a').focus({preventScroll:true})
})
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) closeNav()
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    closeNav()
    menu.focus()
  }
})
document.addEventListener('focusin', event => {
  if (!nav.contains(event.target) && event.target !== menu) closeNav()
})

const language = document.querySelector('.language')
const filters = document.querySelector('.filters')
if (filters) {
  const cn = document.documentElement.lang === 'zh-CN'
  const t = (en, zh) => cn ? zh : en
  const search = document.querySelector('.search input')
  const all = document.querySelector('.entries')
  const tabs = [...filters.children]
  const pages = document.querySelector('.pages')
  const empty = document.querySelector('.no-results')
  const size = 12
  const normalize = text => text.normalize('NFKC').toLowerCase().replace(/[\s‐‑–—.-]+/g, '')
  const stories = [...all.children].map(card => ({
    card, group: card.dataset.group, text: normalize(card.textContent + card.dataset.aliases)
  }))
  let group = 'all'
  document.querySelector('.browse').hidden = false
  search.parentElement.hidden = false
  function render(pageNumber, navigation) {
    const words = search.value.trim().split(/\s+/).map(normalize)
    const hits = stories.filter(story => (group === 'all' || story.group === group) &&
      words.every(word => story.text.includes(word)))
    const count = Math.ceil(hits.length / size)
    const page = Math.min(count || 1, Math.max(1, Math.floor(pageNumber) || 1))
    const start = (page - 1) * size
    const visible = hits.slice(start, start + size)
    for (const tab of tabs) tab.setAttribute('aria-pressed', String(tab.dataset.filter === group))
    for (const story of stories) story.card.hidden = !visible.includes(story)
    all.classList.toggle('single', visible.length === 1)
    all.classList.toggle('pair-list', visible.length === 2)
    empty.hidden = !!hits.length
    document.getElementById('results').textContent = hits.length
      ? t(`${start + 1}–${start + visible.length} of ${hits.length}`, `第 ${start + 1}–${start + visible.length} 篇，共 ${hits.length} 篇`)
      : t('0 results', '0 篇')
    pages.hidden = count < 2
    pages.replaceChildren()
    for (let i = 1; i <= count; i++) {
      const button = document.createElement('button')
      button.textContent = i
      button.setAttribute('aria-label', t(`Page ${i}`, `第 ${i} 页`))
      if (page === i) button.setAttribute('aria-current', 'page')
      button.addEventListener('click', () => {
        if (page === i) return
        render(i, 'pushState')
        document.getElementById('recent').focus({preventScroll:true})
        document.getElementById('blog').scrollIntoView({behavior:'instant'})
      })
      pages.append(button)
    }
    const query = new URLSearchParams()
    if (group !== 'all') query.set('topic', group)
    if (search.value.trim()) query.set('q', search.value.trim())
    if (page > 1) query.set('page', page)
    if (navigation) {
      const url = new URL(location.href)
      url.search = query
      url.hash = 'blog'
      if (url.href !== location.href) history[navigation](null, '', url)
    }
    language.search = query.toString()
    language.hash = location.hash
  }
  function restore() {
    const params = new URLSearchParams(location.search)
    group = tabs.find(t => t.dataset.filter === params.get('topic'))?.dataset.filter || 'all'
    search.value = (params.get('q') || '').slice(0,100)
    render(Number(params.get('page')))
  }
  restore()
  window.addEventListener('popstate', restore)
  search.addEventListener('input', () => render(1, 'replaceState'))
  for (const tab of tabs) tab.addEventListener('click', () => {
    group = tab.dataset.filter
    render(1, 'pushState')
  })
  empty.querySelector('button').addEventListener('click', () => {
    group = 'all'
    search.value = ''
    render(1, 'pushState')
    search.focus()
  })
}

const header = document.querySelector('.site-header')
const sections = [...document.querySelectorAll('.prose > section, .guide > section')]
const figures = [...document.querySelectorAll('.experiment[id], .thread li[id], details[id]')]
let previous
function trackSection() {
  const progress = scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)
  header.style.setProperty('--read', Math.min(1, progress))
  const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 2
  const current = atEnd ? sections.at(-1) : sections.findLast(section => section.getBoundingClientRect().top <= 135)
  const figure = figures.find(el => {
    const {top, bottom} = el.getBoundingClientRect()
    return top <= 140 && bottom > 140
  })
  const anchor = document.getElementById(location.hash.slice(1))
  const source = anchor?.matches('.references li, .ref-mark') && anchor.getBoundingClientRect()
  const target = source && source.top >= 68 && source.top < innerHeight
    ? anchor : atEnd ? current : figure || current
  if (target !== previous) {
    previous = target
    document.querySelector('.contents [aria-current]')?.removeAttribute('aria-current')
    language.hash = target?.id || ''
    if (current) document.querySelector(`.contents a[href="#${current.id}"]`)?.setAttribute('aria-current', 'location')
  }
}
if (sections.length) {
  trackSection()
  window.addEventListener('scroll', trackSection, {passive:true})
  window.addEventListener('hashchange', trackSection)
  window.addEventListener('resize', trackSection)
  new ResizeObserver(trackSection).observe(document.querySelector('main'))
} else {
  language.hash = location.hash
  window.addEventListener('hashchange', () => { language.hash = location.hash })
}

// Keep a repeated citation's return link pointed at the passage the reader came from.
const bibliography = document.querySelector('#references')
if (bibliography) {
  // A source can be cited several times. Preserve the exact return point across translations.
  import('./language.js').then(({onLanguageSwitch}) => {
    const key = document.querySelector('link[hreflang="en"]').href
    onLanguageSwitch('reference:' + key, () => {
      const item = document.getElementById(language.hash.slice(1))
      return item?.querySelector('.ref-return')?.hash || ''
    }, hash => {
      const marker = document.getElementById(hash.slice(1))
      if (marker?.matches('.ref-mark') && marker.hash === location.hash) {
        bibliography.querySelector(marker.hash + ' .ref-return').hash = hash
      }
    })
  })
  for (const link of document.querySelectorAll('.ref-mark')) {
    link.addEventListener('click', () => {
      bibliography.querySelector(link.hash + ' .ref-return').hash = link.id
    })
  }
  for (const button of bibliography.querySelectorAll('.copy-ref')) {
    button.hidden = false
    button.addEventListener('click', async () => {
      const pre = button.previousElementSibling
      const label = button.querySelector('span')
      const zh = document.documentElement.lang === 'zh-CN'
      try {
        await navigator.clipboard.writeText(pre.textContent)
        label.textContent = zh ? '已复制' : 'Copied'
      } catch {
        window.getSelection().selectAllChildren(pre)
        label.textContent = zh ? '已选中，请复制' : 'Selected for copying'
      }
      setTimeout(() => { label.textContent = zh ? '复制 BibTeX' : 'Copy BibTeX' }, 2400)
    })
  }
}
