import {onLanguageSwitch} from './language.js'

const el = id => document.getElementById(id)
const t = (en, zh) => document.documentElement.lang === 'zh-CN' ? zh : en
const pool = el('pool').getContext('2d')
const impact = 500, visible = 120
let replay, fork = false, locked = false

// The ball falls under gravity, slows on entry, then bobs at the surface.
// This illustration supplies a clock, not evidence about a specific camera.
function paint(time) {
  const c = pool
  const dt = (time - impact) / 1000
  c.save()
  c.scale(2, 2)
  const sky = c.createLinearGradient(0,0,0,157)
  sky.addColorStop(0,'#052d55')
  sky.addColorStop(1,'#267a9e')
  c.fillStyle = sky
  c.fillRect(0,0,560,232)
  const air = Math.max(-.29,dt)
  const y = dt < 0 ? 28 + 1180 * (air + .29) ** 2 : 127.24 + 28 * (1 - Math.exp(-13*dt) * Math.cos(31*dt))
  const ball = c.createRadialGradient(271,y-10,3,280,y,26)
  ball.addColorStop(0,'#ffcc78')
  ball.addColorStop(.43,'#ff8a22')
  ball.addColorStop(1,'#c84005')
  c.fillStyle = ball
  c.beginPath()
  c.arc(280,y,24,0,2*Math.PI)
  c.fill()
  const water = c.createLinearGradient(0,151,0,232)
  water.addColorStop(0,'#55b9dc95')
  water.addColorStop(1,'#082d57')
  c.fillStyle = water
  c.fillRect(0,151,560,81)
  c.lineWidth = 1
  for (let i=0; i<9; i++) {
    c.strokeStyle = i ? '#a2def841' : '#cdefff'
    c.beginPath()
    for (let x=0; x<=560; x+=3) {
      const d = Math.abs(x-280)
      const wave = dt < 0 ? 0 : 7 * Math.sin(d*.18 - 39*dt) * Math.exp(-((d - dt*242)**2)/1400 - dt*3)
      c.lineTo(x, 151 + i*i*1.23 + wave + Math.sin(x/28 + time/260 + 3*i))
    }
    c.stroke()
  }
  if (dt >= 0 && time < impact + visible) {
    const u = dt / (visible/1000)
    c.globalAlpha = Math.min(1,(1-u)*8)
    for (let i=0; i<56; i++) {
      const x=(i%2?1:-1)*(18+(36+48*Math.sin(i*17)**2)*u)
      const h=(9 + 61*Math.sin(i*53)**4)*4*u*(1-u)
      c.fillStyle=i%3 ? '#c0effc' : '#62c7eb'
      c.beginPath()
      c.arc(280+x,151-h,1+i%4*.61,0,Math.PI*2)
      c.fill()
    }
  }
  c.restore()
}
function label(id, value) {
  document.querySelector('output[for="'+id+'"]').value = value
}
function scrub() {
  const time = locked ? impact + 10 * el('phase').valueAsNumber / el('rate').valueAsNumber : el('clock').valueAsNumber
  if(locked) el('clock').value = Math.round(time)
  el('frame-snap').setAttribute('aria-pressed',String(locked))
  label('clock',Number(time.toFixed(1))+' ms')
  el('clock-now').style.left=time/10+'%'
  paint(time)
}
el('clock').oninput=()=>{ cancelAnimationFrame(replay); locked=false; scrub() }
el('frame-snap').onclick=()=>{ cancelAnimationFrame(replay); locked=!locked; scrub() }
el('splash-replay').onclick=()=>{
  cancelAnimationFrame(replay)
  locked=false
  const start=performance.now()
  function advance(now) {
    el('clock').value=(now-start)/4
    scrub()
    if(el('clock').valueAsNumber < 1000) replay=requestAnimationFrame(advance)
  }
  advance(start)
}

const presets = document.querySelectorAll('[data-shot]')
function timing() {
  const hz=el('rate').valueAsNumber, phase=el('phase').valueAsNumber
  const lag=el('lag').valueAsNumber, deadline=el('deadline').valueAsNumber
  const period=1000/hz, wait=period*phase/100
  const caught=wait<visible-1e-8
  const late=wait+lag-deadline
  const fmt=n=>Number(n.toFixed(1))
  const waitText=fmt(wait)+' ms', responseText=fmt(wait+lag)+' ms'
  label('rate',hz+' Hz')
  label('phase',waitText)
  el('phase').setAttribute('aria-valuetext',waitText)
  label('lag',lag+' ms')
  label('deadline',deadline+' ms')
  const ticks=el('exposures')
  ticks.replaceChildren()
  for(let i=-hz;i<=hz;i++){
    const ms=impact+wait+i*period
    if(ms<0||ms>1000)continue
    const tick=document.createElement('i')
    tick.style.left=ms/10+'%'
    if(i===0 && caught)tick.className='caught'
    ticks.append(tick)
  }
  el('last-call').style.left=(impact+deadline)/10+'%'
  el('shot-outcome').textContent = !caught ?
    t('Missed. The next frame arrives '+waitText+' after impact. The splash is gone.', '错过。触水后 '+waitText+' 才拍到下一帧，水花已经消失。') :
    late>1e-8 ? t('Caught at +'+waitText+'. The response at +'+responseText+' is '+fmt(late)+' ms late.', '拍到了。触水后 '+waitText+' 采到画面，在 '+responseText+' 发出提醒，晚了 '+fmt(late)+' 毫秒。') :
    t('On time. The response arrives '+responseText+' after impact with '+fmt(Math.max(0,-late))+' ms to spare.', '赶上了。触水后 '+responseText+' 发出提醒，还剩 '+fmt(Math.max(0,-late))+' 毫秒。')
  const observed=Math.min(1,visible/period)
  const timely=Math.min(observed,Math.max(0,deadline-lag)/period)
  const parts=[timely,observed-timely,1-observed]
  parts.forEach((v,i)=>{
    const percent=fmt(v*100)+'%'
    el('phase-strip').children[i].style.width=percent
    document.querySelectorAll('.fractions b')[i].textContent=percent
  })
  el('phase-strip').lastElementChild.style.left=phase+'%'
  el('budget-state').textContent=t(hz+' Hz camera, '+lag+' ms processing time.','相机采样 '+hz+' Hz，处理耗时 '+lag+' 毫秒。')
  if(locked) scrub()
  for(const b of presets)b.setAttribute('aria-pressed',String(b.dataset.shot===[hz,phase,lag].join(',') && (deadline===260 || !!b.closest('#timing-budget'))))
}
for(const id of ['rate','phase','lag','deadline'])el(id).oninput=timing
for(const b of presets)b.onclick=()=>{
  const [hz,offset,delay]=b.dataset.shot.split(',')
  el('rate').value=hz
  el('phase').value=offset
  el('lag').value=delay
  if (b.closest('#splash-lab')) el('deadline').value=260
  timing()
}
function schedule(parallel){
  fork=parallel
  el('stream-line').classList.toggle('parallel',fork)
  for(const b of document.querySelectorAll('[data-fork]'))b.setAttribute('aria-pressed',String((b.dataset.fork==='fork')===parallel))
  el('fork-note').textContent=fork ?
    t('Both overlapping intervals are available. The splash spans the last 100 ms of the third and the first 20 ms of the fourth.', '查询不阻塞主路。水花覆盖第三段最后的 100 毫秒和第四段开头的 20 毫秒，两段都可以处理输入。'):
    t('The main stream waits from 200 to 800 ms. The entire splash falls in that gap.', '主路从 200 毫秒等到 800 毫秒，水花出现的整个过程都在等待区间内。')
}
for(const b of document.querySelectorAll('[data-fork]'))b.onclick=()=>schedule(b.dataset.fork==='fork')
scrub()
timing()
schedule(false)
const ids=['clock','rate','phase','lag','deadline']
onLanguageSwitch('live-video',()=>({fork,locked,settings:ids.map(id=>el(id).value),note:document.querySelector('details').open}),state=>{
  ids.forEach((id,i)=>{el(id).value=state.settings[i]})
  document.querySelector('details').open=state.note
  locked=state.locked
  scrub()
  timing()
  schedule(state.fork)
})
