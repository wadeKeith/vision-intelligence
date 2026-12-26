import {onLanguageSwitch} from './language.js'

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

const metrics = [...document.querySelectorAll('[data-metric]')]
function showMetric(active) {
  for (const button of metrics) button.setAttribute('aria-pressed', String(button === active))
  for (const row of document.querySelectorAll('[data-value]')) row.hidden = row.dataset.value !== active.dataset.metric
}
for (const metric of metrics) metric.onclick = () => showMetric(metric)
metrics[0].parentElement.hidden = false
showMetric(metrics[0])

const risk = el('risk')
function updateRisk() {
  const p = risk.valueAsNumber / 100
  el('risk-label').textContent = risk.value + '%'
  el('chance').querySelector('output').value = (100 * (1 - p) ** 10).toFixed(1) + '%'
}
risk.oninput = updateRisk
updateRisk()

// The original film stays on the project site. Request it only on playback.
const film = el('demo')
const play = document.querySelector('.play-film')
const cues = [...document.querySelectorAll('[data-cue]')]
const status = el('video-status')
function showPoster() {
  play.hidden = false
  film.hidden = true
  status.textContent = t('Playback failed. Use the source link to watch on the project site.', '视频未能加载，请通过上方来源链接前往项目官网观看。')
  for (const cue of cues) cue.removeAttribute('aria-current')
}
function startFilm(event) {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  const time = Number(event.currentTarget.dataset.cue || 0)
  if (!film.src || film.error) {
    film.poster = play.querySelector('img').src
    film.src = film.dataset.video
  }
  film.currentTime = time
  film.hidden = false
  play.hidden = true
  status.textContent = t('Loading the recording…', '正在加载录像…')
  film.play().catch(e => {
    if (e.name === 'NotAllowedError') status.textContent = t('Use the video controls to play.', '请使用播放器的播放按钮。')
    else if (e.name !== 'AbortError') showPoster()
  })
}
for (const link of [play, ...cues]) link.addEventListener('click', startFilm)
film.addEventListener('error', showPoster)
film.addEventListener('playing', () => { status.textContent = '' })
film.addEventListener('timeupdate', () => {
  const active = cues.find(cue => film.currentTime >= Number(cue.dataset.cue) && film.currentTime < Number(cue.dataset.stop))
  for (const cue of cues) {
    if (active === cue) cue.setAttribute('aria-current','true')
    else cue.removeAttribute('aria-current')
  }
})

const notes = [...document.querySelectorAll('details:not(.ref-code)')]
function openNote() {
  const note = notes.find(el => el.id && '#' + el.id === location.hash)
  if (note) note.open = true
  const marker = document.getElementById(location.hash.slice(1))
  if (!marker?.matches('.ref-mark')) return
  const parent = marker.closest('details')
  if (parent) parent.open = true
  const index = [...studies].indexOf(marker.closest('.variant'))
  if (index >= 0) selectStudy(tabs[index])
  if (parent || index >= 0) marker.scrollIntoView({behavior:'instant'})
}
window.addEventListener('hashchange', openNote)
onLanguageSwitch('jepa-guide', () => ({
  study: [...tabs].findIndex(tab => tab.getAttribute('aria-pressed') === 'true'),
  metric: metrics.findIndex(button => button.getAttribute('aria-pressed') === 'true'),
  angle: heading.value, flow: current, risk: risk.value, notes: notes.map(d => d.open)
}), state => {
  selectStudy(tabs[state.study] || tabs[0])
  showMetric(metrics[state.metric] || metrics[0])
  heading.value = state.angle
  buttons[state.flow < 0 ? 1 : 0].click()
  risk.value = state.risk
  updateRisk()
  notes.forEach((d,i) => { d.open = state.notes[i] })
})
openNote()
