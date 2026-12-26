import {el, lab, label, t} from './lab.js'

lab('omni-search', ({bell,match}) => {
  const timeline = (name, start, gain) => {
    const image = Array.from({length:10},(_,s)=>s>=2&&s<5 ? gain : 0)
    const sound = image.map((_,s)=>s>=start&&s<start+2 ? gain : 0)
    const best = match ? Math.max(...image.map((v,i)=>v*sound[i])) : Math.max(...image)*Math.max(...sound)
    const lane = (tag, values, color) => `<div class="v-lane"><span>${tag}</span>${values.map((v,i)=>`<i class="${v?'on':''}" style="--ink:${color}" aria-hidden="true">${i}</i>`).join('')}</div>`
    const html = `<div class="v-record"><b>${name} · ${best.toFixed(2)}</b>
      ${lane(t('Tram','电车'), image,'#194fb7')}
      ${lane(t('Bell','铃声'), sound,'#b44715')}
      <span class="v-sr">${t('Tram 2 to 5 s. Bell','电车 2 至 5 秒。铃声')} ${start}–${start+2} s</span></div>`
    return {html,best}
  }
  const a=timeline('A',bell,1), b=timeline('B',3,.8)
  el('tracks').innerHTML=a.html+b.html
  label('bell',bell+' s')
  el('winner').textContent = a.best>b.best ?
    (match ? t('A wins. Its stronger clues overlap.', 'A 胜出。更强的两条线索有重合。') : t('A wins regardless of when the bell rings.', '无论铃声出现在第几秒，A 都排第一。')) :
    t('B wins. Only B has both clues at the same time.', 'B 胜出。只有 B 中两条线索同时出现。')
})
