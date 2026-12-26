import {answer, el, seq, start, t} from './field.js'

const doors='ABCD', layouts=[0,3,1,2]
const fresh=layout=>({layout,pos:2,moves:0,scans:0,seen:[]})
let game=fresh(0)
function draw() {
  const {layout,pos,moves,scans,seen}=game
  const mug=layouts[layout], found=seen.includes(mug), left=8-moves-scans, over=found||!left
  const cup=`<path d="M-17 37H13V64Q13 71 7 71H-11Q-17 71-17 64Z" fill="#ffc03c" stroke="#71490a" stroke-width="2"/><path d="M13 43C32 41 32 62 13 62" stroke="#71490a" stroke-width="4" fill="none"/>`
  el('hall-map').innerHTML = `<path d="M44 165H396" stroke="#d5e1f2" stroke-width="44" stroke-linecap="round"/>` +
    seq(4,i=>`<g transform="translate(${64+i*104} 0)">
      <rect x="-45" y="14" width="90" height="86" rx="6" fill="${seen.includes(i)?'#edf5ff':'#40556e'}"/>
      ${seen.includes(i)&&i===mug ? cup : `<text y="68" text-anchor="middle" font-size="32" fill="${seen.includes(i)?'#304764':'white'}">${seen.includes(i)?'—':'?'}</text>`}
      <text y="129" text-anchor="middle" font-size="20" fill="#244364">${doors[i]}</text>
      ${i===pos?' <circle cy="165" r="21" fill="#1349bf"/><path d="M-11 171L0 153L11 171Z" fill="white"/>':''}</g>`)
  el('west').disabled=over||pos===0
  el('east').disabled=over||pos===3
  el('peek').disabled=over
  const checked=seen.map(i=>doors[i]).join(', ')||'–'
  el('hall-record').textContent=t(`Room ${doors[pos]} · rooms checked ${checked} · ${moves} moves · ${scans} looks`,`门口 ${doors[pos]} · 查过 ${checked} · 移动 ${moves} 次 · 观察 ${scans} 次`)
  const wasted=scans-seen.length
  answer((found ? t(`Mug spotted in ${doors[mug]}! `,`在 ${doors[mug]} 找到了！`) : !left ? t(`Out of actions. The mug was in ${doors[mug]}. `,`行动次数用完了，杯子在 ${doors[mug]}。`) : t(`At ${doors[pos]}. `,`现在位于 ${doors[pos]}。`))+
    t(`${left} actions left. ${wasted} repeated looks.`, `剩余 ${left} 次，重复观察 ${wasted} 次。`))
}
for (const [id,dx] of [['west',-1],['east',1],['peek',0]]) {
  el(id).onclick=()=>{
    if(dx){game.pos+=dx;game.moves++}
    else {game.scans++;if(!game.seen.includes(game.pos)) game.seen.push(game.pos)}
    draw()
  }
}
el('retry-hall').onclick=()=>{game=fresh(game.layout);draw()}
el('other-hall').onclick=()=>{game=fresh((game.layout+1)%layouts.length);draw()}
start(draw,()=>game,x=>{game=x})
