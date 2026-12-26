import {onLanguageSwitch} from '../../language.js'

export const t = (en, zh) => document.documentElement.lang === 'en' ? en : zh
export const el = id => document.getElementById(id)
export const answer = text => {document.querySelector('.field-answer').textContent = text}
export const n = id => Number(el(id).value)
export const seq = (count, fn) => Array.from({length:count}, (_, i) => fn(i)).join('')

export function start(draw, save = () => null, restore = () => {}) {
  const lab = el('try')
  const inputs = [...lab.querySelectorAll('input, select')]
  function render() {
    for (const input of inputs) {
      if (input.type !== 'range') continue
      const label = input.value + input.dataset.unit
      input.nextElementSibling.textContent = label
      input.setAttribute('aria-valuetext', label)
    }
    draw()
  }
  lab.addEventListener('input', render)
  onLanguageSwitch(document.querySelector('.article-cover').dataset.cover, () => ({
    values: inputs.map(input => input.type === 'checkbox' ? input.checked : input.value),
    state: save()
  }), ({values, state}) => {
    inputs.forEach((input,i) => {
      if (input.type === 'checkbox') input.checked = values[i]
      else input.value = values[i]
    })
    restore(state)
  })
  render()
}
