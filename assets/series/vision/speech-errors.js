import {el, lab, t} from './lab.js'

const order='please deliver ten blue boxes to gate five by noon'
const variants = [
  order.slice(7), order.replace('five','nine'),
  order.replace('ten','10').replace('five','5'), order.replace('blue','blue blue')
]
function align(a,b) {
  const cost = Array.from({length:a.length+1}, (_,i)=>Array.from({length:b.length+1},(_,j)=>i+j))
  for(let i=1;i<=a.length;i++) for(let j=1;j<=b.length;j++) {
    cost[i][j] = Math.min(cost[i-1][j]+1, cost[i][j-1]+1, cost[i-1][j-1]+(a[i-1]!==b[j-1]))
  }
  const pairs=[]
  let i=a.length, j=b.length
  while(i || j) {
    if (i && cost[i][j]===1+cost[i-1][j]) pairs.unshift([a[--i],'—'])
    else if (j && cost[i][j]===1+cost[i][j-1]) pairs.unshift(['—',b[--j]])
    else pairs.unshift([a[--i],b[--j]])
  }
  return pairs
}

lab('speech-errors', ({text,norm})=>{
  const words = phrase => phrase.split(' ').map(w=>norm ? ({ten:'10',five:'5',nine:'9'}[w]||w) : w)
  const a=words(order), b=words(variants[text]), pairs=align(a,b)
  const edits=pairs.filter(([x,y])=>x!==y).length
  for(const [i,name] of ['spoken','heard'].entries()) {
    el(name).innerHTML=pairs.map(row=>`<span class="${row[0]===row[1]?'same':'different'}">${row[i]}</span>`).join(' ')
  }
  const wrong = text===1
  el('wer').textContent = (100*edits/a.length)+'%'
  el('gate').textContent = wrong?'9':'5'
  el('dispatch-note').textContent = wrong ? t('Hold the order. Gate 9 replaces gate 5.', '先别发货。五号门被写成了九号门。') :
    t('The box count and gate both match the order.', '箱数和送达门号都与订单一致。')
})
