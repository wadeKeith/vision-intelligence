import {el, lab, label, t} from './lab.js'

lab('metric-scene', ({plan,samples}) => {
  const desk = plan ? .4 : .1, wall = plan ? 0 : .1
  const error = (samples*desk + (20-samples)*wall)/20
  const passes = samples * (desk < .25) + (20-samples) * (wall < .25)
  label('samples', samples + ' / 20')
  el('desk-guess').setAttribute('d', `M${144+116*desk} 111v-49h54v49M${403+348*wall} 16v95`)
  el('ruler-points').innerHTML = Array.from({length:20},(_,i)=>`<rect x="${22+i*25}" y="156" width="19" height="24" rx="3" fill="${i<samples?'#c95a15':'#8da1b5'}"/>`).join('')
  el('relative').textContent = error.toFixed(2)
  el('delta').textContent = passes*5+'%'
  el('miss').textContent = desk*200+' cm'
  el('comparison').textContent = samples===5 ? t('The plans tie on AbsRel.','两份图的 AbsRel 打平。') :
    samples<5 ? t('AbsRel favors the plan with the larger desk error.','课桌偏差较大的方案反而获得更低的 AbsRel。') :
      t('Both metrics now favor the smaller desk error.','两项指标现在都支持课桌偏差较小的方案。')
})
