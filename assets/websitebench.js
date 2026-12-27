import {onLanguageSwitch} from './language.js'

const t = (en, zh) => document.documentElement.lang === 'zh-CN' ? zh : en
const el = id => document.getElementById(id)
const probes = [...document.querySelectorAll('[data-probe]')]
const choices = [...document.querySelectorAll('[data-pick]')]
const weights = [...document.querySelectorAll('[data-weight]')]
const tiers = [...document.querySelectorAll('#test-weights tbody tr')]
const tests = tiers.reduce((n, row) => n + Number(row.dataset.n), 0)
const start = () => ({desks:['browser','disk','page','process'], seen:0, last:-1, pick:-1, equal:false})
let state = start()

// The three probes fork from the same successful write. A fresh browser has
// no access to Lin's private storage. A simulated restart also clears RAM.
function probe(desk, test) {
  const page = {}, browser = {}, process = {}, disk = {}
  const store = {page,browser,process,disk}[desk]
  store.D6 = 'Lin'
  if (test === 0) return (browser.D6 || process.D6 || disk.D6) === 'Lin'
  if (test === 1) return Boolean(process.D6 || disk.D6)
  return disk.D6 === 'Lin'
}

const notes = [
  [t('Reload lost Lin’s order.', '刷新后小林的订单消失了。'), t('Lin’s order survives a reload.', '刷新后小林的订单还在。')],
  [t('Bo also got D6. Two tickets now claim one seat.', '小博也买到了 D6。同一个座位卖了两次。'),t('Bo sees D6 as sold and cannot buy it.', '小博看到 D6 已售，无法购买。')],
  [t('After restart, the fresh device finds no order.', '重启后，新设备查不到小林的订单。'),t('The fresh device finds Lin’s booking after restart.', '重启后，新设备仍能查到小林的订单。')]
]
const outcomes = [
  [t('Lost','已消失'),t('Kept','还在')],
  [t('Resold','重复售出'),t('Blocked','拒绝购票')],
  [t('Missing','查不到'),t('Found','查到了')]
]

function renderBooths() {
  probes.forEach((button,i) => {
    const col = Number(button.dataset.probe)
    const row = Number(button.dataset.booth)
    const name = 'ABCD'[row]
    const seen = Boolean(state.seen & (1 << i))
    const pass = probe(state.desks[row],col)
    const result = seen ? outcomes[col][Number(pass)] : t('Test','测试')
    button.textContent = result
    button.dataset.result = !seen ? 'unknown' : pass ? 'pass' : 'fail'
    button.setAttribute('aria-label', result + ' · ' + name + ' · ' + el('box-office').querySelectorAll('thead th')[col+1].textContent)
  })
  choices.forEach((button,i) => button.setAttribute('aria-pressed', String(state.pick === i)))
  const note = el('booth-note')
  const lastDesk = state.desks[Math.floor(state.last/3)]
  const col = state.last%3
  const resold = col===1 && !probe(lastDesk,col)
  el('ticket-buyer').textContent = resold ? t('Lin + Bo · 20:00','小林 + 小博 · 20:00') : t('Lin · 20:00','小林 · 20:00')
  el('ticket-state').textContent = state.last<0 ? t('Confirmed','已出票') : outcomes[col][Number(probe(lastDesk,col))]
  el('ticket-state').closest('.ticket-stub').classList.toggle('double-sale', resold)
  if (state.pick !== -1) {
    const desk = state.desks[state.pick]
    const checked = (state.seen >> (state.pick*3)) & 7
    const failure = [0,1,2].find(k => (checked & (1<<k)) && !probe(desk,k))
    if (failure !== undefined) note.textContent = t('That booth failed a check. ','这家影院没有过关。') + notes[failure][0]
    else if (checked !== 7) note.textContent = t('Still possible. Run the remaining checks on this cinema to back up your choice.', '还有可能。把这家影院没测的几项做完，再用结果证明你的选择。')
    else note.textContent = t('You found it. Cinema '+ 'ABCD'[state.pick] +' keeps the sale in shared, persistent storage. All three checks passed.', '你找到了！影院 '+ 'ABCD'[state.pick] +' 保存了可持久化的共享订单。三项检查全部通过。')
  } else if (state.last !== -1) {
    const row = Math.floor(state.last/3)
    note.textContent = 'ABCD'[row] + ' · ' + notes[col][Number(probe(state.desks[row], col))]
  } else {
    note.textContent = t('Try reloading A. If the order is still there, what else could go wrong?', '先刷新 A。订单还在的话，接下来还有什么可能出错？')
  }
}

probes.forEach((button,i) => button.onclick = () => {
  state.seen |= 1 << i
  state.last = i
  state.pick = -1
  renderBooths()
})
choices.forEach((button,i) => button.onclick = () => {state.pick = i; state.last = -1; renderBooths()})
el('booth-reset').onclick = () => {
  const desks = state.desks
  desks.unshift(desks.pop())
  state = {...start(), desks, equal:state.equal}
  renderBooths()
}

function score() {
  let total = 0
  tiers.forEach(row => {
    const fraction = state.equal ? 1 / tiers.length : Number(row.dataset.n) / tests
    const percent = (100*fraction).toFixed(1) + '%'
    total += fraction * Number(row.dataset.rate)
    el('test-weights').querySelector('.web-mix .' + row.querySelector('i').className).style.width = percent
    row.querySelector('.tier-weight').textContent = percent
  })
  weights.forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.weight === 'tiers') === state.equal)))
  el('web-total').textContent = total.toFixed(1) + '%'
  el('web-label').textContent = state.equal ? t('Hypothetical score','假设三类等权') : t('Approximate pooled score','按测试数加权估算')
  el('weight-note').textContent = state.equal
    ? t('42.9% with equal tier weights. The smallest tier gets a much louder voice.', '三类等权时得 42.9%。题量最少的一类在总分里占了更大比重。')
    : t('Browser workflows account for 84.8% of all checks. The published overall score is 26.1%.', '浏览器流程占全部检查的 84.8%。论文报告的总通过率为 26.1%。')
}
weights.forEach(b => b.onclick = () => {state.equal=b.dataset.weight === 'tiers'; score()})
onLanguageSwitch('websitebench',()=>state,s=>{state=s})
renderBooths()
score()
