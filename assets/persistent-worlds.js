import {onLanguageSwitch} from './language.js'

const get = id => document.getElementById('pw-' + id)
const canvas = get('scene')
const ctx = canvas.getContext('2d')
const {width, height} = canvas
const scale = width / 960
const rad = Math.PI / 180
const range = Math.hypot(18, 5.15)
const ct = 18 / range, st = 5.15 / range
const center = [1.9, 6, 2]

// Camera coordinates in meters. Both hypotheses share the same pinhole camera.
function camera(degrees) {
  const a = (degrees % 360) * rad
  const c = Math.cos(a), s = Math.sin(a)
  return ([x, y, z]) => {
    const r = x * s + z * c
    const invDepth = 1 / (range - r * ct - (y - 2.35) * st)
    return [480 + 1080 * (x * c - z * s) * invDepth,
      340 - 1080 * ((y - 2.35) * ct - r * st) * invDepth, invDepth]
  }
}
const farther = ([x, y, z]) => [1.25 * x, 7.5 + (y - 7.5) * 1.25, 18 + (z - 18) * 1.25]
const gap = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1])

// Build a small faceted mesh. Use the same world-space lighting on both balloons.
const island = [], balloon = []
function face(vertices, color, flat = false, mesh = island) {
  const [a, b, c] = vertices
  const [x, y, z] = b.map((v, i) => v - a[i])
  const [u, v, w] = c.map((n, i) => n - a[i])
  const nx = y*w - z*v, ny = z*u - x*w, nz = x*v - y*u
  const length = Math.hypot(nx, ny, nz) || 1
  const diffuse = (-.64 * nx + .69 * ny + .34 * nz) / length
  const light = flat ? 1 : .64 + .39 * Math.max(0, diffuse) + .08 * ny / length
  const rgb = [16, 8, 0].map((shift, i) => Math.min(255, Math.round(((color >> shift) & 255) * light + i * (1 - light) * 34)))
  mesh.push([vertices, 0xff000000 | rgb[0] | (rgb[1] << 8) | (rgb[2] << 16)])
}

function ring(x, y, z, r, n, depth = r) {
  return Array.from({length:n}, (_, i) => {
    const a = 2 * Math.PI * i / n
    return [x + r * Math.cos(a), y, z + depth * Math.sin(a)]
  })
}
function join(low, high, color, mesh) {
  low.forEach((p, i) => {
    const j = (i + 1) % low.length
    face([p, high[i], high[j], low[j]], Array.isArray(color) ? color[i % color.length] : color, false, mesh)
  })
}
function cone(x, z, base, top, r1, r2, color, n = 16) {
  const end = ring(x, top, z, r2, n)
  join(ring(x, base, z, r1, n), end, color)
  face(end.reverse(), color)
}
function box(x, y, z, w, h, d, color, mesh) {
  const corners = [[x-w/2,y,z-d/2],[x+w/2,y,z-d/2],[x+w/2,y,z+d/2],[x-w/2,y,z+d/2]]
  const top = corners.map(([u, v, w]) => [u,v+h,w])
  join(corners, top, color, mesh)
  face(top.reverse(), color, false, mesh)
  face(corners, color, false, mesh)
}
function disk(x, y, z, rx, rz, color) {
  face(ring(x,y,z,rx,24,rz), color, true)
}

// Sea, shore, cliff and grass.
cone(0, 0, -.35, -.04, 5.81, 5.81, 0x257ca3, 96)
disk(0, 0, 0, 5.81, 5.81, 0x44b7ce)
disk(0, .008, 0, 5.10, 4.5, 0x6ed5d4)
disk(0, .014, 0, 4.28, 3.42, 0xa0e6da)
for (let i = 0; i < 190; i++) {
  const a = i * 2.4, r = 3.1 + (i * .739 % 1) * 2.46
  disk(Math.cos(a)*r, .024, Math.sin(a)*r, .045 + .15*(i%6)/6, .016, i%3 ? 0xc7f9ee : 0x209eba)
}
function coast(y, radius) {
  return ring(0,y,0,radius,34,radius*.74).map(([x,h,z],i) => {
    const d = 1 + .062*Math.cos(i*2) + .036*Math.sin(i*3.6)
    return [x*d,h,z*d]
  })
}
join(coast(-.05,4.22),coast(.31,4.05),[0x687986,0x758691,0x4a667d])
join(coast(.31,4.05),coast(.87,3.72),[0x9a9285,0x968e89,0xc4aa8f,0x867f77])
join(coast(.87,3.72),coast(1,3.63),0x7c9f51)
const lawn = coast(1,3.63)
lawn.forEach((p,i)=>face([[0,1,0],p,lawn[(i+1)%lawn.length]],0xacbf6d,true))
for (let i = 0; i < 28; i++) {
  const a = i * 2.4, x = Math.cos(a)*4.4, z = Math.sin(a)*3.45, size=.10+(i%5)*.06
  cone(x,z,0,size,size*1.2,size*.66,i%3 ? 0x76878a : 0xbca790,6)
}

const slate = 0x223c58, white = 0xfff6de, orange = 0xf25923
// Lighthouse, lantern room and gallery.
const lx = -1.25
disk(lx+.79,1.008,-.31,1.44,.69,0x769462)
cone(lx,0,1,1.18,.88,.86,slate)
cone(lx,0,1.18,3.76,.75,.48,white,24)
cone(lx,0,2.92,3.23,.571,.538,orange,24)
cone(lx,0,3.74,3.92,.58,.72,slate)
cone(lx,0,3.92,4.02,.72,.72,white)
cone(lx,0,4.02,4.59,.435,.435,0xffb532)
for(const [x,,z] of ring(lx,0,0,.44,10)) cone(x,z,4.02,4.61,.026,.026,slate,6)
for(const [x,,z] of ring(lx,0,0,.67,16)) cone(x,z,4.02,4.26,.014,.014,slate,4)
join(ring(lx,4.245,0,.68,16),ring(lx,4.285,0,.68,16),slate)
cone(lx,0,4.56,4.64,.53,.53,slate)
cone(lx,0,4.64,5.03,.59,.055,orange)
cone(lx,0,5.02,5.24,.022,.022,slate,6)
box(lx,1.17,.727,.34,.73,.08,slate)
for(const side of [-1,1]) {
  box(lx,2.36,.61*side,.21,.32,.074,slate)
  box(lx+.615*side,2.36,0,.07,.32,.21,slate)
}

// Keeper’s cottage and timber landing.
disk(1.64,1.009,-.64,1.39,.93,0x758e5f)
box(1.1,1,-.25,2.06,.98,1.35,white)
for(const x of [.45,1.71]) {
  box(x,1.35,.431,.31,.37,.035,slate)
  box(x,1.35,.457,.024,.37,.018,white)
  box(x,1.53,.457,.31,.024,.018,white)
  box(x,1.35,-.935,.34,.39,.035,slate)
}
box(1.07,1,.44,.38,.73,.07,0x286486)
for(const x of [.07,2.13]) face([[x,1.98,-.925],[x,2.62,-.25],[x,1.98,.425]],white,true)
for(const z of [-1.07,.57]) {
  face([[-.08,1.87,z],[2.28,1.87,z],[2.28,2.65,-.25],[-.08,2.65,-.25]],z>0 ? orange : 0xb63c20,true)
  box(1.1,1.81,z,2.38,.07,.045,0xaa4223)
}
for (let n=1; n<5; n++) {
  const h = 2.65 - .78*n/5
  box(1.1,h,-.25+.82*n/5,2.36,.012,.022,0xe4511b)
}
box(1.7,2.27,-.42,.22,.62,.22,white)
box(1.7,2.89,-.42,.29,.07,.29,slate)
for(const [x,z,s] of [[-2.7,.58,.8],[-2.6,-.86,1.17],[-1.93,-1.4,.9],[.62,-1.72,1.16],[2.52,-.75,.86],[2.66,.29,.6],[1.93,1.48,.53]]) {
  disk(x+.21,1.019,z,.45*s,.32*s,0x67865a)
  cone(x,z,1,1+.46*s,.07,.07,0x714938,6)
  cone(x,z,1+.24*s,1+1.38*s,.42*s,.01,0x236355,8)
  cone(x,z,1+.64*s,1+1.65*s,.34*s,.01,0x3a8865,8)
}
for(let i=0;i<8;i++) box(.6,1.01,.68+i*.24,.86,.028,.23,0xe9d1a0)
for(let i=0;i<6;i++) box(.6,.90-i*.10,2.45+i*.14,.91,.13,.15,0xb57642)
for(let i=0;i<11;i++) box(.6,.31,3.24+i*.18,.95,.09,.17,i%3 ? 0xa96634:0xbf8652)
for (const x of [.2,1]) for (const z of [2.9,3.94,5.02]) cone(x,z,0,.58,.065,.065,slate,8)

const [bx,by,bz] = center
const globe = [[-1.06,.23],[-.74,.48],[-.34,.77],[.06,.86],[.43,.78],[.72,.56],[.88,.18],[.9,.01]]
  .map(([dy,r])=>ring(bx,by+dy,bz,r,24))
for (let i = 1; i < globe.length; i++) {
  join(globe[i-1],globe[i],[0xff5a13,0xff7622,0xffda76,0xffda76,0xff9930,0xe54911],balloon)
}
box(bx,by-1.51,bz,.3,.24,.3,0x874327,balloon)
for(const dx of [-.115,.115]) box(bx+dx,by-1.31,bz,.026,.27,.026,slate,balloon)
const farBalloon = balloon.map(([vertices,color])=>[vertices.map(farther),color])

// Interpolate inverse depth, so nearby and distant faces occlude one another correctly.
const picture = ctx.createImageData(width,height)
const pixels = new Uint32Array(picture.data.buffer)
const depth = new Float32Array(pixels.length)
function triangle([x,y,z], b, c, color) {
  const u = b[0]-x, v = b[1]-y, p = c[0]-x, q = c[1]-y
  const area = u*q - v*p
  if (Math.abs(area) < 1e-7) return
  const left = Math.max(0,Math.ceil(Math.min(x,b[0],c[0])))
  const right = Math.min(width-1,Math.floor(Math.max(x,b[0],c[0])))
  const bottom = Math.min(height-1,Math.floor(Math.max(y,b[1],c[1])))
  for (let j=Math.max(0,Math.ceil(Math.min(y,b[1],c[1])));j<=bottom;j++) {
    let w1 = ((left-x)*q - (j-y)*p) / area
    let w2 = (u*(j-y) - v*(left-x)) / area
    for(let i=left; i<=right; i++,w1+=q/area,w2-=v/area) {
      if(w1< -1e-8 || w2< -1e-8 || w1+w2>1.00000001) continue
      const d = z + w1*(b[2]-z) + w2*(c[2]-z)
      const idx = j*width+i
      if(d>depth[idx]) {
        pixels[idx] = color
        depth[idx] = d
      }
    }
  }
}

let mode = 'a'
const angle = get('angle'), light = get('light')
const views = document.querySelectorAll('[data-world]')
const offsets = Array.from({length:361},(_,i)=>{
  const project = camera(i)
  return gap(project(center), project(farther(center)))
})
get('curve').setAttribute('d', offsets.map((d,i)=>`${i?'L':'M'}${8+i*248/360} ${58-d*.18}`).join(' '))

function draw() {
  const degrees = angle.valueAsNumber
  const project = camera(degrees)
  const delta = offsets[degrees]
  angle.nextElementSibling.value = degrees + '°'
  get('gap').textContent = delta.toFixed(1) + ' px'
  get('line').setAttribute('transform', `translate(${8+degrees*248/360} 0)`)
  get('marker').setAttribute('cx', 8+degrees*248/360)
  get('marker').setAttribute('cy', 58-delta*.18)
  for(const tab of views) tab.setAttribute('aria-pressed',String(tab.dataset.world === mode))

  pixels.fill(0)
  depth.fill(0)
  for (const mesh of [island,mode === 'b' ? farBalloon : balloon]) {
    for(const [vertices,color] of mesh) {
      const pts = vertices.map(point=>{
        const [x,y,z] = project(point)
        return [x*scale,y*scale,z]
      })
      for(let i=2;i<pts.length;i++) triangle(pts[0],pts[i-1],pts[i],color)
    }
  }
  ctx.putImageData(picture,0,0)
  if(mode !== 'both') return
  ctx.setTransform(scale,0,0,scale,0,0)
  ctx.strokeStyle = '#1044ce'
  ctx.lineWidth = 2
  ctx.beginPath()
  for(const row of globe) {
    row.forEach((p,i)=>{
      const [x,y] = project(farther(p))
      if(i) ctx.lineTo(x,y)
      else ctx.moveTo(x,y)
    })
    ctx.closePath()
  }
  for(let i=0;i<24;i+=3) globe.forEach((row,j)=>{
    const [x,y] = project(farther(row[i]))
    if(j) ctx.lineTo(x,y)
    else ctx.moveTo(x,y)
  })
  ctx.stroke()
  const [x1,y1] = project(center), [x2,y2] = project(farther(center))
  ctx.beginPath()
  ctx.moveTo(x1,y1)
  ctx.lineTo(x2,y2)
  ctx.strokeStyle = '#112e4a'
  ctx.lineWidth = 3
  ctx.stroke()
  for(const [x,y] of [[x1,y1],[x2,y2]]) {
    ctx.beginPath()
    ctx.arc(x,y,6,0,Math.PI*2)
    ctx.fillStyle = 'white'
    ctx.fill()
    ctx.stroke()
  }
}

let frame, start
function schedule() {
  cancelAnimationFrame(frame)
  frame = requestAnimationFrame(draw)
}
angle.oninput = schedule
for(const tab of views) tab.onclick = () => { mode=tab.dataset.world; schedule() }
for(const button of document.querySelectorAll('[data-angle]')) {
  button.onclick = () => {
    angle.value = button.dataset.angle
    mode = 'both'
    schedule()
  }
}
canvas.onpointerdown = e => {
  canvas.setPointerCapture(e.pointerId)
  start = angle.valueAsNumber + e.clientX * 360 / canvas.clientWidth
}
canvas.onpointermove = e => {
  if (!canvas.hasPointerCapture(e.pointerId)) return
  const degrees = Math.round(start - e.clientX * 360 / canvas.clientWidth)
  angle.value = (degrees % 360 + 360) % 360
  schedule()
}

function relight() {
  const a = light.valueAsNumber
  const length = 6 / Math.tan(a * rad)
  const tip = 178 + length * 24
  const sun = [178 - 67*Math.cos(a*rad), 84 - 67*Math.sin(a*rad)]
  get('star').setAttribute('cx',sun[0])
  get('star').setAttribute('cy',sun[1])
  get('beam').setAttribute('d',`M${sun.join(' ')}L178 84V228H${tip}Z`)
  get('cast').setAttribute('d',`M178 223H${tip}V233H178Z`)
  get('tip').setAttribute('cx',tip)
  const noon = (a - 20) / 55
  get('tint').setAttribute('stop-color',`rgb(${255-121*noon},${184+28*noon},${122+133*noon})`)
  get('length').textContent = length.toFixed(2)+' m'
  get('error').textContent = Math.abs(length - 6).toFixed(2)+' m'
  light.nextElementSibling.value = a + '°'
}
light.oninput = relight
get('noon').onclick = () => { light.value=45; relight() }
onLanguageSwitch('persistent-worlds',
  () => ({angle: angle.value, mode, light: light.value}),
  state => { angle.value=state.angle; mode=state.mode; light.value=state.light })
draw()
relight()
