import {el, num, readout, start, t} from './_lab.js'

start('pair-stages', () => {
  const b = num('partner')
  const min = Math.max(0, 78 + b - 100)
  const max = Math.min(78, b)
  const slider = el('overlap')
  slider.min = min
  slider.max = max
  const both = num('overlap')
  readout('overlap', both)
  const counts = [both, 78 - both, b - both, 22 - b + both]
  const cells = document.querySelectorAll('.ag-tiles i')
  let index = 0
  counts.forEach((count, i) => {
    el('part-' + i).textContent = count
    for (let n = 0; n < count; n++) cells[index++].className = 'ag-' + ['sea','blue','sun','cloud'][i]
  })
  el('ag-result').textContent = t(
    `Anywhere from ${min} to ${max} projects can have both stages delegated.`,
    `两步都交给智能体主导的项目可以少到 ${min} 个，也可以多到 ${max} 个。`)
})
