import {el, answer, n, start, t} from './field.js'

const modes = [
  [t('Low','低强度'),221,97],
  [t('Medium','中强度'),270,113],
  [t('High','高强度'),345,114],
  [t('Fixed · medium','固定腰部 · 中强度'),639,69]
]
const clock = seconds => Math.floor(seconds/60) + ':' + String(seconds%60).padStart(2,'0')
start(() => {
  const budget = n('wait')
  const rows = el('hinge').checked ? modes.slice(0,3) : modes.slice(3)
  el('digi-chart').innerHTML = rows.map(([name,wait,done]) => `<div>
    <b>${name} · ${clock(wait)}</b> <span>${done}/120</span>
    <div aria-hidden="true"><i style="width:${wait/6.6}%" class="${budget<wait?'over':''}"></i><i style="left:${budget/6.6}%"></i></div>
    ${budget<wait ? t('Over budget','超出预算') : t('Within budget','符合预算')}</div>`).join('')
  const pick=rows.filter(r=>r[1]<=budget).at(-1)
  answer(t(`Budget ${clock(budget)}. `,`预算 ${clock(budget)}。`)+(pick
    ? t(`Best count within it · ${pick[0]} (${pick[2]}/120). The median is a filter, not a deadline guarantee.`,`符合预算的最高成绩来自${pick[0]}（${pick[2]}/120）。按中位数筛选无法保证每一单都准时。`)
    : t('No measured setting with this waist fits.','这个腰部设置下，已测配置都超过预算。')))
})
