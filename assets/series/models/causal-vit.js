import {bind, el, t, display} from './lab.js'

bind(() => {
  const frame = el('frame').valueAsNumber
  const mode = Number(el('visibility').value)
  const visible = i => mode===0 || (mode===1 ? i<=frame : i===frame)
  display('frame',frame)
  el('filmstrip').innerHTML = Array.from({length:10},(_,j)=>{
    const i=j+1
    const x=Math.min(12+7*j,52)
    return `<div class="${visible(i)?'visible':''} ${i===frame?'current':''}">
      <svg viewBox="0 0 84 62"><path d="M0 51H64V62" fill="none" stroke="currentColor" stroke-width="3"/>
      <path d="M${x} 25h19l-2 24h-15Z" fill="currentColor"/>
      ${i>=7?'<path d="M83 32H65M83 39H65M83 25H74" stroke="#eb6a15" stroke-width="5" stroke-linecap="round"/>':''}</svg>
      ${i}</div>`
  }).join('')
  el('frame-answer').textContent = frame>=7 ? t('The hand is now visible in the current frame.','当前帧里已经能看到手。') :
    visible(7) ? t('The rescue is still in the future, but the model can already see it.', '接住杯子还没发生，模型却已经能看到它了。') :
      t('The catch is hidden. The model has to predict what comes next.', '接住杯子的画面被挡住，模型必须自己预测后续。')
})
