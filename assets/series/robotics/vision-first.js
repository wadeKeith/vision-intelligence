import {answer, el, n, seq, start, t} from './field.js'

function draw(){
  const swapped=n('flips')
  const rewrite=el('paraphrase').checked
  const target=swapped ? t('the cone','圆锥') : t('the block','积木')
  const phrase=rewrite ? t(`Could you bring me ${target}?`,`能帮我把${target}递过来吗？`) : t(`Pick up ${target}.`,`拿起${target}。`)
  el('exam-example').textContent=t(`First tray · blue block on left, yellow cone on right. “${phrase}”`,`第一盘左蓝积木、右黄圆锥。“${phrase}”`)
  el('exam-grid').innerHTML=seq(10,i=>`<div>${seq(2,j=>`<div class="${i<swapped?'miss':''}"><i class="${j?'cone':''}"></i><i class="${j?'':'cone'}"></i>${i<swapped?'×':'✓'}</div>`)}</div>`)
  answer(t(`Always left · ${20-2*swapped}/20 (${100-10*swapped}%). Ten requests per object. ${rewrite?'All twenty sentences have new wording.':'Original wording.'}`,`固定拿左边做对 ${20-2*swapped}/20（${100-10*swapped}%）。两种物体各问十次。${rewrite?'二十句都换了说法。':'保持原措辞。'}`))
}
for (const [id,value] of [['exam-reset',0],['balanced',5]]) {
  el(id).onclick=()=>{
    if(!value)el('paraphrase').checked=false
    el('flips').value=value
    el('flips').dispatchEvent(new Event('input',{bubbles:true}))
  }
}
start(draw)
