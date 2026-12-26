import {answer, el, n, seq, start, t} from './field.js'

function draw(){
  const speed=n('operator')/100, required=n('criterion')
  const data=[[1,92],[3,75],[7,50],[12,18]].map(([m,p])=>[m/speed,p])
  const i=data.findIndex(([,p])=>p<=required)
  const [m0,p0]=data[i-1], [m1,p1]=data[i]
  const horizon=m0+(m1-m0)*(p0-required)/(p0-p1)
  const x=m=>58+m*16.5, y=p=>221-p*1.94
  const nearEdge = x(horizon) > 350
  el('horizon-plot').innerHTML=`<g font-size="17" fill="#364864">
    ${seq(5,k=>`<path d="M58 ${y(25*k)}H454" stroke="#cedaea"/><text x="48" y="${y(25*k)+6}" text-anchor="end">${25*k}%</text>`)}
    ${seq(7,k=>`<text x="${x(k*4)}" y="243" text-anchor="middle">${k*4}</text>`)}
    <text x="250" y="270" text-anchor="middle">${t('Expert time (min)','专家用时（分钟）')}</text></g>
    <polyline points="${data.map(([m,p])=>x(m)+','+y(p)).join(' ')}" fill="none" stroke="#145adb" stroke-width="4"/>
    ${data.map(([m,p])=>`<circle cx="${x(m)}" cy="${y(p)}" r="5" fill="#124ab0"/>`).join('')}
    <path d="M58 ${y(required)}H${x(horizon)}V221" fill="none" stroke="#ad4712" stroke-width="3" stroke-dasharray="5 4"/>
    <circle cx="${x(horizon)}" cy="${y(required)}" r="6" fill="#ad4712"/>
    <text x="${x(horizon)+(nearEdge?-12:12)}" y="${y(required)+(nearEdge?24:-10)}" text-anchor="${nearEdge?'end':'start'}" font-size="19" font-weight="700" fill="#98360c" stroke="white" stroke-width="3" paint-order="stroke">${horizon.toFixed(2)} min</text>`
  answer(t(`At ${required}% progress, the crossing is ${horizon.toFixed(2)} expert minutes. The four robot scores have not changed.`,`在 ${required}% 进度处，横轴读数为专家用时 ${horizon.toFixed(2)} 分钟。机器人的四个分数都没变。`))
}
for(const [id,value] of [['same-work',200],['clock-reset',100]]) {
  el(id).onclick=()=>{
    el('operator').value=value
    if(value===100)el('criterion').value=50
    el('operator').dispatchEvent(new Event('input',{bubbles:true}))
  }
}
start(draw)
