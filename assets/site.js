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
const contents = [...document.querySelectorAll('.contents a')]
function trackSection() {
  let active = null
  for (const link of contents) {
    if (document.querySelector(link.hash).getBoundingClientRect().top <= 120) active = link
    link.removeAttribute('aria-current')
  }
  active?.setAttribute('aria-current', 'location')
  language.hash = active?.hash || (contents.length ? '' : location.hash)
}
trackSection()
if (contents.length) window.addEventListener('scroll', trackSection, {passive: true})
window.addEventListener('hashchange', trackSection)
