import {answer, el, n, seq, start, t} from './field.js'

start(() => {
  const event=n('when'), delay=n('roundtrip'), period=n('period')
  const sent=Math.ceil(event/period)*period
  const reply=sent+delay
  const pct = ms => ms/40 + '%'
  function track(name,offset) {
    return `<div>${name}<div class="packet-track" aria-hidden="true">
      ${seq(Math.floor((4000-offset)/period)+1,i=>`<i style="left:${pct(i*period+offset)}" class="${i*period>=sent?'new':''}"></i>`)}
    </div></div>`
  }
  el('packet-lines').innerHTML=`
    <div class="packet-scale"><span>0 s</span><span>1 s</span><span>2 s</span><span>3 s</span><span>4 s</span></div>
    ${track(t('Upload','发出照片'),0)}${track(t('Reply','收到答复'),delay)}
    <div>${t('Scene has changed, reply still old','场景已变，答复仍旧')}
    <div class="packet-gap"><i style="left:${pct(event)};width:${pct(reply-event)}"></i></div></div>
    <div class="packet-scale"><span>${t('Gray · left','灰色 · 杯子在左')}</span><span>${t('Blue · right','蓝色 · 杯子在右')}</span></div>`
  answer(t(`Next capture ${sent} ms. First updated reply ${reply} ms. Blind interval ${sent-event} + ${delay} = ${reply-event} ms.`,`下一次采集在 ${sent} 毫秒，首次更新的回信在 ${reply} 毫秒。盲区共 ${sent-event} + ${delay} = ${reply-event} 毫秒。`))
})
