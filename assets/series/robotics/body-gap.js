import {el, answer, start, t} from './field.js'

const names = [...el('dish-grades').children].map(x => x.textContent)
const orders = [...el('dish-grid').children]
const scenes = [
  [[31,65],[90,65],[149,65]], [[38,65],[70,46],[146,65]],
  [[55,65],[55,53],[143,65]], [[69,65],[94,48,-12],[120,35,16]],
  [[90,65],[90,53],[90,41]]
]
const paints = ['#1467bf','#11817b','#e98a34']
let grades = [3,3,3,3]
function draw() {
  orders.forEach((button,i) => {
    const g = grades[i]
    button.querySelector('svg').innerHTML = `<path d="M8 99H172" stroke="#aec5de" stroke-width="3"/>` +
      scenes[g].map(([x,y,a=0],j) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M-28 0 Q-24 34 0 34 Q24 34 28 0Z" fill="${paints[j]}"/><ellipse rx="28" ry="6" fill="#eff5fe" stroke="${paints[j]}" stroke-width="3"/></g>`).join('')
    const tag = `${names[g]} · ${g*25}`
    button.querySelector('span').textContent = tag
    button.setAttribute('aria-label', t(`Order ${i+1}. ${tag}. Change grade`,`第 ${i+1} 单，${tag}，切换分档`))
  })
  const mean = grades.reduce((a,b) => a+b, 0) * 25 / 4
  const done = grades.filter(g=>g===4).length
  answer(t(`Mean progress ${mean}/100. Ready for the cart · ${done} of 4 (${done*25}%).`,`平均进度 ${mean} 分。可以上餐车的有 ${done}/4 单（${done*25}%）。`))
}
orders.forEach((b,i) => b.onclick = () => {grades[i]=(grades[i]+1)%5; draw()})
el('dish-reset').onclick = () => {grades.fill(3); draw()}
el('dish-split').onclick = () => {grades=[4,4,4,0]; draw()}
start(draw, () => grades, x => {grades=x})
