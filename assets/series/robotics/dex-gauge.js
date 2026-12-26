import {answer, el, seq, start, t} from './field.js'

let rule = 0
const judges = [...el('judges').children]
const scores = [[13,15],[15,0],[6,0]]
const names = [t('Touch intact','保留触觉'), t('Touch masked','遮掉触觉')]
function draw() {
  judges.forEach((b,i) => b.setAttribute('aria-pressed',String(i===rule)))
  el('can-scores').innerHTML = scores[rule].map((count,i) => `<div>${names[i]} <b>${count}/20</b>
    <div aria-hidden="true">${seq(20,j=>`<i class="${j<count?'pass':''}"></i>`)}</div></div>`).join('')
  answer([
    t('The masked controller finishes the sequence two more times. Did you check the grip?', '遮掉触觉的控制器多走完了两次。查过初始握力了吗？'),
    t('Every masked trial breaks the grip rule before the weight arrives. Compliance alone cannot earn a pass.', '遮掉触觉的 20 次试验，加重之前就全都违规了。握力合规本身也不足以通关。'),
    t('Six intact trials clear the full test. Seven others reach every stage but fail a rule. No masked trial passes.', '保留触觉的试验有六次全部通过，另有七次走完了流程却没过规则关。遮掉触觉的没有一次通过。')
  ][rule])
}
judges.forEach((b,i) => b.addEventListener('click', () => {rule=i; draw()}))
start(draw, () => rule, value => {rule=value})
