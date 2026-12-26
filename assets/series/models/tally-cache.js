import {bind, el, t, display} from './lab.js'

const streams = ['ABCD','AABCD','ABCDE','ABCED','ABCDAAA']
const slider = el('arrivals')
el('sequence').addEventListener('input', () => {
  slider.max = streams[el('sequence').value].length
  slider.value = slider.max
})
bind(() => {
  const stream = streams[el('sequence').value]
  slider.max = stream.length
  const n = slider.valueAsNumber
  display('arrivals',n+' / '+stream.length)
  const counts = new Map()
  const prefix = stream.slice(0,n)
  for (const letter of prefix) {
    if (counts.has(letter) || counts.size < 3) counts.set(letter,(counts.get(letter)||0)+1)
    else for (const [k,v] of counts) {
      if (v===1) counts.delete(k)
      else counts.set(k,v-1)
    }
  }
  el('letter-stream').innerHTML = [...stream].map((s,i)=>`<span class="${i<n?'seen':''}">${s}</span>`).join('')
  const slots = [...counts]
  el('memory-slots').innerHTML = [0,1,2].map(i=>`<span>${slots[i]?slots[i].join(' × '):'—'}</span>`).join('')
  const votes = [...prefix].filter(x=>x==='A').length
  const fraction = n ? (100*votes/n).toFixed(1)+'%' : '—'
  const msg = 4*votes>n ? t('A must be held.','A 必须留存。') :
    counts.has('A') ? t('A survives without a guarantee.','A 留下了，但没有保证。') :
    t('A has no slot and no guarantee.','A 没有占用位置，也没有保留保证。')
  el('counter-answer').textContent = n ? `A · ${votes}/${n} = ${fraction}. ${msg}` : t('No arrivals yet.','尚无输入。')
})
