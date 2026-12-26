import {el, n, answer, start, t} from './field.js'

function draw() {
  const request=n('push'), stiffness=n('wall')
  const actual = request<=50 ? request : 50+(request-50)/(1+stiffness)
  const x=26+actual*3.9, end=26+request*3.9, sponge=Math.max(x,221)
  el('sponge-scene').innerHTML = `<rect x="${sponge}" y="46" width="${416-sponge}" height="96" rx="12" fill="#ffa165"/>
    <rect x="${sponge}" y="46" width="${416-sponge}" height="96" rx="12" fill="url(#pores)"/>
    <path d="M0 94H${x-10}" stroke="#a8c7ee" stroke-width="34"/>
    <rect x="${x-18}" y="50" width="18" height="88" rx="4" fill="#145bb5"/>
    <path d="M${x} 30H${end}" stroke="#1356b9" stroke-width="4"/>
    <path d="M${end} 18V151" stroke="#1d273b" stroke-width="2" stroke-dasharray="6 4"/>
    <text x="${x}" y="21" fill="#14468e" text-anchor="middle" font-size="17">${actual.toFixed(1)}</text>`
  const gap=(request-actual).toFixed(1)
  answer(t(`Reached ${actual.toFixed(1)} · command ${request} · offset ${gap}. `,`实际位置 ${actual.toFixed(1)}，指令 ${request}，偏移 ${gap}。`) +
    (actual===55 ? t('On target. Switch stiffness and try again.','正好命中。换个刚度再试试。') :
    request<=50 ? t('The sponge hasn’t compressed yet.','海绵还没压缩。') : t('Adjust the command to land on 55.','调整指令，试着到达 55。')))
}
for (const [id,push,wall] of [['soft',60,1],['hard',75,4]]) {
  el(id).onclick = () => {el('push').value=push; el('wall').value=wall; el('push').dispatchEvent(new Event('input',{bubbles:true}))}
}
start(draw)
