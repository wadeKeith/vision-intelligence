import {bind, el, t, display} from './lab.js'

const routes = ['AAA','BAA','ABA']
bind(() => {
  const p = el('confidence').valueAsNumber / 100
  const budget = el('nodes').valueAsNumber
  const target = routes[el('route').value]
  display('nodes', budget)
  display('confidence', Math.round(p*100) + '%')
  const nodes = [{path:'', x:30, y:170, score:1}]
  for (let i=0; i<7; i++) {
    const parent = nodes[i]
    for (const side of ['A','B']) {
      const up = side === 'A'
      nodes.push({parent, path:parent.path + side, score:parent.score * (up ? p : 1-p),
        x:parent.x + 127, y:parent.y + (up ? -84 : 84)/2**parent.path.length})
    }
  }
  const picked = new Set(nodes.slice(1).sort((a,b) => b.score-a.score).slice(0,budget))
  const edges = nodes.slice(1).map(n => `<path d="M${n.parent.x} ${n.parent.y} L${n.x} ${n.y}" stroke="${picked.has(n)?'#5077ca':'#bccbdf'}" stroke-width="2"/>`)
  const labels = nodes.slice(1).map(n => {
    const match = picked.has(n) && target.startsWith(n.path)
    return `<g transform="translate(${n.x} ${n.y})">
      <rect x="-39" y="-17" width="78" height="34" rx="9" fill="${picked.has(n)?'#154ada':'white'}" stroke="${match?'#ec712c':'none'}" stroke-width="4"/>
      <text font-size="18" font-weight="650" text-anchor="middle" y="6" fill="${picked.has(n)?'white':'#42536a'}">${n.path.at(-1)} ${(n.score*100).toFixed(1)}%</text></g>`
  })
  el('dt-graph').innerHTML = edges.join('') + '<circle cx="30" cy="170" r="11" fill="#253f68"/>' + labels.join('')
  const kept = [...picked].filter(n => target.startsWith(n.path)).length
  const first = [...picked].filter(n => n.path.length===1).length
  el('draft-answer').textContent = t(`${kept} of 3 drafts accepted. ${first} of 2 openings covered.`,`采纳了 3 个位置中的 ${kept} 个，覆盖了 2 种开头中的 ${first} 种。`)
})
