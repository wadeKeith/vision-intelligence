import {bind, el, t, display} from './lab.js'

bind(() => {
  const rate = [8,4.48,3.98,1.54][el('rate').value]
  const share = el('share').valueAsNumber
  const work = el('work').valueAsNumber
  const other = 100-share
  const changed = share*work/rate
  const duration = other+changed
  const max = Math.max(100, duration)
  display('share',share+'%')
  display('work',work.toFixed(1)+'×')
  const chart=el('sparse-bars')
  chart.style.setProperty('--limit',5000/max+'%')
  chart.querySelectorAll('div').forEach((row,i)=>{
    row.children[0].style.width = 100*other/max+'%'
    row.children[1].style.width = 100*(i ? changed : share)/max+'%'
  })
  el('new-time').textContent = duration.toFixed(2)+' ms'
  const note = duration<=50 ? t('Within budget.','达到目标。') :
    work/rate>.5 ? t('Even 100% attention cannot hit 50 ms here.','当前条件下，即使注意力占到 100% 也无法达标。') :
      t('Try increasing the original share.','可以试试提高原先的占比。')
  el('speedup').textContent = t(`Overall speedup ${(100/duration).toFixed(2)}×. ${note}`,`整体速度为原来的 ${(100/duration).toFixed(2)} 倍。${note}`)
})
