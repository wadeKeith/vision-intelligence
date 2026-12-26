import {onLanguageSwitch} from './language.js'

const el = id => document.getElementById(id)
const t = (en, cn) => document.documentElement.lang === 'zh-CN' ? cn : en
const slider = el('visit')
const layers = [...document.querySelectorAll('.glm-track rect')]
const reply = el('reply')

// Visits 55–82 reuse the middle block at zero-based layer IDs 26–53.
function trace() {
  const step = slider.valueAsNumber
  const position = step - 1 - (step > 54 ? 28 : 0)
  const seen = step - Math.min(28, Math.max(0, step - 54))
  const pass = step <= 26 ? t('Entry','前段') : step <= 54 ? t('First pass','第一轮') :
    step <= 82 ? t('Second pass','第二轮') : t('Exit','后段')
  for (const [index, bar] of layers.entries()) bar.classList.toggle('seen', index < seen)
  const active = layers[position]
  const {e:x, f:y} = active.parentNode.transform.baseVal[0].matrix
  el('loop-token').setAttribute('cx', x + active.x.baseVal.value + 4.5)
  el('loop-token').setAttribute('cy', y + 13)
  document.querySelector('.glm-track').classList.toggle('reentered', step >= 55 && step <= 82)
  el('step-no').value = step
  el('layer-name').textContent = t(`${pass} · Layer ${position}`, `${pass} · ${position} 号层`)
  el('layers-seen').textContent = t(`Distinct layers visited  ${seen} · Repeat visits  ${step - seen}`,
    `已访问 ${seen} 个不同的层，另有 ${step - seen} 次重复访问。`)
  el('step-back').disabled = step === 1
  el('step-forward').disabled = step === 106
}
slider.oninput = trace
el('step-back').onclick = () => { slider.stepDown(); trace() }
el('step-forward').onclick = () => { slider.stepUp(); trace() }
for (const button of document.querySelectorAll('[data-step]')) {
  button.onclick = () => { slider.value = button.dataset.step; trace() }
}

function compare() {
  const count = reply.valueAsNumber
  const visits = 106 * count
  const left = 78000 - visits
  const amount = Math.abs(left).toLocaleString('en-US')
  el('length').value = count.toLocaleString('en-US')
  el('cost').textContent = visits.toLocaleString('en-US')
  el('spent').style.width = count / 10 + '%'
  el('spent').classList.toggle('over', left < 0)
  el('bill-result').textContent = left < 0 ?
    t(`Over by ${amount} visits. Try a shorter reply.`, `超出 ${amount} 次层执行。把回答缩短一些试试。`) :
    left < 106 ? t('Exactly right. One more token would break the budget.', '找到了！再多一个词元就会超出额度。') :
    t(`${amount} visits left. Can you fit another token?`, `还有 ${amount} 次层执行可用。再多写一个词元试试？`)
}
reply.oninput = compare
for (const button of document.querySelectorAll('[data-length]')) {
  button.onclick = () => { reply.value = button.dataset.length; compare() }
}

onLanguageSwitch('glm-loop',
  () => ({step: slider.value, count: reply.value, answer: el('loop-answer').open}),
  saved => {
    slider.value = saved.step
    reply.value = saved.count
    el('loop-answer').open = saved.answer
  })
trace()
compare()
