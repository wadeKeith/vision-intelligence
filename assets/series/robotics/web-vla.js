import {answer, el, n, start, t} from './field.js'

const rows = [
  [0,0,0,0,38.80], [0,1,0,0,53.76], [2,0,0,0,54.24],
  [1,1,1,0,57.06], [2,1,1,0,65.02], [2,1,0,1,68.44], [2,1,1,1,76.22]
]
const labels = [t('Video','视频'),t('Middle stage','中段训练'),t('Replay','回放'), 'RSI']
function draw(){
  const a=rows[n('run-a')], b=rows[n('run-b')]
  const value=(v,i)=>i===0 ? [t('None','无'),t('First person','第一人称'),t('Mixed','混合')][v] : (v ? i===2?'10%':t('Yes','开') : t('No','关'))
  const changed=labels.filter((_,i)=>a[i]!==b[i])
  el('recipe').innerHTML = `<div><b>${t('Setting','设置')}</b><b>A</b><b>B</b></div>` +
    labels.map((s,i)=>`<div class="${a[i]!==b[i]?'changed':''}"><span>${s}</span><span>${value(a[i],i)}</span><span>${value(b[i],i)}</span></div>`).join('') +
    `<div><b>C2R</b><b>${a[4].toFixed(2)}%</b><b>${b[4].toFixed(2)}%</b></div>`
  const gap = (b[4]-a[4]).toFixed(2)
  answer(!changed.length ? t('Same row. Pick another configuration.', '这是同一行。换一种配置试试。') :
    t(`B − A = ${gap} percentage points. `,`B − A = ${gap} 个百分点。`) +
    (changed.length>1 ? t(`${changed.length} settings changed together. A single cause cannot be isolated.`,`有 ${changed.length} 项设置一起变了，无法归给单一因素。`)
    : a[0]!==b[0] ? t('The video source changes, including its replay pool and coverage.', '视频来源改变，同时改变了回放池和覆盖范围。')
    : t(`Only the ${changed[0]} setting differs here.`, `这里只改变了「${changed[0]}」。`)))
}
for (const [id,a,b] of [['video-match',3,4],['replay-match',5,6],['mix-match',4,6]]) {
  el(id).onclick=()=>{el('run-a').value=a; el('run-b').value=b; draw()}
}
start(draw)
