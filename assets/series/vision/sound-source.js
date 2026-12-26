import {el, lab, label, t} from './lab.js'

function overlap(width, shift) {
  const common = Math.max(0,width-Math.abs(shift))
  return common/(2*width-common)
}
lab('sound-source', ({source,position,start})=>{
  el('mark').setAttribute('x',position-60)
  el('period').setAttribute('x',4+start*80)
  label('position',String(position))
  label('start',start.toFixed(1)+' s')
  const time=overlap(2,start-2), box=overlap(120,position-128)
  el('time-score').textContent=(time*100).toFixed(1)+'%'
  el('box-score').textContent=(box*100).toFixed(1)+'%'
  el('joint-score').textContent = time<.5 ? t('First check the time span.', '第一关未过，先对齐时间。') :
    source ? t('The time fits but the source name does not.', '时间过关，但声源名称不对。') :
    box<.5 ? t('Time and source match. Move the box to the bell.', '时间和声源都对了。试着把框挪向手铃。') :
      t('All three checks pass for the same event.', '同一条事件通过了三项检查。')
})
