import {el,t} from './_lab.js'
import {onLanguageSwitch} from '../../language.js'

const drawers = [...document.querySelectorAll('[data-region]')]
let counts = [2,0,1,0,0,0,3,0,0,0,0,0]
function draw() {
  const queries = counts.reduce((a,b) => a + b, 0)
  const touched = counts.filter(Boolean).length
  for (const [i,b] of drawers.entries()) {
    b.querySelector('b').textContent = counts[i]
    b.classList.toggle('visited', counts[i] > 0)
  }
  el('eager').textContent = 1200 + 20 * queries
  el('lazy').textContent = 130 * touched + 20 * queries
  el('ag-result').textContent = t(
    `${queries} queries, ${touched} distinct trips and ${queries-touched} repeat visits.`,
    `共 ${queries} 次提问，查阅了 ${touched} 份不同的旅行记录，复用了 ${queries-touched} 次。`)
}
drawers.forEach((button,i) => { button.onclick = () => { counts[i]++; draw() } })
el('repeated').onclick = () => { counts.fill(0); counts[0] = 12; draw() }
el('all-regions').onclick = () => { counts.fill(1); draw() }
el('empty-wall').onclick = () => { counts.fill(0); draw() }
onLanguageSwitch('agents-drawers', () => counts, saved => { counts = saved })
draw()
