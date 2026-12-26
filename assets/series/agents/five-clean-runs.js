import {el, t} from './_lab.js'
import {onLanguageSwitch} from '../../language.js'

const items = [...el('run-grid').querySelectorAll('button')]
const pattern = el('pattern')
const labels = items.map(b => b.getAttribute('aria-label'))
let passed
function render() {
  let all = 0, any = 0
  for (let i = 0; i < passed.length; i += 5) {
    const row = passed.slice(i,i+5)
    all += Number(row.every(Boolean))
    any += Number(row.some(Boolean))
  }
  items.forEach((b,i) => {
    b.textContent = passed[i] ? '✓' : '×'
    b.setAttribute('aria-pressed', String(passed[i]))
    b.setAttribute('aria-label', labels[i] + ' ' + (passed[i] ? t('pass','成功') : t('miss','失败')))
  })
  const count = passed.filter(Boolean).length
  el('ag-result').textContent = t(
    `${count} / 50 runs pass (${count*2}%). ${any}/10 workflows pass at least once and ${all}/10 pass every time.`,
    `成功 ${count} / 50 次（${count*2}%）。至少一次成功的工作流有 ${any}/10，五次全对的有 ${all}/10。`)
}
function preset() {
  passed = items.map((_,i) => pattern.value === 'spread' ? i >= 25 || i % 6 !== 0 :
    pattern.value !== 'cluster' || i >= 5)
  render()
}
items.forEach((b,i) => { b.onclick = () => {
  passed[i] = !passed[i]
  pattern.value = 'custom'
  render()
} })
pattern.querySelector('[value=custom]').disabled = true
pattern.onchange = preset
preset()
onLanguageSwitch('agents-runs', () => ({pattern:pattern.selectedIndex, passed}), saved => {
  pattern.selectedIndex = saved.pattern
  passed = saved.passed
  render()
})
