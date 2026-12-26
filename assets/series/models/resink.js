import {bind, el, t} from './lab.js'

const runs = JSON.parse(el('seam-switch').dataset.f1)
bind(() => {
  const row = runs[Number(el('network').value)+4*Number(el('retention').value)]
  const index = Number(el('conv').checked)+2*Number(el('rec').checked)
  document.querySelectorAll('.seam-matrix div').forEach((cell,i)=>{
    cell.classList.toggle('active',i===index)
    cell.querySelector('b').textContent = row[i].toFixed(2)
  })
  const gap = row[index]-row[0]
  const points = (gap>0?'+':'')+gap.toFixed(2)
  el('seam-answer').textContent = t(`F1 ${row[index].toFixed(2)}. The change from baseline is ${points} points.`,`F1 为 ${row[index].toFixed(2)}，相对均不隔离变化 ${points} 分。`)
})
