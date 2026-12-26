import {el, lab, label, t} from './lab.js'

const motif=['00111100','01100110','11000011','11111111','00111100','00111100','01100110','11000011']
function seal(turn, full) {
  return Array.from({length:full?256:64},(_,i)=>{
    const w=full?16:8, x=i%w, y=Math.floor(i/w)
    if(motif[Math.floor(y*8/w)][Math.floor(x*8/w)]==='0')return 0
    return full ? Number((turn?x:y)%2===0) : .5
  })
}
lab('crop-clues',({zoom,sample})=>{
  const stamps=[seal(0,sample),seal(1,sample)]
  const count=stamps[0].filter((v,i)=>v!==stamps[1][i]).length
  const w=sample?16:8
  el('stamp-pair').innerHTML=`<rect width="500" height="258" rx="10" fill="#bccfdc"/>` + stamps.map((array,index)=>{
    const pixels=array.map((ink,i)=>ink ? `<rect x="${i%w}" y="${Math.floor(i/w)}" width="1" height="1" fill="#124093" opacity="${ink}"/>` : '').join('')
    return `<g transform="translate(${125+index*250} 129)">
      <rect x="-105" y="-111" width="210" height="222" fill="#fff8dc" stroke="#fff8dc" stroke-width="12" stroke-dasharray="6 6"/>
      <rect x="-94" y="-99" width="188" height="198" fill="none" stroke="#174473" stroke-width="2"/>
      <text x="-82" y="91" font-size="22" fill="#174473">25</text>
      <text x="80" y="91" font-size="18" text-anchor="end" fill="#174473">${index?'B':'A'}</text>
      <g transform="translate(0 -13) scale(${zoom*38/w}) translate(${-w/2} ${-w/2})" shape-rendering="crispEdges">${pixels}</g>
    </g>`
  }).join('')
  label('zoom',zoom+'×')
  el('differences').textContent=t(`${count} of ${w*w} samples differ between A and B.`,`A、B 的 ${w*w} 个采样点中，有 ${count} 个不同。`)
})
