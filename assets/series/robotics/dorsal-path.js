import {answer, el, n, start, t} from './field.js'

let left=true
function draw(){
  const x=20+4*n('target-x')
  const words=left ? t('Pick the orange on the left.', '拿左边的橘子。') : t('Pick the orange on the right.','拿右边的橘子。')
  el('ask-text').textContent=t('Instruction · ','指令 · ')+words
  el('arm-line').setAttribute('d',`M220 187 Q220 126 ${x} 86`)
  el('goal-dot').setAttribute('transform',`translate(${x} 86)`)
  const hit=Math.abs(x-120)<=43?1:Math.abs(x-320)<=43?2:0
  const correct=hit===(left?1:2)
  answer(!hit ? t('Empty space. The point misses both pieces of fruit.', '落在空处，两只橘子都没碰到。') :
    (hit===1 ? t('Left fruit. ','左边的橘子。') : t('Right fruit. ','右边的橘子。')) +
    (correct ? t('The point matches the instruction.', '坐标和指令一致。') : t('The rule obeys the point and misses the request.', '规则听了坐标，违背了指令。')))
}
el('change-text').onclick=()=>{left=!left;draw()}
for(const [id,pos] of [['set-left',25],['set-right',75]]) {
  el(id).onclick=()=>{el('target-x').value=pos; el('target-x').dispatchEvent(new Event('input',{bubbles:true}))}
}
start(draw,()=>left,x=>{left=x})
