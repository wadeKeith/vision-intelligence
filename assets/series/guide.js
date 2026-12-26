const surprise = document.getElementById('surprise')
const links = [...document.querySelectorAll('.digest .quick')]
surprise.hidden = false
surprise.addEventListener('click', () => {
  location.assign(links[Math.floor(Math.random() * links.length)].href)
})

// Keep the same story in view when switching languages halfway through the guide.
const routes = [...document.querySelectorAll('.routes a')]
const stories = links.map(link => link.closest('.digest'))
const language = document.querySelector('.language')
let previous
function markPosition() {
  const line = document.querySelector('.routes').getBoundingClientRect().height + 104
  const end = scrollY + innerHeight >= document.documentElement.scrollHeight - 2
  const current = end ? stories.at(-1) : stories.findLast(entry => entry.getBoundingClientRect().top <= line)
  const section = routes.findLast(link => document.querySelector(link.hash).getBoundingClientRect().top <= line)
  const target = current && section?.hash === '#' + current.closest('section').id ? '#' + current.id : section?.hash || ''
  if (target === previous) return
  previous = target
  language.hash = target
  for (const link of routes) {
    if (link === section) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  }
}
markPosition()
window.addEventListener('scroll', markPosition, {passive:true})
window.addEventListener('resize', markPosition)
window.addEventListener('hashchange', () => {previous = null; markPosition()})
