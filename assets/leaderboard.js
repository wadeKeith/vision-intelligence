import { onLanguageSwitch } from './language.js'

const byId = id => document.getElementById('lb-' + id)
const t = (en, zh) => document.documentElement.lang === 'zh-CN' ? zh : en
const models = JSON.parse(document.getElementById('score-mix').dataset.models)
const tools = JSON.parse(document.getElementById('cost-race').dataset.harnesses)
const model = byId('model'), test = byId('test'), weight = byId('weight')
const rlm = byId('rlm'), quality = byId('quality')
const cursor = byId('cursor')

function mix() {
  const a = models[model.value], b = models[2]
  const w = weight.valueAsNumber / 100
  const code = test.value
  const points = row => w * row[code] + (1 - w) * row[3]
  const diff = points(a) - points(b)
  const lead = diff > 0 ? a[0] : b[0]
  const gap = Math.abs(diff).toFixed(2)
  const crossing = 100 * (b[3] - a[3]) / (a[code] - b[code] + b[3] - a[3])
  const y = n => (80 - n) * 2.5
  byId('name').textContent = a[0]
  byId('a').textContent = points(a).toFixed(2)
  byId('b').textContent = points(b).toFixed(2)
  for (const [i, row] of [a,b].entries()) {
    byId(i ? 'line-b' : 'line-a').setAttribute('d', `M0 ${y(row[3])}L100 ${y(row[code])}`)
    cursor.children[i].style.top = y(points(row)) + '%'
  }
  byId('equal').style.left = crossing + '%'
  cursor.style.left = weight.value + '%'
  weight.labels[0].querySelector('output').textContent = weight.value + '%'
  byId('lead').textContent = t(`${lead} leads by ${gap} points.`, `${lead} 领先 ${gap} 分。`)
  byId('break').textContent = t(
    `The lead passes to ${a[0]} above ${crossing.toFixed(2)}% coding weight.`,
    `编程权重超过约 ${crossing.toFixed(2)}% 时，${a[0]} 领先。`)
}

function race() {
  const w = quality.valueAsNumber / 100
  const entries = rlm.checked ? tools : tools.slice(0, 2)
  const best = Math.max(...entries.map(row => row[1]))
  const low = Math.min(...entries.map(row => row[2]))
  byId('low').textContent = '$' + low.toFixed(5)
  quality.labels[0].querySelector('output').textContent = quality.value + '%'
  const lanes = document.querySelectorAll('.lb-lane')
  lanes[2].hidden = !rlm.checked
  const totals = entries.map(([, rate, price], i) => {
    const performance = 100 * w * rate / best
    const cost = 100 * (1 - w) * low / price
    const bar = lanes[i].querySelector('.lb-bar')
    bar.children[0].style.width = performance + '%'
    bar.children[1].style.width = cost + '%'
    const total = performance + cost
    lanes[i].querySelector('strong').textContent = total.toFixed(1)
    return total
  })
  const winner = entries[totals.indexOf(Math.max(...totals))][0]
  const bonus = (100 * (1 - w) * low / tools[0][2]).toFixed(2)
  byId('result').innerHTML = t(
    `<strong>${winner} leads this field.</strong>goose gets ${bonus} points for cost.`,
    `<strong>在图中选手里，${winner} 领先。</strong>goose 的成本得分为 ${bonus} 分。`)
}

for (const control of [model, test, weight]) control.oninput = mix
for (const control of [rlm, quality]) control.oninput = race

const inputs = byId('inputs'), method = byId('method')
onLanguageSwitch('leaderboard',
  () => ({
    model:model.value, test:test.value, weight:weight.value, rlm:rlm.checked, quality:quality.value,
    inputs:inputs.open, method:method.open
  }),
  saved => {
    model.value = saved.model
    test.value = saved.test
    weight.value = saved.weight
    rlm.checked = saved.rlm
    quality.value = saved.quality
    inputs.open = saved.inputs
    method.open = saved.method
  })
mix()
race()
