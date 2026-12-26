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
      for (const entry of document.querySelectorAll('[data-group]')) {
        entry.hidden = current !== 'all' && current !== entry.dataset.group
      }
    })
  }
}

const language = document.querySelector('.language')
const header = document.querySelector('.site-header')
const sections = [...document.querySelectorAll('.prose > section, .guide > section')]
let previous
function trackSection() {
  const progress = scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)
  header.style.setProperty('--read', Math.min(1, progress))
  const current = sections.filter(section => section.getBoundingClientRect().top <= 135).at(-1)
  if (current === previous) return
  previous = current
  document.querySelector('.contents [aria-current]')?.removeAttribute('aria-current')
  language.hash = current?.id || ''
  if (current) document.querySelector(`.contents a[href="#${current.id}"]`)?.setAttribute('aria-current', 'location')
}
if (sections.length) {
  trackSection()
  window.addEventListener('scroll', trackSection, {passive:true})
  window.addEventListener('resize', trackSection)
} else {
  language.hash = location.hash
  window.addEventListener('hashchange', () => { language.hash = location.hash })
}
