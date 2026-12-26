import {el, lab, label, t} from './lab.js'

lab('image-budget',({refs,steps,change})=>{
  const grid=el('prefix-grid')
  grid.style.gridTemplateColumns=`repeat(${steps},minmax(0,1fr))`
  let refresh=0
  grid.innerHTML = Array.from({length:refs+1},(_,r)=>
    Array.from({length:steps},(_,s)=>{
      if (r===refs) return '<i class="result"></i>'
      const edited = s===Math.floor(steps/2) && (change===1 || (change===2&&r===refs-1))
      if(s===0||edited) {refresh++;return '<i class="fresh"></i>'}
      return '<i></i>'
    }).join('')
  ).join('')
  const full=steps*(refs+1), actual=refresh+steps
  label('refs',refs)
  label('steps',steps)
  el('cached').textContent=actual
  el('uncached').textContent=full
  el('saved').textContent=((1-actual/full)*100).toFixed(1)+'%'
  el('cache-note').textContent=t(`${refresh} reference updates plus ${steps} output updates.`,`参考图更新 ${refresh} 次，输出图更新 ${steps} 次。`)
})
