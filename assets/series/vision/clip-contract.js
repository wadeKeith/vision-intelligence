import {el, lab, label, t} from './lab.js'

lab('clip-contract', ({tag,switchAt,hiddenShots})=>{
  let adjacent=0, linked=0, visible=0, blue=0, previous, fault
  el('negatives').innerHTML = Array.from({length:10},(_,i)=>{
    const n=i+1
    const hidden=n>=4 && n<4+hiddenShots
    const red=!!tag && n>=switchAt
    if (!hidden) {
      if (!red) blue++
      if (previous) {
        if (red!==previous.red) fault=[previous.n,n]
        else linked++
        if (previous.n===i) adjacent++
      }
      visible++
      previous={red,n}
    }
    const title=hidden?t('Occluded','遮挡'):red?t('Red','红色'):t('Blue','蓝色')
    return `<svg viewBox="0 0 95 105" role="img" aria-label="${n} · ${title}">
      <path d="M35 29V15H60V29" stroke="#394557" fill="none" stroke-width="5"/>
      <rect x="12" y="25" width="71" height="53" rx="6" fill="#efaa26"/>
      <path d="M27 25V78M69 25V78" stroke="#754523" stroke-width="6"/>
      <rect x="35" y="29" width="26" height="30" rx="4" fill="${red?'#b62728':'#153fac'}"/>
      <text x="48" y="51" text-anchor="middle" font-size="20" font-weight="700" fill="white">${red?'R':'B'}</text>
      ${hidden?'<rect x="3" y="8" width="89" height="74" rx="4" fill="#899caf"/><path d="M26 45H69" stroke="white" stroke-width="4"/>':''}
      <text x="48" y="100" font-size="17" fill="#1e3045" font-weight="650" text-anchor="middle">${n}</text>
    </svg>`
  }).join('')
  label('switchAt',switchAt)
  label('hiddenShots',hiddenShots)
  const localMiss=Number(!!fault && fault[1]-fault[0]===1)
  el('adjacent').textContent=`${adjacent-localMiss} / ${adjacent}`
  el('linked').textContent=`${linked} / ${visible-1}`
  el('blue-count').textContent=`${blue} / ${visible}`
  el('reel-note').textContent=fault ?
    t(`The last blue tag is in shot ${fault[0]}. Red first appears in shot ${fault[1]}.`,
      `最后一次看见蓝牌在第 ${fault[0]} 镜，第一次看见红牌在第 ${fault[1]} 镜。`) :
    t('Every visible tag is blue. Hidden tags cannot be checked.', '可见的牌子都是蓝色。被挡住的牌子无法查验。')
})
