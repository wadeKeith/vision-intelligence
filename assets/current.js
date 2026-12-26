const el = id => document.getElementById(id)
const t = (en, cn) => document.documentElement.lang === 'zh-CN' ? cn : en
const studies = document.querySelectorAll('.variant')
const tabs = document.querySelectorAll('[data-variant]')
function selectStudy(tab) {
  for (const other of tabs) other.setAttribute('aria-pressed', String(other === tab))
  studies.forEach((section,i) => { section.hidden = i !== Number(tab.dataset.variant) })
}
for (const tab of tabs) tab.onclick = () => selectStudy(tab)
tabs[0].parentElement.hidden = false
selectStudy(tabs[0])

const heading = el('heading')
const buttons = document.querySelectorAll('[data-flow]')
const start = 336, distance = 274
let current = .35, frame

function showBoats(progress) {
  const angle = heading.valueAsNumber
  const rad = angle * Math.PI / 180
  const dx = (Math.sin(rad) + current) / Math.cos(rad)
  const ref = Math.min(1, progress / Math.cos(rad))
  el('observed').setAttribute('transform', `translate(${320 + distance * .35 * ref} ${start - distance * ref})`)
  el('alternative').setAttribute('transform', `translate(${320 + distance * dx * progress} ${start - distance * progress}) rotate(${angle})`)
}
function redraw() {
  cancelAnimationFrame(frame)
  const angle = heading.valueAsNumber
  const rad = angle * Math.PI / 180
  const offset = 6 * (Math.sin(rad) + current) / Math.cos(rad)
  const through = Math.abs(offset) <= .5
  const side = offset < 0 ? t('left','左') : t('right','右')
  const meters = Math.abs(offset).toFixed(2)
  el('degrees').value = angle + '°'
  el('course').setAttribute('d', `M320 336L${320 + distance * offset / 6} 62`)
  el('current-arrows').setAttribute('transform', current > 0 ? '' : 'translate(640 0) scale(-1 1)')
  el('flow').textContent = current > 0 ? t('Both boats drift right at 0.35 m/s.', '两艘船均以 0.35 m/s 向右漂移。') :
    t('Only the blue boat now drifts left at 0.25 m/s.', '仅蓝船改为以 0.25 m/s 向左漂移。')
  const verdict = through ? t('Through the gate','成功通过') : t('Missed the gate','未能通过')
  el('arrival').innerHTML = `<b>${verdict}</b>${t(`${meters} m ${side} of center`, `偏离中心向${side} ${meters} 米`)}`
  showBoats(1)
}
for (const button of buttons) button.onclick = () => {
  for (const peer of buttons) peer.setAttribute('aria-pressed', String(peer === button))
  current = Number(button.dataset.flow)
  redraw()
}
heading.oninput = redraw
el('sail').onclick = () => {
  cancelAnimationFrame(frame)
  const startTime = performance.now()
  const duration = 2800 / Math.cos(heading.valueAsNumber * Math.PI / 180)
  function advance(now) {
    const progress = Math.min(1, (now - startTime) / duration)
    showBoats(progress)
    if (progress < 1) frame = requestAnimationFrame(advance)
  }
  advance(startTime)
}
redraw()
