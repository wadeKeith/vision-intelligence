import {el, num, readout, start, t} from './_lab.js'

start('token-share', () => {
  const s = num('month')
  const r = num('lengths')
  const share = 100 * s / (s + r * (100 - s))
  readout('lengths', r + '×')
  document.querySelectorAll('.ag-tiles i').forEach((cell, i) => {
    cell.className = i < Math.round(share) ? 'ag-blue' : 'ag-cloud'
  })
  el('ag-result').textContent = t(
    `${num('month')}% of tokens could come from ${share.toFixed(2)}% of sessions.`,
    `${num('month')}% 的输出可能只来自 ${share.toFixed(2)}% 的会话。`)
})
