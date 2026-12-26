import {onLanguageSwitch} from './language.js'

const zh = document.documentElement.lang === 'zh-CN'
const el = id => document.getElementById(id)

el('swap-order').addEventListener('click', () => {
  const first = el('first-miss'), last = el('last-miss')
  ;[first.textContent, last.textContent] = [last.textContent, first.textContent]
  const retry = el('swap').classList.toggle('retry')
  el('probability').textContent = retry ? '75%' : '50%'
  el('verdict').textContent = retry
    ? (zh ? '75%。这只手腕胜出。第二次尝试又带来了 25 个百分点的成功机会。' :
        '75%. This wrist wins. The second attempt adds 25 percentage points.')
    : (zh ? '50%。对手更优。第一次失败就耗尽行程，无法重试。' :
        '50%. The rival wins. A first miss rules out a second try.')
})

el('copy').addEventListener('click', async () => {
  const label = el('copy').querySelector('span')
  try {
    await navigator.clipboard.writeText(el('bibtex').textContent)
    label.textContent = zh ? '已复制' : 'Copied'
  } catch {
    document.querySelector('.citation').open = true
    window.getSelection().selectAllChildren(el('bibtex'))
    label.textContent = zh ? '已选中，请复制' : 'Selected for copying'
  }
  setTimeout(() => { label.textContent = zh ? '复制 BibTeX' : 'Copy BibTeX' }, 2400)
})

const {depth, points} = await fetch(new URL('./experiment/insertion.json', import.meta.url)).then(r => r.json())
const slider = el('elapsed')
const x = time => 36 + time * (486 / 192)
const y = millimeters => 124 - millimeters * 10
let fast = depth.stuck
let frame

function drawDepth(prefix, trace, time) {
  const end = Math.min(time, trace.length)
  const value = trace[end - 1]
  el(prefix + '-depth').textContent = value.toFixed(2) + ' mm'
  el(prefix + '-dot').setAttribute('cx', x(end))
  el(prefix + '-dot').setAttribute('cy', y(value))
  el(prefix + '-line').setAttribute('points', trace.slice(0, end).map((d, i) => x(i + 1) + ',' + y(d)).join(' '))
}
function draw() {
  const time = Number(slider.value)
  document.querySelector('output').value = time + ' ms'
  el('cursor').setAttribute('transform', 'translate(' + x(time) + ' 0)')
  drawDepth('fast', fast, time)
  drawDepth('soft', depth.seated, time)
}
slider.oninput = () => { cancelAnimationFrame(frame); draw() }
el('replay').onclick = () => {
  cancelAnimationFrame(frame)
  const start = performance.now()
  function advance(now) {
    slider.value = 1 + Math.floor((now - start) / 16)
    draw()
    if (slider.valueAsNumber < 192) frame = requestAnimationFrame(advance)
  }
  advance(start)
}

function scatter(index) {
  const canvas = el('poses').querySelector('canvas')
  const context = canvas.getContext('2d')
  context.clearRect(0, 0, 720, 720)
  context.strokeStyle = '#c4cfde'
  context.lineWidth = 2
  context.beginPath()
  context.arc(360, 360, 348, 0, 2 * Math.PI)
  context.moveTo(0, 360)
  context.lineTo(720, 360)
  context.moveTo(360, 0)
  context.lineTo(360, 720)
  context.stroke()
  let count = 0
  for (const hit of [0, 1]) {
    context.fillStyle = hit ? '#144cdb' : '#b2c2d6'
    for (const point of points) {
      if (point[index] !== hit) continue
      count += hit
      context.beginPath()
      context.arc(360 + point[0] * 348 / 1300, 360 - point[1] * 348 / 1300, hit ? 6 : 4.5, 0, 2 * Math.PI)
      context.fill()
    }
  }
  el('hits').textContent = count
  el('rate').textContent = (100 * count / points.length).toFixed(1) + '%'
}

for (const button of document.querySelectorAll('.choices button')) {
  button.onclick = () => {
    for (const peer of button.parentElement.children) peer.setAttribute('aria-pressed', String(peer === button))
    if (button.dataset.wrist) scatter(Number(button.dataset.wrist))
    else {
      fast = depth[button.dataset.curve]
      draw()
    }
  }
}
draw()
scatter(2)

onLanguageSwitch('sampling', () => ({
  retry: el('swap').classList.contains('retry'),
  time: slider.value,
  curve: document.querySelector('[data-curve][aria-pressed="true"]').dataset.curve,
  wrist: document.querySelector('[data-wrist][aria-pressed="true"]').dataset.wrist,
  detail: document.querySelector('.aside-note').open
}), state => {
  slider.value = state.time
  document.querySelector(state.curve === 'free' ? '[data-curve="free"]' : '[data-curve="stuck"]').click()
  document.querySelector(state.wrist === '3' ? '[data-wrist="3"]' : '[data-wrist="2"]').click()
  if (state.retry) el('swap-order').click()
  document.querySelector('.aside-note').open = state.detail
})
