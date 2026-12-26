import {onLanguageSwitch} from './language.js'

const t = (en, zh) => document.documentElement.lang === 'zh-CN' ? zh : en
const el = id => document.getElementById(id)
const usd = x => '$' + x.toFixed(4)
const readings = {
  length: [297000, 79800, t('Flash writes about 3.72 times as many output tokens per task.', '每项任务，Flash 的输出 token 数约为 Pro 的 3.72 倍。')],
  output: [297000 * 1.2 / 1e6, 79800 * 10 / 1e6, t('At the displayed rates, the longer answer still costs about 55% less to generate.', '按公布费率折算，即使输出更长，Flash 的输出费用仍低约 55%。')],
  total: [1.64, 4.55, t('The evaluator’s total includes input costs. Its whole-task figures differ from an output-only estimate.', '评测方给出的总费用也包含输入，和只计输出时的估算不同。')]
}
let reading = 'length'
const measures = document.querySelectorAll('[data-bill]')
function tape(mode) {
  reading = mode
  const [flash, pro, text] = readings[mode]
  for (const b of measures) b.setAttribute('aria-pressed', String(b.dataset.bill === mode))
  document.querySelectorAll('.tapes > div').forEach((row,i)=>{
    const value = i === 0 ? flash : pro
    row.querySelector('i').style.width = (100 * value / Math.max(flash,pro)) + '%'
    row.querySelector('strong').textContent = mode === 'length' ? value.toLocaleString('en-US') :
      mode === 'output' ? usd(value) : '$' + value.toFixed(2)
  })
  el('tape-text').textContent = text
}
for (const b of measures) b.onclick=()=>tape(b.dataset.bill)

const sliders = ['redo','length','cache'].map(el)
function invoice() {
  const [jobs, factor, hits] = sliders.map(input=>input.valueAsNumber)
  const h = hits / 100
  const flash = .01 * ((1-h) * .30 + h * .006) + .001 * factor * 1.20
  const pro = .01 * ((1-h) * 2 + h * .20) + .001 * 10
  const mixed = 100 * flash + jobs * pro
  const direct = 100 * pro
  const gap = direct - mixed
  const firstLoss = Math.floor(100 * (1 - flash / pro) + 1e-9) + 1
  const costs = [100*flash, jobs*pro, direct]
  const fields = [jobs, factor.toFixed(2) + '×', hits + '%']
  sliders.forEach((input,i)=>{ document.querySelector('output[for="'+input.id+'"]').value=fields[i] })
  document.querySelectorAll('.dots i').forEach((dot,i)=>dot.classList.toggle('twice', i >= 100-jobs))
  document.querySelectorAll('.cost-lines i').forEach((bar,i)=>{
    bar.style.width = (100 * costs[i] / Math.max(mixed,direct)) + '%'
  })
  el('cascade').textContent = usd(mixed)
  el('straight').textContent = usd(direct)
  const amount = usd(Math.abs(gap))
  const result = Math.abs(gap)<1e-9 ? t('Both routes cost the same.', '两种方案费用相同。') :
    gap>0 ? t('Starting with Flash saves '+amount+'.', '先用 Flash 省下 '+amount+'。') :
    t('Going straight to Pro saves '+amount+'.', '直接用 Pro 省下 '+amount+'。')
  const threshold = firstLoss <= 0 ? t('Pro wins even with no rework.', '即使没有返工，Pro 也更便宜。') :
    t('Pro costs less starting at '+firstLoss+' reruns.', '从第 '+firstLoss+' 份返工开始，直接用 Pro 更便宜。')
  el('cost-summary').textContent = result+' '+threshold
}
for (const input of sliders) input.oninput=invoice
el('bill-reset').onclick=()=>{
  for (const input of sliders) input.value=input.defaultValue
  invoice()
}
tape(reading)
invoice()
const note=document.querySelector('.aside-note')
onLanguageSwitch('kimi-flash',()=>({reading, sliders:sliders.map(input=>input.value), note:note.open}),state=>{
  tape(state.reading)
  sliders.forEach((input,i)=>{ input.value=state.sliders[i] })
  note.open=state.note
  invoice()
})
