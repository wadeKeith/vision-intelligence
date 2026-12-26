import {bind, el, t, display} from './lab.js'

bind(() => {
  const cost = el('price').valueAsNumber
  const share = 100 * cost / (7 + cost)
  display('price',cost + '×')
  el('kda-share').textContent = (100-share).toFixed(1) + '%'
  el('csa-share').textContent = share.toFixed(1) + '%'
  document.querySelector('.hybrid-strip i').style.width = share+'%'
  const detail = cost === 7 ? t('Equal split.', '刚好各占一半。') :
    cost < 7 ? t('KDA takes more.', 'KDA 占比更大。') : t('CSA takes more.', 'CSA 占比更大。')
  el('hybrid-answer').textContent = `63 × 1 + 9 × ${cost} = ${63+9*cost}. ${detail}`
})
