import {bind, el, t, display} from './lab.js'

const records = JSON.parse(el('record-date').dataset.scores)
const start = Date.parse('2024-01-01')
const x = date => 42 + (Date.parse(date)-start) / 86400000 / 1096 * 402
const y = score => 223 - (score - 110) * 2.95
const colors = ['#164bc3','#c1470d']
bind(() => {
  const threshold = el('threshold').valueAsNumber
  display('threshold',threshold.toFixed(1))
  const selected = records.map(group => group.find(row => row[2] >= threshold))
  const grid = [120,140,160,180].map(score => `<path d="M42 ${y(score)}H445" stroke="#cedbe8"/><text x="0" y="${y(score)+6}">${score}</text>`)
  const years = [2024,2025,2026].map(year => `<text x="${x(year+'-01-01')}" y="248">${year}</text>`)
  const curves = records.map((group,i) => {
    const path = group.map(([,date,score],j)=> j ? `H${x(date)}V${y(score)}` : `M${x(date)} ${y(score)}`).join('')
    return `<path d="${path}H${x('2026-12-21')}" stroke="${colors[i]}" fill="none" stroke-width="3"/>`
  })
  const markers = selected.map((row,i)=>row ? `<circle cx="${x(row[1])}" cy="${y(row[2])}" r="6" stroke="white" stroke-width="2" fill="${colors[i]}"/>` : '')
  el('eci-plot').innerHTML = [...grid,...years,...curves,`<path d="M42 ${y(threshold)}H445" stroke="#192e4d" stroke-width="2" stroke-dasharray="5 5"/>`,...markers].join('')
  const labels = [t('Frontier','整体前沿'),t('Open <40B','小型开放模型')]
  document.querySelector('.eci-list').innerHTML = selected.map((row,i) =>
    `<p><strong style="color:${colors[i]}">${labels[i]}</strong> ${row ? row[0]+' · '+row[2].toFixed(1)+' · '+row[1] : t('No crossing yet','尚未达到')}</p>`).join('')
  const days = selected[1] && (Date.parse(selected[1][1])-Date.parse(selected[0][1]))/86400000
  el('wait').textContent = selected[1] ? t(`First crossings were ${days} days apart.`,`两次首次达标相隔 ${days} 天。`) :
    t('The wait was still running at the cutoff.', '截至数据截止日，等待仍未结束。')
})
