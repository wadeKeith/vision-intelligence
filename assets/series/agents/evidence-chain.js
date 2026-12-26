import {el, num, start, t} from './_lab.js'

start('archive-case', () => {
  const from = num('old-site'), to = num('new-site')
  const a = from === 17 ? 1180 : 840
  const b = to === 42 ? 1260 : 920
  const valid = from === 17 && to === 42
  const pass = t('Pass','通过'), fail = t('Fail','未通过')
  el('diff-visits').textContent = b-a
  el('answer-ok').textContent = b-a === 80 ? pass : fail
  el('record-ok').textContent = valid ? pass : fail
  const hint = valid ? t('Both records follow the museum.', '两年都跟对了博物馆。') :
    b-a === 80 ? t('Same answer, opposite move. The number hides the mismatch.', '差值相同，搬迁方向却反了。只看数字发现不了。') :
      t('This follows a building through the move. Track the museum instead.', '这次一直跟着同一栋楼。试试跟着博物馆走。')
  el('ag-result').textContent = `${b} − ${a} = ${b-a}. ${hint}`
})
