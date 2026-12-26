import {bind, el, display} from './lab.js'

bind(() => {
  const x = el('weight-pos').valueAsNumber
  const a = el('amplitude').valueAsNumber
  display('weight-pos',x.toFixed(2))
  display('amplitude',a.toFixed(3))
  function gain(x) {
    const z = Math.SQRT2*Math.PI*a*Math.cos(Math.PI*(x+Math.round(x)))
    return (1-z)/(1+z)
  }
  const step = Math.round(x)
  const g = gain(x)
  el('rounded').textContent = step
  el('rfs-gain').textContent = g.toFixed(3)
  const curve = Array.from({length:201},(_,i)=>`${26+2*i},${208-175*gain(i/200)}`).join(' ')
  el('rfs-curve').innerHTML = `<g fill="#324964" font-size="16"><text x="3" y="38">1</text><text x="3" y="212">0</text><text x="21" y="236">0</text><text x="215" y="236">0.5</text><text x="420" y="236">1</text></g>
  <path d="M26 33H426M26 208H426" stroke="#a9bad1" stroke-dasharray="4 4"/>
  <path d="M26 208H226V33H426" stroke="#bc4c0a" stroke-width="3" fill="none"/>
  <polyline points="${curve}" stroke="#154ada" stroke-width="3" fill="none"/>
  <path d="M${26+400*x} 15V215" stroke="#193240" stroke-dasharray="5 5"/>
  <circle cx="${26+400*x}" cy="${208-175*step}" r="9" fill="#bf4a0c"/><circle cx="${26+400*x}" cy="${208-175*g}" r="6" fill="#154ada"/>`
})
