import {onLanguageSwitch} from './language.js'

const el = id=>document.getElementById(id)
const t = (en,zh)=>document.documentElement.lang === 'zh-CN' ? zh : en
const lengthInput = el('string-length'), massInput = el('bob-mass')
const laws = [...document.querySelectorAll('[data-law]')]
const metrics = [...document.querySelectorAll('#alien-scores [data-metric]')]
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const predictions = (length,mass) => [2*length, 2*mass, 2*Math.sqrt(length*mass)]
const seconds = period => period.toFixed(2) + ' s'
const initial = law => ({law, length:2, mass:2, trials:0, last:null, evidence:null, guess:-1, metric:1, error:0.5})
let s=initial(2)
let animation=0

function pose(time,period) {
  for (const [arm,cycle] of [['blue-arm',2],['brass-arm',period]]) {
    const angle = -18 * Math.cos(2*Math.PI*time/cycle)
    el(arm).setAttribute('transform',`rotate(${angle})`)
  }
}

function stop() {
  cancelAnimationFrame(animation)
  animation=0
  pose(0,2)
  el('measure').textContent = t('Measure period','测量周期')
}

function swing(period) {
  if (reduced.matches) return
  const start=performance.now()
  el('measure').textContent = t('Stop replay','停止回放')
  const frame=now=>{
    const time=(now-start)/1000
    if (time>=period) {
      stop()
      pose(period,period)
      return
    }
    pose(time,period)
    animation=requestAnimationFrame(frame)
  }
  animation=requestAnimationFrame(frame)
}

function message() {
  const same=s.length===s.mass
  if (s.guess>=0){
    if (!s.evidence) return t('A guess is not enough yet. Each reading fits all three laws. Measure at different length and mass ratios.', '目前还只是猜测。每条定律都符合已有读数。让摆长和质量的倍数不同，再量一次。')
    const {length,mass,time}=s.evidence
    const predicted=seconds(predictions(length,mass)[s.guess])
    const trial=`L = ${length}, M = ${mass} · ${seconds(time)}. `
    return trial + (s.guess===s.law
      ? t('That is the only rule left. Your measurement separated the three predictions.', '只剩这条定律符合读数。你用一次有区分力的测量排除了另外两条。')
      : t(`This rule predicted ${predicted} on that trial. Try a different explanation.`, `这条定律在该次实验中预测 ${predicted}。换一个解释试试。`))
  }
  if (s.last && s.last.length===s.length && s.last.mass===s.mass) {
    if(same) return t('All three predictions agree here. This measurement eliminates none of them.', '三条定律在这里给出相同预测。这次测量没能排除任何一条。')
    return t(`You measured ${seconds(s.last.time)}. Which prediction matches?`,`实测 ${seconds(s.last.time)}。哪条定律符合这次读数？`)
  }
  return same
    ? t('All three laws make the same prediction here. Can you make them disagree?', '在当前设置下，三条定律给出的预测相同。能让它们产生分歧吗？')
    : t('Three different predictions. Measure the period to see which survives.', '现在有三个不同的预测了。量一次周期，看看哪一条能留下。')
}

function render() {
  lengthInput.value = s.length
  massInput.value = s.mass
  el('string-length-value').textContent = s.length+'×'
  el('bob-mass-value').textContent = s.mass+'×'
  for (const input of [lengthInput,massInput]) input.setAttribute('aria-valuetext',input.value+'×')
  const arm=el('brass-arm')
  arm.querySelector('line').setAttribute('y2',50*s.length)
  const bob=arm.querySelector('circle')
  bob.setAttribute('cy',50*s.length)
  bob.setAttribute('r',15*Math.cbrt(s.mass))
  const expected=predictions(s.length,s.mass)
  const recorded=s.last && s.last.length===s.length && s.last.mass===s.mass
  const known=recorded || (s.mass===s.length && [1,2].includes(s.mass))
  el('period').textContent = t('Test','待测摆')+' · '+ (known?seconds(expected[s.law]):'?')
  document.querySelector('.measurement-count').textContent=t(`${s.trials} extra trials`, `追加实验 ${s.trials} 次`)
  for (const cell of document.querySelectorAll('[data-last]')) {
    const field=cell.dataset.last
    cell.textContent=!s.last ? '–' : field==='time' ? seconds(s.last.time) : s.last[field]+'×'
  }
  laws.forEach((b,i)=>{
    b.querySelector('span').textContent=seconds(expected[i])
    b.setAttribute('aria-pressed',String(i===s.guess))
  })
  el('lab-message').textContent=message()
}

function changeSettings(){
  stop()
  s.length=lengthInput.valueAsNumber
  s.mass=massInput.valueAsNumber
  s.guess=-1
  render()
}
lengthInput.oninput=massInput.oninput=changeSettings
el('measure').onclick=()=>{
  if (animation) return stop()
  const time=predictions(s.length,s.mass)[s.law]
  s.last={time,length:s.length,mass:s.mass}
  if (s.length!==s.mass) s.evidence=s.last
  s.trials++
  s.guess=-1
  render()
  swing(time)
}
laws.forEach((button,i)=>button.onclick=()=>{s.guess=i; render()})
el('new-law').onclick=()=>{
  stop()
  s={...initial((s.law+1)%3),metric:s.metric,error:s.error}
  render()
}
reduced.addEventListener('change',stop)

const grid = [...document.querySelectorAll('#gap-grid button')]
function gaps() {
  let count=0
  el('tolerance').value=s.error
  el('tolerance-value').textContent='±'+seconds(s.error)
  el('tolerance').setAttribute('aria-valuetext','±'+seconds(s.error))
  for(const button of grid){
    const {l,m}=button.dataset
    const [a,b,c]=predictions(Number(l),Number(m)).sort((x,y)=>x-y)
    const clear=Math.min(b-a,c-b)>2*s.error
    if(clear)count++
    button.classList.toggle('clear',clear)
    button.textContent=clear?'✓':'–'
    const status=clear?t('Distinct','可区分'):t('Can overlap','可能重叠')
    button.setAttribute('aria-label',`${status} · L ${l}×, M ${m}× · ${t('Set pendulum','设置摆钟')}`)
  }
  el('useful').textContent=count+' / '+grid.length
}
el('tolerance').oninput=()=>{s.error=el('tolerance').valueAsNumber;gaps()}
for (const button of grid) button.onclick=()=>{
  lengthInput.value=button.dataset.l
  massInput.value=button.dataset.m
  changeSettings()
  el('measure').focus({preventScroll:true})
  document.querySelector('.instrument').scrollIntoView({block:'start'})
}

const meaning=[
  t('Prediction accuracy gives partial credit for correct hidden predictions. A fitted formula may pass even if its proposed cause is wrong.', '预测准确率给答对的隐藏测试计分。即使原因说错，一条拟合的公式也可能拿分。'),
  t('Grounding also requires an explanation supported by experiments. An instance can earn credit for some of its changed laws.', '认定一条定律还要求解释得到实验支持。即使没找全，一个实例中已经找到的定律仍可计分。'),
  t('Only complete cases count. Every changed law must be grounded, and no extra change may be falsely claimed.', '按整个实例计分。每条被改写的规律都要有证据，还不能误报额外的变化。')
]
function updateScores(){
  metrics.forEach((b,i)=>b.setAttribute('aria-pressed',String(s.metric===i+1)))
  for (const row of document.querySelectorAll('.alien-row')){
    const rate=Number(row.dataset.scores.split(',')[s.metric-1]).toFixed(1)+'%'
    row.querySelector('b').textContent=rate
    row.querySelector('i').style.width=rate
  }
  el('alien-scores').dataset.mode=s.metric
  el('score-meaning').textContent=meaning[s.metric-1]
}
metrics.forEach(button=>button.onclick=()=>{s.metric=Number(button.dataset.metric);updateScores()})
onLanguageSwitch('alienlab',()=>s,state=>{s=state})
render()
gaps()
updateScores()
