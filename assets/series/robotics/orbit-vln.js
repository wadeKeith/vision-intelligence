import {answer, el, n, start, t} from './field.js'

let target=359
const doors=[...el('doors').children]
function draw(){
  const head=n('bearing')
  const delta=(target-head+540)%360-180
  const inside=Math.abs(delta)<=45
  const on=el('pano').checked
  const turn=delta===-180 ? t('Turn 180° either way.', '左右转 180° 都可以。') : delta===0 ? t('Straight ahead.', '正前方。') : delta<0 ? t(`Turn left ${-delta}°.`,`向左 ${-delta}°。`) : t(`Turn right ${delta}°.`,`向右 ${delta}°。`)
  el('front-wedge').setAttribute('transform',`rotate(${head} 190 125)`)
  el('target-door').setAttribute('transform',`rotate(${target} 190 125)`)
  el('all-around').style.visibility=on?'visible':'hidden'
  doors.forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.angle)===target)))
  answer(turn+' '+(inside ? (on ? t('Already in view. The extra image repeats the target.', '已经看得见这扇门，全景里又出现一次。') : t('The door is in the forward view.','前向画面里能看到门。')) : (on ? t('Only the panorama covers the door.', '只有全景覆盖了这扇门。') : t('Outside the forward view. Ask for the panorama or turn.', '门在视野外。请求全景，或者转个身。'))))
}
doors.forEach(b=>b.onclick=()=>{target=Number(b.dataset.angle);draw()})
start(draw,()=>target,x=>{target=x})
