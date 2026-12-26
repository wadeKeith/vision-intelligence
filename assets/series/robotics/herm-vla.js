import {answer, el, n, start, t} from './field.js'

const times = [[30,99.71,101.70,101.71],[45,100.08,100.30,100.00],[60,101.12,101.84,104.15],[75,100.56,102.25,103.11],[87,102.39,103.09,110.56]]
const cells = []
let selected=13
for (const [views,...values] of times) {
  const row=document.createElement('b')
  row.textContent=views
  el('herm-grid').append(row)
  values.forEach((ms,j)=>{
    const button=document.createElement('button'), id=cells.length
    button.onclick=()=>{selected=id; draw()}
    cells.push({button,ms,views,k:2**(j+1)})
    el('herm-grid').append(button)
  })
}
function draw() {
  const limit=n('limit')
  cells.forEach(({button,ms,views,k},i)=>{
    button.textContent=(ms<=limit?'✓ ':'× ')+ms.toFixed(2)
    button.classList.toggle('fits',ms<=limit)
    button.setAttribute('aria-pressed',String(i===selected))
    button.setAttribute('aria-label', button.textContent + t(` ms, ${views} views, Top-${k}, ${ms<=limit?'within budget':'late'}`,` 毫秒，${views} 个视角，取 ${k} 条，${ms<=limit?'预算内':'超时'}`))
  })
  const {ms,views,k}=cells[selected]
  const delta=Math.abs(ms-limit).toFixed(2)
  const fits=cells.filter(c=>c.ms<=limit).length
  answer(t(`${views} views, Top-${k} · ${ms.toFixed(2)} ms, ${delta} ms ${ms<=limit?'to spare':'over budget'}. ${fits}/15 cells fit.`,`历史 ${views} 个视角，取 ${k} 条，平均 ${ms.toFixed(2)} 毫秒，${ms<=limit?'剩余':'超过'} ${delta} 毫秒。共有 ${fits}/15 格符合预算。`))
}
start(draw,()=>selected,x=>{selected=x})
