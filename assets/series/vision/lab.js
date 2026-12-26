import {onLanguageSwitch} from '../../language.js'

export const el = id => document.getElementById(id)
export const t = (en,zh) => document.documentElement.lang === 'zh-CN' ? zh : en

export function label(id, value) {
  el(id).previousElementSibling.value = value
  el(id).setAttribute('aria-valuetext', value)
}

// Keep only the input choices. Recompute outputs in the new language.
export function lab(name, draw) {
  const state = {}
  const controls = document.querySelectorAll('.v-select, .v-range input')
  for (const control of controls) {
    const id = control.id
    if (control.type === 'range') {
      state[id] = control.valueAsNumber
      control.oninput = () => { state[id] = control.valueAsNumber; draw(state) }
    } else {
      const buttons = [...control.children]
      state[id] = buttons.findIndex(b => b.getAttribute('aria-pressed') === 'true')
      buttons.forEach((button,i) => {
        button.onclick = () => { state[id] = i; update() }
      })
    }
  }
  function update() {
    for (const control of controls) {
      const value = state[control.id]
      if (control.type === 'range') control.value = value
      else [...control.children].forEach((b,i) => b.setAttribute('aria-pressed', String(i === value)))
    }
    draw(state)
  }
  onLanguageSwitch(name, () => state, saved => Object.assign(state,saved))
  update()
}
