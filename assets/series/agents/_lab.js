import {onLanguageSwitch} from '../../language.js'

export const el = id => document.getElementById(id)
export const t = (en, cn) => document.documentElement.lang === 'zh-CN' ? cn : en
export const num = id => Number(el(id).value)
export function readout(id, value) {
  el(id + '-out').value = value
  el(id).setAttribute('aria-valuetext', value)
}

export function start(id, draw) {
  const controls = [...el(id).querySelectorAll('input,select')]
  const check = field => ['radio','checkbox'].includes(field.type)
  for (const control of controls) control.addEventListener('input', draw)
  onLanguageSwitch('agents-' + id,
    () => controls.map(field => check(field) ? field.checked : field.value),
    values => controls.forEach((field, i) => {
      field[check(field) ? 'checked' : 'value'] = values[i]
      // Some selectors determine the valid range of the next slider.
      if (field.tagName === 'SELECT') draw()
    }))
  draw()
}
