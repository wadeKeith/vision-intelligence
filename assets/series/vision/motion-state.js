import {el, lab, label} from './lab.js'

// Half the vertical acceleration in image coordinates is 360 px/s².
function point(ms) {
  const u = (ms % 1000)/1000
  return [30+.22*ms,125-360*u*(1-u)]
}
lab('motion-state',({clock,mode})=>{
  const [x,y]=point(clock)
  const [mx,my]=point(clock+[0,0,100,200][mode])
  label('clock',clock+' ms')
  el('paint').setAttribute('fill',mode===1?'#2677e8':'#ff730d')
  el('ball').setAttribute('transform',`translate(${x} ${y})`)
  el('track-shadow').setAttribute('cx',x)
  el('track-shadow').setAttribute('ry',2+y/50)
  el('mask').setAttribute('transform',`translate(${mx} ${170+my})`)
  el('guide').setAttribute('transform',`translate(${x} ${170+y})`)
  const gap=Math.hypot(mx-x,my-y)
  for (const [id,d] of [['dx',mx-x],['dy',my-y],['gap',gap]]) el(id).textContent=Math.abs(d).toFixed(1)+' px'
})
