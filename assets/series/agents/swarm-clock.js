import {el, num, readout, start, t} from './_lab.js'

start('swarm', () => {
  const n = num('team'), s = num('serial') / 100, check = num('review')
  readout('team', n)
  readout('serial', num('serial') + '%')
  readout('review', check)
  const minutes = Array.from({length:32}, (_, i) => 320 * s + 320 * (1-s) / (i+1) + check * i)
  const fastest = Math.min(...minutes)
  const sizes = minutes.flatMap((v,i) => Math.abs(v-fastest) < 1e-8 ? [i+1] : [])
  const winners = sizes.length === 32 ? t('all sizes','任意人数') : sizes.join(' / ')
  Array.from(el('team-bars').children).forEach((bar, i) => {
    bar.style.height = (100 * minutes[i] / Math.max(...minutes)) + '%'
    bar.className = i+1 === n ? 'ag-sun' : 'ag-blue'
  })
  el('ag-result').textContent = t(
    `Your finish time is ${minutes[n-1].toFixed(1)} min. The fastest size is ${winners} (${fastest.toFixed(1)} min).`,
    `你选的团队需要 ${minutes[n-1].toFixed(1)} 分钟。最快规模为 ${winners}，用时 ${fastest.toFixed(1)} 分钟。`)
})
