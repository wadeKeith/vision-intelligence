import {el, lab, t} from './lab.js'

lab('page-evidence', ({edition,evidence,guess})=>{
  const months = [t('May','五月'),t('June','六月')]
  const branches = [t('Park','公园'),t('Harbor','海港'),t('Hill','山丘')]
  const values = [[240,235],[128,182],[195,161]]
  const target = 1 - edition
  const words = [...branches,...months,...values.flat()].sort()
  const cell = (n, hot, tag='td') => `<${tag} class="${evidence===2&&hot?'hot':''}">${n}</${tag}>`
  el('report-page').innerHTML = evidence ? `<table class="v-table">
    <thead><tr><th>${t('Branch','分馆')}</th>${months.map((_,i)=>cell(months[i^edition],i===target,'th')).join('')}</tr></thead>
    <tbody>${branches.map((name,i)=>`<tr>${cell(name,i===1,'th')}${values[i].map((n,j)=>cell(n,i===1&&j===target)).join('')}</tr>`).join('')}</tbody>
  </table>` : `<div class="v-words">${words.map(word=>`<span>${word}</span>`).join('')}</div>`
  const value = values[1][target]
  el('check').textContent = guess===-1 ? t('Choose a value or withhold judgment.', '选择一个数值，也可以暂不下结论。') :
    !evidence ? (guess===2 ? t('Right. The months have lost their positions.', '正确。这里看不到两个表头的相对位置。') :
      t('That value is present. Can you rule out the other edition?', '这个数确实出现了。你能排除另一个版本吗？')) :
    (guess===target ? t('Correct. ', '答对了。') : t('Check the column. ', '再核对一下列名。')) +
    t(`June loans at Harbor total ${value}.`, `海港分馆六月借出 ${value} 本。`)
})
