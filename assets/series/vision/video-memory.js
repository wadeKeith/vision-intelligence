import {el, lab, t} from './lab.js'

const bag=`<path d="M38 45V31Q58 18 78 31V45" stroke="#153e86" stroke-width="5" fill="none"/>
  <rect x="22" y="39" width="72" height="37" rx="8" fill="#1c5ed3"/>
  <path d="M39 39V76M78 39V76" stroke="#82b4ff" stroke-width="4"/>`
lab('video-memory',({memoryType,ask})=>{
  const notes=memoryType>=2, altered=memoryType===3
  const middle=altered?t('Café','咖啡厅'):t('Ticket desk','售票处')
  const locations=[t('Bench','长椅'),middle,t('Locker','储物柜')]
  const records=[memoryType===1?'B7':null,notes?middle:null,'C2']
  el('bag-film').innerHTML=locations.map((place,i)=>{
    const photo=i===2 || (i===0 && memoryType===1)
    const item=photo ? `<svg viewBox="0 0 116 100" aria-hidden="true">
      <rect width="116" height="100" fill="${i?'#bcdfe2':'#fff0ce'}"/>
      ${i?'<path d="M10 77V4H106V77Z" fill="#d8f2ef" stroke="#527679" stroke-width="3"/>':
        '<path d="M12 80H104M18 80V97M98 80V97" stroke="#945d37" stroke-width="8"/>'}
      ${bag}<text x="58" y="21" font-size="19" font-weight="750" text-anchor="middle" fill="#113454">${records[i]}</text></svg>` :
      notes ? `<span>${t('Note','笔记')}<b>${place}</b></span>` : '<span>—</span>'
    return `<div class="${i===ask?'target':''}"><small>${i*5} s</small>${item}
      <strong>${photo ? place+' '+records[i] : notes?t('Caption','文字'):t('Discarded','已丢弃')}</strong></div>`
  }).join('')
  el('reply').textContent = !records[ask] ? t('The retained records do not contain the answer.', '留下的记录里找不到答案。') :
    altered&&ask===1 ? t('The note says café. The actual stop was the ticket desk.', '笔记写着咖啡厅。实际地点是售票处。') :
      t('The evidence gives ','证据指向 ')+records[ask]+t('.','。')
})
