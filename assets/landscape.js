const canvas = document.querySelector('.landscape canvas')
const ctx = canvas.getContext('2d')
const control = document.querySelector('.motion')
const motion = matchMedia('(prefers-reduced-motion: reduce)')
const zh = document.documentElement.lang === 'zh-CN'

// Emit small particles along the ridgeline in normalized image coordinates.
const ridge = [[.25,.86],[.43,.68],[.49,.59],[.58,.5],[.63,.49],[.66,.42],
  [.70,.4],[.75,.3],[.785,.224],[.83,.30],[.88,.34],[.92,.37],[.97,.27],[1,.3]]
const particles = Array.from({length: 680}, () => {
  const i = Math.floor(Math.random() ** .7 * (ridge.length - 1))
  const [x, y] = ridge[i], [nx, ny] = ridge[i + 1]
  const u = Math.random()
  return {
    x: x + u * (nx - x), y: y + u * (ny - y) + Math.random() * .078,
    size: .65 + Math.random() ** 3 * 1.8, start: Math.random(),
    rise: .06 + Math.random() ** 2 * .15, speed: .05 + Math.random() * .11,
  }
})
let width, height, raf, elapsed = 0, last = 0, onScreen = false
let paused = motion.matches
function resize() {
  const dpr = Math.min(devicePixelRatio, 2)
  width = canvas.clientWidth
  height = canvas.clientHeight
  canvas.width = Math.round(width * dpr)
  canvas.height = Math.round(height * dpr)
  ctx.scale(dpr, dpr)
  paint()
}
function paint() {
  ctx.clearRect(0, 0, width, height)
  ctx.fillStyle = '#0b47e8'
  for (const p of particles) {
    const age = (elapsed * p.speed + p.start) % 1
    const x = p.x + .026 * age + .005 * Math.sin(age * 6 + p.start * 5)
    const y = p.y - age * p.rise
    ctx.globalAlpha = Math.sin(Math.PI * age) ** 2 * .78
    ctx.fillRect(x * width, y * height, p.size, p.size)
  }
}
function tick(now) {
  if (now - last >= 40) {
    elapsed += Math.min(now - last, 80) / 1000
    last = now
    paint()
  }
  raf = requestAnimationFrame(tick)
}
function update() {
  cancelAnimationFrame(raf)
  if (onScreen && !paused && !document.hidden) raf = requestAnimationFrame(tick)
  control.classList.toggle('paused', paused)
  control.setAttribute('aria-label', paused ? (zh ? '播放动画' : 'Play animation') : (zh ? '暂停动画' : 'Pause animation'))
}
control.hidden = false
control.onclick = () => { paused = !paused; update() }
motion.onchange = () => { paused = motion.matches; update() }
document.addEventListener('visibilitychange', update)
new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; update() }).observe(canvas)
new ResizeObserver(resize).observe(canvas)
