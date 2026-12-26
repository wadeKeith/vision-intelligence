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

const filters = document.querySelector('.filters')
if (filters) {
  filters.hidden = false
  for (const button of filters.querySelectorAll('button')) {
    button.addEventListener('click', () => {
      const current = button.dataset.filter
      for (const tab of filters.children) tab.setAttribute('aria-pressed', String(tab === button))
      const entries = document.querySelector('.entries')
      for (const entry of entries.children) {
        entry.hidden = current !== 'all' && current !== entry.dataset.group
      }
      const visible = entries.querySelectorAll('.entry:not([hidden])').length
      entries.classList.toggle('single', visible === 1)
      entries.classList.toggle('pair-list', visible === 2)
    })
  }
}

const language = document.querySelector('.language')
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
  const target = atEnd ? current : figure || current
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
  window.addEventListener('resize', trackSection)
  new ResizeObserver(trackSection).observe(document.querySelector('main'))
} else {
  language.hash = location.hash
  window.addEventListener('hashchange', () => { language.hash = location.hash })
}
