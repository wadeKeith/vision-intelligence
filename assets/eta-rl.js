import {onLanguageSwitch} from './language.js'

const t = (en, zh) => document.documentElement.lang === 'zh-CN' ? zh : en
const el = id => document.getElementById(id)
const tray = el('tray')
const opening = tray.querySelector('.answer').textContent
const replies = {
  blue: t('The scorer says yes. The cube started in blue. Did you know, or did you guess?', '判定通过。方块原来在蓝盘。你是知道答案，还是碰巧猜对了？'),
  white: t('The placement fits, but the scorer wanted blue. The single frame never showed that history.', '方块放进去了，但评分程序要求放回蓝盘。单帧画面里看不到这段历史。'),
  ask: t('One frame earlier, the cube was in the blue tray. Now you have evidence for the word “back”.', '上一帧，方块在蓝盘里。现在你知道“放回去”的意思了。')
}
function place(value) {
  tray.dataset.position = value
  for (const b of tray.querySelectorAll('[data-place]')) b.setAttribute('aria-pressed', String(b.dataset.place === value))
  tray.querySelector('.answer').textContent = replies[value] || opening
}
for (const b of tray.querySelectorAll('[data-place]')) b.onclick = () => place(b.dataset.place)
el('tray-reset').onclick = () => place('')

const checks = [...document.querySelectorAll('.eta-items input')]
const modes = document.querySelectorAll('[data-average]')
let equal = false
function updateMix() {
  const active = checks.filter(input => input.checked)
  const runs = active.reduce((total, input) => total + Number(input.dataset.runs), 0)
  const hits = active.reduce((total, input) => total + Number(input.dataset.hits), 0)
  const mean = active.reduce((sum, input) => sum + input.dataset.hits / input.dataset.runs, 0) / active.length
  for (const input of checks) {
    const share = input.checked ? (equal ? 1 / active.length : input.dataset.runs / runs) : 0
    input.parentElement.querySelector('i').style.width = (share * 100) + '%'
  }
  el('eta-total').textContent = runs ? ((equal ? mean : hits / runs) * 100).toFixed(2) + '%' : '—'
  el('eta-detail').textContent = !runs ? t('Select a suite','请勾选基准') : equal ?
    t('Equal weight across ' + active.length + (active.length === 1 ? ' suite' : ' suites'), active.length + ' 项等权') :
    hits.toLocaleString('en-US') + ' / ' + runs.toLocaleString('en-US')
  for (const b of modes) b.setAttribute('aria-pressed', String(equal === (b.dataset.average === 'suites')))
}
for (const box of checks) box.onchange = updateMix
for (const b of modes) b.onclick = () => { equal = b.dataset.average === 'suites'; updateMix() }
el('all-suites').onclick = () => {
  for (const box of checks) box.checked = true
  equal = false
  updateMix()
}
updateMix()

const choices = [...document.querySelectorAll('[data-assign]')]
let current = 0
function showCounts(index) {
  current = index
  const values = choices[index].dataset.counts.split(',').map(Number)
  for (const [i, button] of choices.entries()) button.setAttribute('aria-pressed', String(current === i))
  document.querySelectorAll('.assignment > div').forEach((row, i) => {
    row.querySelector('b').textContent = values[i]
    row.querySelector('i').style.width = values[i] / 88 * 100 + '%'
  })
}
for (const [i, b] of choices.entries()) b.onclick = () => showCounts(i)
showCounts(0)
onLanguageSwitch('eta-rl', () => ({
  position: tray.dataset.position, equal, on: checks.map(box => box.checked), current
}), state => {
  place(state.position || '')
  equal = state.equal
  checks.forEach((box,i) => { box.checked = state.on[i] })
  updateMix()
  showCounts(state.current)
})
