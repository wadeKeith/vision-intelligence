import {el, lab, label, t} from './lab.js'

lab('edit-trace',({speed,moment,law})=>{
  const traveled = speed * moment
  const source = Math.max(0,moment-1)
  const expected = Math.max(0,traveled-1)
  const shown = law ? expected : source
  const error = Math.abs(expected-shown)
  const at = (id,x,y) => el(id).setAttribute('transform',`translate(${x} ${y})`)
  at('a0',42+100*Math.min(1,moment),90)
  at('b0',192+100*source,90)
  at('a1',42+100*Math.min(1,traveled),208)
  at('b1',192+100*shown,208)
  el('ghost').setAttribute('x',167+100*expected)
  el('drift').setAttribute('d',`M${192+100*shown} 171V161H${192+100*expected}V171`)
  for(const id of ['ghost','drift']) el(id).style.display = error>1e-8?'':'none'
  label('speed',speed.toFixed(1)+' m/s')
  label('moment',moment.toFixed(2)+' s')
  el('contact-time').textContent=(1/speed).toFixed(2)+' s'
  el('cart-error').textContent=error.toFixed(3)+' m'
  el('cart-note').textContent=error<1e-8 ?
    t('The blue cart is where the collision rule predicts.','蓝车位置符合理想碰撞规则。') :
    expected>shown ? t('The blue cart lags behind the new motion.','蓝车落后于新轨迹。') :
      t('The blue cart runs ahead of the new motion.','蓝车跑到了新轨迹前面。')
})
