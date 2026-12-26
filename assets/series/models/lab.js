import {onLanguageSwitch} from '../../language.js'

export const el = id => document.getElementById(id)
export const t = (en, zh) => document.documentElement.lang === 'zh-CN' ? zh : en
export const number = n => n.toLocaleString('en-US', {maximumFractionDigits:2})

export function bind(draw) {
  const controls = [...document.querySelectorAll('.model-lab input, .model-lab select')]
  for (const node of controls) node.addEventListener('input', draw)
  onLanguageSwitch(document.querySelector('.model-lab').id,
    () => controls.map(node => node.type === 'checkbox' ? node.checked : node.value),
    saved => controls.forEach((node,i) => {
      if (node.type === 'checkbox') node.checked = saved[i]
      else node.value = saved[i]
    }))
  draw()
}

export function display(id, label) {
  const node = el(id)
  node.previousElementSibling.querySelector('output').value = label
  node.setAttribute('aria-valuetext', label)
}
