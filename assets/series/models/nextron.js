import {bind, el, t, display} from './lab.js'

bind(() => {
  const copy = el('copy-time').valueAsNumber
  const compute = el('compute-time').valueAsNumber
  const overlap = el('overlap').checked
  display('copy-time', copy+' ms')
  display('compute-time', compute+' ms')
  const stride = overlap ? Math.max(copy,compute) : copy+compute
  const total = copy+compute+7*stride
  const scale = 444/total
  const bars = []
  for (let i=0;i<8;i++) {
    for (const [offset,duration,y,color] of [[0,copy,12,'#ba480c'],[copy,compute,60,'#154ada']]) {
      const x = 3+(i*stride+offset)*scale
      bars.push(`<rect x="${x}" y="${y}" width="${duration*scale}" height="37" rx="2" fill="${color}" stroke="white"/>`)
      if(duration*scale>18)bars.push(`<text x="${x+duration*scale/2}" y="${y+24}" text-anchor="middle" fill="white" font-size="17">${i+1}</text>`)
    }
  }
  el('pipeline').innerHTML = bars.join('')+`<g font-size="16" fill="#314969"><text x="3" y="126">0 ms</text><text x="447" y="126" text-anchor="end">${total} ms</text></g>`
  const wait = total-8*compute
  el('pipe-summary').textContent = t(`Total ${total} ms. GPU waiting ${wait} ms, including ${wait-copy} ms between blocks.`,`总计 ${total} 毫秒，GPU 等待 ${wait} 毫秒，其中块间等待 ${wait-copy} 毫秒。`)
})
