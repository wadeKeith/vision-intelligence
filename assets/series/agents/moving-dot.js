import {el, num, readout, start, t} from './_lab.js'

const canvas = el('sky-stack')
const ctx = canvas.getContext('2d')
const {width, height} = canvas
const stride = width + 144
const stars = new Float32Array(stride * height)
const spot = d => Math.exp(-.5 * d * d)
let seed = 845
function rand() {
  seed = (seed * 16807) % 2147483647
  return seed / 2147483647
}
function paint(grid, x, y, intensity) {
  for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) {
    grid[(y+j)*stride + x+i] += intensity * spot(i) * spot(j)
  }
}
for (let i = 0; i < 90; i++) {
  paint(stars, 4 + Math.floor(rand() * (stride-8)), 4 + Math.floor(rand() * (height-8)), 1 + rand() * 5)
}
const frames = Array.from({length:25}, (_, i) => {
  const grid = Float32Array.from(stars, () => (rand()+rand()+rand()-1.5) * 2)
  paint(grid, 96+i, 40, 1.65)
  return grid
})
start('stack', () => {
  const speed = num('speed'), count = num('frames'), subtract = el('subtract').checked
  readout('speed', speed.toFixed(1))
  readout('frames', count)
  const image = ctx.createImageData(width, height)
  const sum = new Float32Array(width * height)
  let peak = 0
  for (let i = 0; i < count; i++) {
    const shift = speed * i
    const frac = shift - Math.floor(shift)
    const frame = frames[i]
    const offset = 24 + Math.floor(shift)
    peak += (1-frac)*spot(Math.floor(shift)-i) + frac*spot(Math.floor(shift)+1-i)
    for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
      const k = y*stride + x + offset
      const a = frame[k] + (subtract ? 0 : stars[k])
      const b = frame[k+1] + (subtract ? 0 : stars[k+1])
      sum[y*width+x] += a + (b-a)*frac
    }
  }
  sum.forEach((value,i) => {
    const v = Math.max(0, value * 30 / Math.sqrt(count) + 28)
    image.data.set([v*.92, v, v+23, 255],i*4)
  })
  ctx.putImageData(image,0,0)
  ctx.fillStyle = '#ff8e34'
  for (const d of [-10,7]) {
    ctx.fillRect(72+d,40,4,1)
    ctx.fillRect(72,40+d,1,4)
  }
  const share = (100 * peak / count).toFixed(1) + '%'
  el('ag-result').textContent = t(`The target retains ${share} of its aligned peak at the center.`, `中心目标光强达到完美对齐时的 ${share}。`)
})
