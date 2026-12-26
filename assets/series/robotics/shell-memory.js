import {el, start, answer, t} from './field.js'

const swaps = [...el('swaps').children], cups = [...el('cups').children]
const rounds = [[0,1,2,0,1],[1,0,0,1,2],[2,1,0,2,1],[1,2,1,2,0],[0,2,1,0,2]]
const pairs = ['AB','BC','AC']
let game = {round:0, hidden:[], pick:'', trace:false}
function draw() {
  const path = ['B']
  swaps.forEach((button,i) => {
    const pair = pairs[rounds[game.round][i]]
    const [a,b]=pair, from=path.at(-1)
    path.push(from===a ? b : from===b ? a : from)
    const hidden = game.hidden.includes(i)
    const move=hidden ? '?' : a+'↔'+b
    button.querySelector('b').textContent=move
    button.setAttribute('aria-label', button.textContent + t(hidden ? '. Restore swap' : '. Hide swap', hidden ? '，恢复交换记录' : '，隐藏交换记录'))
  })
  const correct = path.at(-1)
  cups.forEach((button,i) => {
    const spot = 'ABC'[i]
    button.classList.toggle('lifted', game.trace || spot===game.pick)
    button.querySelector('circle').style.visibility=correct===spot && (game.trace||game.pick===spot) ? 'visible':'hidden'
  })
  el('trace').textContent = game.trace ? t('Cover the ball','盖好杯子') : t('Show the path','查看轨迹')
  const uncertainty = game.hidden.length ? t('With a swap hidden, all three locations fit the visible moves.', '只看剩下的交换记录，三个位置都说得通。') : t('The five moves fix a unique answer.', '五条记录可以确定唯一答案。')
  const outcome = !game.pick ? '' : game.pick===correct ? t('You found it! ','找到了！') : t(`${game.pick} is empty. `,`${game.pick} 下面是空的。`)
  answer((game.trace ? path.join(' → ') + ' · ' : outcome) + uncertainty)
}
swaps.forEach((b,i)=>b.onclick=()=>{
  game.hidden=game.hidden.includes(i) ? game.hidden.filter(j=>j!==i) : [...game.hidden,i]
  game.pick=''; game.trace=false; draw()
})
cups.forEach((b,i)=>b.onclick=()=>{game.pick='ABC'[i];game.trace=false;draw()})
el('trace').onclick=()=>{game.trace=!game.trace;game.pick='';draw()}
el('shuffle').onclick=()=>{game={round:(game.round+1)%rounds.length,hidden:[],pick:'',trace:false};draw()}
start(draw,()=>game,value=>{game=value})
