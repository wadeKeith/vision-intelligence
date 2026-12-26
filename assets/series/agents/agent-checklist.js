import {el, t} from './_lab.js'
import {onLanguageSwitch} from '../../language.js'

const buttons = [...document.querySelectorAll('[data-step]')]
const names = Object.fromEntries(buttons.map(b => [b.dataset.step, b.textContent]))
let trail = ['edit','check','report']

function draw() {
  el('trail').replaceChildren(...trail.map(key => {
    const item = document.createElement('li')
    item.textContent = names[key]
    return item
  }))
  const first = trail.indexOf('edit')
  const last = trail.lastIndexOf('edit')
  const before = first > 0 && trail.slice(0, first).includes('check')
  const after = trail.slice(last + 1).includes('check')
  el('undo-step').disabled = !trail.length
  el('ag-result').textContent = first < 0 ?
    t('No edit. This rule has not been triggered.', '尚无编辑，规则未触发。') :
    before && after ? t('Pass. A check sits on each side of the edits.', '通过。编辑前后都有检查。') :
    !before && !after ? t('Missing both checks.', '编辑前后都缺少检查。') :
    !before ? t('The first edit has no earlier check. Try starting with a check.', '首次编辑前缺少检查。试试先检查。') :
    t('The last edit still needs a check.', '最后一次编辑之后还需要检查。')
}
buttons.forEach(b => { b.onclick = () => { trail.push(b.dataset.step); draw() } })
el('undo-step').onclick = () => { trail.pop(); draw() }
el('clear-steps').onclick = () => { trail = []; draw() }
onLanguageSwitch('agents-trail', () => trail, saved => { trail = saved })
draw()
