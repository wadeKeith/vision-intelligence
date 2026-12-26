import {onLanguageSwitch} from './language.js'

const el = id => document.getElementById(id)
const t = (en, cn) => document.documentElement.lang === 'zh-CN' ? cn : en
// Read the displayed source table so both figures and the accessible table always agree.
const [teacher, ...tiers] = [...document.querySelectorAll('#nm-source tbody tr')].map(row => {
  const [label, ...cells] = row.cells
  const values = cells.map(cell => Number(cell.textContent))
  return {name:label.textContent, size:values[0], tasks:values.slice(1,-1), mean:values.at(-1)}
})
const slider = el('pool')
const grid = [...document.querySelectorAll('.nm-machine rect')]
const tier = el('nm-tier')
const ref = el('nm-ref')
let token = 0

function updatePool() {
  const row = tiers[slider.value]
  const count = Number(row.name.slice(1))
  // Coprime stride gives eight distinct illustrative positions at every published size.
  const active = new Set(Array.from({length:8}, (_,i) => (token + i * 13) % count))
  grid.forEach((square,i) => {
    square.setAttribute('class', active.has(i) ? 'routing' : i < count ? 'retained' : '')
  })
  slider.setAttribute('aria-valuetext', t(`${count} experts`, `${count} 个专家`))
  el('pool-count').value = count + ' / 256'
  el('nm-size').textContent = row.size.toFixed(2) + ' GiB'
  el('nm-mean').textContent = row.mean.toFixed(2)
  el('nm-status').textContent = row.size > 30
    ? t('Over budget. Try fewer experts.', '超出内存预算了，试着少留一些专家。')
    : row.mean < 68 ? t('The weights fit. Add experts to reach 68.', '权重放得下了。再多留一些专家，让均分达到 68。')
    : t('You found the only published size that meets both targets.', '找到了！公开的八档中，只有这一档能同时达标。')
}

function compare() {
  const sample = tiers[tier.value]
  const baseline = ref.value === 'teacher' ? teacher : tiers.at(-1)
  const retention = (100 * sample.mean / baseline.mean).toFixed(1)
  el('nm-ratio').textContent = t('Mean score ratio', '均分之比') + '   ' +
    sample.mean.toFixed(2) + ' ÷ ' + baseline.mean.toFixed(2) + ' = ' + retention + '%'
  const deltas = sample.tasks.map((score, i) => score - baseline.tasks[i])
  const limit = Math.max(1, Math.ceil(Math.max(...deltas.map(Math.abs)) / 10)) * 10
  el('nm-low').textContent = '−' + limit
  el('nm-high').textContent = '+' + limit
  document.querySelectorAll('.nm-row').forEach((row, i) => {
    const diff = deltas[i]
    const bar = row.querySelector('em')
    bar.style.width = Math.abs(diff) / limit * 50 + '%'
    bar.classList.toggle('gain', diff > 0)
    row.querySelector('b').textContent = (diff > 0 ? '+' : '') + diff.toFixed(2)
  })
}

slider.oninput = updatePool
el('route-token').onclick = () => { token += 5; updatePool() }
tier.onchange = ref.onchange = compare
onLanguageSwitch('nested-moe',
  () => ({pool: slider.value, token, tier: tier.value, ref: ref.value, table: el('nm-source').open}),
  saved => {
    slider.value = saved.pool
    token = saved.token
    tier.value = saved.tier
    ref.value = saved.ref
    el('nm-source').open = saved.table
  })
updatePool()
compare()
