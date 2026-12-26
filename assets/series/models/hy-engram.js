import {bind, el, t, display} from './lab.js'

bind(() => {
  const position = el('word').valueAsNumber
  const words = ['the','river','bank','was','near','a','savings','bank','in','town']
  if (el('change-word').checked) words[6]='river'
  display('word',position)
  const ending = (end,k) => words.slice(end-k,end).join(' ')
  el('engram-phrase').innerHTML = words.map((word,i)=>`<span class="${i===position-1?'now':i>=position-3&&i<position?'recent':''}">${word}</span>`).join(' ')
  el('pair-key').textContent = ending(position,2)
  el('triple-key').textContent = ending(position,3)
  el('eg-message').textContent = ending(3,2)===ending(8,2) ?
    t('Positions 3 and 8 share “river bank”. The articles still distinguish the triples.','第 3 位和第 8 位都以 river bank 结尾，三词组合仍能分辨前面的冠词。') :
    t('Positions 3 and 8 both end in “bank”. Their pairs and triples differ.','第 3 位和第 8 位都以 bank 结尾，但二词和三词组合均不同。')
})
